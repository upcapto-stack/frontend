import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Helper to decode JWT token (basic decode without verification)
// Works in both Node.js and Edge runtime
function decodeJWT(token: string): any {
  try {
    const parts = token.split('.')
    if (parts.length !== 3) return null
    const payload = parts[1]
    
    // Buffer is available in Node.js runtime (Next.js middleware runs on Node.js)
    // For Edge runtime compatibility, we use a simple base64 decode
    let decoded: string
    try {
      // Try Buffer first (Node.js runtime)
      if (typeof Buffer !== 'undefined') {
        decoded = Buffer.from(payload, 'base64').toString('utf-8')
      } else {
        // Fallback for Edge runtime (shouldn't happen in Next.js middleware, but just in case)
        // Simple base64 decode without padding issues
        const base64 = payload.replace(/-/g, '+').replace(/_/g, '/')
        decoded = decodeURIComponent(
          atob(base64)
            .split('')
            .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
            .join('')
        )
      }
    } catch (decodeError) {
      // If decoding fails, return null
      console.warn('⚠️ JWT decode error:', decodeError)
      return null
    }
    
    return JSON.parse(decoded)
  } catch (parseError) {
    // If JSON parse fails, return null
    console.warn('⚠️ JWT parse error:', parseError)
    return null
  }
}

