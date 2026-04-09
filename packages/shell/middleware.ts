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
  if (typeof raw === 'number' && Number.isFinite(raw)) {
    if (raw >= 7) return 'superadmin'
    if (raw === 6) return 'tenant-admin'
  }
  const r = String(raw).toLowerCase().replace(/[_\s]/g, '-').trim()
  if (!r) return null
  if (/^\d+$/.test(r)) {
    const n = parseInt(r, 10)
    if (n >= 7) return 'superadmin'
    if (n === 6) return 'tenant-admin'
  }
  // Spring Security / OAuth: ROLE_TENANT_ADMIN → role-tenant-admin → tenant-admin
  if (r.startsWith('role-') && r.length > 5) {
    const rest = r.slice(5)
    const nested = mapJwtRoleToAclRole(rest)
    if (nested) return nested
  }
  if (r === 'module-owner' || r === 'module_owner' || r === 'moc' || r === 'moduleowner') return 'moc'
  if (r === 'superadmin' || r === 'super_admin') return 'superadmin'
  if (r === 'tenantadmin' || r === 'tenant_admin') return 'tenant-admin'
  if (r === 'hr' || r.startsWith('hr-')) return 'hr'
  // Backend variants / display names (align with shell login + JWT issuers)
  if (r === 'administrator' || r === 'sysadmin' || r === 'system-admin' || r === 'system_admin') return 'admin'
  if (r.includes('tenant') && r.includes('admin')) return 'tenant-admin'
  if ((r.includes('super') && r.includes('admin')) || r === 'platform-admin' || r === 'platform_admin') {
    return 'superadmin'
  }
  if (r === 'org-admin' || r === 'orgadmin' || r === 'organization-admin') return 'tenant-admin'
  if (r in roleRoutes) return r as RoleRoutesKey
  return null
}

/** JWT may put the role in role, roles[], authorities[], or nested objects — collect candidates. */
function pickRoleFromJwtPayload(payload: Record<string, unknown> | null | undefined): unknown {
  if (!payload || typeof payload !== 'object') return undefined
  const realm = payload.realm_access
  if (realm && typeof realm === 'object' && !Array.isArray(realm)) {
    const rr = (realm as Record<string, unknown>).roles
    if (Array.isArray(rr) && rr.length > 0 && typeof rr[0] === 'string' && rr[0].trim()) {
      return rr[0]
    }
  }
  const direct =
    payload.role ??
    payload.userRole ??
    payload.user_role ??
    payload.roleName ??
    payload.role_name
  if (direct != null && String(direct).trim() !== '') {
    if (typeof direct === 'object' && direct !== null && !Array.isArray(direct)) {
      const o = direct as Record<string, unknown>
      const nested = o.name ?? o.role ?? o.slug ?? o.key
      if (nested != null) return nested
      return undefined
    }
    return direct
  }
  const roles = payload.roles
  if (Array.isArray(roles) && roles.length > 0) {
    for (const item of roles) {
      if (typeof item === 'string' && item.trim()) return item
      if (typeof item === 'object' && item !== null) {
        const o = item as Record<string, unknown>
        const v = o.name ?? o.role ?? o.authority ?? o.slug
        if (v != null) return v
      }
    }
  }
  const authorities = payload.authorities
  if (Array.isArray(authorities) && authorities.length > 0) {
    return authorities[0]
  }
  return undefined
}

/** Try every JWT role candidate until one maps to a known ACL key (for ObjectId profile role, roles[], etc.). */
function mapJwtRoleToAclRoleFromPayload(
  payload: Record<string, unknown> | null | undefined
): RoleRoutesKey | null {
  if (!payload || typeof payload !== 'object') return null
  const candidates: unknown[] = []
  const first = pickRoleFromJwtPayload(payload)
  if (first != null) candidates.push(first)
  const rl = payload.roleLevel ?? payload.role_level ?? payload.hierarchyLevel
  if (rl != null) candidates.push(rl)
  const roles = payload.roles
  if (Array.isArray(roles)) {
    for (const item of roles) {
      if (typeof item === 'string') candidates.push(item)
      else if (typeof item === 'object' && item !== null) {
        const o = item as Record<string, unknown>
        const v = o.name ?? o.role ?? o.authority ?? o.slug
        if (v != null) candidates.push(v)
      }
    }
  }
  const authorities = payload.authorities
  if (Array.isArray(authorities)) {
    for (const a of authorities) candidates.push(a)
  }
  for (const c of candidates) {
    const m = mapJwtRoleToAclRole(c)
    if (m) return m
  }
  return null
}

/** Suggested home path for access-denied "Go to Dashboard" (matches login redirect conventions). */
function defaultHomeForAclRole(aclRole: string): string {
  const r = aclRole.toLowerCase().replace(/[_\s]/g, '-').trim()
  if (r === 'superadmin' || r === 'super-admin') return '/super-admin'
  if (r === 'admin' || r === 'tenant-admin' || r === 'moc' || r === 'module-owner') {
    return '/tenant-admin'
  }
  return '/dashboard'
}

