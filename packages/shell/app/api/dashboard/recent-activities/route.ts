import { NextRequest, NextResponse } from 'next/server'

// GET /api/dashboard/recent-activities
export async function GET(request: NextRequest) {
  try {
    const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'

    // Try to fetch from backend API
    // Check if base URL already includes /api, adjust endpoints accordingly
    const apiPrefix = API_BASE_URL.endsWith('/api') ? '' : '/api'
    const possibleEndpoints = [
      `${API_BASE_URL}${apiPrefix}/dashboard/recent-activities`,
      `${API_BASE_URL}${apiPrefix}/hr/dashboard/recent-activities`,
      `${API_BASE_URL}${apiPrefix}/activities/recent`,
      `${API_BASE_URL}/dashboard/recent-activities`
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
          signal: AbortSignal.timeout(10000)
        })

        if (response.ok) {
          const data = await response.json()
          return NextResponse.json(Array.isArray(data) ? data : (data.data || []))
        }
      } catch (error) {
        lastError = error as Error
        console.warn(`Failed to fetch from ${endpoint}:`, error)
        continue
      }
    }

    // All backend endpoints failed - return error instead of mock data
    console.error(`All backend endpoints failed for recent activities. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch recent activities from backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error in recent activities API:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch recent activities', message: 'Internal server error' },
      { status: 500 }
    )
  }
}

