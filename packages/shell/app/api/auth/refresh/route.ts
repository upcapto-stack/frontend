import { NextRequest, NextResponse } from 'next/server'

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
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

    // Try to refresh token via backend API
    const possibleEndpoints = [
      `${AUTH_API_URL}/refresh`,
      `${BACKEND_API_URL}/auth/refresh`,
      `${API_BASE_URL}/api/auth/refresh`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to refresh token at backend endpoint')
        
        response = await fetch(backendUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            refreshToken: refreshToken
          }),
          credentials: 'include',
          signal: AbortSignal.timeout(15000)
        })

        if (response.ok) {
          const result = await response.json()
          console.log('✅ Successfully refreshed token at backend endpoint')
          
          // Return response in expected format
          if (result.data) {
            return NextResponse.json({
              success: true,
              data: {
                accessToken: result.data.accessToken || result.data.access_token,
                refreshToken: result.data.refreshToken || result.data.refresh_token || refreshToken,
                expiresIn: result.data.expiresIn || result.data.expires_in || 86400
              },
              message: result.message || 'Token refreshed successfully'
            })
          } else {
            return NextResponse.json({
              success: true,
              data: {
                accessToken: result.accessToken || result.access_token,
                refreshToken: result.refreshToken || result.refresh_token || refreshToken,
                expiresIn: result.expiresIn || result.expires_in || 86400
              },
              message: result.message || 'Token refreshed successfully'
            })
          }
        } else if (response.status === 401) {
          const errorData = await response.json().catch(() => ({}))
          return NextResponse.json(
            { 
              success: false, 
              error: errorData.error || 'Invalid refresh token',
              message: errorData.message || 'Refresh token is invalid or expired'
            },
            { status: 401 }
          )
        }
      } catch (error) {
        lastError = error as Error
        console.warn('❌ Failed to refresh token at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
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

