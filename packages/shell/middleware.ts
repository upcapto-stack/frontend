import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

/**
 * PRODUCTION-SAFE Middleware for Shell MFE
 * 
 * Key Features:
 * - Never crashes - all errors handled gracefully
 * - Uses absolute URLs for redirects (Edge Runtime compatible)
 * - Excludes static files, sw.js, and assets
 * - Single auth endpoint (/auth/profile)
 * - Safe environment variable access
 * - Role-based access control
 */

// Helper to decode JWT token (basic decode without verification)
// Works in both Node.js and Edge runtime
function decodeJWT(token: string): any {
  try {
    const parts = token.split('.')
    if (parts.length !== 3) return null
    const payload = parts[1]
    
    let decoded: string
    try {
      if (typeof Buffer !== 'undefined') {
        decoded = Buffer.from(payload, 'base64').toString('utf-8')
      } else {
        const base64 = payload.replace(/-/g, '+').replace(/_/g, '/')
        decoded = decodeURIComponent(
          atob(base64)
            .split('')
            .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
            .join('')
        )
      }
    } catch (decodeError) {
      console.warn('⚠️ JWT decode error:', decodeError)
      return null
    }
    
    return JSON.parse(decoded)
  } catch (parseError) {
    console.warn('⚠️ JWT parse error:', parseError)
    return null
  }
}

// Define role-based route access (preserved from original)
const roleRoutes = {
  'super-admin': [
    '/super-admin', '/admin', '/tenant-admin', '/dashboard', '/hr', '/financial', '/inventory', '/sales', '/crm',
    '/medical', '/optical', '/prescriptions', '/qsr', '/grocery', '/catalog', '/procurement', '/notifications',
    '/monitoring', '/storefront', '/attendance', '/documents', '/settings', '/my-account'
  ],
  'superadmin': [ // Alternative format
    '/super-admin', '/admin', '/tenant-admin', '/dashboard', '/hr', '/financial', '/inventory', '/sales', '/crm',
    '/medical', '/optical', '/prescriptions', '/qsr', '/grocery', '/catalog', '/procurement', '/notifications',
    '/monitoring', '/storefront', '/attendance', '/documents', '/settings', '/my-account'
  ],
  'admin': [
    '/tenant-admin', '/dashboard', '/admin', '/hr', '/financial', '/inventory', '/sales', '/crm',
    '/medical', '/optical', '/prescriptions', '/qsr', '/grocery', '/catalog', '/procurement', '/notifications',
    '/monitoring', '/storefront', '/attendance', '/documents', '/settings', '/my-account'
  ],
  'tenant-admin': [
    '/tenant-admin', '/dashboard', '/admin', '/hr', '/employees', '/attendance', '/leaves', '/payroll',
    '/performance', '/recruitment', '/training', '/benefits', '/compliance', '/stores', '/transfers',
    '/roster', '/fnf', '/incentive', '/statutory', '/letters', '/reports', '/settings',
    '/financial', '/inventory', '/sales', '/crm', '/notifications', '/documents', '/my-account'
  ],
  'moc': [
    '/tenant-admin', '/dashboard', '/admin', '/hr', '/employees', '/attendance', '/leaves', '/payroll',
    '/performance', '/recruitment', '/training', '/benefits', '/compliance', '/stores', '/transfers',
    '/roster', '/fnf', '/incentive', '/statutory', '/letters', '/reports', '/settings',
    '/financial', '/inventory', '/sales', '/crm', '/notifications', '/documents', '/my-account'
  ],
  'module-owner': [
    '/tenant-admin', '/dashboard', '/admin', '/hr', '/financial', '/inventory', '/sales', '/crm',
    '/notifications', '/monitoring', '/storefront', '/attendance', '/documents', '/settings', '/my-account'
  ],
  'hr': ['/dashboard', '/hr', '/notifications', '/documents', '/profile', '/my-account'],
  'manager': ['/dashboard', '/sales', '/inventory', '/notifications', '/profile', '/my-account'],
  'employee': [
    '/employee', '/employee/dashboard', '/employee-dashboard', '/employee/attendance', '/employee/leave',
    '/employee/profile', '/dashboard', '/profile', '/notifications', '/attendance', '/leaves',
    '/training', '/performance', '/payroll', '/expenses', '/documents', '/settings', '/my-account'
  ]
}

