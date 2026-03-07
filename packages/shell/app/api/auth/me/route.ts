import { NextRequest, NextResponse } from 'next/server'

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || ''
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const AUTH_API_URL = `${BACKEND_API_URL}/auth`

// GET /api/auth/me - Get current user from HttpOnly cookie
// Server-side only - reads cookie and fetches user from backend
export async function GET(request: NextRequest) {
  try {
    // Get access token from HttpOnly cookie (source of truth)
    const accessToken = request.cookies.get('access_token')?.value
    
    if (!accessToken) {
      // No token - return 401 (not authenticated)
      return NextResponse.json(
        { error: 'Not authenticated' },
        { status: 401 }
      )
    }
    
    // Reject mock tokens
    if (accessToken.startsWith('mock_access_token_')) {
      return NextResponse.json(
        { error: 'Invalid token' },
        { status: 401 }
      )
    }
    
    // Check if backend URL is configured
    if (!API_BASE_URL) {
      // No backend configured - return 401 (can't validate token)
      return NextResponse.json(
        { error: 'Not authenticated' },
        { status: 401 }
      )
    }
    
    // Try multiple backend endpoints
    const possibleEndpoints = [
      `${AUTH_API_URL}/profile`,
      `${BACKEND_API_URL}/auth/profile`,
      `${API_BASE_URL}/api/auth/profile`,
      `${AUTH_API_URL}/me`,
      `${BACKEND_API_URL}/auth/me`,
    ].filter(url => url && url !== '/profile' && url !== '/auth/profile' && url !== '/api/auth/profile') // Filter out invalid URLs

    if (possibleEndpoints.length === 0) {
      // No valid endpoints - return 401
      return NextResponse.json(
        { error: 'Not authenticated' },
        { status: 401 }
      )
    }

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        response = await fetch(backendUrl, {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            ...(request.headers.get('x-tenant-id') && {
              'X-Tenant-Id': request.headers.get('x-tenant-id') || ''
            }),
          },
          credentials: 'include',
          signal: AbortSignal.timeout(10000), // 10 second timeout
        })

        if (response.ok) {
          const result = await response.json()
          // Backend API guide: { success, message, data } with data.employeeId, tenantId, name, store, departmentRef
          const user = result.data || result.user || result
          return NextResponse.json(
            { success: true, message: result.message || 'Profile retrieved', data: user },
            { status: 200 }
          )
        }
      } catch (error) {
        lastError = error as Error
        continue
      }
    }

    // All endpoints failed - return 401 (not authenticated) instead of 500
    // This is expected when backend is not available or token is invalid
    return NextResponse.json(
      { error: 'Not authenticated' },
      { status: 401 }
    )
  } catch (error) {
    // Log error but return 401 instead of 500
    // 500 suggests server error, but this is an auth issue
    console.error('Error in /api/auth/me:', error)
    return NextResponse.json(
      { error: 'Not authenticated' },
      { status: 401 }
    )
  }
}
