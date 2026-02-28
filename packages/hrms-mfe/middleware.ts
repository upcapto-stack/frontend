import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

/**
 * PRODUCTION-SAFE Middleware for HRMS MFE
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
    // Import dynamically to avoid Edge Runtime issues
    const { getShellLoginUrl } = require('@etelios/shared/lib/auth-redirect')
    return getShellLoginUrl(request.url)
  } catch (error) {
    // Fallback: construct URL manually
    console.error('❌ Error getting Shell login URL:', error)
    const shellBase = process.env.NEXT_PUBLIC_SHELL_URL || 'http://localhost:3000'
    
    try {
      const loginUrl = new URL('/auth/login', shellBase)
      loginUrl.searchParams.set('returnUrl', request.url)
      return loginUrl.toString()
    } catch {
      // Final fallback
      return `${shellBase.replace(/\/$/, '')}/auth/login?returnUrl=${encodeURIComponent(request.url)}`
    }
  }
}

/**
 * Check if token format is valid (basic validation)
 */
function isTokenFormatValid(token: string): boolean {
  if (!token) return false
  if (token.startsWith('mock_access_token_') || token.startsWith('mock_')) return false
  const parts = token.split('.')
  if (parts.length !== 3) return false // JWT has 3 parts
  if (token.length < 20) return false
  return true
}

function getCookieOptions(request: NextRequest) {
  const isProduction = process.env.NODE_ENV === 'production'
  const host = request.headers.get('host') || ''
  const isLocalhost = host.includes('localhost') || host.includes('127.0.0.1')
  const isSecure = (process.env.NEXT_PUBLIC_COOKIE_SECURE === 'true' || isProduction) && !isLocalhost
  const sameSite: 'lax' | 'strict' | 'none' = isLocalhost ? 'lax' : (isProduction ? 'strict' : 'lax')
  // 7 days (token refresh handles real expiry)
  const maxAge = 7 * 24 * 60 * 60
  return { isProduction, isLocalhost, isSecure, sameSite, maxAge }
}

/**
 * Validate token and redirect if invalid
 * PRODUCTION-SAFE: Allows access if token looks valid even if backend validation fails
 * NEVER throws - always returns NextResponse
 */
async function validateTokenAndRedirect(request: NextRequest): Promise<NextResponse | null> {
  try {
    // Dynamic import for Edge Runtime compatibility
    const { validateJWTToken } = await import('@etelios/shared/lib/auth-redirect')
    
    // Get token from cookies (primary source)
    const token = request.cookies.get('access_token')?.value || 
                 request.cookies.get('auth-token')?.value ||
                 request.headers.get('authorization')?.replace('Bearer ', '')
    
    // Debug logging for production troubleshooting
    console.log('🔍 [HRMS Middleware] Token check:', {
      pathname: request.nextUrl.pathname,
      hasTokenInCookie: !!request.cookies.get('access_token')?.value,
      hasAuthToken: !!request.cookies.get('auth-token')?.value,
      hasAuthHeader: !!request.headers.get('authorization'),
      hasTokenInUrl: !!request.nextUrl.searchParams.get('token'),
      hasCodeInUrl: !!request.nextUrl.searchParams.get('code'),
      cookieNames: Array.from(request.cookies.getAll().map(c => c.name)),
    })
    
    // CRITICAL (production): if token is coming via URL params (cross-origin entry),
    // persist it to an HttpOnly cookie immediately in middleware so subsequent navigations
    // don't look like "logout" (middleware can't read localStorage).
    if (!token) {
      // Check for both direct token and secure code parameter
      const tokenFromUrl = request.nextUrl.searchParams.get('token')
      const codeFromUrl = request.nextUrl.searchParams.get('code')
      const refreshTokenFromUrl = request.nextUrl.searchParams.get('refreshToken')
      
      let actualToken = tokenFromUrl
      let actualRefreshToken = refreshTokenFromUrl
      
      // If code parameter exists, retrieve token from secure storage
      // FIX: Function is named exchangeCodeForToken, not retrieveTokenWithCode
      // FORENSIC ANALYSIS: Section 11 - Bug #1: Function Does Not Exist
      if (codeFromUrl && !tokenFromUrl) {
        try {
          const { exchangeCodeForToken } = await import('@etelios/shared/lib/secure-token-transfer')
          const tokenData = exchangeCodeForToken(codeFromUrl)
          
          if (tokenData && tokenData.token) {
            actualToken = tokenData.token
            actualRefreshToken = tokenData.refreshToken
            console.log('✅ [HRMS Middleware] Token retrieved from secure code')
          } else {
            console.warn('⚠️ [HRMS Middleware] Code parameter present but token retrieval failed')
          }
        } catch (error) {
          console.error('❌ [HRMS Middleware] Error retrieving token from code:', error)
        }
      }

      if (actualToken && isTokenFormatValid(actualToken)) {
        // FORENSIC ANALYSIS FIX: Section 5 & 11 Bug #3
        // DO NOT redirect here - it creates stale history entries
        // Instead, set cookies and let request proceed
        // Client-side NavigationContextHandler will clean URL with replaceState
        
        const { isProduction, isLocalhost, isSecure, sameSite, maxAge } = getCookieOptions(request)

        const res = NextResponse.next()
        res.cookies.set('access_token', actualToken, {
          path: '/',
          httpOnly: true,
          secure: isSecure,
          sameSite,
          maxAge,
        })
        if (actualRefreshToken && isTokenFormatValid(actualRefreshToken)) {
          res.cookies.set('refresh_token', actualRefreshToken, {
            path: '/',
            httpOnly: true,
            secure: isSecure,
            sameSite,
            maxAge: 30 * 24 * 60 * 60,
          })
        }

        // Optional debug marker for local/dev only
        if (!isProduction || isLocalhost) {
          res.cookies.set('access_token_check', 'set', {
            path: '/',
            httpOnly: false,
            secure: isSecure,
            sameSite,
            maxAge: 60,
          })
        }
        
        console.log('✅ [HRMS Middleware] Token stored in cookie, proceeding (client will clean URL)')
        return res
      }
    }

    // In development, be more lenient - allow access if no token (for testing)
    const isDevelopment = process.env.NODE_ENV !== 'production'
    if (!token) {
      if (isDevelopment) {
        // Development: Allow access without token (for testing)
        // This prevents redirect loops when token is in localStorage but not cookies
        console.warn('⚠️ [DEV] No token in cookies, but allowing access in development mode')
        return null
      }
      // Production: Redirect to login if no token
      const shellUrl = getShellLoginUrlSafe(request)
      return NextResponse.redirect(shellUrl)
    }
    
    // Reject mock tokens
    if (token.startsWith('mock_access_token_') || token.startsWith('mock_')) {
      const shellUrl = getShellLoginUrlSafe(request)
      return NextResponse.redirect(shellUrl)
    }
    
    // Check token format first (only if token exists)
    if (!isTokenFormatValid(token)) {
      const shellUrl = getShellLoginUrlSafe(request)
      return NextResponse.redirect(shellUrl)
    }
    
    // Try to validate token with backend (single endpoint: /auth/profile)
    // Use timeout to prevent hanging
    const validationPromise = validateJWTToken(token)
    const timeoutPromise = new Promise<null>((resolve) => {
      setTimeout(() => resolve(null), 2000) // 2 second timeout (reduced for faster response)
    })
    
    const user = await Promise.race([validationPromise, timeoutPromise])
    
    // If backend validation succeeded, allow access
    if (user) {
      return null
    }
    
    // Backend validation failed or timed out
    // PRODUCTION-SAFE: If token format is valid, allow access anyway
    // This prevents logout when backend is temporarily unavailable
    // In development, be more lenient
    const isProduction = process.env.NODE_ENV === 'production'
    if (!isProduction || isTokenFormatValid(token)) {
      // Development: Always allow if token format is valid
      // Production: Allow if token format is valid (backend might be temporarily unavailable)
      console.warn('⚠️ Backend token validation failed/timed out, but token format is valid - allowing access')
      return null
    }
    
    // Token format invalid - redirect to login
    const shellUrl = getShellLoginUrlSafe(request)
    return NextResponse.redirect(shellUrl)
  } catch (error) {
    // NEVER throw - check token format before redirecting
    console.error('❌ Token validation error:', error)
    
    const token = request.cookies.get('access_token')?.value || 
                 request.cookies.get('auth-token')?.value ||
                 request.headers.get('authorization')?.replace('Bearer ', '')
    
    // If token format is valid, allow access (backend error might be temporary)
    if (token && isTokenFormatValid(token)) {
      console.warn('⚠️ Token validation error, but token format is valid - allowing access')
      return null
    }
    
    // Token invalid or missing - redirect to login
    const shellUrl = getShellLoginUrlSafe(request)
    return NextResponse.redirect(shellUrl)
  }
}

