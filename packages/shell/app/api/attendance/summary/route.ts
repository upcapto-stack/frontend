import { NextRequest, NextResponse } from 'next/server'
import { getBackendApiBaseUrl, getBackendApiUrl } from '@/lib/backend-api-config'
import { shellJsonUpstreamHeaders } from '@/lib/shell-upstream-auth'

export const dynamic = 'force-dynamic'

const TIMEOUT_MS = 12_000

function parseIsoDate(s: string | null): boolean {
  if (!s || !String(s).trim()) return false
  return !Number.isNaN(Date.parse(String(s).trim()))
}

/** GET /api/attendance/summary — requires startDate & endDate (ISO), same as HRMS */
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
            'startDate and endDate are required (ISO 8601), e.g. startDate=2026-04-01T00:00:00.000Z&endDate=2026-04-30T23:59:59.999Z',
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

    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getBackendApiBaseUrl()
    const HR_API_URL = `${BACKEND_API_URL}/hr`

    const possibleEndpoints = [
      `${BACKEND_API_URL}/attendance/summary${suffix}`,
      `${HR_API_URL}/attendance/summary${suffix}`,
      ...(API_BASE_URL ? [`${API_BASE_URL.replace(/\/+$/, '')}/api/attendance/summary${suffix}`] : []),
    ].filter((u) => u.startsWith('http'))

    const headers = shellJsonUpstreamHeaders(request)
    let lastStatus = 503

    for (const backendUrl of possibleEndpoints) {
      try {
        const res = await fetch(backendUrl, {
          method: 'GET',
          headers,
          credentials: 'include',
          signal: AbortSignal.timeout(TIMEOUT_MS),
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
        message: 'Backend did not return summary.',
      },
      { status: lastStatus >= 400 ? lastStatus : 503 }
    )
  } catch (e) {
    console.error('[Shell GET /api/attendance/summary]', e)
    return NextResponse.json(
      { success: false, error: 'Internal error', message: 'Failed to load attendance summary' },
      { status: 500 }
    )
  }
}
