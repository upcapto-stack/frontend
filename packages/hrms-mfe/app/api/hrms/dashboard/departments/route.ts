import { NextRequest, NextResponse } from 'next/server'
// NO MOCK DATA - Real backend API only

import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'
import { getAuthHeader } from '@/lib/api-route-helpers'
// API Configuration - Uses environment variables
// Backend API URL - should point to the actual backend API, not the frontend
// Check if API_BASE_URL already includes /api, if not add it
// GET /api/hr/dashboard/departments
export async function GET(request: NextRequest) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    
    // Use helper function to get auth header from headers or cookies
    const authHeader = getAuthHeader(request)
    
    // Debug: Check all cookies
    const allCookies = request.cookies.getAll()
    console.log(`🍪 [Departments API] All cookies:`, allCookies.map(c => ({ name: c.name, hasValue: !!c.value })))
    const accessTokenCookie = request.cookies.get('access_token')
    console.log(`🍪 [Departments API] access_token cookie:`, accessTokenCookie ? 'Present' : 'Missing')
    console.log(`🔐 [Departments API] Auth header: ${authHeader ? 'Present' : 'Missing'}`)
    
    // Try to fetch from real backend API - try multiple endpoint patterns
    try {
      // Check if base URL already includes /api, adjust endpoints accordingly
      const apiPrefix = API_BASE_URL.endsWith('/api') ? '' : '/api'
      const possibleEndpoints = [
        `${BACKEND_API_URL}/hr/dashboard/departments`,
        `${BACKEND_API_URL}/dashboard/departments`,
        `${API_BASE_URL}/api/hr/dashboard/departments`,
        `${API_BASE_URL}/api/dashboard/departments`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('Trying to fetch departments from backend endpoint')
          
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
            console.log('✅ Successfully fetched departments from backend endpoint')
            break
          }

          // Handle 404 - return empty array
          if (response.status === 404) {
            return NextResponse.json({
              success: true,
              data: [],
              message: 'No department statistics available'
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
          console.warn(`Backend API returned ${response.status} for backend endpoint`)
          continue
        } catch (error) {
          lastError = error as Error
          console.warn('Failed to fetch from backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }

      // All backend endpoints failed - determine error type
      if (response?.status === 404) {
        return NextResponse.json({
          success: true,
          data: [],
          message: 'No department statistics available'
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
        console.warn(`⚠️ [Departments API] All backend endpoints failed. Last error:`, (lastError as Error)?.message)
        // Return empty array instead of 503 to prevent dashboard from breaking
        return NextResponse.json({
          success: true,
          data: [],
          message: 'No department statistics available',
          _debug: {
            lastError: lastError?.message,
            note: 'Backend endpoint may not exist, returning empty array'
          }
        }, { status: 200 })
      }

      const data = await response.json()
      
      // Ensure the data has the expected structure
      const departments = (data.data || data).map((dept: any) => ({
        name: dept.name || dept.department_name,
        employees: dept.employees || dept.employee_count || 0,
        growth: dept.growth || dept.growth_rate || 0,
        color: dept.color || getColorForDepartment(dept.name || dept.department_name)
      }))

      return NextResponse.json({
        success: true,
        data: departments,
        message: 'Department statistics retrieved successfully'
      })

    } catch (backendError) {
      console.warn('⚠️ [Departments API] Backend API error:', backendError)
      // Return empty array instead of 503 to prevent dashboard from breaking
      return NextResponse.json({
        success: true,
        data: [],
        message: 'No department statistics available',
        _debug: {
          error: backendError instanceof Error ? backendError.message : 'Unknown error',
          note: 'Backend endpoint may not exist, returning empty array'
        }
      }, { status: 200 })
    }

  } catch (error) {
    console.error('Error in departments API:', error)
    return NextResponse.json({
      success: false,
      error: 'Failed to fetch department statistics',
      message: 'Internal server error'
    }, { status: 500 })
  }
}

// Helper function to assign colors to departments
function getColorForDepartment(departmentName: string): string {
  const colorMap: Record<string, string> = {
    'Optometry': 'bg-blue-500',
    'Sales': 'bg-green-500',
    'HR': 'bg-purple-500',
    'Technology': 'bg-orange-500',
    'Finance': 'bg-pink-500',
    'Marketing': 'bg-indigo-500',
    'Operations': 'bg-cyan-500'
  }
  
  return colorMap[departmentName] || 'bg-gray-500'
}

