import { NextRequest, NextResponse } from 'next/server'

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || ''
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const AUTH_API_URL = `${BACKEND_API_URL}/auth`

// POST /api/auth/refresh - Refresh access token
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate required fields
    if (!body.refreshToken && !body.refresh_token) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Refresh token is required',
          message: 'Validation failed'
        },
        { status: 400 }
      )
    }

    const refreshToken = body.refreshToken || body.refresh_token

    const baseTrim = API_BASE_URL.replace(/\/+$/, '')
    const legacyAuthPaths =
      baseTrim.endsWith('/api') || baseTrim.endsWith('/api/')
        ? [`${baseTrim}/auth/refresh-token`, `${baseTrim}/auth/refresh`]
        : [`${baseTrim}/api/auth/refresh-token`, `${baseTrim}/api/auth/refresh`]

    const possibleEndpoints = [
      ...new Set([
        `${AUTH_API_URL}/refresh-token`,
        `${AUTH_API_URL}/refresh`,
        `${BACKEND_API_URL}/auth/refresh-token`,
        `${BACKEND_API_URL}/auth/refresh`,
        ...legacyAuthPaths,
      ]),
    ]

    let lastError: Error | null = null
    let last401: Record<string, unknown> | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to refresh token at backend endpoint:', backendUrl)

        const response = await fetch(backendUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            refreshToken,
            refresh_token: refreshToken,
          }),
          credentials: 'include',
          signal: AbortSignal.timeout(15000),
        })

        if (response.ok) {
          const result = await response.json()
          console.log('✅ Successfully refreshed token at backend endpoint')

          if (result.data) {
            return NextResponse.json({
              success: true,
              data: {
                accessToken: result.data.accessToken || result.data.access_token,
                refreshToken: result.data.refreshToken || result.data.refresh_token || refreshToken,
                expiresIn: result.data.expiresIn || result.data.expires_in || 86400,
              },
              message: result.message || 'Token refreshed successfully',
            })
          }
          return NextResponse.json({
            success: true,
            data: {
              accessToken: result.accessToken || result.access_token,
              refreshToken: result.refreshToken || result.refresh_token || refreshToken,
              expiresIn: result.expiresIn || result.expires_in || 86400,
            },
            message: result.message || 'Token refreshed successfully',
          })
        }
        if (response.status === 401) {
          last401 = (await response.json().catch(() => ({}))) as Record<string, unknown>
          continue
        }
      } catch (error) {
        lastError = error as Error
        console.warn('❌ Failed to refresh token at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    if (last401) {
      return NextResponse.json(
        {
          success: false,
          error: (last401.error as string) || 'Invalid refresh token',
          message: (last401.message as string) || 'Refresh token is invalid or expired',
        },
        { status: 401 }
      )
    }

    // All backend endpoints failed
    console.error(`All backend endpoints failed for token refresh. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to refresh token in backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error in refresh token API:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to refresh token',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

