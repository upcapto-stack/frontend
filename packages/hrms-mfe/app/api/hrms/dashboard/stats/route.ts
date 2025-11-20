import { NextRequest, NextResponse } from 'next/server'

// API Configuration - Uses environment variables
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
// Try HRMS-specific backend URL first, then fallback to generic
const HRMS_BACKEND_URL = process.env.NEXT_PUBLIC_HRMS_API_URL || 'https://etelios-hrms-appservice-b9evgmcugfecgqeb.centralindia-01.azurewebsites.net'
const HRMS_API_URL = HRMS_BACKEND_URL.includes('etelios-hrms-appservice') ? HRMS_BACKEND_URL : (process.env.NEXT_PUBLIC_HRMS_API_URL || `${API_BASE_URL}/hrms`)
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

// Mock data for dashboard stats
const mockStats = {
  totalEmployees: 1247,
  activeEmployees: 1156,
  newHires: 47,
  attendanceRate: 94.2,
  totalStores: 5,
  avgSalary: 85000,
  pendingLeaves: 23,
  performanceScore: 4.3,
  totalPrograms: 8,
  activePrograms: 7,
  totalEnrolled: 1189,
  avgCoverage: 87.5,
  totalCost: 1250000,
  satisfaction: 4.6
}

// GET /api/hrms/dashboard/stats
export async function GET(request: NextRequest) {
  try {
    // If using mock data or no backend URL configured, return mock data
    if (USE_MOCK || !HRMS_API_URL || HRMS_API_URL.includes('localhost:8000')) {
      return NextResponse.json({
        success: true,
        data: mockStats,
        message: 'Dashboard statistics retrieved successfully (mock data)'
      })
    }

    // Try to fetch from real backend API - try multiple endpoint patterns
    try {
      const possibleEndpoints = [
        `${HRMS_API_URL}/api/dashboard/stats`,
        `${HRMS_API_URL}/dashboard/stats`,
        `${HRMS_API_URL}/api/hrms/dashboard/stats`,
        `${HRMS_API_URL}/hrms/dashboard/stats`,
        `${API_BASE_URL}/api/hrms/dashboard/stats`,
        `${API_BASE_URL}/hrms/dashboard/stats`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('Trying to fetch dashboard stats from:', backendUrl)
          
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
            console.log('✅ Successfully fetched dashboard stats from:', backendUrl)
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
          data: mockStats,
          message: 'Dashboard statistics retrieved successfully (fallback to mock data)'
        })
      }

      const data = await response.json()
      
      // Ensure the data has the expected structure
      const stats = {
        totalEmployees: data.totalEmployees || data.total_employees || mockStats.totalEmployees,
        activeEmployees: data.activeEmployees || data.active_employees || mockStats.activeEmployees,
        newHires: data.newHires || data.new_hires || mockStats.newHires,
        attendanceRate: data.attendanceRate || data.attendance_rate || mockStats.attendanceRate,
        totalStores: data.totalStores || data.total_stores || mockStats.totalStores,
        avgSalary: data.avgSalary || data.average_salary || mockStats.avgSalary,
        pendingLeaves: data.pendingLeaves || data.pending_leaves || mockStats.pendingLeaves,
        performanceScore: data.performanceScore || data.performance_score || mockStats.performanceScore,
        totalPrograms: data.totalPrograms || data.total_programs || mockStats.totalPrograms,
        activePrograms: data.activePrograms || data.active_programs || mockStats.activePrograms,
        totalEnrolled: data.totalEnrolled || data.total_enrolled || mockStats.totalEnrolled,
        avgCoverage: data.avgCoverage || data.average_coverage || mockStats.avgCoverage,
        totalCost: data.totalCost || data.total_cost || mockStats.totalCost,
        satisfaction: data.satisfaction || data.satisfaction_score || mockStats.satisfaction
      }

      return NextResponse.json({
        success: true,
        data: stats,
        message: 'Dashboard statistics retrieved successfully'
      })

    } catch (backendError) {
      console.warn('Backend API error, falling back to mock data:', backendError)
      return NextResponse.json({
        success: true,
        data: mockStats,
        message: 'Dashboard statistics retrieved successfully (fallback to mock data)'
      })
    }

  } catch (error) {
    console.error('Error in dashboard stats API:', error)
    return NextResponse.json({
      success: false,
      error: 'Failed to fetch dashboard statistics',
      message: 'Internal server error'
    }, { status: 500 })
  }
}

