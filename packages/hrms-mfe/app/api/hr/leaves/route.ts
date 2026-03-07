import { NextRequest, NextResponse } from 'next/server'

import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'
// API Configuration

// GET /api/hr/leaves - Get leave requests
export async function GET(request: NextRequest) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const HRMS_API_URL = getHrApiUrl()
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '25')
    const employeeId = searchParams.get('employeeId') || ''
    const status = searchParams.get('status') || ''
    const leaveType = searchParams.get('leaveType') || ''
    const dateFrom = searchParams.get('dateFrom') || ''
    const dateTo = searchParams.get('dateTo') || ''

    // Build query parameters (Backend v3 accepts employee_id, leave_type, pending_for_me)
    const params = new URLSearchParams()
    if (page) params.append('page', page.toString())
    if (limit) params.append('limit', limit.toString())
    if (employeeId) params.append('employee_id', employeeId)
    if (status) params.append('status', status)
    if (leaveType) params.append('leave_type', leaveType)
    if (dateFrom) params.append('dateFrom', dateFrom)
    if (dateTo) params.append('dateTo', dateTo)
    const pendingForMe = searchParams.get('pending_for_me') || searchParams.get('pendingForMe')
    if (pendingForMe) params.append('pending_for_me', pendingForMe)

    const possibleEndpoints = [
      `${BACKEND_API_URL}/hr/leave-requests?${params.toString()}`,
      `${HRMS_API_URL}/leaves?${params.toString()}`,
      `${BACKEND_API_URL}/hr/leaves?${params.toString()}`,
      `${API_BASE_URL}/api/hr/leaves?${params.toString()}`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to fetch leaves from backend endpoint')
        
        response = await fetch(backendUrl, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            }),
            ...(request.headers.get('x-tenant-id') && {
              'X-Tenant-Id': request.headers.get('x-tenant-id') || ''
            })
          },
          credentials: 'include',
          signal: AbortSignal.timeout(10000)
        })

        if (response.ok) {
          const result = await response.json()
          console.log('✅ Successfully fetched leaves from backend endpoint')
          // Backend v3: data.requests + data.pagination
          const list = result.data?.requests ?? result.data ?? result
          const arr = Array.isArray(list) ? list : []
          const pag = result.data?.pagination ?? result.pagination ?? {}
          const normPagination = {
            page: pag.current_page ?? pag.page ?? page,
            limit: pag.limit ?? limit,
            total: pag.total_records ?? pag.totalRecords ?? pag.total ?? arr.length,
            totalPages: pag.total_pages ?? pag.totalPages ?? 1
          }
          return NextResponse.json({
            success: true,
            data: arr,
            pagination: normPagination,
            message: result.message || 'Leave requests retrieved successfully'
          })
        }

        // Handle 404 - return empty array for list endpoints
        if (response.status === 404) {
          return NextResponse.json({
            success: true,
            data: [],
            pagination: {
              page: 1,
              limit: 25,
              total: 0,
              totalPages: 0
            },
            message: 'No leave requests found'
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
        console.warn(`Backend returned ${response.status}`)
        continue
      } catch (error) {
        lastError = error as Error
        console.warn('❌ Failed to fetch from backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed - determine error type
    if (response?.status === 404) {
      return NextResponse.json({
        success: true,
        data: [],
        pagination: {
          page: 1,
          limit: 25,
          total: 0,
          totalPages: 0
        },
        message: 'No leave requests found'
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
    console.error(`All backend endpoints failed for leaves. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch leave requests from backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error fetching leave requests:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch leave requests',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

// POST /api/hr/leaves - Apply for leave
export async function POST(request: NextRequest) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const HRMS_API_URL = getHrApiUrl()
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const body = await request.json()
    
    const employeeId = body.employeeId ?? body.employee_id
    const leaveType = body.leaveType ?? body.leave_type
    const startDate = body.startDate ?? body.from_date ?? body.fromDate
    const endDate = body.endDate ?? body.to_date ?? body.toDate

    if (!leaveType || !startDate || !endDate) {
      return NextResponse.json(
        { success: false, error: 'Leave type, start date, and end date are required', message: 'Validation failed' },
        { status: 400 }
      )
    }

    // Backend v3 snake_case body (employee_id optional for self-request)
    const backendBody: Record<string, unknown> = {
      leave_type: leaveType,
      from_date: startDate,
      to_date: endDate,
      reason: body.reason ?? '',
      half_day: body.half_day ?? body.halfDay ?? false,
      ...(body.half_day_type && { half_day_type: body.half_day_type }),
      ...(body.halfDayOption && { half_day_type: body.halfDayOption === 'first' ? 'FIRST_HALF' : 'SECOND_HALF' }),
      ...(employeeId && { employee_id: employeeId })
    }

    const possibleEndpoints = [
      `${BACKEND_API_URL}/hr/leave-requests`,
      `${HRMS_API_URL}/leaves`,
      `${BACKEND_API_URL}/hr/leaves`,
      `${API_BASE_URL}/api/hr/leaves`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to apply for leave at backend endpoint')
        
        response = await fetch(backendUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            }),
            ...(request.headers.get('x-tenant-id') && {
              'X-Tenant-Id': request.headers.get('x-tenant-id') || ''
            })
          },
          body: JSON.stringify(backendBody),
          credentials: 'include',
          signal: AbortSignal.timeout(15000)
        })

        if (response.ok || response.status === 201) {
          const result = await response.json()
          console.log('✅ Successfully applied for leave at backend endpoint')
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Leave request submitted successfully'
          }, { status: 201 })
        }
      } catch (error) {
        lastError = error as Error
        console.warn('❌ Failed to apply for leave at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed
    console.error(`All backend endpoints failed for leave application. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to apply for leave in backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error applying for leave:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to apply for leave',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}

