import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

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
    
    return null // Token is valid, continue
  } catch (error) {
    console.error('Token validation error:', error)
    const { getShellLoginUrl } = await import('@etelios/shared/lib/auth-redirect')
    const shellUrl = getShellLoginUrl(request.url)
    return NextResponse.redirect(shellUrl)
  }
}

/**
 * Middleware for Inventory MFE
 * Validates authentication token and redirects to Shell login if invalid
 */
export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Public routes that don't require authentication
  const publicRoutes = [
    '/',
  ]

  // Check if route requires authentication
  const requiresAuth = !publicRoutes.some(route => pathname === route || pathname.startsWith(route + '/'))

  if (requiresAuth) {
    const redirectResponse = await validateTokenAndRedirect(request)
    if (redirectResponse) {
      return redirectResponse
    }
  }

  return NextResponse.next()
}

// Configure which routes to run middleware on
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|public).*)',
  ],
}
