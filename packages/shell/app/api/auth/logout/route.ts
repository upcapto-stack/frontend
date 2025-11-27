import { NextRequest, NextResponse } from 'next/server'

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const AUTH_API_URL = `${BACKEND_API_URL}/auth`

// POST /api/auth/logout - User logout
export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}))
    
    // Try to logout via backend API
    const possibleEndpoints = [
      `${AUTH_API_URL}/logout`,
      `${BACKEND_API_URL}/auth/logout`,
      `${API_BASE_URL}/api/auth/logout`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to logout user at backend endpoint')
        
        response = await fetch(backendUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            }),
            ...(request.headers.get('x-tenant-id') && {
              'X-Tenant-Id': request.headers.get('x-tenant-id') || ''
            })
          },
          body: JSON.stringify({
            refreshToken: body.refreshToken || body.refresh_token
          }),
          credentials: 'include',
          signal: AbortSignal.timeout(15000)
        })

        if (response.ok) {
          const result = await response.json()
          console.log('✅ Successfully logged out user at backend endpoint')
          return NextResponse.json({
            success: true,
            message: result.message || 'Logout successful'
          })
        }
      } catch (error) {
        lastError = error as Error
        console.warn('❌ Failed to logout user at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed - still return success for frontend cleanup
    // Frontend should clear tokens even if backend is unavailable
    console.warn(`All backend endpoints failed for logout. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: true, 
        message: 'Logout successful (local cleanup only)' 
      },
      { status: 200 }
    )

  } catch (error) {
    console.error('Error in logout API:', error)
    // Still return success to allow frontend cleanup
    return NextResponse.json(
      { 
        success: true, 
        message: 'Logout successful (local cleanup only)' 
      },
      { status: 200 }
    )
  }
}