// Define role-based route access
const roleRoutes = {
  'super-admin': [
    '/super-admin',
    '/admin/super-admin',
    '/admin',
    '/admin/companies',
    '/admin/permissions',
    '/admin/settings',
    '/admin/activities',
    '/admin/analytics',
    '/analytics',
    '/dashboard',
    '/tenant-admin',
    '/hr',
    '/hr/employees',
    '/hr/departments',
    '/financial',
    '/financial/reports',
    '/financial/dashboard',
    '/inventory',
    '/inventory/overview',
    '/inventory/dashboard',
    '/sales',
    '/sales/dashboard',
    '/crm',
    '/crm/dashboard',
    '/crm/customers',
    '/customers',
    '/crm/loyalty',
    '/crm/wallet',
    '/crm/family',
    '/crm/campaigns',
    '/crm/appointments',
    '/medical',
    '/medical/doctors',
    '/medical/patients',
    '/optical',
    '/optical/rx-capture',
    '/optical/lens-wizard',
    '/optical/lims',
    '/prescriptions',
    '/sales/prescriptions',
    '/qsr',
    '/qsr/table-service',
    '/qsr/kitchen-display',
    '/qsr/combos',
    '/grocery',
    '/grocery/batch-expiry',
    '/grocery/weighted-items',
    '/catalog',
    '/catalog/products',
    '/procurement',
    '/procurement/purchase-orders',
    '/notifications',
    '/notifications/history',
    '/notifications/templates',
    '/notifications/scheduling',
    '/notifications/settings',
    '/notifications/analytics',
    '/monitoring',
    '/monitoring/dashboard',
    '/monitoring/applications',
    '/monitoring/database',
    '/monitoring/infrastructure',
    '/monitoring/logs',
    '/monitoring/metrics',
    '/monitoring/performance',
    '/monitoring/alerts',
    '/monitoring/reports',
    '/monitoring/settings',
    '/storefront',
    '/storefront/products',
    '/storefront/cart',
    '/attendance',
    '/documents',
    '/settings'
  ],
  'admin': [
    '/tenant-admin',
    '/dashboard',
    '/admin',
    '/admin/permissions',
    '/admin/companies',
    '/admin/settings',
    '/admin/activities',
    '/admin/analytics',
    '/analytics',
    '/tenant-admin',
    '/hr',
    '/hr/employees',
    '/hr/departments',
    '/financial',
    '/financial/reports',
    '/financial/dashboard',
    '/inventory',
    '/inventory/overview',
    '/inventory/dashboard',
    '/sales',
    '/sales/dashboard',
    '/crm',
    '/crm/dashboard',
    '/crm/customers',
    '/customers',
    '/crm/loyalty',
    '/crm/wallet',
    '/crm/family',
    '/crm/campaigns',
    '/crm/appointments',
    '/medical',
    '/medical/doctors',
    '/medical/patients',
    '/optical',
    '/optical/rx-capture',
    '/optical/lens-wizard',
    '/optical/lims',
    '/prescriptions',
    '/sales/prescriptions',
    '/qsr',
    '/qsr/table-service',
    '/qsr/kitchen-display',
    '/qsr/combos',
    '/grocery',
    '/grocery/batch-expiry',
    '/grocery/weighted-items',
    '/catalog',
    '/catalog/products',
    '/procurement',
    '/procurement/purchase-orders',
    '/notifications',
    '/notifications/history',
    '/notifications/templates',
    '/notifications/scheduling',
    '/notifications/settings',
    '/notifications/analytics',
    '/monitoring',
    '/monitoring/dashboard',
    '/monitoring/applications',
    '/monitoring/database',
    '/monitoring/infrastructure',
    '/monitoring/logs',
    '/monitoring/metrics',
    '/monitoring/performance',
    '/monitoring/alerts',
    '/monitoring/reports',
    '/monitoring/settings',
    '/storefront',
    '/storefront/products',
    '/storefront/cart',
    '/attendance',
    '/documents',
    '/settings'
  ],
  'tenant-admin': [
    '/tenant-admin',
    '/dashboard',
    '/admin',
    '/admin/permissions',
    '/admin/companies',
    '/admin/settings',
    '/admin/activities',
    '/admin/analytics',
    '/analytics',
    '/tenant-admin',
    // HRMS Routes - All HR microservice routes
    '/hr',
    '/hr/employees',
    '/hr/departments',
    '/hr/dashboard',
    '/hr/org-chart',
    '/hr/time-tracking',
    '/hr/payroll',
    '/hr/recruitment',
    '/hr/training',
    '/hr/benefits',
    '/hr/onboarding',
    '/hr/attendance',
    '/hr/performance',
    '/hr/compliance',
    '/hr/reports',
    '/hr/stores',
    '/hr/transfers',
    '/hr/succession',
    '/hr/documents',
    '/hr/manager-self-service',
    '/hr/employee-self-service',
    '/employees',
    '/employees/onboarding',
    '/attendance',
    '/attendance/list',
    '/attendance/reports',
    '/attendance/settings',
    '/leaves',
    '/leaves/dashboard',
    '/leaves/calendar',
    '/leaves/applications',
    '/payroll',
    '/payroll/salaries',
    '/payroll/payslips',
    '/payroll/process',
    '/payroll/reports',
    '/payroll/employees',
    '/payroll/analytics',
    '/payroll/approvals',
    '/payroll/settings',
    '/performance',
    '/performance/admin',
    '/performance/hr',
    '/performance/reviews',
    '/performance/goals',
    '/recruitment',
    '/recruitment/jobs',
    '/recruitment/applications',
    '/recruitment/interviews',
    '/training',
    '/training/programs',
    '/training/progress',
    '/training/reports',
    '/benefits',
    '/benefits/list',
    '/compliance',
    '/compliance/policies',
    '/compliance/reports',
    '/stores',
    '/transfers',
    '/roster',
    '/fnf',
    '/incentive',
    '/statutory',
    '/letters',
    '/audit',
    '/reports',
    '/settings',
    // Financial Routes
    '/financial',
    '/financial/reports',
    '/financial/dashboard',
    // Inventory Routes
    '/inventory',
    '/inventory/overview',
    '/inventory/dashboard',
    // Sales Routes
    '/sales',
    '/sales/dashboard',
    // CRM Routes
    '/crm',
    '/crm/dashboard',
    '/crm/customers',
    '/customers',
    '/crm/loyalty',
    '/crm/wallet',
    '/crm/family',
    '/crm/campaigns',
    '/crm/appointments',
    // Medical & Optical
    '/medical',
    '/medical/doctors',
    '/medical/patients',
    '/optical',
    '/optical/rx-capture',
    '/optical/lens-wizard',
    '/optical/lims',
    '/prescriptions',
    '/sales/prescriptions',
    // Other Modules
    '/qsr',
    '/qsr/table-service',
    '/qsr/kitchen-display',
    '/qsr/combos',
    '/grocery',
    '/grocery/batch-expiry',
    '/grocery/weighted-items',
    '/catalog',
    '/catalog/products',
    '/procurement',
    '/procurement/purchase-orders',
    '/notifications',
    '/notifications/history',
    '/notifications/templates',
    '/notifications/scheduling',
    '/notifications/settings',
    '/notifications/analytics',
    '/monitoring',
    '/monitoring/dashboard',
    '/monitoring/applications',
    '/monitoring/database',
    '/monitoring/infrastructure',
    '/monitoring/logs',
    '/monitoring/metrics',
    '/monitoring/performance',
    '/monitoring/alerts',
    '/monitoring/reports',
    '/monitoring/settings',
    '/storefront',
    '/storefront/products',
    '/storefront/cart',
    '/documents'
  ],
  'moc': [
    '/tenant-admin',
    '/dashboard',
    '/admin',
    '/admin/permissions',
    '/admin/companies',
    '/admin/settings',
    '/admin/activities',
    '/admin/analytics',
    '/analytics',
    '/tenant-admin',
    // HRMS Routes - All HR microservice routes (same as tenant-admin)
    '/hr',
    '/hr/employees',
    '/hr/departments',
    '/hr/dashboard',
    '/hr/org-chart',
    '/hr/time-tracking',
    '/hr/payroll',
    '/hr/recruitment',
    '/hr/training',
    '/hr/benefits',
    '/hr/onboarding',
    '/hr/attendance',
    '/hr/performance',
    '/hr/compliance',
    '/hr/reports',
    '/hr/stores',
    '/hr/transfers',
    '/hr/succession',
    '/hr/documents',
    '/hr/manager-self-service',
    '/hr/employee-self-service',
    '/employees',
    '/employees/onboarding',
    '/attendance',
    '/attendance/list',
    '/attendance/reports',
    '/attendance/settings',
    '/leaves',
    '/leaves/dashboard',
    '/leaves/calendar',
    '/leaves/applications',
    '/payroll',
    '/payroll/salaries',
    '/payroll/payslips',
    '/payroll/process',
    '/payroll/reports',
    '/payroll/employees',
    '/payroll/analytics',
    '/payroll/approvals',
    '/payroll/settings',
    '/performance',
    '/performance/admin',
    '/performance/hr',
    '/performance/reviews',
    '/performance/goals',
    '/recruitment',
    '/recruitment/jobs',
    '/recruitment/applications',
    '/recruitment/interviews',
    '/training',
    '/training/programs',
    '/training/progress',
    '/training/reports',
    '/benefits',
    '/benefits/list',
    '/compliance',
    '/compliance/policies',
    '/compliance/reports',
    '/stores',
    '/transfers',
    '/roster',
    '/fnf',
    '/incentive',
    '/statutory',
    '/letters',
    '/audit',
    '/reports',
    '/settings',
    '/financial',
    '/financial/reports',
    '/financial/dashboard',
    '/inventory',
    '/inventory/overview',
    '/inventory/dashboard',
    '/sales',
    '/sales/dashboard',
    '/crm',
    '/crm/dashboard',
    '/crm/customers',
    '/customers',
    '/crm/loyalty',
    '/crm/wallet',
    '/crm/family',
    '/crm/campaigns',
    '/crm/appointments',
    '/medical',
    '/medical/doctors',
    '/medical/patients',
    '/optical',
    '/optical/rx-capture',
    '/optical/lens-wizard',
    '/optical/lims',
    '/prescriptions',
    '/sales/prescriptions',
    '/qsr',
    '/qsr/table-service',
    '/qsr/kitchen-display',
    '/qsr/combos',
    '/grocery',
    '/grocery/batch-expiry',
    '/grocery/weighted-items',
    '/catalog',
    '/catalog/products',
    '/procurement',
    '/procurement/purchase-orders',
    '/notifications',
    '/notifications/history',
    '/notifications/templates',
    '/notifications/scheduling',
    '/notifications/settings',
    '/notifications/analytics',
    '/monitoring',
    '/monitoring/dashboard',
    '/monitoring/applications',
    '/monitoring/database',
    '/monitoring/infrastructure',
    '/monitoring/logs',
    '/monitoring/metrics',
    '/monitoring/performance',
    '/monitoring/alerts',
    '/monitoring/reports',
    '/monitoring/settings',
    '/storefront',
    '/storefront/products',
    '/storefront/cart',
    '/attendance',
    '/documents',
    '/settings'
  ],
  'module-owner': [
    '/tenant-admin',
    '/dashboard',
    '/admin',
    '/admin/permissions',
    '/admin/companies',
    '/admin/settings',
    '/admin/activities',
    '/admin/analytics',
    '/analytics',
    '/tenant-admin',
    '/hr',
    '/hr/employees',
    '/hr/departments',
    '/financial',
    '/financial/reports',
    '/financial/dashboard',
    '/inventory',
    '/inventory/overview',
    '/inventory/dashboard',
    '/sales',
    '/sales/dashboard',
    '/crm',
    '/crm/dashboard',
    '/crm/customers',
    '/customers',
    '/crm/loyalty',
    '/crm/wallet',
    '/crm/family',
    '/crm/campaigns',
    '/crm/appointments',
    '/medical',
    '/medical/doctors',
    '/medical/patients',
    '/optical',
    '/optical/rx-capture',
    '/optical/lens-wizard',
    '/optical/lims',
    '/prescriptions',
    '/sales/prescriptions',
    '/qsr',
    '/qsr/table-service',
    '/qsr/kitchen-display',
    '/qsr/combos',
    '/grocery',
    '/grocery/batch-expiry',
    '/grocery/weighted-items',
    '/catalog',
    '/catalog/products',
    '/procurement',
    '/procurement/purchase-orders',
    '/notifications',
    '/notifications/history',
    '/notifications/templates',
    '/notifications/scheduling',
    '/notifications/settings',
    '/notifications/analytics',
    '/monitoring',
    '/monitoring/dashboard',
    '/monitoring/applications',
    '/monitoring/database',
    '/monitoring/infrastructure',
    '/monitoring/logs',
    '/monitoring/metrics',
    '/monitoring/performance',
    '/monitoring/alerts',
    '/monitoring/reports',
    '/monitoring/settings',
    '/storefront',
    '/storefront/products',
    '/storefront/cart',
    '/attendance',
    '/documents',
    '/settings'
  ],
  'hr': [
    '/dashboard',
    '/hr',
    '/notifications',
    '/documents',
    '/profile'
  ],
  'manager': [
    '/dashboard',
    '/sales',
    '/inventory',
    '/notifications',
    '/profile'
  ],
  'employee': [
    '/employee',
    '/employee/dashboard',
    '/employee-dashboard',
    '/employee/attendance',
    '/employee/leave',
    '/employee/profile',
    '/dashboard',
    '/profile',
    '/notifications',
    '/attendance',
    '/leaves',
    '/training',
    '/performance',
    '/payroll',
    '/expenses',
    '/documents',
    '/settings'
  ]
}