type RoleRoutesKey = keyof typeof roleRoutes

/**
 * Map backend/JWT role strings to a key that exists on roleRoutes (for ACL).
 * Unknown values → null (caller defaults to employee).
 */
function mapJwtRoleToAclRole(raw: unknown): RoleRoutesKey | null {
  if (raw == null) return null
  let r = String(raw).toLowerCase().replace(/[_\s]/g, '-').trim()
  if (!r) return null
  if (r === 'module-owner' || r === 'module_owner' || r === 'moc' || r === 'moduleowner') return 'moc'
  if (r === 'superadmin' || r === 'super_admin') return 'superadmin'
  if (r === 'tenantadmin' || r === 'tenant_admin') return 'tenant-admin'
  if (r === 'hr' || r.startsWith('hr-')) return 'hr'
  if (r in roleRoutes) return r as RoleRoutesKey
  return null
}

/** Profile API sometimes returns role as a populated ref id (24-char hex) instead of slug. */
function isMongoObjectIdString(s: string): boolean {
  return /^[a-f0-9]{24}$/i.test(s.trim())
}

/** Normalize profile user.role (string | {name} | string[]). */
function normalizeUserRoleField(user: Record<string, unknown> | null | undefined): void {
  if (!user) return
  const roleVal = user.role
  if (roleVal == null) return
  if (typeof roleVal === 'string') return
  if (Array.isArray(roleVal) && roleVal.length > 0) {
    user.role = String(roleVal[0])
    return
  }
  if (typeof roleVal === 'object' && roleVal !== null) {
    const o = roleVal as Record<string, unknown>
    user.role = String(o.name ?? o.role ?? o.key ?? o.id ?? 'employee')
  }
}

/** Pick user object from /auth/profile JSON (handles nested shapes). */
function pickUserFromProfileResponse(result: Record<string, unknown> | null | undefined): Record<string, unknown> | null {
  if (!result || typeof result !== 'object') return null
  const d = result.data as Record<string, unknown> | undefined
  if (d && typeof d === 'object') {
    const u = d.user as Record<string, unknown> | undefined
    if (u && typeof u === 'object') return u
    if (typeof d.role === 'string' || d.email || d.id) return d
  }
  const u = result.user as Record<string, unknown> | undefined
  if (u && typeof u === 'object') return u
  if (typeof result.role === 'string' || result.email || result.id) return result as Record<string, unknown>
  return null
}

// Public routes that don't require authentication
const publicRoutes = [
  '/',
  '/auth/login',
  '/auth/register',
  '/auth/forgot-password',
  '/auth/reset-password',
  '/auth/change-password',
  '/login',
  '/register',
  '/forgot-password',
  '/reset-password',
  '/test-login',
  '/access-denied',
  '/api/health',
  '/manifest.json'
]

/**
 * Safely get Shell login URL with absolute URL construction
 * NEVER throws - always returns valid URL
 */
function getShellLoginUrlSafe(request: NextRequest): string {
  try {
    const { getShellLoginUrl } = require('@etelios/shared/lib/auth-redirect')
    return getShellLoginUrl(request.url, request.url)
  } catch (error) {
    console.error('❌ Error getting Shell login URL:', error)
    const shellBase = process.env.NEXT_PUBLIC_SHELL_URL || 'http://localhost:3000'
    
    try {
      const loginUrl = new URL('/auth/login', shellBase)
      loginUrl.searchParams.set('returnUrl', request.url)
      return loginUrl.toString()
    } catch {
      return `${shellBase.replace(/\/$/, '')}/auth/login?returnUrl=${encodeURIComponent(request.url)}`
    }
  }
}

/**
 * Validate JWT token with backend
 * PRODUCTION-SAFE: Uses single endpoint, never throws
 */
