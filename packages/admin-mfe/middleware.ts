import { NextRequest, NextResponse } from 'next/server'

// Import shared auth utilities
async function validateTokenAndRedirect(request: NextRequest): Promise<NextResponse | null> {
  try {
    const { validateJWTToken, getShellLoginUrl } = await import('@etelios/shared/lib/auth-redirect')
    
    // Get token from cookies or headers
    const token = request.cookies.get('access_token')?.value || 
                 request.cookies.get('auth-token')?.value ||
                 request.headers.get('authorization')?.replace('Bearer ', '')
    
    if (!token) {
      const shellUrl = getShellLoginUrl(request.url)
      return NextResponse.redirect(shellUrl)
    }
    
    // Reject mock tokens
    if (token.startsWith('mock_access_token_') || token.startsWith('mock_')) {
      const shellUrl = getShellLoginUrl(request.url)
      return NextResponse.redirect(shellUrl)
    }
    
    // Validate token with backend
    const user = await validateJWTToken(token)
    
    if (!user) {
      const shellUrl = getShellLoginUrl(request.url)
      return NextResponse.redirect(shellUrl)
    }
    
    // Check if user is super-admin (required for Admin MFE)
    const userRole = user.role || user.userRole
    const normalizedRole = userRole?.toLowerCase().replace('_', '-')
    
    if (normalizedRole !== 'super-admin') {
      const shellUrl = getShellLoginUrl(request.url)
      return NextResponse.redirect(shellUrl)
    }
    
    return null // Token is valid and user is super-admin, continue
  } catch (error) {
    console.error('Token validation error:', error)
    const { getShellLoginUrl } = await import('@etelios/shared/lib/auth-redirect')
    const shellUrl = getShellLoginUrl(request.url)
    return NextResponse.redirect(shellUrl)
  }
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  
  // Protected routes that require super-admin access
  // NOTE: /users, /roles, /organizations, /tenant/* routes removed - these are tenant-operational
  // NOTE: /tenants routes redirect to /platform/companies
  const protectedRoutes = [
    '/super-admin',
    '/tenants', // Redirects to /platform/companies
    '/platform', // New platform routes
    '/system',
    '/security',
    '/analytics',
    '/reports',
    // REMOVED: '/users' - tenant-operational
    // REMOVED: '/roles' - tenant-operational
    '/settings',
    '/audit',
    // REMOVED: '/organizations' - tenant-operational
    '/domain-mapping',
    '/theme-manager',
    '/theme-customizer',
    '/tenant-branding',
    '/activity-log',
    '/login-analytics',
    '/integration'
    // REMOVED: '/tenant' - tenant-operational
  ]
  
  // Public routes that don't require authentication
  const publicRoutes = [
    '/',
  ]
  
  // Check if current path requires authentication
  const requiresAuth = protectedRoutes.some(route => pathname.startsWith(route)) &&
                       !publicRoutes.some(route => pathname === route || pathname.startsWith(route + '/'))
  
  if (requiresAuth) {
    const redirectResponse = await validateTokenAndRedirect(request)
    if (redirectResponse) {
      return redirectResponse
    }
    
    console.log('✅ Admin MFE: Authorized access', { pathname })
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