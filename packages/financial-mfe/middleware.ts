import { PHASE_PRODUCTION_BUILD } from 'next/constants'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { getShellLoginUrl } from '@etelios/shared/lib/auth-redirect'

/**
 * Enforce JWT checks in middleware only when this runtime env is `1`.
 * It must NOT be set during `next build` (Docker builder stage) so static generation does not
 * hit auth redirects; production images set it in Dockerfile.prod runner (and docker-compose).
 * Use a computed key so the Edge bundle does not bake in a build-time literal.
 */
function shouldEnforceMiddlewareAuth(): boolean {
  try {
    const env = process?.env as Record<string, string | undefined> | undefined
    if (!env) return true
    if (env.NODE_ENV !== 'production') {
      return true
    }
    const k = ['FINANCIAL', 'ENFORCE', 'MIDDLEWARE', 'AUTH'].join('_')
    return env[k] === '1'
  } catch {
    return true
  }
}

/**
 * PRODUCTION-SAFE Middleware for Financial MFE
 * 
 * Key Features:
 * - Never crashes - all errors handled gracefully
 * - Uses absolute URLs for redirects (Edge Runtime compatible)
 * - Excludes static files, sw.js, and assets
 * - Single auth endpoint (/auth/profile)
 * - Safe environment variable access
 */

/**
 * Safely get Shell login URL with absolute URL construction
 * NEVER throws - always returns valid URL
 */
function getShellLoginUrlSafe(request: NextRequest): string {
  try {
    return getShellLoginUrl(request.url)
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
 * Validate token and redirect if invalid
 * NEVER throws - always returns NextResponse
 */
async function validateTokenAndRedirect(request: NextRequest): Promise<NextResponse | null> {
  try {
    const { validateJWTToken } = await import('@etelios/shared/lib/auth-redirect')
    
    // Shell handoff: cross-origin navigation cannot send HttpOnly cookies; shell may pass `token` once (see NavigationContextHandler).
    const qpToken = request.nextUrl.searchParams.get('token')?.trim()
    const token =
      request.cookies.get('access_token')?.value ||
      request.cookies.get('auth-token')?.value ||
      request.headers.get('authorization')?.replace(/^Bearer\s+/i, '') ||
      (qpToken && qpToken.length > 20 ? qpToken : undefined)
    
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
    
    return null
  } catch (error) {
    console.error('❌ Token validation error:', error)
    return NextResponse.redirect(getShellLoginUrlSafe(request))
  }
}

/**
 * Middleware for Financial MFE
 * Validates authentication token and redirects to Shell login if invalid
 */
export async function middleware(request: NextRequest) {
  // Never run auth redirects during `next build` (SSG / prerender), even if prod env leaks into the builder.
  if (process.env.NEXT_PHASE === PHASE_PRODUCTION_BUILD) {
    return NextResponse.next()
  }

  if (!shouldEnforceMiddlewareAuth()) {
    return NextResponse.next()
  }

  const { pathname } = request.nextUrl
  
  // CRITICAL: Early return for static files and assets
  if (
    pathname.startsWith('/_next/') ||
    pathname.includes('/api/') ||
    pathname === '/favicon.ico' ||
    pathname === '/sw.js' ||
    pathname === '/manifest.json' ||
    pathname.match(/\.(png|jpg|jpeg|gif|svg|ico|webp|avif|woff|woff2|ttf|eot|css|js)$/i)
  ) {
    return NextResponse.next()
  }

  // Public routes
  const publicRoutes = ['/']
  const isPublicRoute = publicRoutes.some(route => 
    pathname === route || pathname.startsWith(route + '/')
  )

  if (!isPublicRoute) {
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
