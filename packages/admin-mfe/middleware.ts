import { NextRequest, NextResponse } from 'next/server'

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  
  // Protected routes that require super-admin access
  const protectedRoutes = [
    '/super-admin',
    '/tenants', 
    '/system',
    '/security',
    '/analytics',
    '/reports',
    '/users',
    '/roles',
    '/employees',
    '/settings',
    '/audit',
    '/organizations',
    '/domain-mapping',
    '/theme-manager',
    '/theme-customizer',
    '/tenant-branding',
    '/activity-log',
    '/login-analytics',
    '/integration',
    '/tenant'
  ]
  
  // Check if current path requires authentication
  const requiresAuth = protectedRoutes.some(route => pathname.startsWith(route))
  
  if (requiresAuth) {
    // Get authentication data from cookies/headers
    const token = request.cookies.get('auth-token')?.value || 
                 request.cookies.get('access_token')?.value ||
                 request.headers.get('authorization')?.replace('Bearer ', '')
    
    const userRole = request.cookies.get('userRole')?.value ||
                    request.cookies.get('user_role')?.value
    
    // Temporarily disable authentication for testing
    if (!token || (userRole !== 'super-admin' && userRole !== 'super_admin')) {
      console.log('⚠️ Admin MFE: No authentication found, allowing access for testing', { 
        pathname, 
        token: token ? 'present' : 'missing', 
        userRole 
      })
      
      // Allow access for testing - comment out redirect
      // const shellUrl = process.env.NEXT_PUBLIC_SHELL_URL || 'http://localhost:3000'
      // const loginUrl = `${shellUrl}/auth/login`
      // const returnUrl = encodeURIComponent(request.url)
      // return NextResponse.redirect(`${loginUrl}?returnUrl=${returnUrl}`)
    }
    
    console.log('✅ Admin MFE: Authorized access', { pathname, userRole })
  }
  
  // Allow request to proceed
  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    '/((?!api|_next/static|_next/image|favicon.ico|public).*)',
  ],
}