function redirectToAccessDenied(request: NextRequest, aclRoleHint: string): NextResponse {
  const home = defaultHomeForAclRole(aclRoleHint)
  const url = new URL('/access-denied', request.url)
  url.searchParams.set('home', home)
  return NextResponse.redirect(url)
}

/** Profile API sometimes returns role as a populated ref id (24-char hex) instead of slug. */
function isMongoObjectIdString(s: string): boolean {
  return /^[a-f0-9]{24}$/i.test(s.trim())
}

/** UUID or Mongo id — not a slug; must resolve role from JWT instead. */
function looksLikeOpaqueRoleId(s: string): boolean {
  const t = s.trim()
  if (isMongoObjectIdString(t)) return true
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(t)
}

/** Normalize profile user.role (string | {name} | string[] | roles[] | roleName…). */
function normalizeUserRoleField(user: Record<string, unknown> | null | undefined): void {
  if (!user) return
  const roleVal = user.role
  const missingOrEmpty =
    roleVal == null || (typeof roleVal === 'string' && roleVal.trim() === '')

  if (missingOrEmpty) {
    const rolesArr = user.roles
    if (Array.isArray(rolesArr) && rolesArr.length > 0) {
      const first = rolesArr[0]
      if (typeof first === 'string' && first.trim()) {
        user.role = first
        return
      }
      if (typeof first === 'object' && first !== null) {
        const o = first as Record<string, unknown>
        const v = o.name ?? o.role ?? o.slug ?? o.key ?? o.id
        if (v != null) {
          user.role = String(v)
          return
        }
      }
    }
    const rn = user.roleName ?? user.primaryRole ?? user.userRole
    if (rn != null) {
      if (typeof rn === 'string' && rn.trim()) {
        user.role = rn
        return
      }
      if (typeof rn === 'object' && rn !== null) {
        const o = rn as Record<string, unknown>
        const v = o.name ?? o.role ?? o.slug
        if (v != null) {
          user.role = String(v)
          return
        }
      }
    }
    return
  }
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

/** Backend/JWT variants: enough to treat token as authenticated when /auth/profile fails. */
function jwtPayloadHasUserIdentity(p: Record<string, unknown>): boolean {
  const keys = [
    'sub',
    'userId',
    'user_id',
    'uid',
    'email',
    'preferred_username',
    'unique_name',
    'emailOrEmployeeId',
    'employeeId',
    'employee_id',
  ]
  for (const k of keys) {
    const v = p[k]
    if (v != null && String(v).trim() !== '') return true
  }
  return false
}

function pickIdFromJwtPayload(p: Record<string, unknown>): string {
  const raw =
    p.userId ??
    p.user_id ??
    p.sub ??
    p.uid ??
    p.id ??
    p.employeeId ??
    p.employee_id
  return raw != null && String(raw).trim() !== '' ? String(raw) : 'unknown'
}

function pickEmailFromJwtPayload(p: Record<string, unknown>): string {
  const raw =
    p.email ?? p.emailOrEmployeeId ?? p.preferred_username ?? p.unique_name ?? p.upn
  return raw != null ? String(raw) : ''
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

    // Align with packages/shell/app/api/auth/me — backends differ on /auth/profile vs /auth/me vs /v1/...
    const authProfileEndpoints = [
      `${apiWithApiPrefix}/auth/profile`,
      `${apiWithApiPrefix}/auth/me`,
      ...(apiRoot.endsWith('/api')
        ? [`${apiRoot}/v1/auth/profile`, `${apiRoot}/v1/auth/me`]
        : [`${apiRoot}/api/v1/auth/profile`, `${apiRoot}/api/v1/auth/me`]),
    ]
    const seen = new Set<string>()
    const uniqueAuthUrls = authProfileEndpoints.filter((u) => {
      if (seen.has(u)) return false
      seen.add(u)
      return true
    })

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

    const isProduction = process.env.NODE_ENV === 'production'

    for (const authEndpoint of uniqueAuthUrls) {
      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), 5000)
      try {
        const response = await fetch(authEndpoint, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
            Accept: 'application/json',
            ...(tenantHeader ? { 'X-Tenant-Id': tenantHeader } : {}),
          },
          signal: controller.signal,
        })

        clearTimeout(timeoutId)

        if (response.ok) {
          const result = (await response.json()) as Record<string, unknown>
          const picked = pickUserFromProfileResponse(result)
          if (picked) return picked
          return (result.data || result.user || result) as Record<string, unknown> | null
        }
      } catch {
        clearTimeout(timeoutId)
        continue
      }
    }

    if (!isProduction) {
      const parts = token.split('.')
      if (parts.length === 3 && token.length > 20) {
        console.warn('⚠️ [Middleware] All profile endpoints failed — dev fallback user')
        return { id: 'dev-user', role: 'admin', email: 'dev@localhost' }
      }
    }
    return null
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
      if (user.role == null || String(user.role).trim() === '') {
        const lv = user.roleLevel ?? user.role_level ?? user.hierarchyLevel
        if (lv != null && Number.isFinite(Number(lv))) {
          user.role = Number(lv)
        }
      }
      if (user.role != null) {
        const roleStr = String(user.role).trim()
        if (isMongoObjectIdString(roleStr) || looksLikeOpaqueRoleId(roleStr)) {
          const decoded = decodeJWT(accessToken)
          const payload =
            decoded && typeof decoded === 'object' ? (decoded as Record<string, unknown>) : null
          const mappedFromJwt = payload ? mapJwtRoleToAclRoleFromPayload(payload) : null
          user.role = mappedFromJwt || 'employee'
          console.log(
            '[Middleware] Profile role is ObjectId; ACL from JWT:',
            user.role
          )
        } else {
          const mappedFromProfile = mapJwtRoleToAclRole(user.role)
          if (mappedFromProfile) {
            user.role = mappedFromProfile
          } else {
            // Raw slug still not in map — try once more after normalizing (backend-specific strings)
            const again = mapJwtRoleToAclRole(
              String(user.role).toLowerCase().replace(/[_\s]+/g, '-').trim()
            )
            if (again) user.role = again
          }
        }
      }
    }
    
    // If backend /auth/profile failed, build user from JWT. Map role only to known roleRoutes keys
    // so login redirect (e.g. /tenant-admin for admin) matches ACL; unknown JWT roles → employee.
    if (!user) {
      const payload = decodeJWT(accessToken)
      if (payload && typeof payload === 'object' && jwtPayloadHasUserIdentity(payload as Record<string, unknown>)) {
        const p = payload as Record<string, unknown>
        const mapped = mapJwtRoleToAclRoleFromPayload(p)
        const role = mapped || 'employee'
        user = {
          id: pickIdFromJwtPayload(p),
          email: pickEmailFromJwtPayload(p),
          role,
        }
        console.log(
          '🔍 [Middleware] Profile unavailable — user from JWT claims; ACL role (mapped):',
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
      // CRITICAL: If backend /auth/profile didn't return role (or returned 403), use JWT roles[] / ROLE_* / etc.
      if (!user.role || String(user.role).trim() === '') {
        const mappedFromJwtInject = mapJwtRoleToAclRoleFromPayload(payload as Record<string, unknown>)
        if (mappedFromJwtInject) {
          user.role = mappedFromJwtInject
          console.log('🔍 [Middleware] Role from JWT (profile missing role):', user.role)
        }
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

    // Single pass: coerce any remaining raw profile/JWT role to a roleRoutes key (e.g. tenantadmin → tenant-admin)
    {
      const acl = mapJwtRoleToAclRole(user.role)
      if (acl) user.role = acl
    }

    // /auth/profile often returns a display label or wrong slug; JWT is the auth source of truth. If profile
    // collapsed to "employee" but the token maps to an admin/super role, use the JWT ACL (fixes /tenant-admin).
    if (payload && typeof payload === 'object') {
      const jwtAcl = mapJwtRoleToAclRoleFromPayload(payload as Record<string, unknown>)
      if (jwtAcl && jwtAcl !== 'employee') {
        const profileAcl = mapJwtRoleToAclRole(user.role)
        if (profileAcl === null || profileAcl === 'employee') {
          user.role = jwtAcl
          console.log('[Middleware] Using JWT ACL over weak/missing profile role:', jwtAcl)
        }
      }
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

    // If profile returned a role not in our map (e.g. "user", "staff"), use JWT roles[] / authorities / ROLE_*
    if (allowedRoutes.length === 0 && payload && typeof payload === 'object') {
      const jwtMapped = mapJwtRoleToAclRoleFromPayload(payload as Record<string, unknown>)
      if (jwtMapped) {
        user.role = jwtMapped
        userRec.role = jwtMapped
        normalizedRole = jwtMapped
        allowedRoutes = roleRoutes[jwtMapped as keyof typeof roleRoutes] || []
        console.log('🔍 [Middleware] Profile role unknown — using JWT-mapped ACL role:', jwtMapped)
      } else {
        const jwtRoleRaw = pickRoleFromJwtPayload(payload as Record<string, unknown>)
        const jwtRole = (jwtRoleRaw ?? '').toString().toLowerCase()
        const employeeLike = /^employee|user|staff|emp|member$/i.test(jwtRole || '') || !jwtRole
        if (employeeLike) {
          user.role = 'employee'
          userRec.role = 'employee'
          normalizedRole = 'employee'
          allowedRoutes = roleRoutes.employee || []
          console.log('🔍 [Middleware] Mapped unknown/JWT role to employee for dashboard access')
        }
      }
    }

    const roleEffective = String(userRec.role ?? '')

    if (allowedRoutes.length === 0) {
      console.warn(`❌ No routes defined for role: "${roleEffective}" (normalized: "${normalizedRole}")`)
      console.warn(`Available roles:`, Object.keys(roleRoutes))
      return redirectToAccessDenied(request, roleEffective)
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
      return redirectToAccessDenied(request, roleEffective)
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
