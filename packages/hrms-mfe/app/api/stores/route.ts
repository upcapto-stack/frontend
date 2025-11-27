import { NextRequest, NextResponse } from 'next/server'

// API Configuration - Uses environment variables
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
// Backend API URL - should point to the actual backend API, not the frontend
// Check if API_BASE_URL already includes /api, if not add it
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const HR_API_URL = `${BACKEND_API_URL}/hr`
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const limit = searchParams.get('limit') || '100'
    const search = searchParams.get('search')
    const status = searchParams.get('status')

    // Try to fetch from real backend API - try multiple endpoint patterns
    if (!USE_MOCK) {
      const params = new URLSearchParams()
      if (limit) params.append('limit', limit)
      if (search) params.append('search', search)
      if (status) params.append('status', status)

      // Backend uses /api/hr/stores
      const apiPrefix = API_BASE_URL.endsWith('/api') ? '' : '/api'
      const possibleEndpoints = [
        `${BACKEND_API_URL}/hr/stores?${params.toString()}`, // Primary: Backend actual endpoint
        `${HR_API_URL}/stores?${params.toString()}`, // Fallback: HR_API_URL already includes /hr
        `${API_BASE_URL}/api/hr/stores?${params.toString()}`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('Trying to fetch stores from backend endpoint')
          
          response = await fetch(backendUrl, {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
              ...(request.headers.get('authorization') && {
                'Authorization': request.headers.get('authorization') || ''
              })
            },
            credentials: 'include',
            signal: AbortSignal.timeout(8000) // 8 second timeout (optimized)
          })

          if (response.ok) {
            // Check if response is JSON before parsing
            const contentType = response.headers.get('content-type') || ''
            if (contentType.includes('text/html')) {
              const text = await response.text()
              if (text.trim().startsWith('<!DOCTYPE') || text.trim().startsWith('<html')) {
                console.warn(`Backend API returned HTML instead of JSON for backend endpoint`)
                continue
              }
            }
            const result = await response.json()
            console.log('✅ Successfully fetched stores from backend endpoint')
            return NextResponse.json({
              success: true,
              data: result.data || result,
              message: result.message || 'Stores retrieved successfully'
            })
          }

          // Handle 404 - return empty array for list endpoints
          if (response.status === 404) {
            return NextResponse.json({
              success: true,
              data: [],
              message: 'No stores found'
            })
          }

          // Handle 429 - rate limit
          if (response.status === 429) {
            return NextResponse.json(
              {
                success: false,
                error: 'Rate limit exceeded',
                message: 'Too many requests. Please try again later.'
              },
              { status: 429 }
            )
          }

          // Handle 500 - server error
          if (response.status === 500) {
            console.error('Backend returned 500 error')
            continue // Try next endpoint
          }

          // Handle 502/503/504 - service unavailable
          if ([502, 503, 504].includes(response.status)) {
            console.warn(`Backend returned ${response.status}, trying next endpoint`)
            continue // Try next endpoint
          }

          // Check if error response is HTML
          const contentType = response.headers.get('content-type') || ''
          if (contentType.includes('text/html')) {
            console.warn(`Backend API returned HTML error page (${response.status}) for backend endpoint`)
            continue
          }

          // Other errors - log and continue
          console.warn(`Backend API returned ${response.status} for backend endpoint`)
          continue
        } catch (error) {
          lastError = error as Error
          console.warn('Failed to fetch from backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }

      // All backend endpoints failed - determine error type
      if (response?.status === 404) {
        return NextResponse.json({
          success: true,
          data: [],
          message: 'No stores found'
        })
      }

      if (response?.status === 429) {
        return NextResponse.json(
          {
            success: false,
            error: 'Rate limit exceeded',
            message: 'Too many requests. Please try again later.'
          },
          { status: 429 }
        )
      }

      if (response?.status === 500) {
        return NextResponse.json(
          {
            success: false,
            error: 'Internal server error',
            message: 'Backend server error. Please try again later.'
          },
          { status: 500 }
        )
      }

      // Network error or service unavailable
      console.error(`All backend endpoints failed for stores. Last error:`, (lastError as Error)?.message)
      return NextResponse.json(
        { 
          success: false, 
          error: 'Failed to fetch stores from backend',
          message: (lastError as Error)?.message || 'Backend API is not available'
        },
        { status: 503 }
      )
    }

    // If USE_MOCK is true but we shouldn't reach here, return error
    return NextResponse.json(
      { 
        success: false, 
        error: 'Stores data not available',
        message: 'Backend API is not configured'
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error fetching stores:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch stores' },
      { status: 500 }
    )
  }
}

