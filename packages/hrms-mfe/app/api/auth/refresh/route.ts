import { NextRequest, NextResponse } from 'next/server'
import { getApiBaseUrl, getAuthApiUrl, getBackendApiUrl } from '@/lib/api-config-helper'

// POST /api/auth/refresh - Proxy to backend (so HRMS standalone can refresh without CORS)
const API_BASE_URL = getApiBaseUrl()
const BACKEND_API_URL = getBackendApiUrl()
const AUTH_API_URL = getAuthApiUrl()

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

    if (!body.refreshToken && !body.refresh_token && !refreshFromCookie) {
      return NextResponse.json(
        { success: false, error: 'Refresh token is required', message: 'Validation failed' },
        { status: 400 }
      )
    }

    // Prefer HttpOnly cookie token when available (freshest value on this origin).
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

    // Do not forward access_token (often expired) or fake Cookie headers: backend middleware may
    // reject the request before the refresh handler runs.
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
          const errorData = (await response.json().catch(() => ({}))) as Record<string, unknown>
          last401 = errorData
          continue
        }
      } catch (error) {
        lastError = error as Error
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

    return NextResponse.json(
      {
        success: false,
        error: 'Failed to refresh token in backend',
        message: 'Backend API is unavailable. Please try again later.',
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error in refresh token API:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to refresh token', message: 'Internal server error' },
      { status: 500 }
    )
  }
}
