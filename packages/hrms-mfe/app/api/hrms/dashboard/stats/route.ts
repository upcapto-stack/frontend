import { NextRequest, NextResponse } from 'next/server'
// NO MOCK DATA - Real backend API only

import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'
import { getAuthHeader } from '@/lib/api-route-helpers'
// API Configuration - Uses environment variables
// Backend API URL - should point to the actual backend API, not the frontend
// Check if API_BASE_URL already includes /api, if not add it
// GET /api/hr/dashboard/stats
export async function GET(request: NextRequest) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()

    // Use helper function to get auth header from headers or cookies
    const authHeader = getAuthHeader(request)
    
    // Debug: Check all cookies
    const allCookies = request.cookies.getAll()
    console.log(`🍪 [Dashboard Stats API] All cookies:`, allCookies.map(c => ({ name: c.name, hasValue: !!c.value })))
    const accessTokenCookie = request.cookies.get('access_token')
    console.log(`🍪 [Dashboard Stats API] access_token cookie:`, accessTokenCookie ? 'Present' : 'Missing')
    console.log(`🔐 [Dashboard Stats API] Auth header: ${authHeader ? 'Present' : 'Missing'}`)

    // Try to fetch from real backend API - try multiple endpoint patterns
    try {
      // Check if base URL already includes /api, adjust endpoints accordingly
      const apiPrefix = API_BASE_URL.endsWith('/api') ? '' : '/api'
      // Note: Backend doesn't have dashboard/stats endpoint, so we'll fetch from employees API
      // Try dashboard stats endpoint first, then fallback to employees API for counts
      const possibleEndpoints = [
        `${BACKEND_API_URL}/hr/reports/employee`, // Backend reports endpoint
        `${BACKEND_API_URL}/dashboard/stats`, // If dashboard service exists
        `${API_BASE_URL}/api/hr/reports/employee`,
        `${API_BASE_URL}/api/dashboard/stats`
      ]

      let response: Response | null = null
      let lastError: Error | null = null
      let dashboardStatsData: any = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('🔍 Trying to fetch dashboard stats from backend endpoint:', backendUrl)
          
          response = await fetch(backendUrl, {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
              // Add authentication header from headers or cookies
              ...(authHeader ? { 'Authorization': authHeader } : {})
            },
            credentials: 'include', // ✅ Include cookies for backend requests
            // Add timeout
            signal: AbortSignal.timeout(10000)
          })

          if (response.ok) {
            const responseData = await response.json()
            console.log('✅ Successfully fetched dashboard stats from backend endpoint')
            console.log('📊 Response data:', JSON.stringify(responseData).substring(0, 200))
            dashboardStatsData = responseData.data || responseData
            break // Found stats, exit loop
          }

          // Handle 404 - return empty stats for dashboard
          if (response.status === 404) {
            return NextResponse.json({
              success: true,
              data: {
                totalEmployees: 0,
                activeEmployees: 0,
                newHires: 0,
                attendanceRate: 0,
                totalStores: 0,
                avgSalary: 0,
                pendingLeaves: 0,
                performanceScore: 0
              },
              message: 'No dashboard statistics available'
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
          const errorText = await response.text().catch(() => '')
          console.warn(`❌ Backend API returned ${response.status} for backend endpoint`)
          console.warn(`Error response:`, errorText.substring(0, 200))
          continue
        } catch (error) {
          lastError = error as Error
          console.warn('❌ Failed to fetch from backend endpoint:', error instanceof Error ? (error as Error)?.message : error)
          continue
        }
      }

      // If dashboard stats endpoint not found, fetch from employees API to get actual counts
      if (!dashboardStatsData) {
        console.log('📊 Dashboard stats endpoint not found, fetching from employees API...')
        try {
          const HR_API_URL = getHrApiUrl()
          const employeesUrl = `${HR_API_URL}/employees?limit=1&page=1` // Just get pagination info
          
          const employeesResponse = await fetch(employeesUrl, {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
              ...(authHeader ? { 'Authorization': authHeader } : {})
            },
            credentials: 'include',
            signal: AbortSignal.timeout(10000)
          })
          
          if (employeesResponse.ok) {
            const employeesData = await employeesResponse.json()
            const pagination = employeesData.pagination || employeesData.data?.pagination || {}
            const totalEmployees = pagination.totalRecords || pagination.total || pagination.count || pagination.totalCount || 0
            
            // Also fetch all employees to count active ones
            const allEmployeesUrl = `${HR_API_URL}/employees?limit=200&page=1`
            const allEmployeesResponse = await fetch(allEmployeesUrl, {
              method: 'GET',
              headers: {
                'Content-Type': 'application/json',
                ...(authHeader ? { 'Authorization': authHeader } : {})
              },
              credentials: 'include',
              signal: AbortSignal.timeout(10000)
            })
            
            let activeEmployees = 0
            if (allEmployeesResponse.ok) {
              const allEmployeesData = await allEmployeesResponse.json()
              const employeesList = Array.isArray(allEmployeesData.data) ? allEmployeesData.data : 
                                   Array.isArray(allEmployeesData) ? allEmployeesData :
                                   allEmployeesData.employees || []
              activeEmployees = employeesList.filter((emp: any) => 
                emp.status === 'ACTIVE' || emp.status === 'active' || emp.status === 'Active'
              ).length
            }
            
            console.log(`✅ Fetched employee counts from employees API: total=${totalEmployees}, active=${activeEmployees}`)
            
            dashboardStatsData = {
              totalEmployees: totalEmployees,
              activeEmployees: activeEmployees,
              newHires: 0, // Can be calculated from date filters if needed
              attendanceRate: 0,
              totalStores: 0,
              avgSalary: 0,
              pendingLeaves: 0,
              performanceScore: 0
            }
          }
        } catch (employeesError) {
          console.warn('⚠️ Failed to fetch from employees API:', employeesError)
        }
      }

      // All backend endpoints failed - determine error type
      if (response?.status === 404 && !dashboardStatsData) {
        return NextResponse.json({
          success: true,
          data: {
            totalEmployees: 0,
            activeEmployees: 0,
            newHires: 0,
            attendanceRate: 0,
            totalStores: 0,
            avgSalary: 0,
            pendingLeaves: 0,
            performanceScore: 0
          },
          message: 'No dashboard statistics available'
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

      // If we have dashboard stats data, use it
      if (dashboardStatsData) {
        const stats = {
          totalEmployees: dashboardStatsData.totalEmployees || dashboardStatsData.total_employees || 0,
          activeEmployees: dashboardStatsData.activeEmployees || dashboardStatsData.active_employees || 0,
          newHires: dashboardStatsData.newHires || dashboardStatsData.new_hires || 0,
          attendanceRate: dashboardStatsData.attendanceRate || dashboardStatsData.attendance_rate || 0,
          totalStores: dashboardStatsData.totalStores || dashboardStatsData.total_stores || 0,
          avgSalary: dashboardStatsData.avgSalary || dashboardStatsData.average_salary || 0,
          pendingLeaves: dashboardStatsData.pendingLeaves || dashboardStatsData.pending_leaves || 0,
          performanceScore: dashboardStatsData.performanceScore || dashboardStatsData.performance_score || 0,
          totalPrograms: dashboardStatsData.totalPrograms || dashboardStatsData.total_programs || 0,
          activePrograms: dashboardStatsData.activePrograms || dashboardStatsData.active_programs || 0,
          totalEnrolled: dashboardStatsData.totalEnrolled || dashboardStatsData.total_enrolled || 0,
          avgCoverage: dashboardStatsData.avgCoverage || dashboardStatsData.average_coverage || 0,
          totalCost: dashboardStatsData.totalCost || dashboardStatsData.total_cost || 0,
          satisfaction: dashboardStatsData.satisfaction || dashboardStatsData.satisfaction_score || 0
        }

        return NextResponse.json({
          success: true,
          data: stats,
          message: 'Dashboard statistics retrieved successfully'
        })
      }

      // If no dashboard stats and no employees data, return default
      if (!response || !response.ok) {
        console.warn(`⚠️ [Dashboard Stats API] All backend endpoints failed. Last error:`, (lastError as Error)?.message)
        // Return default stats instead of 503 to prevent dashboard from breaking
        return NextResponse.json({
          success: true,
          data: {
            totalEmployees: 0,
            activeEmployees: 0,
            newHires: 0,
            attendanceRate: 0,
            totalStores: 0,
            avgSalary: 0,
            pendingLeaves: 0,
            performanceScore: 0,
            totalPrograms: 0,
            activePrograms: 0,
            totalEnrolled: 0,
            avgCoverage: 0,
            totalCost: 0,
            satisfaction: 0
          },
          message: 'No dashboard statistics available',
          _debug: {
            lastError: lastError?.message,
            note: 'Backend endpoint may not exist, returning default stats'
          }
        }, { status: 200 })
      }

    } catch (backendError) {
      console.warn('⚠️ [Dashboard Stats API] Backend API error:', backendError)
      // Return default stats instead of 503 to prevent dashboard from breaking
      return NextResponse.json({
        success: true,
        data: {
          totalEmployees: 0,
          activeEmployees: 0,
          newHires: 0,
          attendanceRate: 0,
          totalStores: 0,
          avgSalary: 0,
          pendingLeaves: 0,
          performanceScore: 0,
          totalPrograms: 0,
          activePrograms: 0,
          totalEnrolled: 0,
          avgCoverage: 0,
          totalCost: 0,
          satisfaction: 0
        },
        message: 'No dashboard statistics available',
        _debug: {
          error: backendError instanceof Error ? backendError.message : 'Unknown error',
          note: 'Backend endpoint may not exist, returning default stats'
        }
      }, { status: 200 })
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

