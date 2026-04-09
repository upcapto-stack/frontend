import { NextRequest, NextResponse } from 'next/server'
import { getBackendApiBaseUrl, getBackendApiUrl } from '@/lib/backend-api-config'

export const dynamic = 'force-dynamic'

const API_BASE_URL = getBackendApiBaseUrl()
const BACKEND_API_URL = getBackendApiUrl()
const HR_API_URL = `${BACKEND_API_URL}/hr`

// GET /api/attendance - Get attendance data
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const employeeId = searchParams.get('employeeId') || searchParams.get('employee_id')
    const date = searchParams.get('date')
    const dateFrom = searchParams.get('dateFrom')
    const dateTo = searchParams.get('dateTo')
    const startDate = searchParams.get('startDate') || dateFrom || date
    const endDate = searchParams.get('endDate') || dateTo || date
    const month = searchParams.get('month')
    const year = searchParams.get('year')
    let tenantId = request.headers.get('x-tenant-id') || request.headers.get('X-Tenant-Id') || null
    const tokenFromCookie = request.cookies.get('access_token')?.value || request.cookies.get('auth-token')?.value
    const authFromHeader =
      request.headers.get('authorization') || request.headers.get('Authorization')
    const bearerFromHeader = authFromHeader?.match(/^Bearer\s+(.+)$/i)?.[1]?.trim() ?? null
    const token = bearerFromHeader || tokenFromCookie
    if (!tenantId && token) {
      try {
        const parts = token.split('.')
        if (parts.length === 3) {
          const raw = Buffer.from(parts[1].replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf-8')
          const p = JSON.parse(raw)
          tenantId = p?.tenantId ?? p?.tenant_id ?? p?.organizationId ?? p?.organization_id ?? null
        }
      } catch { /* ignore */ }
    }
    let userId = searchParams.get('userId') || searchParams.get('user_id')
    if (!userId && token) {
      try {
        const parts = token.split('.')
        if (parts.length === 3) {
          const raw = Buffer.from(parts[1].replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf-8')
          const p = JSON.parse(raw)
          userId = p?.userId ?? p?.user_id ?? p?.sub ?? null
        }
      } catch { /* ignore */ }
    }

    // Build query parameters (camelCase + snake_case so backend gets date range)
    const params = new URLSearchParams()
    if (tenantId) { params.append('tenantId', tenantId); params.append('tenant_id', tenantId) }
    if (employeeId) { params.append('employeeId', employeeId); params.append('employee_id', employeeId) }
    if (userId) { params.append('userId', userId); params.append('user_id', userId) }
    if (date) params.append('date', date)
    if (startDate) { params.append('startDate', startDate); params.append('start_date', startDate); params.append('from', startDate); params.append('from_date', startDate) }
    if (endDate) { params.append('endDate', endDate); params.append('end_date', endDate); params.append('to', endDate); params.append('to_date', endDate) }
    if (month) params.append('month', month)
    if (year) params.append('year', year)
    const paramsStr = params.toString()

    // Try to fetch attendance from backend API (params include tenantId, employeeId, userId, startDate, endDate, etc.)
    const possibleEndpoints = [
      `${HR_API_URL}/attendance?${paramsStr}`,
      `${BACKEND_API_URL}/hr/attendance?${paramsStr}`,
      `${API_BASE_URL}/api/hr/attendance?${paramsStr}`,
      `${BACKEND_API_URL}/attendance?${paramsStr}`,
      `${API_BASE_URL}/api/attendance?${paramsStr}`
    ]

    let response: Response | null = null
    const authHeader =
      authFromHeader && bearerFromHeader ? authFromHeader.trim() : token ? `Bearer ${token}` : ''

    let lastError: Error | null = null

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
          signal: AbortSignal.timeout(10000),
          cache: 'no-store'
        })

        if (response.ok) {
          const result = await response.json()
          console.log('✅ Successfully fetched attendance from backend endpoint')
          const data = Array.isArray(result.data) ? result.data : (Array.isArray(result) ? result : result.records ?? result.attendance ?? result.items ?? [])
          const pagination = result.pagination ?? {
            page: 1,
            limit: 50,
            total: data.length,
            pages: 1,
            hasNext: false,
            hasPrev: false
          }
          return NextResponse.json({
            success: true,
            data,
            pagination,
            message: result.message || 'Attendance retrieved successfully'
          })
        }
      } catch (error) {
        lastError = error as Error
        // Don't log URLs to prevent exposing sensitive environment variables
        console.warn('❌ Failed to fetch attendance from backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed - return error
    console.error(`All backend endpoints failed for attendance. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch attendance from backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error in attendance API:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch attendance', message: 'Internal server error' },
      { status: 500 }
    )
  }
}

// POST /api/attendance - Mark attendance
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const bodyKeys = Object.keys(body || {})
    console.log('[Shell POST /api/attendance] Request body keys:', bodyKeys)

    // Handle different request formats (check-in/check-out vs standard attendance)
    const isCheckInOut = body.type === 'check-in' || body.type === 'check-out'
    
    // For check-in/check-out, we need employeeId from auth or body
    // For standard attendance, we need employeeId and date
    if (isCheckInOut) {
      // Check-in/check-out format
      const attendanceData = {
        employeeId: body.employeeId,
        type: body.type,
        timestamp: body.timestamp || new Date().toISOString(),
        location: body.location || null,
        selfie: body.selfie || null,
        locationAvailable: body.locationAvailable || false,
        selfieAvailable: body.selfieAvailable || false,
        autoCheckIn: body.autoCheckIn || false
      }
      
      // Try to mark attendance via backend API
      const possibleEndpoints = [
        `${HR_API_URL}/attendance/check-${body.type === 'check-in' ? 'in' : 'out'}`,
        `${BACKEND_API_URL}/hr/attendance/check-${body.type === 'check-in' ? 'in' : 'out'}`,
        `${API_BASE_URL}/api/hr/attendance/check-${body.type === 'check-in' ? 'in' : 'out'}`,
        `${HR_API_URL}/attendance`,
        `${BACKEND_API_URL}/hr/attendance`,
        `${API_BASE_URL}/api/hr/attendance`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('🔍 Trying to mark attendance at backend endpoint')
          
          response = await fetch(backendUrl, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              ...(request.headers.get('authorization') && {
                'Authorization': request.headers.get('authorization') || ''
              })
            },
            body: JSON.stringify(attendanceData),
            credentials: 'include',
            signal: AbortSignal.timeout(15000)
          })

          if (response.ok) {
            const result = await response.json()
            console.log('✅ Successfully marked attendance at backend endpoint')
            return NextResponse.json({
              success: true,
              data: result.data || result,
              message: result.message || `Check-${body.type === 'check-in' ? 'in' : 'out'} successful`
            }, { status: 201 })
          } else {
            const errorData = await response.json().catch(() => ({}))
            if (errorData.error || errorData.message) {
              return NextResponse.json(
                { 
                  success: false, 
                  error: errorData.error || 'Failed to mark attendance',
                  message: errorData.message || 'Failed to mark attendance'
                },
                { status: response.status }
              )
            }
          }
        } catch (error) {
          lastError = error as Error
          console.warn('❌ Failed to mark attendance at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }

      // All backend endpoints failed - return error
      console.error(`All backend endpoints failed for attendance marking. Last error:`, lastError?.message)
      return NextResponse.json(
        { 
          success: false, 
          error: 'Failed to mark attendance in backend', 
          message: 'Backend API is unavailable. Please try again later.' 
        },
        { status: 503 }
      )
    }

    // Standard attendance format
    // Validate required fields
    if (!body.employeeId || !body.date) {
      console.warn('[Shell POST /api/attendance] Validation failed: missing required fields', {
        hasEmployeeId: !!body.employeeId,
        hasDate: !!body.date,
        bodyKeys
      })
      return NextResponse.json(
        { 
          success: false, 
          error: 'employeeId and date are required',
          message: 'Validation failed'
        },
        { status: 400 }
      )
    }

    // Try to mark attendance via backend API
    const possibleEndpoints = [
      `${HR_API_URL}/attendance`,
      `${BACKEND_API_URL}/hr/attendance`,
      `${API_BASE_URL}/api/hr/attendance`,
      `${BACKEND_API_URL}/attendance`,
      `${API_BASE_URL}/api/attendance`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to mark attendance at backend endpoint')
        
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
          signal: AbortSignal.timeout(15000)
        })

        if (response.ok) {
          const result = await response.json()
          console.log('✅ Successfully marked attendance at backend endpoint')
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Attendance marked successfully'
          }, { status: 201 })
        } else {
          const errorData = await response.json().catch(() => ({}))
          console.warn('[Shell POST /api/attendance] Backend returned non-OK:', {
            status: response.status,
            error: errorData.error,
            message: errorData.message,
            errors: errorData.errors
          })
          if (errorData.error || errorData.message) {
            return NextResponse.json(
              { 
                success: false, 
                error: errorData.error || 'Failed to mark attendance',
                message: errorData.message || 'Failed to mark attendance'
              },
              { status: response.status }
            )
          }
        }
      } catch (error) {
        lastError = error as Error
        console.warn('❌ Failed to mark attendance at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed - return error
    console.error('[Shell POST /api/attendance] All backend endpoints failed. Last error:', lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to mark attendance in backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error in attendance marking API:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to mark attendance', message: 'Internal server error' },
      { status: 500 }
    )
  }
}

