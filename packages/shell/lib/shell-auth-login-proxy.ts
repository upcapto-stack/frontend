import { NextRequest, NextResponse } from 'next/server'
import {
  mergePermissionsFromJwtPayload,
  resolvePostLoginShellPath,
  parseDefaultLandingPath,
  explicitShellPathFromRole,
  hasAnyPermission,
  PLATFORM_SUPER_ADMIN_IDENTITY_CODES,
  TENANT_ADMIN_AREA_PERMISSION_CODES,
  parseEffectiveCodesFromPermissionPayload,
  parsePermRevFromPermissionPayload,
} from '@etelios/shared'
import {
  BackendConfigError,
  getBackendApiBaseForBffRequest,
} from '@/lib/backend-api-config'
import { getConfiguredAdminMfeBaseUrl, getMicroserviceUrlForServer } from '@/lib/microservice-urls'

const MAX_SAFE_COOKIE_VALUE_BYTES = 3800

/** Auth payloads sometimes include `permission_denials` but still list denied codes in `permissions` — shell nav uses the merged list, so strip denials here. */
function collectPermissionDenialCodes(
  user: Record<string, unknown> | undefined,
  data: Record<string, unknown> | undefined
): Set<string> {
  const out = new Set<string>()
  const add = (arr: unknown) => {
    if (!Array.isArray(arr)) return
    for (const x of arr) {
      if (typeof x === 'string' && x.trim()) out.add(x.trim())
    }
  }
  if (user) {
    add(user.permission_denials)
    add(user.permissionDenials)
  }
  if (data) {
    add(data.permission_denials)
    add(data.permissionDenials)
  }
  return out
}

function applyPermissionDenials(perms: string[], deny: Set<string>): string[] {
  if (deny.size === 0) return perms
  return perms.filter((p) => typeof p === 'string' && p.trim() && !deny.has(p.trim()))
}

// Login backend URL (from env): BACKEND_API_BASE_URL / INTERNAL_API_BASE_URL / NEXT_PUBLIC_* (see backend-api-config)
// Hit URL: <BACKEND_API_URL>/auth/login e.g. <base>/api/auth/login

