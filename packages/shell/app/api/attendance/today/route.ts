import { NextRequest, NextResponse } from 'next/server'
import { getBackendApiBaseUrl, getBackendApiUrl } from '@/lib/backend-api-config'

export const dynamic = 'force-dynamic'

const API_BASE_URL = getBackendApiBaseUrl()
const BACKEND_API_URL = getBackendApiUrl()
const HR_API_URL = `${BACKEND_API_URL}/hr`

/** Check if a record has check-in and no check-out (open session). Supports guide shape: check_in_time, check_out_time. */
function isOpenSession(record: any): boolean {
  if (!record) return false
  const checkIn = record.clockIn ?? record.checkIn ?? record.check_in ?? record.check_in_time ?? null
  const checkOut = record.clockOut ?? record.checkOut ?? record.check_out ?? record.check_out_time ?? null
  const hasCheckIn = checkIn != null && (typeof checkIn !== 'object' || (checkIn as { time?: string })?.time != null || Object.keys(checkIn).length > 0)
  const hasCheckOut = checkOut != null && (typeof checkOut !== 'object' || (checkOut as { time?: string })?.time != null || Object.keys(checkOut).length > 0)
  return !!hasCheckIn && !hasCheckOut
}

/** Extract the best "today" record for punch state: prefer open session (clocked in, no clock out) so dashboard shows Punch Out; else first record. */
function extractTodayRecord(result: any): any | null {
  if (!result) return null
  // Backend may return { data: record } or { data: { data: record } } or { success, data: record }
  let data = result.data ?? result
  if (data && typeof data === 'object' && !Array.isArray(data) && data.data != null && (data.data.checkIn ?? data.data.check_in ?? data.data.id ?? data.data.isClockedIn)) {
    data = data.data
  }
  const list = Array.isArray(data)
    ? data
    : Array.isArray(data?.records)
      ? data.records
      : Array.isArray(data?.items)
        ? data.items
        : Array.isArray(data?.data)
          ? data.data
          : Array.isArray(data?.list)
            ? data.list
            : null
  if (list && list.length > 0) {
    const openSession = list.find((r: any) => isOpenSession(r))
    return openSession ?? list[0]
  }
  const single = !Array.isArray(data) && data && (data.clockIn ?? data.checkIn ?? data.check_in ?? data.check_in_time ?? data.id)
    ? data
    : null
  if (single) return single
  const nested = data?.attendance ?? data?.record ?? data?.today
  if (nested && (nested.clockIn ?? nested.checkIn ?? nested.check_in ?? nested.check_in_time ?? nested.id)) return nested
  return null
}

/** Normalize so dashboard always gets checkIn/checkOut and isClockedIn (per guide: supports check_in_time, check_out_time) */
function normalizeRecord(record: any, employeeId: string): any {
  if (!record) return null
  const checkIn = record.clockIn ?? record.checkIn ?? record.check_in ?? record.check_in_time ?? null
  const checkOut = record.clockOut ?? record.checkOut ?? record.check_out ?? record.check_out_time ?? null
  const hasCheckIn = checkIn != null && (typeof checkIn !== 'object' || (checkIn as { time?: string })?.time != null || Object.keys(checkIn).length > 0)
  const hasCheckOut = checkOut != null && (typeof checkOut !== 'object' || (checkOut as { time?: string })?.time != null || Object.keys(checkOut).length > 0)
  const isClockedIn = record.isClockedIn ?? (hasCheckIn && !hasCheckOut)
  return {
    id: record.id ?? record._id ?? null,
    _id: record._id ?? record.id ?? null,
    checkIn: checkIn ?? undefined,
    checkOut: checkOut ?? undefined,
    check_in: checkIn ?? undefined,
    check_out: checkOut ?? undefined,
    isClockedIn,
    date: record.date,
    employeeId: record.employeeId ?? record.employee_id ?? employeeId,
    employeeName: record.employeeName ?? record.employee_name,
    totalHours: record.totalHours ?? record.total_hours,
    status: record.status,
    storeId: record.storeId ?? record.store_id,
    storeCode: record.storeCode ?? record.store_code
  }
}

