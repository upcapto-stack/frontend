import { NextRequest, NextResponse } from 'next/server'
import { getBackendApiBaseUrl, getBackendApiUrl } from '@/lib/backend-api-config'
import { shellJsonUpstreamHeaders } from '@/lib/shell-upstream-auth'

export const dynamic = 'force-dynamic'

const TIMEOUT_MS = 12_000

/** GET /api/attendance/history — same contract as HRMS proxy */
export async function GET(request: NextRequest) {
  try {
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getBackendApiBaseUrl()
    const HR_API_URL = `${BACKEND_API_URL}/hr`
    const { search } = new URL(request.url)
    const qs = search.startsWith('?') ? search.slice(1) : search
    const suffix = qs ? `?${qs}` : ''

    const possibleEndpoints = [
      `${BACKEND_API_URL}/attendance/history${suffix}`,
      `${HR_API_URL}/attendance/history${suffix}`,
      ...(API_BASE_URL ? [`${API_BASE_URL.replace(/\/+$/, '')}/api/attendance/history${suffix}`] : []),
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
        error: 'Attendance history unavailable',
        message: 'Backend did not return history.',
      },
      { status: lastStatus >= 400 ? lastStatus : 503 }
    )
  } catch (e) {
    console.error('[Shell GET /api/attendance/history]', e)
    return NextResponse.json(
      { success: false, error: 'Internal error', message: 'Failed to load attendance history' },
      { status: 500 }
    )
  }
}
