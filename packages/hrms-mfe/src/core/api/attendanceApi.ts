import { apiClient } from '@etelios/shared'
import { getErrorMessage } from '@/lib/api-utils'

type Row = Record<string, unknown>

function listFromResponse(data: unknown): Row[] {
  if (Array.isArray(data)) return data as Row[]
  if (data && typeof data === 'object') {
    const d = data as { data?: unknown; records?: unknown; items?: unknown }
    if (Array.isArray(d.data)) return d.data as Row[]
    if (Array.isArray(d.records)) return d.records as Row[]
    if (Array.isArray(d.items)) return d.items as Row[]
  }
  return []
}

export type AttendanceHistoryBundle = {
  rows: Row[]
  summary: unknown | null
  historyError: string | null
}

/** Same parallel GETs as `app/attendance/history/page.tsx` `load()`. */
export async function fetchAttendanceHistoryBundle(params: {
  from: string
  to: string
  employeeId: string
}): Promise<AttendanceHistoryBundle> {
  const startIso = `${params.from}T00:00:00.000Z`
  const endIso = `${params.to}T23:59:59.999Z`

  const historyParams: Record<string, string> = {
    startDate: startIso,
    endDate: endIso,
    limit: '100',
  }
  if (params.employeeId) {
    historyParams.employeeId = params.employeeId
  }

  const [histRes, sumRes] = await Promise.allSettled([
    apiClient.get('/api/attendance/history', { params: historyParams }),
    apiClient.get('/api/attendance/summary', {
      params: { startDate: startIso, endDate: endIso, ...(params.employeeId ? { employeeId: params.employeeId } : {}) },
    }),
  ])

  let rows: Row[] = []
  let historyError: string | null = null
  if (histRes.status === 'fulfilled') {
    const body = histRes.value.data as { data?: unknown }
    rows = listFromResponse(body?.data ?? histRes.value.data)
  } else {
    historyError = getErrorMessage(histRes.reason) || 'History request failed.'
  }

  let summary: unknown | null = null
  if (sumRes.status === 'fulfilled') {
    const body = sumRes.value.data as { data?: unknown }
    summary = body?.data ?? sumRes.value.data
  }

  return { rows, summary, historyError }
}
