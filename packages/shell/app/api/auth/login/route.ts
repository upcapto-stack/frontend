import { NextRequest, NextResponse } from 'next/server'
import { getBackendApiBaseUrl, getBackendApiUrl } from '@/lib/backend-api-config'
import { getMicroserviceUrlForServer } from '@/lib/microservice-urls'

const API_BASE_URL = getBackendApiBaseUrl()
const BACKEND_API_URL = getBackendApiUrl()
const AUTH_API_URL = `${BACKEND_API_URL}/auth`

/** Backend may return role as string or { name } — normalize for redirect checks */
function roleStringForRedirect(role: unknown): string {
  if (role == null) return ''
  if (typeof role === 'string') return role.toLowerCase().trim()
  if (typeof role === 'object' && role !== null && 'name' in role) {
    const n = (role as { name?: unknown }).name
    if (n != null) return String(n).toLowerCase().trim()
  }
  return String(role).toLowerCase().trim()
}

// Login backend URL (from env): NEXT_PUBLIC_API_BASE_URL or NEXT_PUBLIC_DEFAULT_BACKEND_URL
// Hit URL: <BACKEND_API_URL>/auth/login e.g. <base>/api/auth/login

// POST /api/auth/login - User login
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate required fields - support both 'email' and 'emailOrEmployeeId'
    const emailOrEmployeeId = body.email || body.emailOrEmployeeId
    const password = body.password
    const tenantId = body.tenantId || body.tenant || body.tenantSlug

    if (!emailOrEmployeeId || !password) {
        return NextResponse.json(
          { 
            success: false, 
          error: 'email/emailOrEmployeeId and password are required',
            message: 'Validation failed'
          },
          { status: 400 }
        )
      }

    // Backend multi-tenant auth expects: email, password, tenantId
    // First login: backend MUST return 200 with user + accessToken + mustChangePassword (or force_change_password)
    // so user is redirected to change-password instead of getting "Access denied".
    const backendRequestBody: Record<string, string> =
      tenantId && typeof tenantId === 'string' && tenantId.trim()
        ? { email: emailOrEmployeeId, password: password, tenantId: tenantId.trim() }
        : { emailOrEmployeeId: emailOrEmployeeId, password: password }

    // Try to login via backend API
    const possibleEndpoints = [
      `${AUTH_API_URL}/login`,
      `${BACKEND_API_URL}/auth/login`,
      `${BACKEND_API_URL}/auth/login`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
  // Log attempt (mask password) for debugging - avoid printing raw passwords
  console.log('🔍 Trying to login user at backend endpoint:', backendUrl)
  console.log('🔐 Login attempt for:', { emailOrEmailOrEmployeeId: backendRequestBody.email || backendRequestBody.emailOrEmployeeId, tenantId: backendRequestBody.tenantId || '(none)', password: backendRequestBody.password ? '***' : '(empty)' })
        
        // Enhanced diagnostics
        console.log('🌐 Network diagnostic info:', {
          endpoint: backendUrl,
          nodeVersion: process.version,
          platform: process.platform,
          arch: process.arch,
          env: {
            NODE_TLS_REJECT_UNAUTHORIZED: process.env.NODE_TLS_REJECT_UNAUTHORIZED || 'not set',
            NODE_ENV: process.env.NODE_ENV,
            NEXT_PUBLIC_API_BASE_URL: API_BASE_URL || 'not set'
          },
          timestamp: new Date().toISOString()
        })
        
        response = await fetch(backendUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            })
          },
          body: JSON.stringify(backendRequestBody),
          credentials: 'include',
          signal: AbortSignal.timeout(30000), // 30 second timeout
        })
        
        console.log('📡 Backend response status:', response.status, response.statusText)

        if (response.ok) {
          const result = await response.json()
          console.log('✅ Successfully logged in user at backend endpoint')
          console.log('📦 Backend response format:', result.success ? 'wrapped' : 'direct')
          
          // Return the response in the format expected by authService
          // Backend might return { success: true, data: {...} } or direct { user, accessToken, ... }
          let authResponse
          if (result.success && result.data) {
            // Backend returns: { success: true, data: { user, accessToken, refreshToken } }
            authResponse = {
              user: result.data.user,
              accessToken: result.data.accessToken || result.data.token,
              refreshToken: result.data.refreshToken || result.data.refresh_token,
              expiresIn: result.data.expiresIn || result.data.expires_in || 3600
            }
          } else if (result.user && (result.accessToken || result.token)) {
            // Backend returns: { user, accessToken, refreshToken } directly
            authResponse = {
              user: result.user,
              accessToken: result.accessToken || result.token,
              refreshToken: result.refreshToken || result.refresh_token,
              expiresIn: result.expiresIn || result.expires_in || 3600
            }
          } else {
            // If backend returns different format, try to extract what we can
            authResponse = {
              user: result.user || result,
              accessToken: result.accessToken || result.token || result.access_token,
              refreshToken: result.refreshToken || result.refresh_token,
              expiresIn: result.expiresIn || result.expires_in || 3600
            }
          }
          
          // SECURITY: TenantId MUST come from JWT token, not from backend response
          // The authStore will derive tenant from token via tenant-resolver
          // This ensures single source of truth and prevents tenant spoofing
          console.log('✅ Login successful - tenant will be derived from JWT token')
          
          // Validate that we have the required fields
          if (!authResponse.user || !authResponse.accessToken) {
            console.error('❌ Invalid response format - missing user or accessToken')
            return NextResponse.json(
              { 
                success: false, 
                error: 'Invalid response format from server',
                message: 'Server returned incomplete authentication data'
              },
              { status: 500 }
            )
          }

          // First-login / must change password: support all backend field names (employee + admin, any role)
          const u = authResponse.user as Record<string, unknown>
          const d = result?.data as Record<string, unknown> | undefined
          const r = result as Record<string, unknown>
          const mustChangePasswordFromBackend = !!(
            u?.force_change_on_first_login ||
            u?.forceChange ||
            u?.mustChangePassword ||
            u?.force_change ||
            u?.force_change_password ||
            u?.passwordTemporary ||
            u?.password_temporary ||
            (typeof u?.isFirstLogin === 'boolean' && u.isFirstLogin) ||
            d?.mustChangePassword ||
            d?.passwordTemporary ||
            r?.mustChangePassword ||
            r?.passwordTemporary
          )
          if (mustChangePasswordFromBackend) {
            (authResponse.user as Record<string, unknown>).mustChangePassword = true;
            (authResponse.user as Record<string, unknown>).passwordTemporary =
              (authResponse.user as Record<string, unknown>).passwordTemporary ?? true
          }
          
          console.log('✅ Authentication successful, setting cookie')

          const resultUser = (result?.data as Record<string, unknown> | undefined)?.user as
            | Record<string, unknown>
            | undefined
          
          // CRITICAL: Return JSON with redirect URL instead of HTTP redirect
          // This allows client to read the redirect URL and navigate
          // Cookie is set in response headers - client navigates after cookie is set
          
          // Determine redirect path based on role
          let redirectPath = '/dashboard'
          const userRole = roleStringForRedirect(authResponse.user?.role)
          
          // Debug: Log role for troubleshooting
          console.log('🔍 User role from backend:', userRole)
          console.log('🔍 Full user object:', JSON.stringify(authResponse.user, null, 2))
          
          // All admin roles (admin, tenant-admin, super-admin) redirect to /tenant-admin
          // userRole is already .toLowerCase() — include compact / backend variants (e.g. tenantadmin, administrator)
          if (userRole === 'admin' ||
              userRole === 'administrator' ||
              userRole === 'sysadmin' ||
              userRole === 'system-admin' ||
              userRole === 'system_admin' ||
              userRole === 'tenant-admin' ||
              userRole === 'tenant_admin' ||
              userRole === 'tenantadmin' ||
              userRole === 'super-admin' ||
              userRole === 'super_admin' ||
              userRole === 'superadmin' ||
              (typeof userRole === 'string' &&
                userRole.includes('tenant') &&
                userRole.includes('admin')) ||
              (typeof userRole === 'string' &&
                userRole.includes('super') &&
                userRole.includes('admin'))) {
            // All admin types redirect to /tenant-admin (Shell internal route)
            redirectPath = '/tenant-admin'
            console.log('✅ Admin role detected (', userRole, '), redirecting to:', redirectPath)
          } else if (userRole === 'hr' || userRole === 'hr-head' || userRole === 'hr-manager' || userRole === 'hr-staff') {
            // For HR roles, redirect to HRMS if configured. Use server helper so redirect stays on custom domain (app.etelios.com), not ALB.
            const host = request.headers.get('host')
            const protocol = request.headers.get('x-forwarded-proto') || 'https'
            const hrmsUrl = getMicroserviceUrlForServer(process.env.NEXT_PUBLIC_HRMS_URL, host, protocol)
            if (hrmsUrl) {
              redirectPath = `${hrmsUrl.replace(/\/+$/, '')}/`
            } else {
              redirectPath = '/dashboard'
            }
          } else {
            // Default fallback for other roles
            console.log('⚠️ Unknown role:', userRole, '- using default redirect:', redirectPath)
          }
          
          console.log('📍 Final redirect path:', redirectPath)
          
          // CRITICAL: Return JSON response instead of HTTP redirect
          // This allows client to read redirect path from JSON body
          // Opaque redirects (with redirect: 'manual') don't expose headers
          
          // Set HttpOnly cookie (server-side only, secure)
          const isProduction = process.env.NEXT_PUBLIC_APP_ENV === 'production'
          const host = request.headers.get('host') || ''
          const isLocalhost = host.includes('localhost') || host.includes('127.0.0.1')
          const isSecure = (process.env.NEXT_PUBLIC_COOKIE_SECURE === 'true' || isProduction) && !isLocalhost
          
          // CRITICAL: Cookie domain configuration for cross-port sharing
          // For localhost: Cannot use .localhost (browser restriction)
          // For production: Use configured domain (e.g., .example.com)
          let cookieDomain: string | undefined = undefined
          if (!isLocalhost && isProduction) {
            const domain = process.env.NEXT_PUBLIC_COOKIE_DOMAIN
            if (domain) {
              // Domain should start with . for subdomain sharing
              cookieDomain = domain.startsWith('.') ? domain : `.${domain}`
            }
          }
          // Note: For localhost, we cannot set domain (browser restriction)
          // Token passing via URL params handles cross-port auth
          
          // CRITICAL: Use 'Lax' for localhost to ensure cookie is sent with top-level navigation
          // 'Strict' would prevent cookie from being sent on redirect from login
          // 'None' requires Secure=true, which won't work on localhost
          // 'Lax' is the best choice - allows cookie on top-level navigation
          const sameSite = isLocalhost ? 'Lax' : (isProduction ? 'Strict' : 'Lax')
          // Increase maxAge to 7 days for better persistence
          // Token refresh will handle actual token expiration
          const maxAge = 7 * 24 * 60 * 60 // 7 days (cookie lifetime)
          
          console.log('🍪 Cookie configuration:', {
            host,
            isLocalhost,
            isSecure,
            sameSite,
            maxAge,
            httpOnly: true,
            domain: cookieDomain || 'not set (localhost restriction)',
            note: cookieDomain ? 'Cookie will be shared across subdomains' : 'Cookie is origin-specific (localhost)'
          })
          
          // Create JSON response with redirect path
          // CRITICAL: Include accessToken in response so client can store it in localStorage
          // Backend expects Authorization: Bearer <token> header for authenticated requests
          const jsonResponse = NextResponse.json({
            success: true,
            redirectPath: redirectPath,
            accessToken: authResponse.accessToken, // Include token for client-side storage
            refreshToken: authResponse.refreshToken, // Include refresh token
            mustChangePassword: mustChangePasswordFromBackend || (authResponse.user as Record<string, unknown>).mustChangePassword,
            passwordTemporary: (authResponse.user as Record<string, unknown>).passwordTemporary ?? mustChangePasswordFromBackend,
            user: {
              id: authResponse.user.id || (authResponse.user as Record<string, unknown>)._id,
              email: authResponse.user.email,
              role: authResponse.user.role,
              name: authResponse.user.name || (authResponse.user as Record<string, unknown>).fullName,
              mustChangePassword: mustChangePasswordFromBackend || (authResponse.user as Record<string, unknown>).mustChangePassword,
              passwordTemporary: (authResponse.user as Record<string, unknown>).passwordTemporary ?? mustChangePasswordFromBackend,
              tenantId: (u.tenantId ?? resultUser?.tenantId) as string | undefined,
              employeeId: (u.employeeId ?? u.employee_id ?? resultUser?.employeeId ?? resultUser?.employee_id) as
                | string
                | undefined,
            },
            data: {
              user: {
                id: authResponse.user.id || (authResponse.user as Record<string, unknown>)._id,
                email: authResponse.user.email,
                role: authResponse.user.role,
                name: authResponse.user.name || (authResponse.user as Record<string, unknown>).fullName,
                mustChangePassword: mustChangePasswordFromBackend || (authResponse.user as Record<string, unknown>).mustChangePassword,
                passwordTemporary: (authResponse.user as Record<string, unknown>).passwordTemporary ?? mustChangePasswordFromBackend,
                tenantId: (u.tenantId ?? resultUser?.tenantId) as string | undefined,
                employeeId: (u.employeeId ?? u.employee_id ?? resultUser?.employeeId ?? resultUser?.employee_id) as
                  | string
                  | undefined,
              },
              accessToken: authResponse.accessToken,
              refreshToken: authResponse.refreshToken,
              mustChangePassword: mustChangePasswordFromBackend,
              passwordTemporary: (authResponse.user as Record<string, unknown>).passwordTemporary ?? mustChangePasswordFromBackend
            }
          })
          
          // Access token cookie - HttpOnly for security
          // CRITICAL: Ensure cookie is set with proper settings
          const cookieOptions: {
            path: string
            maxAge: number
            sameSite: 'lax' | 'strict' | 'none'
            secure: boolean
            httpOnly: boolean
            domain?: string
          } = {
            path: '/',
            maxAge: maxAge,
            sameSite: sameSite as 'lax' | 'strict' | 'none',
            secure: isSecure,
            httpOnly: true, // CRITICAL: HttpOnly prevents client-side access
          }
          
          // Set domain only if configured (production) - localhost cannot use domain
          if (cookieDomain) {
            cookieOptions.domain = cookieDomain
          }
          
          jsonResponse.cookies.set('access_token', authResponse.accessToken, cookieOptions)
          
          // CRITICAL: Also set a non-HttpOnly cookie for client-side verification
          // This helps debug if HttpOnly cookie is not being set
          if (!isProduction || isLocalhost) {
            jsonResponse.cookies.set('access_token_check', 'set', {
              path: '/',
              maxAge: 60, // 1 minute - just for verification
              sameSite: sameSite as 'lax' | 'strict' | 'none',
              secure: isSecure,
              httpOnly: false, // Non-HttpOnly so we can check it client-side
            })
          }
          
          // Refresh token cookie - HttpOnly for security
          if (authResponse.refreshToken) {
            jsonResponse.cookies.set('refresh_token', authResponse.refreshToken, {
              path: '/',
              maxAge: 30 * 24 * 60 * 60, // 30 days
              sameSite: sameSite as 'lax' | 'strict' | 'none',
              secure: isSecure,
              httpOnly: true // CRITICAL: HttpOnly prevents client-side access
            })
          }
          
          // CRITICAL: Verify cookie is actually set
          const cookieValue = jsonResponse.cookies.get('access_token')?.value
          console.log('🍪 Cookie set verification:', {
            cookieSet: !!cookieValue,
            cookieLength: cookieValue?.length || 0,
            cookiePreview: cookieValue?.substring(0, 20) + '...' || 'null'
          })
          
          console.log('🍪 Set HttpOnly cookies and returning redirect path:', redirectPath, {
            sameSite,
            secure: isSecure,
            isLocalhost,
            httpOnly: true
          })
          
          // Return JSON response with redirect path
          return jsonResponse
        } else {
          const errorData = await response.json().catch(() => ({}))
          console.error('❌ Login failed:', response.status, errorData)
          // Return backend error if available
          if (errorData.error || errorData.message) {
            return NextResponse.json(
              { 
                success: false, 
                error: errorData.error || 'Login failed',
                message: errorData.message || 'Invalid credentials'
              },
              { status: response.status }
            )
          }
          // If no error data, return generic error
          return NextResponse.json(
            { 
              success: false, 
              error: 'Login failed',
              message: `HTTP ${response.status}: ${response.statusText}`
            },
            { status: response.status }
          )
        }
      } catch (error) {
        lastError = error as Error
        // Enhanced error logging with more details
        console.error('❌ Detailed fetch error:', {
          endpoint: backendUrl,
          errorType: error?.constructor?.name || 'Unknown',
          errorMessage: error instanceof Error ? error.message : 'Unknown error',
          errorStack: error instanceof Error ? error.stack : 'No stack trace',
          errorCause: error instanceof Error ? (error as any).cause : undefined,
          errorCode: (error as any)?.code,
          errorErrno: (error as any)?.errno,
          errorSyscall: (error as any)?.syscall,
          timestamp: new Date().toISOString()
        })
        console.warn('❌ Failed to login user at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed - return error
    console.error(`All backend endpoints failed for user login. Last error:`, lastError?.message)
    
    // Check if this is a network/connection error vs 404
    const isNotFound = lastError?.message?.includes('404') || 
                      lastError?.message?.includes('not found') ||
                      lastError?.message?.includes('Failed to fetch')
    
    return NextResponse.json(
      { 
        success: false, 
        error: isNotFound ? 'The requested resource was not found' : 'Backend API unavailable',
        message: isNotFound 
          ? 'Authentication service is not available. Please check your configuration.' 
          : 'Backend API is unavailable. Please try again later.' 
      },
      { status: isNotFound ? 404 : 503 }
    )

  } catch (error) {
    console.error('Error in login API:', error)
    const errorMessage = error instanceof Error ? error.message : 'Unknown error'
    return NextResponse.json(
      { 
        success: false, 
        error: errorMessage.includes('not found') ? 'The requested resource was not found' : 'Login failed',
        message: 'Internal server error' 
      },
      { status: 500 }
    )
  }
}

