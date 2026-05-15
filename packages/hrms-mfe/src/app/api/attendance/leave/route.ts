import { NextRequest, NextResponse } from 'next/server'

import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'
// API Configuration - Uses environment variables

// GET /api/attendance/leave - Get leave requests
export async function GET(request: NextRequest) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const HRMS_API_URL = getHrApiUrl()
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')
    const leaveType = searchParams.get('leaveType')
    const employeeId = searchParams.get('employeeId')
    const dateFrom = searchParams.get('dateFrom')
    const dateTo = searchParams.get('dateTo')
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')

    // Build query string for backend API (snake_case for Backend v3 compatibility)
    const queryParams = new URLSearchParams()
    if (page) queryParams.set('page', page.toString())
    if (limit) queryParams.set('limit', limit.toString())
    if (status) queryParams.set('status', status)
    if (leaveType) {
      queryParams.set('leaveType', leaveType)
      queryParams.set('leave_type', leaveType)
    }
    if (employeeId) {
      queryParams.set('employeeId', employeeId)
      queryParams.set('employee_id', employeeId)
      queryParams.set('employee_code', employeeId) // backend may filter by employee_code (e.g. EMP-2026-886706)
    }
    if (dateFrom) {
      queryParams.set('dateFrom', dateFrom)
      queryParams.set('date_from', dateFrom)
    }
    if (dateTo) {
      queryParams.set('dateTo', dateTo)
      queryParams.set('date_to', dateTo)
    }
    const queryString = queryParams.toString()

    const authHeader = request.headers.get('authorization') || request.headers.get('Authorization')
    const tenantId = request.headers.get('x-tenant-id') || request.headers.get('X-Tenant-Id')

    // Try multiple endpoint patterns. Backend at api.etelios.com uses /api/... (paths without /api return 404).
    const baseWithoutApi = API_BASE_URL ? API_BASE_URL.replace(/\/api\/?$/, '').replace(/\/+$/, '') : ''
    const possibleEndpoints = [
      `${BACKEND_API_URL}/hr/leave-requests?${queryString}`,
      `${BACKEND_API_URL}/hr/leave/requests?${queryString}`,
      `${BACKEND_API_URL}/attendance/leave?${queryString}`,
      `${BACKEND_API_URL}/hr/leaves?${queryString}`,
      `${HRMS_API_URL}/leaves?${queryString}`,
      ...(baseWithoutApi ? [`${baseWithoutApi}/api/attendance/leave?${queryString}`] : [])
    ].filter(u => u.startsWith('http'))

    let response: Response | null = null
    let lastError: Error | null = null
    let lastTriedUrl: string | null = null
    let lastResponseStatus: number | null = null
    let lastResponseBody: string | null = null

    for (const backendUrl of possibleEndpoints) {
      lastTriedUrl = backendUrl
      try {
        console.log('🔄 Fetching leave requests from backend:', backendUrl)
        
        response = await fetch(backendUrl, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            ...(authHeader ? { 'Authorization': authHeader } : {}),
            ...(tenantId ? { 'X-Tenant-Id': tenantId } : {}),
          },
          signal: AbortSignal.timeout(15000)
        })

        lastResponseStatus = response.status

        if (response.status === 401) {
          return NextResponse.json(
            { success: false, error: 'Unauthorized', message: 'Please sign in again.', data: [] },
            { status: 401 }
          )
        }
        if (response.status === 403) {
          return NextResponse.json(
            { success: false, error: 'Forbidden', message: 'You do not have access to leave requests.', data: [] },
            { status: 403 }
          )
        }

        if (response.ok) {
          const contentType = response.headers.get('content-type')
          let data: any
          
          if (contentType?.includes('application/json')) {
            data = await response.json()
          } else {
            const text = await response.text()
            console.error('❌ Backend returned non-JSON:', text.substring(0, 200))
            continue
          }

          console.log('✅ Successfully fetched leave requests from backend')
          // Backend v3: data.requests + data.pagination
          const list = data.data?.requests ?? data.data ?? data
          const arr = Array.isArray(list) ? list : []
          const pagination = data.data?.pagination ?? data.pagination ?? {
            page,
            limit,
            totalRecords: arr.length,
            totalPages: 1,
            hasNext: false,
            hasPrev: false
          }
          const normPagination = {
            page: pagination.current_page ?? pagination.page ?? page,
            limit: pagination.limit ?? limit,
            totalRecords: pagination.total_records ?? pagination.totalRecords ?? arr.length,
            totalPages: pagination.total_pages ?? pagination.totalPages ?? 1,
            hasNext: pagination.hasNext ?? (pagination.current_page ?? page) < (pagination.total_pages ?? 1),
            hasPrev: (pagination.current_page ?? pagination.page ?? page) > 1
          }
          return NextResponse.json({
            success: true,
            data: arr,
            pagination: normPagination
          })
        } else {
          const text = await response.text()
          lastResponseBody = text.length > 200 ? text.slice(0, 200) + '...' : text
          console.warn(`❌ Backend returned ${response.status} from ${backendUrl}:`, lastResponseBody)
        }
      } catch (error) {
        lastError = error as Error
        lastResponseStatus = null
        lastResponseBody = null
        console.warn(`❌ Failed to fetch from ${backendUrl}:`, error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All endpoints failed – if we got 401/403 from backend, pass that through instead of 503
    if (response?.status === 401) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized', message: 'Please sign in again.', data: [] },
        { status: 401 }
      )
    }
    if (response?.status === 403) {
      return NextResponse.json(
        { success: false, error: 'Forbidden', message: 'You do not have access to leave requests.', data: [] },
        { status: 403 }
      )
    }

    const isDev = process.env.NODE_ENV !== 'production'
    // If backend returned a status (e.g. 404, 500), pass it through so client sees real error
    const passThroughStatus = lastResponseStatus && lastResponseStatus >= 400 ? lastResponseStatus : 503
    let passThroughMessage = 'Backend API is unavailable. Please try again later.'
    if (lastResponseStatus && lastResponseBody) {
      try {
        const parsed = JSON.parse(lastResponseBody)
        passThroughMessage = parsed.message ?? parsed.error ?? passThroughMessage
      } catch {
        passThroughMessage = lastResponseBody.slice(0, 100) || passThroughMessage
      }
    }

    console.error(`❌ All backend endpoints failed for leave requests. Last status: ${lastResponseStatus}, error:`, lastError?.message, 'URL:', lastTriedUrl)
    return NextResponse.json({
      success: false,
      error: 'Failed to fetch leave requests from backend',
      message: passThroughMessage,
      data: [],
      ...(isDev && {
        _debug: {
          hint: lastError ? 'Fetch threw (network/timeout/SSL). If backend works in browser, check HRMS server can reach api.etelios.com.' : 'Backend returned non-200. See lastResponseStatus and lastResponseBody.',
          testWithCurl: `curl -s -H "Authorization: Bearer YOUR_ACCESS_TOKEN" -H "X-Tenant-Id: upcapto" "${BACKEND_API_URL}/hr/leave-requests?page=1&limit=10&employeeId=EMP-2026-886706"`,
          lastTriedUrl: lastTriedUrl ?? undefined,
          lastResponseStatus: lastResponseStatus ?? undefined,
          lastResponseBody: lastResponseBody ?? undefined,
          lastError: lastError?.message ?? undefined,
          backendBaseUsed: API_BASE_URL || '(default localhost:3000)'
        }
      })
    }, { status: passThroughStatus })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch leave requests' },
      { status: 500 }
    )
  }
}

