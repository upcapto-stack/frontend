import { NextRequest, NextResponse } from 'next/server'

// Helper to get backend API URL
function getBackendApiUrl(): string {
  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || ''
  if (baseUrl.endsWith('/api') || baseUrl.endsWith('/api/')) {
    return baseUrl.replace(/\/+$/, '')
  }
  return `${baseUrl.replace(/\/+$/, '')}/api`
}

// Helper to get auth header from request
function getAuthHeader(request: NextRequest): string | null {
  let authHeader = 
    request.headers.get('authorization') ||
    request.headers.get('Authorization') ||
    request.headers.get('AUTHORIZATION')
  
  if (!authHeader) {
    const accessToken = request.cookies.get('access_token')?.value
    if (accessToken) {
      authHeader = `Bearer ${accessToken}`
    }
  }
  
  if (!authHeader) return null
  
  if (authHeader.startsWith('Bearer ')) {
    return authHeader
  } else if (authHeader.startsWith('bearer ')) {
    return 'Bearer ' + authHeader.substring(7)
  } else {
    return `Bearer ${authHeader}`
  }
}

// Helper to create fetch options
function createFetchOptions(request: NextRequest, options: RequestInit = {}): RequestInit {
  const authHeader = getAuthHeader(request)
  
  return {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(authHeader ? { 'Authorization': authHeader } : {}),
      ...options.headers,
    },
    credentials: 'include' as RequestCredentials,
    signal: AbortSignal.timeout(30000),
  }
}

// Helper to handle API errors
function handleApiError(error: any): { status: number; response: any } {
  if (error.code === 'UNABLE_TO_VERIFY_LEAF_SIGNATURE' || 
      error.code === 'CERT_HAS_EXPIRED' ||
      error.message?.includes('certificate') ||
      error.message?.includes('SSL')) {
    return {
      status: 502,
      response: {
        success: false,
        error: 'SSL Certificate Error',
        message: 'Backend SSL certificate validation failed'
      }
    }
  }
  
  if (error.name === 'TypeError' && error.message.includes('fetch')) {
    return {
      status: 502,
      response: {
        success: false,
        error: 'Network Error',
        message: 'Unable to connect to backend server.'
      }
    }
  }
  
  return {
    status: 500,
    response: {
      success: false,
      error: 'Internal Server Error',
      message: error.message || 'An unexpected error occurred'
    }
  }
}

// GET /api/dashboard/top-performers
export async function GET(request: NextRequest) {
  try {
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || ''

    // Try to fetch from backend API
    // Check if base URL already includes /api, adjust endpoints accordingly
    const apiPrefix = API_BASE_URL.endsWith('/api') ? '' : '/api'
    const possibleEndpoints = [
      `${BACKEND_API_URL}/dashboard/top-performers`, // Primary: Backend API
      `${API_BASE_URL}${apiPrefix}/dashboard/top-performers`,
      `${BACKEND_API_URL}/hr/dashboard/top-performers`, // Alternative: HR service
      `${API_BASE_URL}${apiPrefix}/hr/dashboard/top-performers`,
      `${BACKEND_API_URL}/sales/dashboard/top-performers`, // Alternative: Sales service
      `${API_BASE_URL}${apiPrefix}/sales/dashboard/top-performers`,
    ]

    let response: Response | null = null
    let lastError: Error | null = null
    let lastResponseStatus: number | null = null
    let lastResponseData: any = null

    for (const endpoint of possibleEndpoints) {
      try {
        console.log(`🔍 Trying backend endpoint: ${endpoint}`)
        console.log('   Auth header:', getAuthHeader(request) ? 'Present' : 'Missing')
        
        response = await fetch(endpoint, {
          method: 'GET',
          ...createFetchOptions(request), // Uses getAuthHeader internally and includes credentials
          signal: AbortSignal.timeout(10000)
        })

        lastResponseStatus = response.status
        console.log(`   Response status: ${response.status} ${response.statusText}`)

        // Handle non-JSON responses
        const contentType = response.headers.get('content-type') || ''
        
        if (contentType.includes('application/json')) {
          const data = await response.json()
          lastResponseData = data
          
          if (response.ok) {
            console.log('✅ Successfully fetched top performers from backend')
            return NextResponse.json(Array.isArray(data) ? data : (data.data || []))
          } else {
            console.error(`❌ Backend returned ${response.status}:`, JSON.stringify(data, null, 2))
            
            // For 404, endpoint doesn't exist - return empty array instead of error
            if (response.status === 404) {
              console.warn('⚠️ Top performers endpoint not found on backend, returning empty array')
              return NextResponse.json([])
            }
            
            // For client errors (400, 401, 403), don't try next endpoint
            if (response.status === 400 || response.status === 401 || response.status === 403) {
              return NextResponse.json({
                success: false,
                error: data.error || data.message || 'Request failed',
                message: data.message || `Backend returned ${response.status}`
              }, { status: response.status })
            }
            
            // For server errors (500, 503), try next endpoint
            continue
          }
        } else {
          const text = await response.text()
          lastResponseData = text.substring(0, 200)
          console.error(`❌ Backend returned non-JSON (${response.status}):`, text.substring(0, 200))
          
          // For 404, endpoint doesn't exist - return empty array
          if (response.status === 404) {
            console.warn('⚠️ Top performers endpoint not found on backend, returning empty array')
            return NextResponse.json([])
          }
          
          if (response.status === 400 || response.status === 401 || response.status === 403) {
            return NextResponse.json({
              success: false,
              error: 'Backend returned invalid response',
              message: `Backend returned ${response.status}: ${text.substring(0, 100)}`
            }, { status: response.status })
          }
          
          continue
        }
      } catch (error) {
        lastError = error as Error
        
        // Check for SSL certificate errors
        const errorMessage = error instanceof Error ? error.message : 'Unknown error'
        if (errorMessage.includes('certificate') || errorMessage.includes('SSL') || errorMessage.includes('TLS') || errorMessage.includes('CERT')) {
          console.warn('⚠️ SSL certificate error (development mode):', errorMessage)
          continue
        }
        
        console.warn(`❌ Failed to fetch from ${endpoint}:`, errorMessage)
        continue
      }
    }

    // All backend endpoints failed
    console.error(`All backend endpoints failed for top performers. Last error:`, lastError?.message)
    console.error(`   Last response status: ${lastResponseStatus}`)
    console.error(`   Last response data:`, lastResponseData)
    
    // If all endpoints returned 404, return empty array instead of 503
    if (lastResponseStatus === 404) {
      console.warn('⚠️ Top performers endpoint not found on backend, returning empty array')
      return NextResponse.json([])
    }
    
    // Use standardized error handling
    if (lastError) {
      const { status, response: errorResponse } = handleApiError(lastError)
      return NextResponse.json({
        ...errorResponse,
        error: errorResponse.error || 'Failed to fetch top performers from backend',
        message: errorResponse.message || 'Backend API is unavailable. Please try again later.'
      }, { status })
    }
    
    // Return empty array instead of 503 to prevent dashboard from breaking
    console.warn('⚠️ Returning empty array instead of 503 to prevent dashboard from breaking')
    return NextResponse.json([])

  } catch (error) {
    console.error('Error in top performers API:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch top performers', message: 'Internal server error' },
      { status: 500 }
    )
  }
}

