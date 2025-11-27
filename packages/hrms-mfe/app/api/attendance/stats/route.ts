import { NextRequest, NextResponse } from 'next/server'

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const HRMS_API_URL = `${BACKEND_API_URL}/hr`
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

// GET /api/attendance/stats - Get attendance statistics
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const dateFrom = searchParams.get('dateFrom')
    const dateTo = searchParams.get('dateTo')
    const department = searchParams.get('department')
    const store = searchParams.get('store')
    const employeeId = searchParams.get('employeeId')
    const days = searchParams.get('days')

    // Build query params for backend
    const queryParams = new URLSearchParams()
    if (dateFrom) queryParams.set('dateFrom', dateFrom)
    if (dateTo) queryParams.set('dateTo', dateTo)
    if (department) queryParams.set('department', department)
    if (store) queryParams.set('store', store)
    if (employeeId) queryParams.set('employeeId', employeeId)
    if (days) queryParams.set('days', days)

    // Try to fetch from backend API
    if (!USE_MOCK) {
      const possibleEndpoints = [
        `${HRMS_API_URL}/attendance/stats?${queryParams.toString()}`,
        `${BACKEND_API_URL}/hr/attendance/stats?${queryParams.toString()}`,
        `${API_BASE_URL}/api/hr/attendance/stats?${queryParams.toString()}`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('Trying to fetch attendance stats from backend endpoint')
          
          response = await fetch(backendUrl, {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
              ...(request.headers.get('authorization') && {
                'Authorization': request.headers.get('authorization') || ''
              })
            },
            credentials: 'include',
            signal: AbortSignal.timeout(8000)
          })

          if (response.ok) {
            const data = await response.json()
            console.log('✅ Successfully fetched attendance stats from backend endpoint')
            
            // If employeeId is provided, return attendance rate/percentage
            if (employeeId) {
              const attendanceRate = data.data?.attendanceRate || data.data?.percentage || data.attendanceRate || data.percentage || 0
              return NextResponse.json({
                success: true,
                data: {
                  attendanceRate,
                  percentage: attendanceRate
                }
              })
            }
            
            return NextResponse.json({
              success: true,
              data: data.data || data
            })
          }

          // Handle 404 - return empty stats
          if (response.status === 404) {
            return NextResponse.json({
              success: true,
              data: {
                totalRecords: 0,
                present: 0,
                absent: 0,
                late: 0,
                attendanceRate: 0
              },
              message: 'No attendance statistics available'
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
          data: {
            totalRecords: 0,
            present: 0,
            absent: 0,
            late: 0,
            attendanceRate: 0
          },
          message: 'No attendance statistics available'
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

      // Network error or service unavailable
      console.error(`All backend endpoints failed for attendance stats. Last error:`, (lastError as Error)?.message)
      return NextResponse.json(
        { 
          success: false, 
          error: 'Failed to fetch attendance statistics from backend',
          message: (lastError as Error)?.message || 'Backend API is not available'
        },
        { status: 503 }
      )
    }

    // If USE_MOCK is true but we shouldn't reach here, return error
    return NextResponse.json(
      { 
        success: false, 
        error: 'Attendance statistics not available',
        message: 'Backend API is not configured'
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error fetching attendance statistics:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch attendance statistics' },
      { status: 500 }
    )
  }
}
