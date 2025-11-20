import { NextRequest, NextResponse } from 'next/server'

// API Configuration - Uses environment variables
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
// Try HRMS-specific backend URL first, then fallback to generic
const HRMS_BACKEND_URL = process.env.NEXT_PUBLIC_HRMS_API_URL || 'https://etelios-hrms-appservice-b9evgmcugfecgqeb.centralindia-01.azurewebsites.net'
const HRMS_API_URL = HRMS_BACKEND_URL.includes('etelios-hrms-appservice') ? HRMS_BACKEND_URL : (process.env.NEXT_PUBLIC_HRMS_API_URL || `${API_BASE_URL}/hrms`)
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

// Mock data for recent activities
const mockRecentActivities = [
  { 
    id: 1, 
    type: 'hire', 
    employee: 'Sarah Johnson', 
    department: 'Optometry', 
    time: '2 hours ago', 
    status: 'completed' 
  },
  { 
    id: 2, 
    type: 'leave', 
    employee: 'Michael Chen', 
    department: 'Sales', 
    time: '4 hours ago', 
    status: 'pending' 
  },
  { 
    id: 3, 
    type: 'promotion', 
    employee: 'Priya Sharma', 
    department: 'HR', 
    time: '1 day ago', 
    status: 'completed' 
  },
  { 
    id: 4, 
    type: 'training', 
    employee: 'Raj Patel', 
    department: 'Technology', 
    time: '2 days ago', 
    status: 'in-progress' 
  },
  { 
    id: 5, 
    type: 'attendance', 
    employee: 'Lisa Wang', 
    department: 'Finance', 
    time: '3 days ago', 
    status: 'completed' 
  }
]

// GET /api/hrms/dashboard/recent-activities
export async function GET(request: NextRequest) {
  try {
    // If using mock data or no backend URL configured, return mock data
    if (USE_MOCK || !HRMS_API_URL || HRMS_API_URL.includes('localhost:8000')) {
      return NextResponse.json({
        success: true,
        data: mockRecentActivities,
        message: 'Recent activities retrieved successfully (mock data)'
      })
    }

    // Try to fetch from real backend API - try multiple endpoint patterns
    try {
      const possibleEndpoints = [
        `${HRMS_API_URL}/api/dashboard/recent-activities`,
        `${HRMS_API_URL}/dashboard/recent-activities`,
        `${HRMS_API_URL}/api/hrms/dashboard/recent-activities`,
        `${HRMS_API_URL}/hrms/dashboard/recent-activities`,
        `${API_BASE_URL}/api/hrms/dashboard/recent-activities`,
        `${API_BASE_URL}/hrms/dashboard/recent-activities`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('Trying to fetch recent activities from:', backendUrl)
          
          response = await fetch(backendUrl, {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
              // Add any authentication headers if needed
              ...(request.headers.get('authorization') && {
                'Authorization': request.headers.get('authorization')!
              })
            },
            // Add timeout
            signal: AbortSignal.timeout(10000)
          })

          if (response.ok) {
            console.log('✅ Successfully fetched recent activities from:', backendUrl)
            break
          } else {
            console.warn(`Backend API returned ${response.status} for ${backendUrl}`)
          }
        } catch (error) {
          lastError = error as Error
          console.warn(`Failed to fetch from ${backendUrl}:`, error)
          continue
        }
      }

      if (!response || !response.ok) {
        console.warn(`All backend endpoints failed, falling back to mock data. Last error:`, lastError?.message)
        return NextResponse.json({
          success: true,
          data: mockRecentActivities,
          message: 'Recent activities retrieved successfully (fallback to mock data)'
        })
      }

      const data = await response.json()
      return NextResponse.json({
        success: true,
        data: data.data || data,
        message: 'Recent activities retrieved successfully'
      })

    } catch (backendError) {
      console.warn('Backend API error, falling back to mock data:', backendError)
      return NextResponse.json({
        success: true,
        data: mockRecentActivities,
        message: 'Recent activities retrieved successfully (fallback to mock data)'
      })
    }

  } catch (error) {
    console.error('Error in recent activities API:', error)
    return NextResponse.json({
      success: false,
      error: 'Failed to fetch recent activities',
      message: 'Internal server error'
    }, { status: 500 })
  }
}

