import { NextRequest, NextResponse } from 'next/server'

// Mock data for top sales
const mockTopSales = [
  {
    id: '1',
    product: 'Premium Widget Pro',
    category: 'Electronics',
    quantity: 245,
    amount: 125000,
    date: '2024-01-15',
    customer: 'TechCorp Industries'
  },
  {
    id: '2',
    product: 'Business Suite Enterprise',
    category: 'Software',
    quantity: 12,
    amount: 98000,
    date: '2024-01-14',
    customer: 'Global Solutions Ltd'
  },
  {
    id: '3',
    product: 'Industrial Component Set',
    category: 'Hardware',
    quantity: 180,
    amount: 87500,
    date: '2024-01-13',
    customer: 'Manufacturing Co'
  },
  {
    id: '4',
    product: 'Professional Service Package',
    category: 'Services',
    quantity: 8,
    amount: 72000,
    date: '2024-01-12',
    customer: 'Enterprise Group'
  }
]

// GET /api/dashboard/top-sales
export async function GET(request: NextRequest) {
  try {
    const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
    const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

    // If using mock data, return immediately
    if (USE_MOCK) {
      return NextResponse.json(mockTopSales)
    }

    // Try to fetch from backend API
    try {
      // Check if base URL already includes /api, adjust endpoints accordingly
      const apiPrefix = API_BASE_URL.endsWith('/api') ? '' : '/api'
      const possibleEndpoints = [
        `${API_BASE_URL}${apiPrefix}/dashboard/top-sales`,
        `${API_BASE_URL}${apiPrefix}/hr/dashboard/top-sales`,
        `${API_BASE_URL}${apiPrefix}/sales/dashboard/top-sales`,
        `${API_BASE_URL}/dashboard/top-sales`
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
      return NextResponse.json(mockTopSales)

    } catch (backendError) {
      console.warn('Backend API error, falling back to mock data:', backendError)
      return NextResponse.json(mockTopSales)
    }

  } catch (error) {
    console.error('Error in top sales API:', error)
    return NextResponse.json(mockTopSales, { status: 200 })
  }
}

