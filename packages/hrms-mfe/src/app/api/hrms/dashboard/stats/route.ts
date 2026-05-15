import { NextRequest, NextResponse } from 'next/server'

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

    // Fetch data from multiple real backend APIs and aggregate
    try {
      const backendUrl = getBackendApiUrl()
      if (!backendUrl) {
        console.warn('⚠️ [Dashboard Stats] Backend URL not set (API_BASE_URL / NEXT_PUBLIC_API_BASE_URL). Returning zeros.')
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
            note: 'Backend URL not configured. Set AWS SSM /etelios/frontend/NEXT_PUBLIC_API_BASE_URL or ECS API_BASE_URL to backend API URL.'
          }
        }, { status: 200 })
      }

      console.log('📊 [Dashboard Stats] Fetching from real backend APIs...')
      
      const HR_API_URL = getHrApiUrl()
      const tenantId = request.headers.get('x-tenant-id') || request.headers.get('X-Tenant-Id') || ''
      const fetchHeaders: Record<string, string> = {
        'Content-Type': 'application/json',
        ...(authHeader ? { 'Authorization': authHeader } : {}),
        ...(tenantId ? { 'X-Tenant-Id': tenantId } : {})
      }
      const fetchOptions = {
        credentials: 'include' as RequestCredentials,
        signal: AbortSignal.timeout(10000)
      }

      // Initialize stats object
      const stats: any = {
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
      }

      // 1. Fetch Employees Count
      try {
        const employeesUrl = `${HR_API_URL}/employees?limit=200`
        console.log('📊 Fetching employees from:', employeesUrl)
        const employeesResponse = await fetch(employeesUrl, {
          method: 'GET',
          headers: fetchHeaders,
          ...fetchOptions
        })
        
        if (employeesResponse.ok) {
          const employeesData = await employeesResponse.json()
          const raw = employeesData?.data ?? employeesData?.employees ?? employeesData?.items ?? employeesData?.records ?? employeesData
          const employeesList = Array.isArray(raw) ? raw : (Array.isArray((raw as any)?.data) ? (raw as any).data : [])
          
          stats.totalEmployees = employeesList.length
          stats.activeEmployees = employeesList.filter((emp: any) => 
            emp.status === 'ACTIVE' || emp.status === 'active' || emp.status === 'Active' || emp.is_active === true
          ).length
          
          // Count new hires (last 30 days)
          const thirtyDaysAgo = new Date()
          thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)
          stats.newHires = employeesList.filter((emp: any) => {
            const joinDate = emp.joining_date || emp.joiningDate || emp.createdAt
            return joinDate && new Date(joinDate) > thirtyDaysAgo
          }).length
          
          // Calculate average salary
          const salaries = employeesList
            .map((emp: any) => emp.salary || emp.basic_salary || 0)
            .filter((s: number) => s > 0)
          if (salaries.length > 0) {
            stats.avgSalary = Math.round(salaries.reduce((a: number, b: number) => a + b, 0) / salaries.length)
          }
          
          console.log(`✅ Employees: ${stats.totalEmployees} total, ${stats.activeEmployees} active, ${stats.newHires} new hires`)
        }
      } catch (error) {
        console.warn('⚠️ Failed to fetch employees:', error)
      }

      // 2. Fetch Stores Count
      try {
        const storesUrl = `${HR_API_URL}/stores?limit=100`
        console.log('📊 Fetching stores from:', storesUrl)
        const storesResponse = await fetch(storesUrl, {
          method: 'GET',
          headers: fetchHeaders,
          ...fetchOptions
        })
        
        if (storesResponse.ok) {
          const storesData = await storesResponse.json()
          const storesList = Array.isArray(storesData.data) ? storesData.data : []
          stats.totalStores = storesList.length
          console.log(`✅ Stores: ${stats.totalStores} total`)
        }
      } catch (error) {
        console.warn('⚠️ Failed to fetch stores:', error)
      }

      // 3. Fetch Attendance Data (if available)
      try {
        const attendanceUrl = `${HR_API_URL}/attendance?limit=100`
        const attendanceResponse = await fetch(attendanceUrl, {
          method: 'GET',
          headers: fetchHeaders,
          ...fetchOptions
        })
        
        if (attendanceResponse.ok) {
          const attendanceData = await attendanceResponse.json()
          const attendanceList = Array.isArray(attendanceData.data) ? attendanceData.data : []
          
          // Calculate attendance rate for today/recent
          const presentCount = attendanceList.filter((att: any) => 
            att.status === 'present' || att.status === 'PRESENT'
          ).length
          
          if (attendanceList.length > 0 && stats.totalEmployees > 0) {
            stats.attendanceRate = Math.round((presentCount / stats.totalEmployees) * 100)
          }
          console.log(`✅ Attendance Rate: ${stats.attendanceRate}%`)
        }
      } catch (error) {
        console.warn('⚠️ Failed to fetch attendance:', error)
      }

      // 4. Fetch Leave Requests (pending)
      try {
        const leavesUrl = `${HR_API_URL}/leaves?limit=100`
        const leavesResponse = await fetch(leavesUrl, {
          method: 'GET',
          headers: fetchHeaders,
          ...fetchOptions
        })
        
        if (leavesResponse.ok) {
          const leavesData = await leavesResponse.json()
          const leavesList = Array.isArray(leavesData.data) ? leavesData.data : []
          stats.pendingLeaves = leavesList.filter((leave: any) => 
            leave.status === 'pending' || leave.status === 'PENDING'
          ).length
          console.log(`✅ Pending Leaves: ${stats.pendingLeaves}`)
        }
      } catch (error) {
        console.warn('⚠️ Failed to fetch leaves:', error)
      }

      // 5. Performance Score - Try to fetch from performance/reviews API
      try {
        const performanceUrl = `${HR_API_URL}/performance/reviews?limit=100`
        const performanceResponse = await fetch(performanceUrl, {
          method: 'GET',
          headers: fetchHeaders,
          ...fetchOptions
        })
        
        if (performanceResponse.ok) {
          const performanceData = await performanceResponse.json()
          const reviewsList = Array.isArray(performanceData.data) ? performanceData.data : []
          
          if (reviewsList.length > 0) {
            // Calculate average performance score from reviews
            const ratings = reviewsList
              .map((review: any) => review.rating || review.score || review.performance_score || 0)
              .filter((r: number) => r > 0)
            
            if (ratings.length > 0) {
              const avgRating = ratings.reduce((a: number, b: number) => a + b, 0) / ratings.length
              stats.performanceScore = Math.round(avgRating * 10) / 10 // Round to 1 decimal
              console.log(`✅ Performance Score: ${stats.performanceScore} (from ${ratings.length} reviews)`)
            }
          }
        }
      } catch (error) {
        console.warn('⚠️ Failed to fetch performance data:', error)
      }
      
      // Fallback: Calculate from employee data if no performance reviews
      if (stats.performanceScore === 0 && stats.totalEmployees > 0) {
        // Try fetching employees with performance field
        try {
          const employeesUrl = `${HR_API_URL}/employees?limit=200`
          const employeesResponse = await fetch(employeesUrl, {
            method: 'GET',
            headers: fetchHeaders,
            ...fetchOptions
          })
          
          if (employeesResponse.ok) {
            const employeesData = await employeesResponse.json()
            const employeesList = Array.isArray(employeesData.data) ? employeesData.data : []
            
            // Check if employees have performance ratings
            const performanceRatings = employeesList
              .map((emp: any) => emp.performance_rating || emp.performanceRating || emp.rating || 0)
              .filter((r: number) => r > 0)
            
            if (performanceRatings.length > 0) {
              const avgRating = performanceRatings.reduce((a: number, b: number) => a + b, 0) / performanceRatings.length
              stats.performanceScore = Math.round(avgRating * 10) / 10
              console.log(`✅ Performance Score: ${stats.performanceScore} (from ${performanceRatings.length} employee ratings)`)
            } else {
              // No performance data available - use default based on team health
              // Calculate based on attendance and activity
              const healthScore = (stats.activeEmployees / stats.totalEmployees) * 5
              stats.performanceScore = Math.round(healthScore * 10) / 10
              console.log(`✅ Performance Score: ${stats.performanceScore} (calculated from team health)`)
            }
          }
        } catch (error) {
          console.warn('⚠️ Failed to calculate performance from employees:', error)
          // Final fallback - moderate default score
          stats.performanceScore = 3.5
        }
      }

      console.log('✅ [Dashboard Stats] Successfully aggregated data from multiple APIs')
      console.log('📊 Final stats:', stats)

      return NextResponse.json({
        success: true,
        data: stats,
        message: 'Dashboard statistics retrieved successfully',
        _metadata: {
          fetchedFrom: 'Aggregated from multiple backend APIs',
          apis: ['employees', 'stores', 'attendance', 'leaves']
        }
      })

    } catch (backendError) {
      console.error('❌ [Dashboard Stats API] Backend API error:', backendError)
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
          note: 'Failed to aggregate data from backend APIs'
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

