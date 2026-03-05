import { NextRequest, NextResponse } from 'next/server'
import { getBackendApiBaseUrl, getBackendApiUrl } from '@/lib/backend-api-config'

export const dynamic = 'force-dynamic'

const API_BASE_URL = getBackendApiBaseUrl()
const BACKEND_API_URL = getBackendApiUrl()
const HR_API_URL = `${BACKEND_API_URL}/hr`

/** Extract first attendance record from various backend response shapes */
function extractFirstRecord(result: any): any | null {
  if (!result) return null
  const data = result.data ?? result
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
  if (list && list.length > 0) return list[0]
  const single = !Array.isArray(data) && data && (data.clockIn ?? data.checkIn ?? data.check_in ?? data.id)
    ? data
    : null
  if (single) return single
  const nested = data?.attendance ?? data?.record ?? data?.today
  if (nested && (nested.clockIn ?? nested.checkIn ?? nested.check_in ?? nested.id)) return nested
  return null
}

/** Normalize so dashboard always gets checkIn/checkOut and isClockedIn (per Attendance Status API v2) */
function normalizeRecord(record: any, employeeId: string): any {
  if (!record) return null
  const checkIn = record.clockIn ?? record.checkIn ?? record.check_in ?? null
  const checkOut = record.clockOut ?? record.checkOut ?? record.check_out ?? null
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

    const possibleEndpoints = [
      `${BACKEND_API_URL}/attendance/today?${params.toString()}`,
      `${HR_API_URL}/attendance/today?${params.toString()}`,
      `${BACKEND_API_URL}/attendance?${params.toString()}`,
      `${HR_API_URL}/attendance?${params.toString()}`,
      `${API_BASE_URL}/api/attendance?${params.toString()}`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        response = await fetch(backendUrl, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              Authorization: request.headers.get('authorization') || ''
            }),
            ...(request.headers.get('x-tenant-id') && {
              'X-Tenant-Id': request.headers.get('x-tenant-id') || ''
            })
          },
          credentials: 'include',
          signal: AbortSignal.timeout(10000),
          cache: 'no-store'
        })

        if (response.ok) {
          const result = await response.json()
          const single = extractFirstRecord(result)
          const normalized = single ? normalizeRecord(single, employeeId || '') : null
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