// POST /api/auth/login - User login
export async function proxyShellAuthLoginPost(request: NextRequest) {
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

    let apiBase: string
    let resolvedBase: string
    try {
      const resolved = getBackendApiBaseForBffRequest(request)
      resolvedBase = resolved.base
      apiBase = resolved.api
    } catch (e) {
      if (e instanceof BackendConfigError) {
        console.error('[BFF][auth/login] backend config error', {
          code: e.code,
          error: e.message,
          requestHost: request.headers.get('host') ?? null,
        })
        return NextResponse.json(
          {
            success: false,
            source: 'BFF',
            upstream: '(not resolved)',
            error: e.message,
          },
          { status: 500 }
        )
      }
      throw e
    }

    console.info('[BFF][auth/login] resolved upstream', {
      base: resolvedBase,
      api: apiBase,
      requestHost: request.headers.get('host') ?? null,
    })

    const AUTH_API_URL = `${apiBase}/auth`
    // Primary: .../api/auth/login. Some stacks expose the same under different path shapes — try once.
    const possibleEndpoints = [...new Set([`${AUTH_API_URL}/login`, `${apiBase}/auth/login`])]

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
            BFF_resolvedBase: resolvedBase,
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
          
          const uLogin = authResponse.user as Record<string, unknown>
          let permList = Array.isArray(uLogin.permissions) ? (uLogin.permissions as string[]) : []
          const fromWrapped = parseEffectiveCodesFromPermissionPayload(result)
          const fromData = parseEffectiveCodesFromPermissionPayload(
            (result as { data?: unknown })?.data
          )
          if (fromWrapped !== null) {
            permList = [...new Set([...permList, ...fromWrapped])]
          }
          if (fromData !== null) {
            permList = [...new Set([...permList, ...fromData])]
          }
          const denialCodes = collectPermissionDenialCodes(
            uLogin,
            (result as { data?: Record<string, unknown> }).data
          )
          permList = applyPermissionDenials(permList, denialCodes)

          const baseForMerge = {
            ...(authResponse.user as object),
            permissions: permList,
          } as { role?: string | null; permissions?: string[] }
          const mergedForRedirect = mergePermissionsFromJwtPayload(baseForMerge, authResponse.accessToken)
          const loginPermRev =
            parsePermRevFromPermissionPayload(result) ??
            parsePermRevFromPermissionPayload((result as { data?: unknown })?.data) ??
            (mergedForRedirect as { permRev?: number }).permRev
          const mergedPerms = (mergedForRedirect as { permissions?: string[] }).permissions
          const fromMerge = Array.isArray(mergedPerms) ? mergedPerms : permList
          /** JWT sometimes sends `permissions: []` while login envelope lists effective codes — do not wipe those. */
          const loginPermissions = fromMerge.length > 0 ? fromMerge : permList

          const mergedForRedirectPath = {
            ...(mergedForRedirect as Record<string, unknown>),
            permissions: loginPermissions,
            ...(typeof loginPermRev === 'number' && Number.isFinite(loginPermRev) ? { permRev: loginPermRev } : {}),
          } as typeof mergedForRedirect

          const loginEnvelope = (result.success && result.data ? result.data : result) as Record<string, unknown>
          const apiLanding = parseDefaultLandingPath(loginEnvelope.defaultLandingPath)

          let redirectPath = apiLanding ?? resolvePostLoginShellPath(mergedForRedirectPath)
          const explicitRoleLanding = explicitShellPathFromRole(uLogin.role)
          // Platform super-admin: only send users to external Admin MFE when its URL is configured.
          // Never use shell `/super-admin` as redirect when env is missing — that route only proxies to Admin MFE and shows a dead-end modal.
          if (hasAnyPermission(mergedForRedirectPath, [...PLATFORM_SUPER_ADMIN_IDENTITY_CODES])) {
            const adminBase = getConfiguredAdminMfeBaseUrl()
            if (adminBase) {
              redirectPath = `${adminBase}/super-admin`
            }
          } else if (!apiLanding && !explicitRoleLanding) {
            const hrmsEntryCodes = [
              'route:/hrms',
              'route:/employees',
              'route:/attendance',
              'route:/payroll',
              'hrms:access',
            ]
            // Guardrail: only auto-hop to HRMS when role does not already map to a shell landing.
            // This prevents employees/managers with broad HRMS capability codes from being forced
            // away from their intended shell dashboard in production.
            if (
              hasAnyPermission(mergedForRedirectPath, hrmsEntryCodes) &&
              !hasAnyPermission(mergedForRedirectPath, [...TENANT_ADMIN_AREA_PERMISSION_CODES])
            ) {
              const host = request.headers.get('host')
              const protocol = request.headers.get('x-forwarded-proto') || 'https'
              const hrmsUrl = getMicroserviceUrlForServer(process.env.NEXT_PUBLIC_HRMS_URL, host, protocol)
              if (hrmsUrl) redirectPath = `${hrmsUrl.replace(/\/+$/, '')}/`
            }
          }
          
          const defaultLandingPathForResponse =
            apiLanding ??
            explicitShellPathFromRole(uLogin.role) ??
            '/dashboard'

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
            defaultLandingPath: defaultLandingPathForResponse,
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
              permissions: loginPermissions,
              ...(typeof loginPermRev === 'number' && Number.isFinite(loginPermRev) ? { permRev: loginPermRev } : {}),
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
                permissions: loginPermissions,
                ...(typeof loginPermRev === 'number' && Number.isFinite(loginPermRev) ? { permRev: loginPermRev } : {}),
              },
              accessToken: authResponse.accessToken,
              refreshToken: authResponse.refreshToken,
              mustChangePassword: mustChangePasswordFromBackend,
              passwordTemporary: (authResponse.user as Record<string, unknown>).passwordTemporary ?? mustChangePasswordFromBackend,
              defaultLandingPath: defaultLandingPathForResponse,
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
          
          const accessTokenForCookie =
            typeof authResponse.accessToken === 'string' ? authResponse.accessToken : ''
          const canSetAccessCookie =
            accessTokenForCookie.length > 0 && accessTokenForCookie.length <= MAX_SAFE_COOKIE_VALUE_BYTES

          if (canSetAccessCookie) {
            jsonResponse.cookies.set('access_token', accessTokenForCookie, cookieOptions)
          } else {
            // Avoid silent browser drops when token is too large for a cookie (~4KB browser limit).
            jsonResponse.cookies.set('access_token', '', {
              path: '/',
              maxAge: 0,
              sameSite: sameSite as 'lax' | 'strict' | 'none',
              secure: isSecure,
              httpOnly: true,
            })
            jsonResponse.headers.set('x-auth-cookie-skipped', 'access_token_too_large')
            console.warn('⚠️ access_token cookie skipped: value too large', {
              tokenLength: accessTokenForCookie.length,
              safeLimit: MAX_SAFE_COOKIE_VALUE_BYTES,
            })
          }
          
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
            cookiePreview: cookieValue?.substring(0, 20) + '...' || 'null',
            skippedAsTooLarge: !canSetAccessCookie,
            tokenLength: accessTokenForCookie.length,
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

    const upstreamError =
      lastError?.message && lastError.message.length > 0
        ? lastError.message
        : 'All upstream auth endpoints failed'

    console.error('[BFF][auth/login] upstream failed', {
      upstream: apiBase,
      lastError: lastError ? lastError.message : null,
    })

    return NextResponse.json(
      {
        success: false,
        source: 'BFF',
        upstream: apiBase,
        error: upstreamError,
      },
      { status: 502 }
    )
  } catch (error) {
    if (error instanceof BackendConfigError) {
      console.error('[BFF][auth/login] config', {
        code: error.code,
        error: error.message,
        requestHost: request.headers.get('host') ?? null,
      })
      return NextResponse.json(
        {
          success: false,
          source: 'BFF',
          upstream: '(not resolved)',
          error: error.message,
        },
        { status: 500 }
      )
    }
    console.error('[BFF][auth/login] unexpected', error)
    return NextResponse.json(
      { success: false, source: 'BFF', upstream: '(not resolved)', error: 'Internal server error' },
      { status: 500 }
    )
  }
}
