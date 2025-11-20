import { NextRequest, NextResponse } from 'next/server'

// Mock data for recent activities
const mockRecentActivities = [
  {
    id: '1',
    type: 'employee' as const,
    action: 'New employee onboarded',
    user: 'HR Team',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    status: 'success' as const
  },
  {
    id: '2',
    type: 'financial' as const,
    action: 'Monthly payroll processed',
    user: 'Finance Team',
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    status: 'success' as const
  },
  {
    id: '3',
    type: 'department' as const,
    action: 'New department created',
    user: 'Admin',
    timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
    status: 'info' as const
  },
  {
    id: '4',
    type: 'location' as const,
    action: 'Store location updated',
    user: 'Operations',
    timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
    status: 'success' as const
  },
  {
    id: '5',
    type: 'system' as const,
    action: 'System backup completed',
    user: 'System',
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    status: 'success' as const
  }
]

// GET /api/dashboard/recent-activities
export async function GET(request: NextRequest) {
  try {
    const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
    const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

    // If using mock data, return immediately
    if (USE_MOCK) {
      return NextResponse.json(mockRecentActivities)
    }

    // Try to fetch from backend API
    try {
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
            signal: AbortSignal.timeout(10000)
          })

          if (response.ok) {
            const data = await response.json()
            return NextResponse.json(Array.isArray(data) ? data : (data.data || []))
          }
        } catch (error) {
          lastError = error as Error
          continue
        }
      }

      console.warn('All backend endpoints failed, using mock data:', lastError?.message)
      return NextResponse.json(mockRecentActivities)

    } catch (backendError) {
      console.warn('Backend API error, falling back to mock data:', backendError)
      return NextResponse.json(mockRecentActivities)
    }

  } catch (error) {
    console.error('Error in recent activities API:', error)
    return NextResponse.json(mockRecentActivities, { status: 200 })
  }
}

