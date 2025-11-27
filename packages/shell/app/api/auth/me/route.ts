import { NextRequest, NextResponse } from 'next/server'

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const AUTH_API_URL = `${BACKEND_API_URL}/auth`

// GET /api/auth/me - Get current user
export async function GET(request: NextRequest) {
  try {
    // Try to fetch current user from backend API
    const possibleEndpoints = [
      `${AUTH_API_URL}/me`,
      `${BACKEND_API_URL}/auth/me`,
      `${API_BASE_URL}/api/auth/me`,
      // Fallback to profile endpoint if /me doesn't exist
      `${AUTH_API_URL}/profile`,
      `${BACKEND_API_URL}/auth/profile`,
      `${API_BASE_URL}/api/auth/profile`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to fetch current user from backend endpoint')
        
        response = await fetch(backendUrl, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            }),
            ...(request.headers.get('x-tenant-id') && {
              'X-Tenant-Id': request.headers.get('x-tenant-id') || ''
            })
          },
          credentials: 'include',
          signal: AbortSignal.timeout(10000)
        })

        if (response.ok) {
          const result = await response.json()
          console.log('✅ Successfully fetched current user from backend endpoint')
          
          // Return response in expected format
          if (result.data) {
            return NextResponse.json({
              success: true,
              data: result.data,
              message: result.message || 'Current user retrieved successfully'
            })
          } else if (result.user) {
            return NextResponse.json({
              success: true,
              data: result.user,
              message: result.message || 'Current user retrieved successfully'
            })
          } else {
            return NextResponse.json({
              success: true,
              data: result,
              message: 'Current user retrieved successfully'
            })
          }
        } else if (response.status === 401) {
          const errorData = await response.json().catch(() => ({}))
          return NextResponse.json(
            { 
              success: false, 
              error: errorData.error || 'Unauthorized',
              message: errorData.message || 'Invalid or expired token'
            },
            { status: 401 }
          )
        }
      } catch (error) {
        lastError = error as Error
        console.warn('❌ Failed to fetch from backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed
    console.error(`All backend endpoints failed for current user. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch current user from backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error fetching current user:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch current user',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

