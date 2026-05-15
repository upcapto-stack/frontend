import { apiClient } from '@etelios/shared'

export type HolidayType = 'National' | 'Regional' | 'Religious'

export type HolidayRow = {
  id: string
  isoDateKey: string
  dateLabel: string
  name: string
  type: HolidayType
  applicableTo: string
}

export type BlackoutRow = {
  id: string
  startLabel: string
  endLabel: string
  description: string
  applicableTo: string
  leaveTypes: string[]
}

function parseToDate(raw: unknown): Date | null {
  if (raw == null) return null
  if (raw instanceof Date) return Number.isNaN(raw.getTime()) ? null : raw
  const s = String(raw).trim()
  if (!s) return null
  const d = new Date(s)
  return Number.isNaN(d.getTime()) ? null : d
}

function toIsoDateKey(d: Date): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

function formatDisplayDate(d: Date): string {
  try {
    return new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' }).format(d)
  } catch {
    return d.toLocaleDateString()
  }
}

function coerceHolidayType(raw: unknown): HolidayType {
  const s = String(raw ?? '').trim()
  if (s === 'National' || s === 'Regional' || s === 'Religious') return s
  return 'National'
}

function normalizeHolidayRecord(item: Record<string, unknown>, index: number): HolidayRow | null {
  const rawDate = item.date ?? item.holidayDate ?? item.holiday_date
  const d = parseToDate(rawDate)
  if (!d) return null
  const id = String(item.id ?? item._id ?? `holiday-${index}-${toIsoDateKey(d)}`)
  const name = String(item.name ?? item.title ?? item.holidayName ?? item.holiday_name ?? 'Holiday')
  const applicableTo = String(
    item.applicableTo ?? item.applicable_to ?? item.region ?? item.scope ?? 'All Stores'
  )
  return {
    id,
    isoDateKey: toIsoDateKey(d),
    dateLabel: formatDisplayDate(d),
    name,
    type: coerceHolidayType(item.type ?? item.holidayType ?? item.holiday_type),
    applicableTo,
  }
}

function unwrapAxiosData(res: unknown): unknown[] {
  const outer = res as { data?: unknown }
  const body = outer?.data
  if (Array.isArray(body)) return body
  if (body && typeof body === 'object' && 'data' in body && Array.isArray((body as { data: unknown }).data)) {
    return (body as { data: unknown[] }).data
  }
  if (body && typeof body === 'object' && 'success' in body && Array.isArray((body as { data?: unknown[] }).data)) {
    const d = (body as { data?: unknown[] }).data
    return Array.isArray(d) ? d : []
  }
  return []
}

function normalizeBlackoutRecord(item: Record<string, unknown>, index: number): BlackoutRow | null {
  const id = String(item.id ?? item._id ?? `blackout-${index}`)
  const startRaw = item.startDate ?? item.start_date ?? item.from ?? item.start
  const endRaw = item.endDate ?? item.end_date ?? item.to ?? item.end
  const sd = parseToDate(startRaw)
  const ed = parseToDate(endRaw)
  const startLabel = sd ? formatDisplayDate(sd) : String(startRaw ?? '—')
  const endLabel = ed ? formatDisplayDate(ed) : String(endRaw ?? '—')
  const description = String(item.description ?? item.name ?? item.reason ?? '—')
  const applicableTo = String(item.applicableTo ?? item.applicable_to ?? item.scope ?? 'All Stores')
  let leaveTypes: string[] = []
  const lt = item.leaveTypes ?? item.leave_types
  if (Array.isArray(lt)) leaveTypes = lt.map((x) => String(x))
  else if (typeof lt === 'string' && lt) leaveTypes = [lt]
  if (leaveTypes.length === 0) leaveTypes = ['All Types']
  return { id, startLabel, endLabel, description, applicableTo, leaveTypes }
}

export type LeaveHolidayCalendarBundle = {
  holidays: HolidayRow[]
  blackoutPeriods: BlackoutRow[]
}

/** Parallel GETs + normalization from `app/hr/leave/holidays/page.tsx` `loadData`. */
export async function fetchLeaveHolidayCalendarBundle(year: string): Promise<LeaveHolidayCalendarBundle> {
  const [holRes, blackRes] = await Promise.all([
    apiClient.get('/api/hr/holidays', { params: { year } }),
    apiClient.get('/api/hr/leave/blackout', { params: { year } }),
  ])

  const holRaw = unwrapAxiosData(holRes).map((x, i) =>
    typeof x === 'object' && x !== null ? normalizeHolidayRecord(x as Record<string, unknown>, i) : null
  )
  const holidaysList = holRaw.filter((x): x is HolidayRow => x != null)

  const blackRaw = unwrapAxiosData(blackRes).map((x, i) =>
    typeof x === 'object' && x !== null ? normalizeBlackoutRecord(x as Record<string, unknown>, i) : null
  )
  const blackList = blackRaw.filter((x): x is BlackoutRow => x != null)

  return { holidays: holidaysList, blackoutPeriods: blackList }
}
