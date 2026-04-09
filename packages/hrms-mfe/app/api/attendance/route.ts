import { NextRequest, NextResponse } from 'next/server'

import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl, getAttendanceApiUrl } from '@/lib/api-config-helper'

// Force dynamic rendering (uses request.headers)
export const dynamic = 'force-dynamic'

// API Configuration - Uses environment variables
// Backend API URL - should point to the actual backend API, not the frontend
// Check if API_BASE_URL already includes /api, if not add it
// GET /api/attendance - Get attendance records with filtering
// Note: All requests go to backend API - no mock data
export async function GET(request: NextRequest) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const { searchParams } = new URL(request.url)
    const dateFrom = searchParams.get('dateFrom')
    const dateTo = searchParams.get('dateTo')
    const page = parseInt(searchParams.get('page') || '1')
    // When date range is provided (e.g. month history), use higher default limit so full month is returned
    const defaultLimit = dateFrom && dateTo ? '50' : '10'
    const limit = parseInt(searchParams.get('limit') || defaultLimit)
    const status = searchParams.get('status')
    const department = searchParams.get('department')
    const store = searchParams.get('store')
    const employeeId = searchParams.get('employeeId')
    const date = searchParams.get('date')
    const startDate = searchParams.get('startDate')
    const endDate = searchParams.get('endDate')
    const search = searchParams.get('search')

    // Get tenantId so backend returns only this tenant's records (x-tenant-id header, then JWT: Bearer before cookie)
    let tenantId = request.headers.get('x-tenant-id') || request.headers.get('X-Tenant-Id') || null
    const tokenFromCookie = request.cookies.get('access_token')?.value || request.cookies.get('auth-token')?.value
    const authFromHeader =
      request.headers.get('authorization') || request.headers.get('Authorization')
    const bearerFromHeader = authFromHeader?.match(/^Bearer\s+(.+)$/i)?.[1]?.trim() ?? null
    // Prefer explicit Bearer (Zustand/axios) — access_token cookie on this origin is often stale after Shell login.
    const token = bearerFromHeader || tokenFromCookie
    let userIdFromToken: string | null = null
    if (token) {
      try {
        const parts = token.split('.')
        if (parts.length === 3) {
          const raw = Buffer.from(parts[1].replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf-8')
          const p = JSON.parse(raw)
          if (!tenantId) tenantId = p?.tenantId ?? p?.tenant_id ?? p?.organizationId ?? p?.organization_id ?? null
          userIdFromToken = p?.userId ?? p?.user_id ?? p?.sub ?? null
        }
      } catch { /* ignore */ }
    }

    // Build query string for backend API (include tenantId; send both camelCase and snake_case for compatibility)
    const queryParams = new URLSearchParams()
    if (tenantId) {
      queryParams.set('tenantId', tenantId)
      queryParams.set('tenant_id', tenantId)
    }
    if (page) queryParams.set('page', page.toString())
    if (limit) queryParams.set('limit', limit.toString())
    if (status) queryParams.set('status', status)
    if (department) queryParams.set('department', department)
    if (store) queryParams.set('store', store)
    if (employeeId) {
      queryParams.set('employeeId', employeeId)
      queryParams.set('employee_id', employeeId)
    }
    // Some backends index attendance by user id (from JWT) instead of employee code
    if (userIdFromToken) {
      queryParams.set('userId', userIdFromToken)
      queryParams.set('user_id', userIdFromToken)
    }
    if (date) queryParams.set('date', date)
    const start = startDate || dateFrom
    const end = endDate || dateTo
    if (start) {
      queryParams.set('startDate', start)
      queryParams.set('start_date', start)
      queryParams.set('from', start)
      queryParams.set('from_date', start)
    }
    if (end) {
      queryParams.set('endDate', end)
      queryParams.set('end_date', end)
      queryParams.set('to', end)
      queryParams.set('to_date', end)
    }
    if (search) queryParams.set('search', search)

    // Try to fetch from real backend API - try multiple endpoint patterns
    // Check if base URL already includes /api, adjust endpoints accordingly
      const apiPrefix = API_BASE_URL.endsWith('/api') ? '' : '/api'
      // Backend uses /api/attendance (attendance service, not /api/hr/attendance)
      const possibleEndpoints = [
        `${BACKEND_API_URL}/attendance?${queryParams.toString()}`, // Primary: Attendance service endpoint
        `${BACKEND_API_URL}/hr/attendance?${queryParams.toString()}`, // Fallback: HR service
        `${API_BASE_URL}/api/attendance?${queryParams.toString()}`,
        `${API_BASE_URL}/api/hr/attendance?${queryParams.toString()}`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      const authHeader =
        authFromHeader && bearerFromHeader ? authFromHeader.trim() : token ? `Bearer ${token}` : ''

      for (const backendUrl of possibleEndpoints) {
        try {
          response = await fetch(backendUrl, {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
              ...(authHeader ? { Authorization: authHeader } : {}),
              ...(tenantId ? { 'X-Tenant-Id': tenantId } : {}),
            },
            credentials: 'include',
            signal: AbortSignal.timeout(8000)
          })

          if (response.ok) {
            const data = await response.json()
            console.log('✅ Successfully fetched attendance from backend endpoint')
            // Normalize: backend may return data, records, attendance, items, list
            const list = Array.isArray(data?.data) ? data.data
              : Array.isArray(data?.records) ? data.records
              : Array.isArray(data?.attendance) ? data.attendance
              : Array.isArray(data?.items) ? data.items
              : Array.isArray(data?.list) ? data.list
              : Array.isArray(data) ? data
              : []
            const rawPag = data.pagination ?? {}
            const total = rawPag.total ?? list.length
            const limitVal = rawPag.limit ?? limit
            const pageVal = rawPag.page ?? page
            const pagesVal = rawPag.pages ?? rawPag.totalPages ?? Math.max(1, Math.ceil(total / limitVal))
            const pagination = {
              page: pageVal,
              limit: limitVal,
              total,
              pages: pagesVal,
              hasNext: rawPag.hasNext ?? pageVal < pagesVal,
              hasPrev: rawPag.hasPrev ?? pageVal > 1
            }
            return NextResponse.json({
              success: true,
              data: list,
              pagination,
              stats: data.stats
            })
          }

          // Handle 404 - return empty array for list endpoints
          if (response.status === 404) {
            return NextResponse.json({
              success: true,
              data: [],
              pagination: {
                page: parseInt(searchParams.get('page') || '1'),
                limit: parseInt(searchParams.get('limit') || '25'),
                total: 0,
                totalPages: 0
              },
              message: 'No attendance records found'
            })
          }

          // Handle 401/403 - forward auth errors so client sees "Unauthorized" not "Backend unavailable"
          if (response.status === 401 || response.status === 403) {
            const errBody = await response.json().catch(() => ({}))
            return NextResponse.json(
              {
                success: false,
                error: errBody?.error || (response.status === 401 ? 'Unauthorized' : 'Forbidden'),
                message: errBody?.message || errBody?.hint || (response.status === 401 ? 'Access token required' : 'Access denied')
              },
              { status: response.status }
            )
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
      if (response?.status === 401 || response?.status === 403) {
        return NextResponse.json(
          {
            success: false,
            error: response.status === 401 ? 'Unauthorized' : 'Forbidden',
            message: 'Backend requires authentication. Please log in again.'
          },
          { status: response.status }
        )
      }
      if (response?.status === 404) {
        return NextResponse.json({
          success: true,
          data: [],
          pagination: {
            page: parseInt(searchParams.get('page') || '1'),
            limit: parseInt(searchParams.get('limit') || '25'),
            total: 0,
            totalPages: 0
          },
          message: 'No attendance records found'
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

      // Network error or service unavailable - return 200 with empty data so UI can show empty state
      console.warn('All backend endpoints failed for attendance. Returning empty list. Last error:', (lastError as Error)?.message)
      return NextResponse.json({
        success: true,
        data: [],
        pagination: {
          page: parseInt(searchParams.get('page') || '1'),
          limit: parseInt(searchParams.get('limit') || '25'),
          total: 0,
          totalPages: 0
        },
        message: 'Backend API unavailable. No attendance records.'
      })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch attendance records' },
      { status: 500 }
    )
  }
}

// POST /api/attendance - Create new attendance record
export async function POST(request: NextRequest) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const body = await request.json()
    const {
      employeeId,
      employeeName,
      department,
      store,
      date,
      checkIn,
      checkOut,
      status,
      location,
      overtime,
      breakStart,
      breakEnd,
      totalBreakTime,
      hrComments
    } = body

    console.log('[HRMS POST /api/attendance] Request body keys:', Object.keys(body || {}))

    // Validate required fields
    if (!employeeId || !employeeName || !date) {
      console.warn('[HRMS POST /api/attendance] Validation failed: missing required fields', {
        hasEmployeeId: !!employeeId,
        hasEmployeeName: !!employeeName,
        hasDate: !!date
      })
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Try to create via backend API - try multiple endpoint patterns
    // Backend uses /api/attendance (attendance service, not /api/hr/attendance)
      const possibleEndpoints = [
        `${BACKEND_API_URL}/attendance`, // Primary: Attendance service endpoint
        `${BACKEND_API_URL}/hr/attendance`, // Fallback: HR service
        `${API_BASE_URL}/api/attendance`,
        `${API_BASE_URL}/api/hr/attendance`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('Trying to create attendance at backend endpoint')
          
          response = await fetch(backendUrl, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              ...(request.headers.get('authorization') && {
                'Authorization': request.headers.get('authorization') || ''
              })
            },
            body: JSON.stringify(body),
            credentials: 'include',
            signal: AbortSignal.timeout(8000) // 8 second timeout (optimized) // 15 second timeout (optimized)
          })

          if (response.ok) {
            const data = await response.json()
            console.log('✅ Successfully created attendance at backend endpoint')
            return NextResponse.json({
              success: true,
              data: data.data || data,
              message: data.message || 'Attendance record created successfully'
            })
          } else {
            const errBody = await response.json().catch(() => ({}))
            console.warn('[HRMS POST /api/attendance] Backend returned non-OK:', { status: response.status, error: errBody?.error, message: errBody?.message })
          }
        } catch (error) {
          lastError = error as Error
          console.warn('Failed to create attendance at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }

      console.error(`All backend endpoints failed for attendance creation. Last error:`, (lastError as Error)?.message)
      return NextResponse.json(
        { 
          success: false, 
          error: 'Failed to create attendance in backend', 
          message: 'Backend API is unavailable. Please try again later.' 
        },
        { status: 503 }
      )
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to create attendance record' },
      { status: 500 }
    )
  }
}
