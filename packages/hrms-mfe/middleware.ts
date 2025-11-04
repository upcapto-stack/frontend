import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

/**
 * Middleware to exclude test pages in production
 * Blocks access to test routes when NODE_ENV is production
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const isProduction = process.env.NODE_ENV === 'production'

  // List of test routes to exclude in production
  const testRoutes = [
    '/test-routes',
    '/test-api',
    '/test-css',
    '/test-login',
  ]

  // Block test routes in production
  if (isProduction && testRoutes.some(route => pathname.startsWith(route))) {
    return NextResponse.json(
      { error: 'Test pages are not available in production' },
      { status: 404 }
    )
  }

  return NextResponse.next()
}

// Configure which routes to run middleware on
export const config = {
  matcher: [
    '/test-routes/:path*',
    '/test-api/:path*',
    '/test-css/:path*',
    '/test-login/:path*',
  ],
}

