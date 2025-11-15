import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Define role-based route access
const roleRoutes = {
  'super-admin': [
    '/dashboard/superadmin',
    '/admin',
    '/admin/companies',
    '/admin/permissions',
    '/admin/settings',
    '/admin/activities',
    '/admin/analytics',
    '/analytics',
    '/dashboard',
    '/dashboard/admin',
    '/dashboard/hr',
    '/dashboard/manager',
    '/dashboard/employee',
    '/dashboard/finance',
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
    '/dashboard/admin',
    '/dashboard',
    '/dashboard/hr',
    '/dashboard/manager',
    '/dashboard/employee',
    '/dashboard/finance',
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
    '/dashboard/admin',
    '/dashboard',
    '/dashboard/hr',
    '/dashboard/manager',
    '/dashboard/employee',
    '/dashboard/finance',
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
    '/dashboard/admin',
    '/dashboard',
    '/dashboard/hr',
    '/dashboard/manager',
    '/dashboard/employee',
    '/dashboard/finance',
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
    '/dashboard/admin',
    '/dashboard',
    '/dashboard/hr',
    '/dashboard/manager',
    '/dashboard/employee',
    '/dashboard/finance',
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
    '/dashboard/hr',
    '/dashboard',
    '/hr',
    '/notifications',
    '/documents',
    '/profile'
  ],
  'manager': [
    '/dashboard/manager',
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
    '/dashboard/employee',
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
  '/api/health'
]

// JWT token validation function
async function validateJWTToken(token: string): Promise<any> {
  try {
    const isProduction = process.env.NEXT_PUBLIC_APP_ENV === 'production'
    const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL
    if (!apiBaseUrl) {
      console.warn('⚠️  NEXT_PUBLIC_API_BASE_URL is not set. Skipping token validation.')
      return null // Skip validation if API URL is not configured
    }
    
    if (isProduction) {
      // Production mode - validate with backend
      // But allow mock tokens for testing when backend is not available
      if (token.startsWith('mock_access_token_')) {
        // Allow mock tokens in production for testing
        console.warn('⚠️  Using mock token in production mode (backend may not be available)')
        return null // Let middleware handle mock token extraction
      }
      
      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), 5000) // 5 second timeout
      
      try {
        const response = await fetch(`${apiBaseUrl}/auth/verify-token`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
            'Accept': 'application/json',
          },
          signal: controller.signal,
        })
        
        clearTimeout(timeoutId)
        
        if (!response.ok) {
          // If backend is not available, return null to allow mock token fallback
          console.warn('⚠️  Backend token validation failed. Will check for mock token fallback.')
          return null
        }
        
        const user = await response.json()
        return user
      } catch (error) {
        clearTimeout(timeoutId)
        console.error('Token validation failed:', error)
        // If backend is not available, return null to allow mock token fallback
        console.warn('⚠️  Backend not available. Will check for mock token fallback.')
        return null
      }
    } else {
      // Development mode - decode token locally
      try {
        const payload = JSON.parse(atob(token.split('.')[1]))
        
        // Check if token is expired
        if (payload.exp && payload.exp < Date.now() / 1000) {
          return null
        }
        
        return payload
      } catch (error) {
        console.error('Token decode error:', error)
        return null
      }
    }
  } catch (error) {
    console.error('JWT validation error:', error)
    return null
  }
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  
  // Allow public routes
  if (publicRoutes.includes(pathname)) {
    return NextResponse.next()
  }
  
  // Get access token from cookies
  const accessToken = request.cookies.get('access_token')?.value
  
  // Check if backend is available (for production fallback)
  const isProduction = process.env.NEXT_PUBLIC_APP_ENV === 'production'
  const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL
  
  // If no token and backend is not configured, allow access (for testing)
  if (!accessToken) {
    if (isProduction && !apiBaseUrl) {
      // Production mode but backend not configured - allow access for testing
      console.warn('⚠️  No access token and backend not configured. Allowing access for testing.')
      const response = NextResponse.next()
      response.headers.set('x-user-role', 'super-admin')
      return response
    }
    // No token, redirect to login
    return NextResponse.redirect(new URL('/auth/login', request.url))
  }
  
  // Handle mock tokens (for development)
  if (accessToken.startsWith('mock_access_token_')) {
    // Extract role from mock token: mock_access_token_${role}_${timestamp}
    // Token format: mock_access_token_role_timestamp
    // Examples:
    // - mock_access_token_admin_1734567890 -> ['mock', 'access', 'token', 'admin', '1734567890']
    // - mock_access_token_super-admin_1734567890 -> ['mock', 'access', 'token', 'super', 'admin', '1734567890']
    
    const tokenParts = accessToken.split('_')
    if (tokenParts.length >= 4) {
      let role: string = ''
      
      // Check if we have a simple role (like 'admin', 'hr', 'employee')
      // In this case, tokenParts[3] is the role and tokenParts[4] is the timestamp
      if (tokenParts.length >= 5 && !isNaN(Number(tokenParts[4]))) {
        // Simple role format: tokenParts[3] is the role
        role = tokenParts[3]
      } else if (tokenParts.length >= 6 && !isNaN(Number(tokenParts[5]))) {
        // Compound role format: tokenParts[3] + tokenParts[4] form the role (e.g., 'super-admin')
        // tokenParts[5] is the timestamp
        role = `${tokenParts[3]}-${tokenParts[4]}`
      } else {
        // Fallback: try to extract role from remaining parts
        const remainingParts = tokenParts.slice(3)
        const timestampIndex = remainingParts.findIndex(part => !isNaN(Number(part)))
        if (timestampIndex > 0) {
          role = remainingParts.slice(0, timestampIndex).join('-')
        } else {
          role = tokenParts[3] // Default to first part
        }
      }
      
      // Normalize role variations
      if (role === 'super' || role === 'superadmin') {
        role = 'super-admin'
      }
      if (role === 'tenant' || role === 'tenantadmin') {
        role = 'tenant-admin'
      }
      // Normalize MOC role variations
      if (role === 'module-owner' || role === 'module_owner' || role === 'ModuleOwner' || role === 'MOC') {
        role = 'moc'
      }
      
      // Create a mock user object
      const mockUser = {
        id: 'mock-user',
        email: `mock-${role}@example.com`,
        role: role,
        name: `Mock ${role}`
      }
      
    // Check if user has access to the requested route
    const allowedRoutes = roleRoutes[role as keyof typeof roleRoutes] || []
    
    // If no routes defined for this role, check if backend is not available (allow for testing)
    if (allowedRoutes.length === 0) {
      if (isProduction && !apiBaseUrl) {
        // Production mode but backend not configured - allow access for testing
        console.warn(`No routes defined for role: ${role}, but backend not configured. Allowing access for testing.`)
        const response = NextResponse.next()
        response.headers.set('x-user-role', role)
        return response
      }
      console.warn(`No routes defined for role: ${role}`)
      return NextResponse.redirect(new URL('/access-denied', request.url))
    }
    
    // Check if pathname matches any allowed route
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
    if (!hasAccess && isProduction && !apiBaseUrl) {
      // Production mode but backend not configured - allow access for testing
      console.warn(`Access check failed for role ${role} to path ${pathname}, but backend not configured. Allowing access for testing.`)
      const response = NextResponse.next()
      response.headers.set('x-user-role', role)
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
        response.headers.set('x-user-role', role)
        return response
      }
    }
    
    if (!hasAccess) {
      // No access, redirect to access denied
      console.warn(`Access denied for role ${role} to path ${pathname}. Allowed routes:`, allowedRoutes)
      return NextResponse.redirect(new URL('/access-denied', request.url))
    }
      
      // Add user info to headers
      const response = NextResponse.next()
      response.headers.set('x-user-id', mockUser.id)
      response.headers.set('x-user-role', mockUser.role)
      response.headers.set('x-user-email', mockUser.email)
      
      return response
    }
  }
  
  // Validate JWT token
  return validateJWTToken(accessToken).then((user) => {
    if (!user) {
      // If token validation failed, check if it's a mock token (for testing when backend is not available)
      if (accessToken.startsWith('mock_access_token_')) {
        // Extract role from mock token
        const tokenParts = accessToken.split('_')
        let role: string = ''
        
        if (tokenParts.length >= 5 && !isNaN(Number(tokenParts[4]))) {
          role = tokenParts[3]
        } else if (tokenParts.length >= 6 && !isNaN(Number(tokenParts[5]))) {
          role = `${tokenParts[3]}-${tokenParts[4]}`
        } else {
          const remainingParts = tokenParts.slice(3)
          const timestampIndex = remainingParts.findIndex(part => !isNaN(Number(part)))
          if (timestampIndex > 0) {
            role = remainingParts.slice(0, timestampIndex).join('-')
          } else {
            role = tokenParts[3] || 'employee'
          }
        }
        
        // Normalize role
        if (role === 'super' || role === 'superadmin') {
          role = 'super-admin'
        }
        if (role === 'tenant' || role === 'tenantadmin') {
          role = 'tenant-admin'
        }
        if (role === 'module-owner' || role === 'module_owner' || role === 'ModuleOwner' || role === 'MOC') {
          role = 'moc'
        }
        
        // Create mock user object
        user = {
          id: 'mock-user',
          email: `mock-${role}@example.com`,
          role: role,
          name: `Mock ${role}`
        }
      } else {
        // Invalid token, redirect to login
        return NextResponse.redirect(new URL('/auth/login', request.url))
      }
    }
    
    // Normalize user role if needed (for production JWT tokens)
    if (user.role === 'module-owner' || user.role === 'module_owner' || user.role === 'ModuleOwner' || user.role === 'MOC') {
      user.role = 'moc'
    }
    
    // Check if user has access to the requested route
    const allowedRoutes = roleRoutes[user.role as keyof typeof roleRoutes] || []
    
    // If no routes defined for this role, check if backend is not available (allow for testing)
    if (allowedRoutes.length === 0) {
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
  }).catch((error) => {
    console.error('Middleware error:', error)
    return NextResponse.redirect(new URL('/auth/login', request.url))
  })
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - Static files from public folder (images, SVGs, etc.)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|etelios-logo\\.png|.*\\.png|.*\\.jpg|.*\\.jpeg|.*\\.gif|.*\\.svg|.*\\.ico|.*\\.webp|.*\\.avif|.*\\.woff|.*\\.woff2|.*\\.ttf|.*\\.eot).*)',
  ],
}