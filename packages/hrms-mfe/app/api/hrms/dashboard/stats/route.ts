import { NextRequest, NextResponse } from 'next/server'

// API Configuration - Uses environment variables
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
// Backend API URL - should point to the actual backend API, not the frontend
// Check if API_BASE_URL already includes /api, if not add it
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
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

// GET /api/hr/dashboard/stats
export async function GET(request: NextRequest) {
  try {
    // If using mock data, return immediately
    if (USE_MOCK) {
      return NextResponse.json({
        success: true,
        data: mockStats,
        message: 'Dashboard statistics retrieved successfully (mock data)'
      })
    }

    // Try to fetch from real backend API - try multiple endpoint patterns
    try {
      // Check if base URL already includes /api, adjust endpoints accordingly
      const apiPrefix = API_BASE_URL.endsWith('/api') ? '' : '/api'
      // Note: Backend doesn't have dashboard/stats endpoint, so we'll fallback to mock
      // If backend implements it, it would likely be at /api/hr/reports/employee or similar
      const possibleEndpoints = [
        `${BACKEND_API_URL}/hr/reports/employee`, // Backend reports endpoint
        `${BACKEND_API_URL}/dashboard/stats`, // If dashboard service exists
        `${API_BASE_URL}${apiPrefix}/hr/reports/employee`,
        `${API_BASE_URL}${apiPrefix}/dashboard/stats`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('🔍 Trying to fetch dashboard stats from:', backendUrl)
          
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
            const responseData = await response.json()
            
            // Check if response is Gateway info instead of actual data
            if (responseData.service === 'Etelios API Gateway - All Microservices' || 
                responseData.message === 'Welcome to Etelios HRMS & ERP API Gateway') {
              console.warn(`⚠️  Gateway info received instead of data from ${backendUrl} - Backend proxy not forwarding correctly`)
              continue
            }
            
            // Check if we have actual data
            if (responseData.data || Array.isArray(responseData) || (responseData.stats || responseData.total || responseData.count)) {
            console.log('✅ Successfully fetched dashboard stats from:', backendUrl)
            console.log('📊 Response data:', JSON.stringify(responseData).substring(0, 200))
            return NextResponse.json({
              success: true,
              data: responseData.data || responseData,
              message: 'Dashboard statistics retrieved successfully from backend'
            })
          } else {
            const errorText = await response.text().catch(() => '')
            console.warn(`❌ Backend API returned ${response.status} for ${backendUrl}`)
            console.warn(`Error response:`, errorText.substring(0, 200))
          }
        } catch (error) {
          lastError = error as Error
          console.warn(`❌ Failed to fetch from ${backendUrl}:`, error instanceof Error ? error.message : error)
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

