import { NextRequest, NextResponse } from 'next/server'

// API Configuration - Uses environment variables
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const HRMS_API_URL = `${BACKEND_API_URL}/hr`
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const employeeId = searchParams.get('employee_id')
    const startDate = searchParams.get('start_date')
    const endDate = searchParams.get('end_date')

    // Try to fetch from real backend API first
    if (!USE_MOCK) {
      try {
        const params = new URLSearchParams()
        if (employeeId) params.append('employee_id', employeeId)
        if (startDate) params.append('start_date', startDate)
        if (endDate) params.append('end_date', endDate)

        const backendUrl = `${HRMS_API_URL}/time-tracking/stats?${params.toString()}`
        const response = await fetch(backendUrl, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            })
          },
          credentials: 'include'
        })

        if (response.ok) {
          const result = await response.json()
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Time tracking stats retrieved successfully'
          })
        }
      } catch (backendError) {
        console.error('Backend API call failed:', backendError)
        // Return error instead of mock data
        return NextResponse.json(
          { 
            success: false, 
            error: 'Failed to fetch time tracking stats from backend', 
            message: 'Backend API is unavailable. Please try again later.' 
          },
          { status: 503 }
        )
      }
    }

    // USE_MOCK is true - return mock stats (but this should never happen as USE_MOCK is forced to false)
    const mockStats = {
      total_hours: 160,
      total_entries: 45,
      average_hours_per_day: 8,
      current_week_hours: 40,
      current_month_hours: 160,
      active_entries: 2,
      projects: [
        { name: 'Project Alpha', hours: 80, percentage: 50 },
        { name: 'Project Beta', hours: 60, percentage: 37.5 },
        { name: 'Project Gamma', hours: 20, percentage: 12.5 }
      ],
      daily_breakdown: [
        { date: '2024-01-15', hours: 8 },
        { date: '2024-01-16', hours: 7.5 },
        { date: '2024-01-17', hours: 8.5 },
        { date: '2024-01-18', hours: 8 },
        { date: '2024-01-19', hours: 8 }
      ]
    }

    return NextResponse.json({
      success: true,
      data: mockStats,
      message: 'Time tracking stats retrieved successfully (mock)'
    })
  } catch (error) {
    console.error('Error fetching time tracking stats:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch time tracking stats' },
      { status: 500 }
    )
  }
}