/**
 * GET /api/attendance/today?employeeId=xyz&date=YYYY-MM-DD
 * Shell proxy for dashboard Punch In/Out button state (industry standard).
 * date is optional; uses client's date when provided to avoid timezone mismatch.
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const employeeId = searchParams.get('employeeId')
    const clientDate = searchParams.get('date')
    const today = clientDate || new Date().toISOString().split('T')[0]

    const params = new URLSearchParams()
    if (employeeId) params.set('employeeId', employeeId)
    params.set('date', today)
    const paramsTodayOnly = new URLSearchParams()
    if (employeeId) paramsTodayOnly.set('employeeId', employeeId)

    // Try /attendance/today first (same as working script — script uses only employeeId)
    const possibleEndpoints = [
      `${BACKEND_API_URL}/attendance/today?${paramsTodayOnly.toString()}`,
      `${BACKEND_API_URL}/attendance/today?${params.toString()}`,
      `${HR_API_URL}/attendance/today?${paramsTodayOnly.toString()}`,
      `${HR_API_URL}/attendance/today?${params.toString()}`,
      `${BACKEND_API_URL}/attendance?${params.toString()}`,
      `${HR_API_URL}/attendance?${params.toString()}`,
      `${API_BASE_URL}/api/attendance?${params.toString()}`
    ]

    // Auth: prefer Authorization header, fall back to access_token cookie
    const authFromHeader = request.headers.get('authorization')
    const tokenFromCookie = request.cookies.get('access_token')?.value || request.cookies.get('auth-token')?.value
    const authHeader = authFromHeader || (tokenFromCookie ? `Bearer ${tokenFromCookie}` : '')
    let tenantId = request.headers.get('x-tenant-id') || request.headers.get('X-Tenant-Id') || null
    if (!tenantId && tokenFromCookie) {
      try {
        const parts = tokenFromCookie.split('.')
        if (parts.length === 3) {
          const raw = Buffer.from(parts[1].replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf-8')
          const p = JSON.parse(raw)
          tenantId = p?.tenantId ?? p?.tenant_id ?? p?.organizationId ?? p?.organization_id ?? null
        }
      } catch { /* ignore */ }
    }

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(authHeader ? { Authorization: authHeader } : {}),
      ...(tenantId ? { 'X-Tenant-Id': tenantId } : {}),
    }

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        response = await fetch(backendUrl, {
          method: 'GET',
          headers,
          credentials: 'include',
          signal: AbortSignal.timeout(10000),
          cache: 'no-store'
        })

        if (response.ok) {
          const result = await response.json()
          let single = extractTodayRecord(result)
          let normalized = single ? normalizeRecord(single, employeeId || '') : null
          // If /today returned a closed session (both in+out), check list endpoint for any still-open session.
          // This happens when a user has completed session #1 and started session #2 (open) within same day.
          // Only skip if backendUrl was already a list endpoint (index >= 4).
          const listUrls = [
            `${BACKEND_API_URL}/attendance?${params.toString()}`,
            `${HR_API_URL}/attendance?${params.toString()}`,
            `${API_BASE_URL}/api/attendance?${params.toString()}`
          ]
          const alreadyUsedList = possibleEndpoints.indexOf(backendUrl) >= 4
          if (normalized && !normalized.isClockedIn && !alreadyUsedList) {
            for (const listUrl of listUrls) {
              try {
                const listRes = await fetch(listUrl, { method: 'GET', headers, credentials: 'include', signal: AbortSignal.timeout(8000), cache: 'no-store' })
                if (listRes.ok) {
                  const listResult = await listRes.json()
                  const openRecord = extractTodayRecord(listResult)
                  if (openRecord && isOpenSession(openRecord)) {
                    single = openRecord
                    normalized = normalizeRecord(openRecord, employeeId || '')
                    break
                  }
                }
              } catch {
                // ignore and keep current normalized
              }
            }
          }
          return NextResponse.json({
            success: true,
            data: normalized,
            message: result.message || "Today's attendance retrieved"
          })
        }

        if (response.status === 401 || response.status === 403) {
          const errBody = await response.json().catch(() => ({}))
          return NextResponse.json(
            {
              success: false,
              error: errBody?.error ?? (response.status === 401 ? 'Unauthorized' : 'Forbidden'),
              message: errBody?.message ?? errBody?.hint ?? (response.status === 401 ? 'Access token required' : 'Access denied')
            },
            { status: response.status }
          )
        }

        if (response.status === 404) {
          lastError = new Error('No attendance for today')
          continue
        }
      } catch (error) {
        lastError = error as Error
        continue
      }
    }

    if (lastError?.message === 'No attendance for today') {
      return NextResponse.json({ success: true, data: null, message: 'No attendance for today' })
    }
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch today\'s attendance',
        message: lastError?.message ?? 'Backend unavailable. Please try again.'
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('[Shell GET /api/attendance/today]', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error', message: 'Failed to fetch today\'s attendance' },
      { status: 500 }
    )
  }
}
