import { NextRequest, NextResponse } from 'next/server'
import { parseDefaultLandingPath } from '@etelios/shared'

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || ''
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const AUTH_API_URL = `${BACKEND_API_URL}/auth`

// POST /api/auth/change-password - Change password
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate required fields
    const requiredFields = ['currentPassword', 'newPassword']
    for (const field of requiredFields) {
      if (!body[field]) {
        return NextResponse.json(
          {
            success: false,
            error: `${field} is required`,
            message: 'Validation failed'
          },
          { status: 400 }
        )
      }
    }

    // Auth precedence — cookie token (set on login) wins, Authorization
    // header (set when the change-password page passes `temp_auth_token`)
    // is the fallback. Reject early when neither is present so we don't
    // make a useless backend call.
    const cookieToken =
      request.cookies.get('access_token')?.value ||
      request.cookies.get('auth-token')?.value ||
      null
    const headerAuth = request.headers.get('authorization')
    const authHeader = cookieToken ? `Bearer ${cookieToken}` : (headerAuth || null)
    if (!authHeader) {
      return NextResponse.json(
        { success: false, error: 'UNAUTHORIZED', message: 'Authentication required' },
        { status: 401 }
      )
    }

    // Try to change password via backend API
    const possibleEndpoints = [
      `${AUTH_API_URL}/change-password`,
      `${BACKEND_API_URL}/auth/change-password`,
      `${API_BASE_URL}/api/auth/change-password`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to change password at backend endpoint')

        response = await fetch(backendUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': authHeader,
          },
          body: JSON.stringify({
            currentPassword: body.currentPassword,
            newPassword: body.newPassword
          }),
          credentials: 'include',
          signal: AbortSignal.timeout(15000)
        })

        if (response.ok) {
          const result = await response.json()
          console.log('✅ Successfully changed password at backend endpoint')

          // Extract auth-related fields if present so client can store new tokens
          let authResponse: any = null
          if (result.success && result.data) {
            authResponse = {
              user: result.data.user,
              accessToken: result.data.accessToken || result.data.token || result.data.access_token,
              refreshToken: result.data.refreshToken || result.data.refresh_token,
              expiresIn: result.data.expiresIn || result.data.expires_in || 3600
            }
          } else if (result.user && (result.accessToken || result.token || result.access_token)) {
            authResponse = {
              user: result.user,
              accessToken: result.accessToken || result.token || result.access_token,
              refreshToken: result.refreshToken || result.refresh_token,
              expiresIn: result.expiresIn || result.expires_in || 3600
            }
          } else {
            authResponse = {
              user: result.user || result.data || result,
              accessToken: result.accessToken || result.token || result.access_token,
              refreshToken: result.refreshToken || result.refresh_token,
              expiresIn: result.expiresIn || result.expires_in || 3600
            }
          }

          const landingFromUpstream = parseDefaultLandingPath(
            (result.data as Record<string, unknown> | undefined)?.defaultLandingPath
          )

          // Build JSON response
          const jsonResponse = NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Password changed successfully',
            accessToken: authResponse.accessToken,
            refreshToken: authResponse.refreshToken,
            ...(landingFromUpstream ? { defaultLandingPath: landingFromUpstream } : {}),
            user: authResponse.user ? {
              id: authResponse.user.id || authResponse.user._id,
              email: authResponse.user.email,
              role: authResponse.user.role,
              name: authResponse.user.name || authResponse.user.fullName
            } : undefined
          })

          // If we have tokens, set HttpOnly cookies like /api/auth/login does
          if (authResponse.accessToken) {
            const isProduction = process.env.NEXT_PUBLIC_APP_ENV === 'production'
            const host = request.headers.get('host') || ''
            const isLocalhost = host.includes('localhost') || host.includes('127.0.0.1')
            const isSecure = (process.env.NEXT_PUBLIC_COOKIE_SECURE === 'true' || isProduction) && !isLocalhost
            let cookieDomain: string | undefined = undefined
            if (!isLocalhost && isProduction) {
              const domain = process.env.NEXT_PUBLIC_COOKIE_DOMAIN
              if (domain) cookieDomain = domain.startsWith('.') ? domain : `.${domain}`
            }
            const sameSite = isLocalhost ? 'Lax' : (isProduction ? 'Strict' : 'Lax')
            const maxAge = 7 * 24 * 60 * 60

            const cookieOptions: {
              path: string
              maxAge: number
              sameSite: 'lax' | 'strict' | 'none'
              secure: boolean
              httpOnly: boolean
              domain?: string
            } = {
              path: '/',
              maxAge,
              sameSite: sameSite as 'lax' | 'strict' | 'none',
              secure: isSecure,
              httpOnly: true
            }
            if (cookieDomain) cookieOptions.domain = cookieDomain

            jsonResponse.cookies.set('access_token', authResponse.accessToken, cookieOptions)

            // Non-HttpOnly verification cookie for localhost/dev
            if (!isProduction || isLocalhost) {
              jsonResponse.cookies.set('access_token_check', 'set', {
                path: '/',
                maxAge: 60,
                sameSite: sameSite as 'lax' | 'strict' | 'none',
                secure: isSecure,
                httpOnly: false
              })
            }

            if (authResponse.refreshToken) {
              jsonResponse.cookies.set('refresh_token', authResponse.refreshToken, {
                path: '/',
                maxAge: 30 * 24 * 60 * 60,
                sameSite: sameSite as 'lax' | 'strict' | 'none',
                secure: isSecure,
                httpOnly: true
              })
            }
          }

          return jsonResponse
        } else {
          const errorData = await response.json().catch(() => ({}))
          if (errorData.error || errorData.message) {
            return NextResponse.json(
              { 
                success: false, 
                error: errorData.error || 'Failed to change password',
                message: errorData.message || 'Failed to change password'
              },
              { status: response.status }
            )
          }
        }
      } catch (error) {
        lastError = error as Error
        console.warn('❌ Failed to change password at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed - return error
    console.error(`All backend endpoints failed for password change. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to change password in backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error in change password API:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to change password', message: 'Internal server error' },
      { status: 500 }
    )
  }
}

