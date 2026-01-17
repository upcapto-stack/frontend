import { NextRequest, NextResponse } from 'next/server'

/**
 * PRODUCTION-SAFE Middleware for Admin MFE
 * 
 * Key Features:
 * - Never crashes - all errors handled gracefully
 * - Uses absolute URLs for redirects (Edge Runtime compatible)
 * - Excludes static files, sw.js, and assets
 * - Single auth endpoint (/auth/profile)
 * - Safe environment variable access
 * - Requires super-admin role
 */

/**
 * Safely get Shell login URL with absolute URL construction
 * NEVER throws - always returns valid URL
 */
function getShellLoginUrlSafe(request: NextRequest): string {
  try {
    const { getShellLoginUrl } = require('@etelios/shared/lib/auth-redirect')
    return getShellLoginUrl(request.url)
  } catch (error) {
    console.error('❌ Error getting Shell login URL:', error)
    const shellBase = process.env.NEXT_PUBLIC_SHELL_URL || 
                     (process.env.NODE_ENV === 'production' 
                       ? 'https://etelios-shell-appservice-ewgde3dpewhubzhs.centralindia-01.azurewebsites.net'
                       : 'http://localhost:3000')
    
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
 * Validate token and redirect if invalid
 * NEVER throws - always returns NextResponse
 */
async function validateTokenAndRedirect(request: NextRequest): Promise<NextResponse | null> {
  try {
    const { validateJWTToken } = await import('@etelios/shared/lib/auth-redirect')
    
    const token = request.cookies.get('access_token')?.value || 
                 request.cookies.get('auth-token')?.value ||
                 request.headers.get('authorization')?.replace('Bearer ', '')
    
    if (!token) {
      return NextResponse.redirect(getShellLoginUrlSafe(request))
    }
    
    if (token.startsWith('mock_access_token_') || token.startsWith('mock_')) {
      return NextResponse.redirect(getShellLoginUrlSafe(request))
    }
    
    const user = await validateJWTToken(token)
    
    if (!user) {
      return NextResponse.redirect(getShellLoginUrlSafe(request))
    }
    
    // Check if user is super-admin (required for Admin MFE)
    const userRole = user.role || user.userRole
    const normalizedRole = userRole?.toLowerCase().replace('_', '-')
    
    if (normalizedRole !== 'super-admin') {
      return NextResponse.redirect(getShellLoginUrlSafe(request))
    }
    
    return null
  } catch (error) {
    console.error('❌ Token validation error:', error)
    return NextResponse.redirect(getShellLoginUrlSafe(request))
  }
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  
  // CRITICAL: Early return for static files and assets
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
  
  // Protected routes that require super-admin access
  const protectedRoutes = [
    '/super-admin',
    '/tenants',
    '/platform',
    '/system',
    '/security',
    '/analytics',
    '/reports',
    '/settings',
    '/audit',
    '/domain-mapping',
    '/theme-manager',
    '/theme-customizer',
    '/tenant-branding',
    '/activity-log',
    '/login-analytics',
    '/integration'
  ]
  
  // Public routes
  const publicRoutes = ['/']
  
  // Check if current path requires authentication
  const requiresAuth = protectedRoutes.some(route => pathname.startsWith(route)) &&
                       !publicRoutes.some(route => pathname === route || pathname.startsWith(route + '/'))
  
  if (requiresAuth) {
    const redirectResponse = await validateTokenAndRedirect(request)
    if (redirectResponse) {
      return redirectResponse
    }
  }
  
  return NextResponse.next()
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
