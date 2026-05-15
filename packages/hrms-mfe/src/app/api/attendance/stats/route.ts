import { NextRequest, NextResponse } from 'next/server'

import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl, getAttendanceApiUrl } from '@/lib/api-config-helper'

// Force dynamic rendering (uses request.headers)
export const dynamic = 'force-dynamic'

// API Configuration
// GET /api/attendance/stats - Get attendance statistics
export async function GET(request: NextRequest) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const HRMS_API_URL = getHrApiUrl()
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const { searchParams } = new URL(request.url)
    const dateFrom = searchParams.get('dateFrom')
    const dateTo = searchParams.get('dateTo')
    const department = searchParams.get('department')
    const store = searchParams.get('store')
    const employeeId = searchParams.get('employeeId')
    const days = searchParams.get('days')

    // Tenant-scoped stats: must match GET /api/attendance — resolve tenant from header, then JWT (cookie OR Bearer).
    // If tenant is missing, many backends return org-wide counts (e.g. all tenants → 172) instead of Lenstrack (51).
    let tenantId = request.headers.get('x-tenant-id') || request.headers.get('X-Tenant-Id') || null
    const tokenFromCookie = request.cookies.get('access_token')?.value || request.cookies.get('auth-token')?.value
    const authFromHeader =
      request.headers.get('authorization') || request.headers.get('Authorization')
    const bearerFromHeader = authFromHeader?.match(/^Bearer\s+(.+)$/i)?.[1]?.trim() ?? null
    const bearerToken = bearerFromHeader || tokenFromCookie

    if (!tenantId && bearerToken) {
      try {
        const parts = bearerToken.split('.')
        if (parts.length === 3) {
          const raw = Buffer.from(parts[1].replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf-8')
          const p = JSON.parse(raw)
          tenantId = p?.tenantId ?? p?.tenant_id ?? p?.organizationId ?? p?.organization_id ?? null
        }
      } catch {
        /* ignore */
      }
    }

    // Build query params for backend (include tenantId so backend returns only this tenant's data)
    const queryParams = new URLSearchParams()
    if (tenantId) {
      queryParams.set('tenantId', tenantId)
      queryParams.set('tenant_id', tenantId)
    }
    if (dateFrom) queryParams.set('dateFrom', dateFrom)
    if (dateTo) queryParams.set('dateTo', dateTo)
    if (department) queryParams.set('department', department)
    if (store) queryParams.set('store', store)
    if (employeeId) queryParams.set('employeeId', employeeId)
    if (days) queryParams.set('days', days)

    // Try to fetch from backend API
    const possibleEndpoints = [
        `${HRMS_API_URL}/attendance/stats?${queryParams.toString()}`,
        `${BACKEND_API_URL}/hr/attendance/stats?${queryParams.toString()}`,
        `${API_BASE_URL}/api/hr/attendance/stats?${queryParams.toString()}`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      const authHeader =
        authFromHeader && bearerFromHeader ? authFromHeader.trim() : bearerToken ? `Bearer ${bearerToken}` : ''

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
            // Return the full stats object so the page can display all fields
            const raw = data.data ?? data
            return NextResponse.json({
              success: true,
              data: raw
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

      // Network error or service unavailable - return 200 with empty stats so UI can show zeros
      console.warn('All backend endpoints failed for attendance stats. Returning empty stats. Last error:', (lastError as Error)?.message)
      return NextResponse.json({
        success: true,
        data: {
          totalEmployees: 0,
          totalRecords: 0,
          present: 0,
          absent: 0,
          late: 0,
          onLeave: 0,
          attendanceRate: 0,
          thisMonthPresent: 0,
          thisMonthAbsent: 0,
          totalPresent: 0,
          averageHours: 0,
          totalHours: 0,
          presentToday: 0,
          absentToday: 0,
          lateArrivals: 0,
          pendingApprovals: 0,
          overtime: 0,
          earlyDeparture: 0,
          overall: {
            totalEmployees: 0,
            presentToday: 0,
            absentToday: 0,
            lateArrivals: 0,
            onLeave: 0,
            pendingApprovals: 0,
            overtime: 0,
            earlyDeparture: 0
          }
        },
        message: 'Backend API unavailable. Showing zero stats.'
      })
  } catch (error) {
    console.error('Error fetching attendance statistics:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch attendance statistics' },
      { status: 500 }
    )
  }
}
