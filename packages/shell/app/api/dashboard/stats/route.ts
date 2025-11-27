import { NextRequest, NextResponse } from 'next/server'

// GET /api/dashboard/stats
export async function GET(request: NextRequest) {
  try {
    const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'

    // Try to fetch from backend API
    // Check if base URL already includes /api, adjust endpoints accordingly
    const apiPrefix = API_BASE_URL.endsWith('/api') ? '' : '/api'
    // Try multiple possible backend endpoints
    const possibleEndpoints = [
      `${API_BASE_URL}${apiPrefix}/dashboard/stats`,
      `${API_BASE_URL}${apiPrefix}/hr/dashboard/stats`,
      `${API_BASE_URL}/dashboard/stats`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const endpoint of possibleEndpoints) {
      try {
        response = await fetch(endpoint, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization')!
            })
          },
          credentials: 'include',
          signal: AbortSignal.timeout(10000) // 10 second timeout
        })

        if (response.ok) {
          const data = await response.json()
          return NextResponse.json(data.data || data)
        }

        // Handle 404 - return empty stats for dashboard
        if (response.status === 404) {
          return NextResponse.json({
            success: true,
            data: {
              totalEmployees: 0,
              activeEmployees: 0,
              newHires: 0,
              attendanceRate: 0
            },
            message: 'No dashboard statistics available'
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

        // Other errors - log and continue
        console.warn(`Backend returned ${response.status}`)
        continue
      } catch (error) {
        lastError = error as Error
        console.warn(`Failed to fetch from ${endpoint}:`, error)
        continue
      }
    }

    // All backend endpoints failed - determine error type
    if (response?.status === 404) {
      return NextResponse.json({
        success: true,
        data: {
          totalEmployees: 0,
          activeEmployees: 0,
          newHires: 0,
          attendanceRate: 0
        },
        message: 'No dashboard statistics available'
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
    console.error(`All backend endpoints failed for dashboard stats. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch dashboard stats from backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error in dashboard stats API:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch dashboard stats', message: 'Internal server error' },
      { status: 500 }
    )
  }
}