async function validateJWTToken(token: string): Promise<any> {
  try {
    const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || ''
    
    if (!apiBaseUrl || apiBaseUrl.trim() === '') {
      const isProduction = process.env.NODE_ENV === 'production'
      if (!isProduction) {
        return { id: 'dev-user', role: 'admin', email: 'dev@localhost' }
      }
      return null
    }
    
    if (token.startsWith('mock_access_token_') || token.startsWith('mock_')) {
      console.error('❌ SECURITY: Mock tokens are not allowed')
      return null
    }
    
    // Normalize API base URL:
    // - Some envs provide host-only, others include /api (use NEXT_PUBLIC_API_BASE_URL)
    // Backend auth profile lives under /api/auth/profile.
    const apiRoot = apiBaseUrl.replace(/\/$/, '')
    const apiWithApiPrefix = apiRoot.endsWith('/api') ? apiRoot : `${apiRoot}/api`

    // Use SINGLE endpoint only - /auth/profile
    const authEndpoint = `${apiWithApiPrefix}/auth/profile`

    const jwtPayload = decodeJWT(token)
    const rawTenant =
      jwtPayload && typeof jwtPayload === 'object'
        ? (jwtPayload as Record<string, unknown>).tenantId ||
          (jwtPayload as Record<string, unknown>).tenant_id ||
          (jwtPayload as Record<string, unknown>).organizationId ||
          (jwtPayload as Record<string, unknown>).companyId
        : null
    const tenantHeader =
      typeof rawTenant === 'string' && rawTenant.trim() ? rawTenant.trim() : ''
    
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 5000)
    
    try {
      const response = await fetch(authEndpoint, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
          'Accept': 'application/json',
          ...(tenantHeader ? { 'X-Tenant-Id': tenantHeader } : {}),
        },
        signal: controller.signal,
      })
      
      if (response.ok) {
        clearTimeout(timeoutId)
        const result = (await response.json()) as Record<string, unknown>
        const picked = pickUserFromProfileResponse(result)
        if (picked) return picked
        return (result.data || result.user || result) as Record<string, unknown> | null
      }
      
      clearTimeout(timeoutId)
      return null
    } catch (fetchError) {
      clearTimeout(timeoutId)
      const isProduction = process.env.NODE_ENV === 'production'
      if (!isProduction) {
        // Development: allow if token looks valid
        const parts = token.split('.')
        if (parts.length === 3 && token.length > 20) {
          console.warn('⚠️ Backend unavailable, allowing access in development')
          return { id: 'dev-user', role: 'admin', email: 'dev@localhost' }
        }
      }
      return null
    }
  } catch (error) {
    console.error('❌ JWT validation error:', error)
    return null
  }
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  
  // CRITICAL: Early return for static files and assets
  // This prevents middleware from running on files that don't need auth
  if (
    pathname.startsWith('/_next/') ||
    pathname.startsWith('/api/') ||
    pathname === '/favicon.ico' ||
    pathname === '/sw.js' ||
    pathname === '/manifest.json' ||
    pathname.match(/\.(png|jpg|jpeg|gif|svg|ico|webp|avif|woff|woff2|ttf|eot|css|js)$/i)
  ) {
    return NextResponse.next()
  }
  
  // Allow public routes
  if (publicRoutes.includes(pathname)) {
    return NextResponse.next()
  }
  
  // Get access token from cookie
  const accessToken = request.cookies.get('access_token')?.value
  
  // If no token, redirect to login
  if (!accessToken) {
    return NextResponse.redirect(new URL('/auth/login', request.url))
  }
  
  // Reject mock tokens
  if (accessToken.startsWith('mock_access_token_')) {
    console.error('❌ SECURITY: Mock tokens are not allowed')
    return NextResponse.redirect(new URL('/auth/login', request.url))
  }
  
  // Validate token with backend
  try {
    let user = (await validateJWTToken(accessToken)) as Record<string, unknown> | null
    if (user) {
      normalizeUserRoleField(user)
      if (user.role != null) {
        const roleStr = String(user.role).trim()
        if (isMongoObjectIdString(roleStr)) {
          const payload = decodeJWT(accessToken)
          const jwtRole =
            payload && typeof payload === 'object'
              ? (payload as Record<string, unknown>).role ||
                (payload as Record<string, unknown>).userRole ||
                (payload as Record<string, unknown>).user_role
              : undefined
          const mappedFromJwt = mapJwtRoleToAclRole(jwtRole)
          user.role = mappedFromJwt || 'employee'
          console.log(
            '[Middleware] Profile role is ObjectId; ACL from JWT:',
            user.role
          )
        } else {
          const mappedFromProfile = mapJwtRoleToAclRole(user.role)
          if (mappedFromProfile) user.role = mappedFromProfile
        }
      }
    }
    
    // If backend /auth/profile failed, build user from JWT. Map role only to known roleRoutes keys
    // so login redirect (e.g. /tenant-admin for admin) matches ACL; unknown JWT roles → employee.
    if (!user) {
      const payload = decodeJWT(accessToken)
      if (payload && typeof payload === 'object' && (payload.userId || payload.sub || payload.email)) {
        const mapped = mapJwtRoleToAclRole(
          payload.role || payload.userRole || payload.user_role
        )
        const role = mapped || 'employee'
        user = {
          id: payload.userId || payload.sub || payload.user_id,
          email: payload.email || payload.emailOrEmployeeId,
          role,
        }
        console.log(
          '🔍 [Middleware] Profile unavailable — ACL role from JWT (mapped):',
          role,
          mapped ? '' : '(unmapped → employee)'
        )
      }
    }
    
    if (!user) {
      // Token validation failed - redirect to login
      return NextResponse.redirect(new URL('/auth/login', request.url))
    }
    
    // First-login: agar backend ne JWT payload mein mustChangePassword diya ho (profile response mein na ho)
    const payload = decodeJWT(accessToken)
    if (payload && typeof payload === 'object') {
      const jwtMustChange = !!(
        payload.mustChangePassword ||
        payload.force_change_password ||
        payload.force_change_on_first_login ||
        payload.passwordTemporary ||
        payload.password_temporary ||
        payload.isFirstLogin
      )
      if (jwtMustChange) {
        (user as Record<string, unknown>).mustChangePassword = true;
        (user as Record<string, unknown>).passwordTemporary = true
      }
      // CRITICAL: If backend /auth/profile didn't return role (or returned 403), use role from JWT so employee doesn't get "Access denied"
      const jwtRole = payload.role || payload.userRole || payload.user_role
      if ((!user.role || String(user.role).trim() === '') && jwtRole) {
        user.role = typeof jwtRole === 'string' ? jwtRole : String(jwtRole)
        console.log('🔍 [Middleware] Role from JWT (profile missing role):', user.role)
      }
    }
    // Fallback: unknown/missing role → treat as employee so user gets dashboard access instead of access-denied
    if (!user.role || String(user.role).trim() === '') {
      user.role = 'employee'
      console.log('🔍 [Middleware] No role from profile/JWT, defaulting to employee')
    }
    
    // Normalize user role
    if (user.role === 'module-owner' || user.role === 'module_owner' || user.role === 'ModuleOwner' || user.role === 'MOC') {
      user.role = 'moc'
    }
    
    // First login: sab roles (employee, admin, etc.) ko change-password pe bhejo agar backend ne flag diya
    const mustChangePassword = !!(
      (user as Record<string, unknown>).force_change_on_first_login ||
      (user as Record<string, unknown>).forceChange ||
      (user as Record<string, unknown>).mustChangePassword ||
      (user as Record<string, unknown>).force_change ||
      (user as Record<string, unknown>).force_change_password ||
      (user as Record<string, unknown>).passwordTemporary ||
      (user as Record<string, unknown>).password_temporary ||
      ((user as Record<string, unknown>).isFirstLogin === true)
    )
    
    const changePasswordPaths = ['/auth/change-password', '/auth/login', '/auth/logout']
    if (mustChangePassword) {
      const isOnChangePasswordPath = changePasswordPaths.some(p => pathname === p || pathname.startsWith(p + '/'))
      const isApiChangePassword = pathname.startsWith('/api/auth/change-password')
      if (!isOnChangePasswordPath && !isApiChangePassword) {
        const redirectUrl = new URL('/auth/change-password', request.url)
        redirectUrl.searchParams.set('returnUrl', request.url)
        return NextResponse.redirect(redirectUrl)
      }
    }
    
    // Check role-based access
    // Normalize role name to handle different formats (super-admin, superadmin, SUPER_ADMIN, etc.)
    const userRec = user as Record<string, unknown>
    const roleRaw = String(userRec.role ?? '')
    let normalizedRole = roleRaw.toLowerCase().replace(/[_\s]/g, '-') || ''
    let allowedRoutes =
      roleRoutes[normalizedRole as keyof typeof roleRoutes] ||
      roleRoutes[roleRaw as keyof typeof roleRoutes] ||
      []

    // If profile returned a role not in our map (e.g. "user", "staff"), use JWT role and map to employee
    if (allowedRoutes.length === 0 && payload && typeof payload === 'object') {
      const jwtRole = (payload.role || payload.userRole || payload.user_role || '').toString().toLowerCase()
      const employeeLike = /^employee|user|staff|emp|member$/i.test(jwtRole || '') || !jwtRole
      if (employeeLike) {
        user.role = 'employee'
        normalizedRole = 'employee'
        allowedRoutes = roleRoutes.employee || []
        console.log('🔍 [Middleware] Mapped unknown/JWT role to employee for dashboard access')
      }
    }

    const roleEffective = String(userRec.role ?? '')

    if (allowedRoutes.length === 0) {
      console.warn(`❌ No routes defined for role: "${roleEffective}" (normalized: "${normalizedRole}")`)
      console.warn(`Available roles:`, Object.keys(roleRoutes))
      return NextResponse.redirect(new URL('/access-denied', request.url))
    }
    
    console.log(`🔍 [Middleware] User role: "${roleEffective}" → Normalized: "${normalizedRole}"`)
    
    console.log(`✅ [Middleware] Role "${normalizedRole}" has ${allowedRoutes.length} allowed routes`)
    
    // Check if user has access to the requested route
    const hasAccess = allowedRoutes.some(route => {
      if (pathname === route) return true
      if (pathname.startsWith(route + '/')) return true
      if (route === '/employee-dashboard' && pathname === '/employee-dashboard') return true
      return false
    })
    
    // Microfrontend base routes (more permissive)
    const microfrontendRoutes = ['/crm', '/hrms', '/hr', '/financial', '/inventory', '/sales', '/admin', '/payroll', '/attendance', '/leaves']
    const isMicrofrontendRoute = microfrontendRoutes.some(baseRoute => pathname.startsWith(baseRoute))
    
    if (!hasAccess && isMicrofrontendRoute) {
      const hasMicrofrontendAccess = allowedRoutes.some(route => 
        microfrontendRoutes.some(mfRoute => route.startsWith(mfRoute))
      )
      if (hasMicrofrontendAccess) {
        const response = NextResponse.next()
        response.headers.set('x-user-role', String(userRec.role ?? ''))
        return response
      }
    }
    
    if (!hasAccess) {
      console.warn(`Access denied for role ${roleEffective} to path ${pathname}`)
      return NextResponse.redirect(new URL('/access-denied', request.url))
    }
    
    // Add user info to headers
    const response = NextResponse.next()
    response.headers.set('x-user-id', String(userRec.id ?? ''))
    response.headers.set('x-user-role', String(userRec.role ?? ''))
    response.headers.set('x-user-email', String(userRec.email ?? ''))
    
    return response
  } catch (error) {
    // NEVER throw - always redirect on error
    console.error('❌ Middleware error:', error)
    return NextResponse.redirect(new URL('/auth/login', request.url))
  }
}

export const config = {
  matcher: [
    /*
     * Match all request paths except the ones excluded in middleware function
     * The middleware function handles exclusions for static files, API routes, etc.
     */
    '/:path*',
  ],
}