// Public routes that don't require authentication
const publicRoutes = [
  '/',
  '/auth/login',
  '/auth/register',
  '/auth/forgot-password',
  '/auth/reset-password',
  '/login',
  '/register',
  '/forgot-password',
  '/reset-password',
  '/test-login',
  '/access-denied',
  '/api/health',
  '/manifest.json'
]

// JWT token validation function
async function validateJWTToken(token: string): Promise<any> {
  try {
    const isProduction = process.env.NEXT_PUBLIC_APP_ENV === 'production'
    const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL
    if (!apiBaseUrl || apiBaseUrl === '') {
      console.warn('⚠️  NEXT_PUBLIC_API_BASE_URL is not set. Skipping token validation.')
      // In development, return a mock user to allow access
      // In production, return null to deny access
      if (!isProduction) {
        return { id: 'dev-user', role: 'admin', email: 'dev@localhost' }
      }
      return null // Skip validation if API URL is not configured
    }
    
    if (isProduction) {
      // Production mode - validate with backend
      // NEVER allow mock tokens - production ready
      if (token.startsWith('mock_access_token_')) {
        console.error('❌ SECURITY: Mock tokens are not allowed')
        return null // Reject mock tokens
      }
      
      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), 5000) // 5 second timeout
      
      // Try multiple endpoints - backend uses /auth/profile, not /auth/verify-token
      const possibleEndpoints = [
        `${apiBaseUrl}/auth/profile`,
        `${apiBaseUrl}/auth/me`,
        `${apiBaseUrl}/auth/verify-token`, // Fallback if it exists
      ]
      
      let response: Response | null = null
      let lastError: Error | null = null
      
      for (const endpoint of possibleEndpoints) {
        try {
          response = await fetch(endpoint, {
            method: 'GET', // Profile endpoints use GET
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`,
              'Accept': 'application/json',
            },
            signal: controller.signal,
          })
          
          if (response.ok) {
            clearTimeout(timeoutId)
            const result = await response.json()
            // Handle different response formats: { data: {...} } or direct {...}
            const user = result.data || result.user || result
            return user
          }
        } catch (error) {
          lastError = error as Error
          continue
        }
      }
      
      clearTimeout(timeoutId)
      
      if (!response || !response.ok) {
        console.warn('⚠️  Backend token validation failed. Status:', response?.status || 'No response', 'Endpoints tried:', possibleEndpoints.join(', '))
        // In development, if backend validation fails but we have a token, allow access
        // This prevents redirect loops when backend is temporarily unavailable
        const isProduction = process.env.NEXT_PUBLIC_APP_ENV === 'production'
        if (!isProduction) {
          console.warn('⚠️  Development mode: Allowing access despite validation failure')
          // Return a mock user to allow access in development
          return { id: 'dev-user', role: 'admin', email: 'dev@localhost' }
        }
        return null
      }
      
      const result = await response.json()
      const user = result.data || result.user || result
      return user
    } else {
      // Development mode - validate with backend (same as production)
      // NEVER allow mock tokens - production ready
      if (token.startsWith('mock_access_token_')) {
        console.error('❌ SECURITY: Mock tokens are not allowed')
        return null // Reject mock tokens
      }
      
      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), 5000) // 5 second timeout
      
      // Try multiple endpoints - backend uses /auth/profile, not /auth/verify-token
      const possibleEndpoints = [
        `${apiBaseUrl}/auth/profile`,
        `${apiBaseUrl}/auth/me`,
        `${apiBaseUrl}/auth/verify-token`, // Fallback if it exists
      ]
      
      let response: Response | null = null
      let lastError: Error | null = null
      
      for (const endpoint of possibleEndpoints) {
        try {
          response = await fetch(endpoint, {
            method: 'GET', // Profile endpoints use GET
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`,
              'Accept': 'application/json',
            },
            signal: controller.signal,
          })
          
          if (response.ok) {
            clearTimeout(timeoutId)
            const result = await response.json()
            // Handle different response formats: { data: {...} } or direct {...}
            const user = result.data || result.user || result
            return user
          }
        } catch (error) {
          lastError = error as Error
          continue
        }
      }
      
      clearTimeout(timeoutId)
      
      if (!response || !response.ok) {
        console.warn('⚠️  Backend token validation failed. Status:', response?.status || 'No response', 'Endpoints tried:', possibleEndpoints.join(', '))
        // In development, if backend validation fails but we have a token, allow access
        // This prevents redirect loops when backend is temporarily unavailable
        const isProduction = process.env.NEXT_PUBLIC_APP_ENV === 'production'
        if (!isProduction) {
          console.warn('⚠️  Development mode: Allowing access despite validation failure')
          // Return a mock user to allow access in development
          return { id: 'dev-user', role: 'admin', email: 'dev@localhost' }
        }
        return null
      }
      
      const result = await response.json()
      const user = result.data || result.user || result
      return user
    }
  } catch (error) {
    console.error('JWT validation error:', error)
    // In development, if validation completely fails, allow access
    const isProduction = process.env.NEXT_PUBLIC_APP_ENV === 'production'
    if (!isProduction) {
      console.warn('⚠️  Development mode: JWT validation error, allowing access')
      return { id: 'dev-user', role: 'admin', email: 'dev@localhost' }
    }
    return null
  }
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  
  // Allow public routes
  if (publicRoutes.includes(pathname)) {
    return NextResponse.next()
  }
  
  // CRITICAL: Cookie-only authentication - source of truth
  // No localStorage checks, no client-side auth decisions
  // Middleware is authoritative for authentication
  
  // Debug: Log all cookies for debugging
  const allCookies = request.cookies.getAll()
  const cookieNames = allCookies.map(c => c.name)
  console.log('🍪 Middleware - Request path:', pathname)
  console.log('🍪 Middleware - Request URL:', request.url)
  console.log('🍪 Middleware - All cookies:', cookieNames.length > 0 ? cookieNames.join(', ') : 'none')
  console.log('🍪 Middleware - Cookie count:', cookieNames.length)
  
  const accessToken = request.cookies.get('access_token')?.value
  
  // If no token in cookie, redirect to login (no exceptions)
  if (!accessToken) {
    console.log('⚠️  No access_token cookie found, redirecting to login')
    console.log('⚠️  Available cookies:', cookieNames.length > 0 ? cookieNames.join(', ') : 'none')
    console.log('⚠️  Request headers:', {
      host: request.headers.get('host'),
      referer: request.headers.get('referer'),
      'user-agent': request.headers.get('user-agent')?.substring(0, 50) + '...'
    })
    return NextResponse.redirect(new URL('/auth/login', request.url))
  }
  
  console.log('✅ Middleware - access_token cookie found')
  console.log('✅ Middleware - Token length:', accessToken.length)
  console.log('✅ Middleware - Token preview:', accessToken.substring(0, 20) + '...')
  
  // Reject mock tokens - production ready
  if (accessToken.startsWith('mock_access_token_')) {
    console.error('❌ SECURITY: Mock tokens are not allowed')
    return NextResponse.redirect(new URL('/auth/login', request.url))
  }
  
  // Validate JWT token with backend - cookie is source of truth
  try {
    const user = await validateJWTToken(accessToken)
    if (!user) {
      // Token validation failed - check if backend is available
      const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL
      const isProduction = process.env.NEXT_PUBLIC_APP_ENV === 'production'
      
      // CRITICAL: In development, if backend validation fails, check if we have a valid token
      // If token exists and looks valid (not mock), allow access to prevent redirect loops
      // This handles cases where backend is temporarily unavailable
      if (!isProduction) {
        // Check if token looks valid (not mock, has reasonable length, has JWT structure)
        const isValidFormat = accessToken && 
                              !accessToken.startsWith('mock') && 
                              accessToken.length > 20 &&
                              accessToken.split('.').length === 3 // JWT has 3 parts
        
        if (isValidFormat) {
          console.warn('⚠️  Backend validation failed but token looks valid - allowing access in development')
          console.warn('⚠️  Token preview:', accessToken.substring(0, 30) + '...')
          const response = NextResponse.next()
          // Try to decode token to get user info (basic JWT decode)
          const decoded = decodeJWT(accessToken)
          if (decoded) {
            console.warn('⚠️  Decoded token:', { role: decoded.role, id: decoded.id, email: decoded.email })
            response.headers.set('x-user-role', decoded.role || 'admin')
            response.headers.set('x-user-id', decoded.id || decoded.sub || '')
            response.headers.set('x-user-email', decoded.email || '')
          } else {
            console.warn('⚠️  Could not decode token, using default admin role')
            response.headers.set('x-user-role', 'admin')
          }
          return response
        } else {
          console.error('❌ Token format invalid:', {
            hasToken: !!accessToken,
            isMock: accessToken?.startsWith('mock'),
            length: accessToken?.length,
            parts: accessToken?.split('.').length
          })
        }
      }
      
      // In production or if backend is configured, redirect to login
      console.log('⚠️  Token validation failed, redirecting to login')
      console.log('⚠️  Token details:', {
        hasToken: !!accessToken,
        length: accessToken?.length,
        preview: accessToken?.substring(0, 30) + '...',
        isProduction,
        apiBaseUrl: apiBaseUrl ? 'configured' : 'not configured'
      })
      return NextResponse.redirect(new URL('/auth/login', request.url))
    }
    
    // Normalize user role if needed (for production JWT tokens)
    if (user.role === 'module-owner' || user.role === 'module_owner' || user.role === 'ModuleOwner' || user.role === 'MOC') {
      user.role = 'moc'
    }

    // FORCE PASSWORD CHANGE: If backend indicates the user must change password on first login,
    // redirect to the change-password page and prevent access to other routes until changed.
    // Backend may use different field names; check common variants.
    const mustChangePassword = !!(
      user.force_change_on_first_login ||
      user.forceChange ||
      user.mustChangePassword ||
      user.force_change ||
      user.force_change_password
    )

    // Allow access to the change-password page itself and public auth routes
    const changePasswordPaths = ['/auth/change-password', '/auth/login', '/auth/logout']
    if (mustChangePassword) {
      // If user is already on change-password page or API route for changing password, allow
      const isOnChangePasswordPath = changePasswordPaths.some(p => pathname === p || pathname.startsWith(p + '/'))
      const isApiChangePassword = pathname.startsWith('/api/auth/change-password')
      if (!isOnChangePasswordPath && !isApiChangePassword) {
        // Preserve original requested URL so we can return after successful change
        const redirectUrl = new URL('/auth/change-password', request.url)
        redirectUrl.searchParams.set('returnUrl', request.url)
        return NextResponse.redirect(redirectUrl)
      }
    }
    
    // Check if user has access to the requested route
    const allowedRoutes = roleRoutes[user.role as keyof typeof roleRoutes] || []
    
    // If no routes defined for this role, check if backend is not available (allow for testing)
    if (allowedRoutes.length === 0) {
      const isProduction = process.env.NEXT_PUBLIC_APP_ENV === 'production'
      const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL
      if (isProduction && !apiBaseUrl) {
        // Production mode but backend not configured - allow access for testing
        console.warn(`No routes defined for role: ${user.role}, but backend not configured. Allowing access for testing.`)
        const response = NextResponse.next()
        response.headers.set('x-user-role', user.role || '')
        return response
      }
      // No routes defined, deny access
      console.warn(`No routes defined for role: ${user.role}`)
      return NextResponse.redirect(new URL('/access-denied', request.url))
    }
    
    // Allow access to any route that starts with an allowed route
    // Also check exact match and route prefixes
    const hasAccess = allowedRoutes.some(route => {
      // Exact match
      if (pathname === route) return true
      // Path starts with route (for nested routes)
      if (pathname.startsWith(route + '/')) return true
      // Special case: /employee-dashboard should match
      if (route === '/employee-dashboard' && pathname === '/employee-dashboard') return true
      return false
    })
    
    // Also check for microfrontend base routes (more permissive)
    const microfrontendRoutes = ['/crm', '/hrms', '/hr', '/financial', '/inventory', '/sales', '/admin', '/payroll', '/attendance', '/leaves', '/expenses', '/training', '/performance']
    const isMicrofrontendRoute = microfrontendRoutes.some(baseRoute => pathname.startsWith(baseRoute))
    
    // If backend is not configured in production, be more permissive
    const isProduction = process.env.NEXT_PUBLIC_APP_ENV === 'production'
    const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL
    if (!hasAccess && isProduction && !apiBaseUrl) {
      // Production mode but backend not configured - allow access for testing
      console.warn(`Access check failed for role ${user.role} to path ${pathname}, but backend not configured. Allowing access for testing.`)
      const response = NextResponse.next()
      response.headers.set('x-user-role', user.role || '')
      return response
    }
    
    // If it's a microfrontend route and user has access to any microfrontend, allow it
    if (!hasAccess && isMicrofrontendRoute) {
      // Check if user has access to any microfrontend base route
      const hasMicrofrontendAccess = allowedRoutes.some(route => 
        microfrontendRoutes.some(mfRoute => route.startsWith(mfRoute))
      )
      if (hasMicrofrontendAccess) {
        // User has access to at least one microfrontend, allow access to this route
        const response = NextResponse.next()
        response.headers.set('x-user-role', user.role || '')
        return response
      }
    }
    
    if (!hasAccess) {
      // No access, redirect to access denied
      console.warn(`Access denied for role ${user.role} to path ${pathname}. Allowed routes:`, allowedRoutes)
      return NextResponse.redirect(new URL('/access-denied', request.url))
    }
    
    // Add user info to headers for use in pages
    const response = NextResponse.next()
    response.headers.set('x-user-id', user.id || '')
    response.headers.set('x-user-role', user.role || '')
    response.headers.set('x-user-email', user.email || '')
    
    return response
  } catch (error) {
    console.error('Middleware error:', error)
    // CRITICAL: Only redirect if user is explicitly unauthenticated
    // Rule: Logout/redirect ONLY when auth state is explicitly unauthenticated
    // Middleware error could be network/backend issue, not necessarily auth failure
    const accessToken = request.cookies.get('access_token')?.value
    const isProduction = process.env.NEXT_PUBLIC_APP_ENV === 'production'
    
    if (!accessToken) {
      // No token = explicitly unauthenticated, redirect is correct
      console.log('⚠️  Middleware error + no token - redirecting to login')
      return NextResponse.redirect(new URL('/auth/login', request.url))
    }
    
    // Has token but error occurred - could be network/backend issue
    // In production, redirect (security first)
    // In development, allow access if token exists (backend might be down)
    if (isProduction) {
      console.warn('⚠️  Middleware error in production with token - redirecting to login (security)')
      return NextResponse.redirect(new URL('/auth/login', request.url))
    } else {
      // Development: Allow access if token exists (backend might be temporarily unavailable)
      console.warn('⚠️  Middleware error in development with token - allowing access (backend might be down)')
      const response = NextResponse.next()
      // Try to decode token to get user info
      const decoded = decodeJWT(accessToken)
      if (decoded) {
        response.headers.set('x-user-role', decoded.role || 'admin')
        response.headers.set('x-user-id', decoded.id || decoded.sub || '')
        response.headers.set('x-user-email', decoded.email || '')
      } else {
        response.headers.set('x-user-role', 'admin')
      }
      return response
    }
  }
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - manifest.json (PWA manifest)
     * - Static files from public folder (images, SVGs, etc.)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|manifest.json|etelios-logo\\.png|.*\\.png|.*\\.jpg|.*\\.jpeg|.*\\.gif|.*\\.svg|.*\\.ico|.*\\.webp|.*\\.avif|.*\\.woff|.*\\.woff2|.*\\.ttf|.*\\.eot).*)',
  ],
}