import { NextRequest, NextResponse } from 'next/server'

// Mock data for dashboard stats
const mockStats = {
  totalEmployees: 156,
  activeEmployees: 148,
  departments: 8,
  locations: 3,
  monthlyRevenue: 2450000,
  monthlyExpenses: 1800750,
  profitMargin: 26.5,
  growthRate: 12.3,
  totalCustomers: 1247,
  newCustomers: 89,
  totalStock: 45230,
  deadStock: 3420,
  lowStock: 1250,
  totalSales: 2450000,
  topSalesAmount: 125000
}

// GET /api/dashboard/stats
export async function GET(request: NextRequest) {
  try {
    const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
    const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

    // If using mock data, return immediately
    if (USE_MOCK) {
      return NextResponse.json(mockStats)
    }

    // Try to fetch from backend API
    try {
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
            signal: AbortSignal.timeout(10000) // 10 second timeout
          })

          if (response.ok) {
            const data = await response.json()
            return NextResponse.json(data.data || data)
          }
        } catch (error) {
          lastError = error as Error
          continue
        }
      }

      // If all endpoints failed, return mock data
      console.warn('All backend endpoints failed, using mock data:', lastError?.message)
      return NextResponse.json(mockStats)

    } catch (backendError) {
      console.warn('Backend API error, falling back to mock data:', backendError)
      return NextResponse.json(mockStats)
    }

  } catch (error) {
    console.error('Error in dashboard stats API:', error)
    return NextResponse.json(mockStats, { status: 200 })
  }
}

