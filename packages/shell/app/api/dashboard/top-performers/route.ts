import { NextRequest, NextResponse } from 'next/server'

// Mock data for top performers
const mockTopPerformers = [
  {
    id: '1',
    name: 'Rajesh Kumar',
    role: 'Sales Manager',
    department: 'Sales',
    sales: 485000,
    targets: 450000,
    achievement: 107.8
  },
  {
    id: '2',
    name: 'Priya Sharma',
    role: 'Sales Executive',
    department: 'Sales',
    sales: 342000,
    targets: 300000,
    achievement: 114.0
  },
  {
    id: '3',
    name: 'Amit Patel',
    role: 'Sales Executive',
    department: 'Sales',
    sales: 298000,
    targets: 300000,
    achievement: 99.3
  },
  {
    id: '4',
    name: 'Sneha Reddy',
    role: 'Regional Manager',
    department: 'Sales',
    sales: 612000,
    targets: 600000,
    achievement: 102.0
  }
]

// GET /api/dashboard/top-performers
export async function GET(request: NextRequest) {
  try {
    const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
    const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

    // If using mock data, return immediately
    if (USE_MOCK) {
      return NextResponse.json(mockTopPerformers)
    }

    // Try to fetch from backend API
    try {
      // Check if base URL already includes /api, adjust endpoints accordingly
      const apiPrefix = API_BASE_URL.endsWith('/api') ? '' : '/api'
      const possibleEndpoints = [
        `${API_BASE_URL}${apiPrefix}/dashboard/top-performers`,
        `${API_BASE_URL}${apiPrefix}/hr/dashboard/top-performers`,
        `${API_BASE_URL}${apiPrefix}/sales/dashboard/top-performers`,
        `${API_BASE_URL}/dashboard/top-performers`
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
      return NextResponse.json(mockTopPerformers)

    } catch (backendError) {
      console.warn('Backend API error, falling back to mock data:', backendError)
      return NextResponse.json(mockTopPerformers)
    }

  } catch (error) {
    console.error('Error in top performers API:', error)
    return NextResponse.json(mockTopPerformers, { status: 200 })
  }
}

