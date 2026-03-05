import { NextRequest, NextResponse } from 'next/server'
import { getApiBaseUrl, getBackendApiUrl } from '@/lib/api-config-helper'

// POST /api/auth/refresh - Proxy to backend (so HRMS standalone can refresh without CORS)
const API_BASE_URL = getApiBaseUrl()
const BACKEND_API_URL = getBackendApiUrl()
const AUTH_API_URL = `${BACKEND_API_URL}/auth`

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    if (!body.refreshToken && !body.refresh_token) {
      return NextResponse.json(
        { success: false, error: 'Refresh token is required', message: 'Validation failed' },
        { status: 400 }
      )
    }

    const refreshToken = body.refreshToken || body.refresh_token

    const possibleEndpoints = [
      `${AUTH_API_URL}/refresh`,
      `${BACKEND_API_URL}/auth/refresh`,
      `${API_BASE_URL}/api/auth/refresh`,
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        response = await fetch(backendUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ refreshToken }),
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
          const errorData = await response.json().catch(() => ({}))
          return NextResponse.json(
            {
              success: false,
              error: errorData.error || 'Invalid refresh token',
              message: errorData.message || 'Refresh token is invalid or expired',
            },
            { status: 401 }
          )
        }
      } catch (error) {
        lastError = error as Error
        continue
      }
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
