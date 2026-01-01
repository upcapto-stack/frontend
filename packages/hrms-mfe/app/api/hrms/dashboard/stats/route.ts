import { NextRequest, NextResponse } from 'next/server'
// NO MOCK DATA - Real backend API only

import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'
// API Configuration - Uses environment variables
// Backend API URL - should point to the actual backend API, not the frontend
// Check if API_BASE_URL already includes /api, if not add it
// GET /api/hr/dashboard/stats
export async function GET(request: NextRequest) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()

    // Try to fetch from real backend API - try multiple endpoint patterns
    try {
      // Check if base URL already includes /api, adjust endpoints accordingly
      const apiPrefix = API_BASE_URL.endsWith('/api') ? '' : '/api'
      // Note: Backend doesn't have dashboard/stats endpoint, so we'll fallback to mock
      // If backend implements it, it would likely be at /api/hr/reports/employee or similar
      const possibleEndpoints = [
        `${BACKEND_API_URL}/hr/reports/employee`, // Backend reports endpoint
        `${BACKEND_API_URL}/dashboard/stats`, // If dashboard service exists
        `${API_BASE_URL}/api/hr/reports/employee`,
        `${API_BASE_URL}/api/dashboard/stats`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('🔍 Trying to fetch dashboard stats from backend endpoint')
          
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
            console.log('✅ Successfully fetched dashboard stats from backend endpoint')
            console.log('📊 Response data:', JSON.stringify(responseData).substring(0, 200))
            return NextResponse.json({
              success: true,
              data: responseData.data || responseData,
              message: 'Dashboard statistics retrieved successfully from backend'
            })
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

      // All backend endpoints failed - determine error type
      if (response?.status === 404) {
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

      if (!response || !response.ok) {
        console.error(`All backend endpoints failed for dashboard stats. Last error:`, (lastError as Error)?.message)
        return NextResponse.json({
          success: false,
          error: 'Failed to fetch dashboard statistics from backend',
          message: 'Backend API is unavailable. Please try again later.'
        }, { status: 503 })
      }

      const data = await response.json()
      
      // Use real data only - no fallback to mock
      const stats = {
        totalEmployees: data.totalEmployees || data.total_employees || 0,
        activeEmployees: data.activeEmployees || data.active_employees || 0,
        newHires: data.newHires || data.new_hires || 0,
        attendanceRate: data.attendanceRate || data.attendance_rate || 0,
        totalStores: data.totalStores || data.total_stores || 0,
        avgSalary: data.avgSalary || data.average_salary || 0,
        pendingLeaves: data.pendingLeaves || data.pending_leaves || 0,
        performanceScore: data.performanceScore || data.performance_score || 0,
        totalPrograms: data.totalPrograms || data.total_programs || 0,
        activePrograms: data.activePrograms || data.active_programs || 0,
        totalEnrolled: data.totalEnrolled || data.total_enrolled || 0,
        avgCoverage: data.avgCoverage || data.average_coverage || 0,
        totalCost: data.totalCost || data.total_cost || 0,
        satisfaction: data.satisfaction || data.satisfaction_score || 0
      }

      return NextResponse.json({
        success: true,
        data: stats,
        message: 'Dashboard statistics retrieved successfully'
      })

    } catch (backendError) {
      console.error('Backend API error:', backendError)
      return NextResponse.json({
        success: false,
        error: 'Failed to fetch dashboard statistics from backend',
        message: 'Backend API is unavailable. Please try again later.'
      }, { status: 503 })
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