/**
 * Middleware for HRMS MFE
 * - Excludes test pages in production
 * - Validates authentication token and redirects to Shell login if invalid
 * - NEVER crashes - all errors handled gracefully
 */
/**
 * Normalize path by removing duplicate consecutive segments (e.g. /hrms/hrms → /hrms)
 * Prevents 404 when Shell or client navigates to .../hrms/hrms
 */
function normalizeDuplicatePath(pathname: string): string | null {
  const segments = pathname.replace(/\/$/, '').split('/').filter(Boolean)
  const deduped: string[] = []
  for (const seg of segments) {
    if (deduped.length > 0 && deduped[deduped.length - 1] === seg) continue
    deduped.push(seg)
  }
  const normalized = deduped.length ? '/' + deduped.join('/') + (pathname.endsWith('/') ? '/' : '') : '/'
  return normalized !== pathname ? normalized : null
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Fix duplicate path segments (e.g. /hrms/hrms → /hrms) to prevent 404 on RSC/dashboard
  const normalizedPath = normalizeDuplicatePath(pathname)
  if (normalizedPath) {
    const url = request.nextUrl.clone()
    url.pathname = normalizedPath
    return NextResponse.redirect(url, 307)
  }
  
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
  
  const isProduction = process.env.NODE_ENV === 'production'
  
  // Block test routes in production
  const testRoutes = ['/test-css', '/test-login']
  if (isProduction && testRoutes.some(route => pathname.startsWith(route))) {
    return NextResponse.json(
      { error: 'Test pages are not available in production' },
      { status: 404 }
    )
  }
  
  // Public routes that don't require authentication
  // NOTE: Root path '/' is NOT public - it requires auth token
  // Only test pages are truly public
  const publicRoutes = ['/test-css', '/test-login']
  const isPublicRoute = publicRoutes.some(route => 
    pathname === route || pathname.startsWith(route + '/')
  )
  
  // Check if route requires authentication
  // ALL routes (including '/') now go through token validation
  if (!isPublicRoute) {
    const redirectResponse = await validateTokenAndRedirect(request)
    if (redirectResponse) {
      return redirectResponse
    }
  }
  
  // Allow request to proceed
  return NextResponse.next()
}

/**
 * Matcher configuration
 * CRITICAL: Excludes all static files, API routes, and service workers
 */
export const config = {
  matcher: [
    /*
     * Match all request paths except the ones excluded in middleware function
     * The middleware function handles exclusions for static files, API routes, etc.
     */
    '/:path*',
  ],
}
