import { NextRequest, NextResponse } from 'next/server'

function getApiBaseUrl(): string {
  const base =
    process.env.API_BASE_URL ||
    process.env.NEXT_PUBLIC_API_BASE_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    ''
  return (base || '').trim().replace(/\/+$/, '')
}

function getBackendApiUrl(): string {
  const base = getApiBaseUrl()
  if (!base) return ''
  if (base.endsWith('/api')) return base
  return `${base}/api`
}

function getAuthApiUrl(): string {
  const explicit = process.env.AUTH_API_URL || process.env.NEXT_PUBLIC_AUTH_API_URL || ''
  const clean = explicit.trim().replace(/\/+$/, '')
  if (clean) return clean
  const backend = getBackendApiUrl()
  return backend ? `${backend}/auth` : ''
}

// POST /api/auth/refresh - Inventory standalone refresh proxy (same-origin, no CORS)
export async function POST(request: NextRequest) {
  try {
    let body: Record<string, unknown> = {}
    try {
      const raw = await request.text()
      if (raw.trim()) body = JSON.parse(raw) as Record<string, unknown>
    } catch {
      body = {}
    }

    const refreshFromCookie = request.cookies.get('refresh_token')?.value
    const refreshToken =
      refreshFromCookie ||
      (typeof body.refreshToken === 'string' ? body.refreshToken : undefined) ||
      (typeof body.refresh_token === 'string' ? body.refresh_token : undefined)

    if (!refreshToken) {
      return NextResponse.json(
        { success: false, error: 'Refresh token is required', message: 'Validation failed' },
        { status: 400 }
      )
    }

    const API_BASE_URL = getApiBaseUrl()
    const BACKEND_API_URL = getBackendApiUrl()
    const AUTH_API_URL = getAuthApiUrl()
    const baseTrim = API_BASE_URL.replace(/\/+$/, '')
    const legacyAuthPaths =
      baseTrim.endsWith('/api') || baseTrim.endsWith('/api/')
        ? [`${baseTrim}/auth/refresh-token`, `${baseTrim}/auth/refresh`]
        : [`${baseTrim}/api/auth/refresh-token`, `${baseTrim}/api/auth/refresh`]

    const possibleEndpoints = [
      ...new Set(
        [
          AUTH_API_URL ? `${AUTH_API_URL}/refresh-token` : '',
          AUTH_API_URL ? `${AUTH_API_URL}/refresh` : '',
          BACKEND_API_URL ? `${BACKEND_API_URL}/auth/refresh-token` : '',
          BACKEND_API_URL ? `${BACKEND_API_URL}/auth/refresh` : '',
          ...legacyAuthPaths,
        ].filter(Boolean)
      ),
    ]

    if (possibleEndpoints.length === 0) {
      return NextResponse.json(
        {
          success: false,
          error: 'Failed to refresh token in backend',
          message: 'Backend API is unavailable. Please try again later.',
        },
        { status: 503 }
      )
    }

    let last401: Record<string, unknown> | null = null
    for (const backendUrl of possibleEndpoints) {
      try {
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
        }
      } catch {
        // try next endpoint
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

    return NextResponse.json(
      {
        success: false,
        error: 'Failed to refresh token in backend',
        message: 'Backend API is unavailable. Please try again later.',
      },
      { status: 503 }
    )
  } catch {
    return NextResponse.json(
      { success: false, error: 'Failed to refresh token', message: 'Internal server error' },
      { status: 500 }
    )
  }
}
