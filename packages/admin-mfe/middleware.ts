import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

/**
 * Middleware to exclude test pages in production
 * Blocks access to test routes when NODE_ENV is production
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const isProduction = process.env.NODE_ENV === 'production'

  // No test routes to exclude (all test pages have been removed)
  return NextResponse.next()
}

// Configure which routes to run middleware on
export const config = {
  matcher: [],
}

