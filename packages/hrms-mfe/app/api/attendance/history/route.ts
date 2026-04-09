import { NextRequest, NextResponse } from 'next/server'
import { getApiBaseUrl, getAttendanceApiUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'
import { getTenantIdFromRequest, resolveAuthorizationForUpstream } from '@/lib/api-route-helpers'

export const dynamic = 'force-dynamic'

/** GET /api/attendance/history — employee history (paginated); forwards query to attendance service. */
export async function GET(request: NextRequest) {
  try {
    const ATTENDANCE_API_URL = getAttendanceApiUrl()
    const HRMS_API_URL = getHrApiUrl()
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const { search } = new URL(request.url)
    const qs = search.startsWith('?') ? search.slice(1) : search
    const suffix = qs ? `?${qs}` : ''

    const possibleEndpoints = [
      `${ATTENDANCE_API_URL}/history${suffix}`,
      `${BACKEND_API_URL}/attendance/history${suffix}`,
      `${HRMS_API_URL}/attendance/history${suffix}`,
      `${API_BASE_URL}/api/attendance/history${suffix}`,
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
        error: 'Attendance history unavailable',
        message: 'Backend did not return history. Check API_BASE_URL and attendance service routes.',
      },
      { status: lastStatus >= 400 ? lastStatus : 503 }
    )
  } catch (e) {
    console.error('[GET /api/attendance/history]', e)
    return NextResponse.json(
      { success: false, error: 'Internal error', message: 'Failed to load attendance history' },
      { status: 500 }
    )
  }
}
