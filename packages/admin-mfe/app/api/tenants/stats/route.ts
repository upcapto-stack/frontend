import { NextRequest, NextResponse } from 'next/server'

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const ADMIN_API_URL = `${BACKEND_API_URL}/admin`

// GET /api/tenants/stats - Get tenant statistics
export async function GET(request: NextRequest) {
  try {
    // Try to fetch from backend API
    const possibleEndpoints = [
      `${ADMIN_API_URL}/tenants/stats`,
      `${BACKEND_API_URL}/admin/tenants/stats`,
      `${API_BASE_URL}/api/admin/tenants/stats`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to fetch tenant stats from backend endpoint')
        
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
          console.log('✅ Successfully fetched tenant stats from backend endpoint')
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Tenant statistics retrieved successfully'
          })
        }

        // Handle 404 - return empty stats for stats endpoints
        if (response.status === 404) {
          return NextResponse.json({
            success: true,
            data: {
              total: 0,
              active: 0,
              inactive: 0,
              suspended: 0,
              byPlan: {}
            },
            message: 'No tenant statistics available'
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
        console.warn('❌ Failed to fetch from backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed - determine error type
    if (response?.status === 404) {
      // 404 from backend - return empty stats
      return NextResponse.json({
        success: true,
        data: {
          total: 0,
          active: 0,
          inactive: 0,
          suspended: 0,
          byPlan: {}
        },
        message: 'No tenant statistics available'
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
    console.error(`All backend endpoints failed for tenant stats. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch tenant statistics from backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error fetching tenant statistics:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch tenant statistics',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

