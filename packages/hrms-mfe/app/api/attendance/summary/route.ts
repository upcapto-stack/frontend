import { NextRequest, NextResponse } from 'next/server'
import { getApiBaseUrl, getAttendanceApiUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'
import { getTenantIdFromRequest, resolveAuthorizationForUpstream } from '@/lib/api-route-helpers'

export const dynamic = 'force-dynamic'

function parseIsoDate(s: string | null): boolean {
  if (!s || !String(s).trim()) return false
  const t = Date.parse(String(s).trim())
  return !Number.isNaN(t)
}

/** GET /api/attendance/summary?startDate=ISO&endDate=ISO — required date range per backend contract. */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const startDate =
      searchParams.get('startDate') ||
      searchParams.get('start_date') ||
      searchParams.get('from')
    const endDate =
      searchParams.get('endDate') ||
      searchParams.get('end_date') ||
      searchParams.get('to')

    if (!parseIsoDate(startDate) || !parseIsoDate(endDate)) {
      return NextResponse.json(
        {
          success: false,
          error: 'Validation failed',
          message:
            'startDate and endDate are required (ISO 8601), e.g. startDate=2026-04-01&endDate=2026-04-30',
          code: 'ATTENDANCE_SUMMARY_DATES_REQUIRED',
        },
        { status: 400 }
      )
    }

    const params = new URLSearchParams(searchParams)
    params.set('startDate', startDate!)
    params.set('endDate', endDate!)
    const qs = params.toString()
    const suffix = qs ? `?${qs}` : ''

    const ATTENDANCE_API_URL = getAttendanceApiUrl()
    const HRMS_API_URL = getHrApiUrl()
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()

    const possibleEndpoints = [
      `${ATTENDANCE_API_URL}/summary${suffix}`,
      `${BACKEND_API_URL}/attendance/summary${suffix}`,
      `${HRMS_API_URL}/attendance/summary${suffix}`,
      `${API_BASE_URL}/api/attendance/summary${suffix}`,
    ].filter((u) => u.startsWith('http'))

    const authHeader = resolveAuthorizationForUpstream(request)
    const tenantId = getTenantIdFromRequest(request)

    let lastStatus = 503
    for (const backendUrl of possibleEndpoints) {
      try {
        const res = await fetch(backendUrl, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            ...(authHeader ? { Authorization: authHeader } : {}),
            ...(tenantId ? { 'X-Tenant-Id': tenantId } : {}),
          },
          credentials: 'include',
          signal: AbortSignal.timeout(12_000),
        })
        lastStatus = res.status
        if (res.ok) {
          const data = await res.json().catch(() => ({}))
          return NextResponse.json({
            success: true,
            data: data.data ?? data,
            message: data.message,
          })
        }
        if ([400, 401, 403, 404, 422, 429].includes(res.status)) {
          const err = await res.json().catch(() => ({}))
          return NextResponse.json(
            {
              success: false,
              error: err.error || err.message || res.statusText,
              message: err.message || err.hint,
              code: err.code,
            },
            { status: res.status }
          )
        }
      } catch {
        continue
      }
    }

    return NextResponse.json(
      {
        success: false,
        error: 'Attendance summary unavailable',
        message: 'Backend did not return summary. Check API_BASE_URL and attendance service.',
      },
      { status: lastStatus >= 400 ? lastStatus : 503 }
    )
  } catch (e) {
    console.error('[GET /api/attendance/summary]', e)
    return NextResponse.json(
      { success: false, error: 'Internal error', message: 'Failed to load attendance summary' },
      { status: 500 }
    )
  }
}