// POST /api/attendance/leave - Create leave request
export async function POST(request: NextRequest) {
  try {
    const BACKEND_API_URL = getBackendApiUrl()
    const HRMS_API_URL = getHrApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const body = await request.json()
    const employeeId = body.employeeId ?? body.employee_id
    const leaveType = body.leaveType ?? body.leave_type
    const fromDate = body.fromDate ?? body.startDate ?? body.from_date
    const toDate = body.toDate ?? body.endDate ?? body.to_date

    // Validate required fields (employee_id optional for self-request per Backend v3)
    if (!leaveType || !fromDate || !toDate) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: leaveType, fromDate, toDate are required' },
        { status: 400 }
      )
    }

    // Map to backend v3 snake_case body
    const backendBody: Record<string, unknown> = {
      leave_type: leaveType,
      from_date: fromDate,
      to_date: toDate,
      reason: body.reason ?? '',
      half_day: body.half_day ?? body.halfDay ?? false,
      ...(body.half_day_type && { half_day_type: body.half_day_type }),
      ...(body.halfDayOption && { half_day_type: body.halfDayOption === 'first' ? 'FIRST_HALF' : 'SECOND_HALF' }),
      ...(employeeId && { employee_id: employeeId })
    }

    const authHeader = request.headers.get('authorization') || request.headers.get('Authorization')
    const tenantId = request.headers.get('x-tenant-id') || request.headers.get('X-Tenant-Id')
    const baseWithoutApi = API_BASE_URL ? API_BASE_URL.replace(/\/api\/?$/, '').replace(/\/+$/, '') : ''
    const possibleEndpoints = [
      `${BACKEND_API_URL}/hr/leave-requests`,
      `${BACKEND_API_URL}/hr/leave/requests`,
      `${BACKEND_API_URL}/hr/leaves`,
      `${HRMS_API_URL}/leaves`,
      ...(baseWithoutApi ? [`${baseWithoutApi}/hr/leave-requests`, `${baseWithoutApi}/hr/leaves`] : [])
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔄 Creating leave request at backend:', backendUrl)
        
        response = await fetch(backendUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(authHeader ? { 'Authorization': authHeader } : {}),
            ...(tenantId ? { 'X-Tenant-Id': tenantId } : {}),
          },
          body: JSON.stringify(backendBody),
          signal: AbortSignal.timeout(15000)
        })

        const contentType = response.headers.get('content-type')
        let data: any
        if (contentType?.includes('application/json')) {
          data = await response.json()
        } else {
          const text = await response.text()
          if (!response.ok) {
            return NextResponse.json(
              { success: false, error: 'Bad response', message: text || 'Backend returned non-JSON' },
              { status: response.status }
            )
          }
          console.error('❌ Backend returned non-JSON:', text.substring(0, 200))
          continue
        }

        if (response.ok) {
          console.log('✅ Successfully created leave request at backend')
          return NextResponse.json({
            success: true,
            data: data.data || data,
            message: data.message || 'Leave request submitted successfully'
          })
        }

        if (response.status === 401) {
          return NextResponse.json(
            data?.message ? data : { success: false, error: 'Unauthorized', message: 'Please sign in again.' },
            { status: 401 }
          )
        }
        if (response.status === 403) {
          return NextResponse.json(
            data?.message ? data : { success: false, error: 'Forbidden', message: 'You do not have permission to apply for leave.' },
            { status: 403 }
          )
        }
        if (response.status >= 400 && response.status < 500) {
          return NextResponse.json(
            { success: false, error: data?.error, message: data?.message || 'Request failed', ...data },
            { status: response.status }
          )
        }
        console.warn(`❌ Backend returned ${response.status} from ${backendUrl}`)
      } catch (error) {
        lastError = error as Error
        console.warn(`❌ Failed to create leave request at ${backendUrl}:`, error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    if (response?.status === 401) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized', message: 'Please sign in again.' },
        { status: 401 }
      )
    }
    if (response?.status === 403) {
      return NextResponse.json(
        { success: false, error: 'Forbidden', message: 'You do not have permission to apply for leave.' },
        { status: 403 }
      )
    }

    console.error(`❌ All backend endpoints failed for leave creation. Last error:`, lastError?.message)
    return NextResponse.json({
      success: false,
      error: 'Failed to create leave request in backend',
      message: 'Backend API is unavailable. Please try again later.'
    }, { status: 503 })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to create leave request' },
      { status: 500 }
    )
  }
}
