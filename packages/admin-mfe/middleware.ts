import { NextRequest, NextResponse } from 'next/server'
import { getShellLoginUrl } from '@etelios/shared/lib/auth-redirect'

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
/** Role super-admin OR platform identity permissions from /auth/profile (not tenant-only route strings). */
async function userMayAccessAdminMfe(user: Record<string, unknown> | null | undefined): Promise<boolean> {
  if (!user) return false
  const userRole = (user.role || user.userRole) as string | undefined
  const normalizedRole = userRole?.toLowerCase().replace(/[_\s]/g, '-')
  if (normalizedRole === 'super-admin' || normalizedRole === 'superadmin') return true
  try {
    const { hasAnyPermission, PLATFORM_SUPER_ADMIN_IDENTITY_CODES } = await import('@etelios/shared')
    const perms = user.permissions
    if (Array.isArray(perms) && perms.length > 0) {
      return hasAnyPermission({ permissions: perms as string[] }, [...PLATFORM_SUPER_ADMIN_IDENTITY_CODES])
    }
  } catch {
    return false
  }
  return false
}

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

    const token = request.cookies.get('access_token')?.value ||
                 request.cookies.get('auth-token')?.value ||
                 request.headers.get('authorization')?.replace('Bearer ', '')

    // [DEBUG]
    console.log('[middleware][cookie] token extracted:', token ? token.slice(0,20)+'...' : 'NONE')

    if (!token) {
      console.log('[middleware][cookie] redirecting to login, reason:', 'no_token_in_cookie_or_authz')
      return NextResponse.redirect(getShellLoginUrlSafe(request))
    }

    if (token.startsWith('mock_access_token_') || token.startsWith('mock_')) {
      console.log('[middleware][cookie] redirecting to login, reason:', 'mock_token_rejected')
      return NextResponse.redirect(getShellLoginUrlSafe(request))
    }

    const user = await validateJWTToken(token)

    // [DEBUG]
    console.log('[middleware][cookie] validateJWTToken result:', user ? { role: user.role, email: user.email } : 'NULL')

    if (!user) {
      console.log('[middleware][cookie] redirecting to login, reason:', 'validateJWTToken_returned_null')
      return NextResponse.redirect(getShellLoginUrlSafe(request))
    }

    const allowed = await userMayAccessAdminMfe(user as Record<string, unknown>)

    // [DEBUG]
    console.log('[middleware][cookie] userMayAccess:', allowed)

    if (!allowed) {
      console.warn(`❌ [Admin MFE] Access denied (need super-admin role or platform identity permissions)`)
      console.log('[middleware][cookie] redirecting to login, reason:', 'userMayAccessAdminMfe_false')
      return NextResponse.redirect(getShellLoginUrlSafe(request))
    }

    console.log(`✅ [Admin MFE] Platform admin access granted`)

    return null
  } catch (error) {
    console.error('❌ Token validation error:', error)
    console.log('[middleware][cookie] redirecting to login, reason:', 'caught_exception')
    return NextResponse.redirect(getShellLoginUrlSafe(request))
  }
}

export async function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl
  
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
  
  // CRITICAL: Handle token transfer from URL params
  // When Shell navigates with token, set cookie and redirect to clean URL
  const tokenParam = searchParams.get('token')
  const authCodeParam = searchParams.get('_auth_code')
  const codeParam = searchParams.get('code')
  const tokenJustSet = searchParams.get('_token_just_set')
  const hasAuthParams = searchParams.has('_auth_code') || 
                        searchParams.has('_nav_ctx') ||
                        tokenParam ||
                        codeParam ||
                        tokenJustSet
  
  if (hasAuthParams) {
    console.log('🔓 [Admin MFE] Auth params detected in URL')
    
    // If request came right after token was set, clean URL and proceed
    if (tokenJustSet) {
      console.log('✅ [Admin MFE] Token was just set, cleaning URL and proceeding')
      const cleanUrl = new URL(request.url)
      cleanUrl.searchParams.delete('_token_just_set')
      
      // If there are no other params, redirect to clean URL
      if (cleanUrl.searchParams.toString() === '') {
        return NextResponse.redirect(cleanUrl)
      }
      
      // Otherwise, rewrite to clean URL and proceed
      return NextResponse.rewrite(cleanUrl)
    }
    
    // Extract token from either 'token' or '_auth_code' param
    const extractedToken = tokenParam || authCodeParam

    // [DEBUG]
    console.log('[middleware][url] token extracted:', extractedToken ? extractedToken.slice(0,20)+'...' : 'NONE')

    // If token is present in URL params, validate it first before setting cookie
    if (extractedToken && extractedToken.length > 20 && !extractedToken.includes('mock')) {
      console.log('🔐 [Admin MFE] Token found in URL params, validating before cookie set')

      try {
        // CRITICAL: Validate token BEFORE setting cookie
        const { validateJWTToken } = await import('@etelios/shared/lib/auth-redirect')
        const user = await validateJWTToken(extractedToken)

        // [DEBUG]
        console.log('[middleware][url] validateJWTToken result:', user ? { role: user.role, email: user.email } : 'NULL')

        if (!user) {
          console.error('❌ [Admin MFE] Invalid token in URL params')
          console.log('[middleware][url] redirecting to login, reason:', 'validateJWTToken_returned_null')
          return NextResponse.redirect(getShellLoginUrlSafe(request))
        }

        const allowed = await userMayAccessAdminMfe(user as Record<string, unknown>)

        // [DEBUG]
        console.log('[middleware][url] userMayAccess:', allowed)

        if (!allowed) {
          console.warn(`❌ [Admin MFE] Access denied for Admin MFE (role or profile permissions)`)
          console.log('[middleware][url] redirecting to login, reason:', 'userMayAccessAdminMfe_false')
          return NextResponse.redirect(getShellLoginUrlSafe(request))
        }

        console.log(`✅ [Admin MFE] Valid token for platform admin`)
        
        // Create response with redirect to clean URL
        const cleanUrl = new URL(request.url)
        cleanUrl.searchParams.delete('token')
        cleanUrl.searchParams.delete('code')
        cleanUrl.searchParams.delete('refreshToken')
        cleanUrl.searchParams.delete('user')
        cleanUrl.searchParams.delete('_auth_code')
        cleanUrl.searchParams.delete('_nav_ctx')
        
        // Add a flag to skip validation on next request (cookie is fresh)
        cleanUrl.searchParams.set('_token_just_set', '1')
        
        const response = NextResponse.redirect(cleanUrl)
        
        // Set token cookie (non-HttpOnly so client can read, but middleware can also use)
        const isProduction = process.env.NODE_ENV === 'production'
        const maxAge = 7 * 24 * 60 * 60 // 7 days
        
        response.cookies.set('access_token', extractedToken, {
          path: '/',
          maxAge: maxAge,
          sameSite: 'lax',
          secure: isProduction,
          httpOnly: false, // Allow client-side access for API calls
        })
        
        console.log('✅ [Admin MFE] Token cookie set, redirecting to clean URL')
        return response
      } catch (error) {
        console.error('❌ [Admin MFE] Error validating token from URL:', error)
        console.log('[middleware][url] redirecting to login, reason:', 'caught_exception')
        return NextResponse.redirect(getShellLoginUrlSafe(request))
      }
    }
    
    // For other auth params, allow request to proceed
    console.log('🔓 [Admin MFE] Allowing request with auth params - NavigationContextHandler will process')
    return NextResponse.next()
  }
  
  // Protected routes that require super-admin access
  const protectedRoutes = [
    '/super-admin',
    '/tenants',
    '/platform',
    '/system',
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
