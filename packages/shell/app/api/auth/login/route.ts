import { NextRequest, NextResponse } from 'next/server'

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const AUTH_API_URL = `${BACKEND_API_URL}/auth`

// POST /api/auth/login - User login
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate required fields
    const requiredFields = ['email', 'password']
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

    // Try to login via backend API
    const possibleEndpoints = [
      `${AUTH_API_URL}/login`,
      `${BACKEND_API_URL}/auth/login`,
      `${API_BASE_URL}/api/auth/login`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to login user at backend endpoint')
        
        response = await fetch(backendUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            })
          },
          body: JSON.stringify(body),
          credentials: 'include',
          signal: AbortSignal.timeout(30000) // 30 second timeout
        })

        if (response.ok) {
          const result = await response.json()
          console.log('✅ Successfully logged in user at backend endpoint')
          
          // Return the response in the format expected by authService
          // Backend might return { success: true, data: {...} } or direct { user, accessToken, ... }
          if (result.data) {
            return NextResponse.json(result.data, { status: 200 })
          } else if (result.user && result.accessToken) {
            return NextResponse.json(result, { status: 200 })
          } else {
            // If backend returns different format, wrap it
            return NextResponse.json({
              user: result.user || result,
              accessToken: result.accessToken || result.token,
              refreshToken: result.refreshToken || result.refresh_token,
              expiresIn: result.expiresIn || result.expires_in || 3600
            }, { status: 200 })
          }
        } else {
          const errorData = await response.json().catch(() => ({}))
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
        }
      } catch (error) {
        lastError = error as Error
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

