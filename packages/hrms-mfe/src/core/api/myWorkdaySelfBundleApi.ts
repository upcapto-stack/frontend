import { toDisplayTime, toDisplayLocation } from '@etelios/shared'
import { jtsClient } from '@/lib/api/jts-client'
import {
  fetchAttendanceRecords,
  fetchAttendanceSummary,
  fetchAttendanceToday,
  fetchHrTimeTracking,
  fetchRoster,
} from './attendanceRosterTimeApi'

export type MyWorkdayAttendanceRecord = {
  id: string
  employeeId: string
  date: string
  checkIn?: string
  checkOut?: string
  totalHours?: number
  status: string
  location?: string
  approved: boolean
  isClockedIn?: boolean
}

export type MyWorkdaySelfBundle = {
  todayRoster: Record<string, unknown> | null
  todayAttendance: MyWorkdayAttendanceRecord | null
  todayTimeEntries: Array<Record<string, unknown>>
  activeTimer: Record<string, unknown> | null
  todayTasks: unknown[]
  stats: {
    weeklyHours: number
    monthlyAttendance: number
    activeTasks: number
    completedTasks: number
  }
}

/** Same reads + normalization as `EmployeeSelfWorkdayPanel` `fetchAllData` (GETs only; JTS unchanged). */
export async function fetchMyWorkdaySelfBundle(empId: string, date: string): Promise<MyWorkdaySelfBundle> {
  let todayRoster: Record<string, unknown> | null = null
  try {
    const rosterPayload = await fetchRoster({ date, employeeId: empId })
    const result = rosterPayload as { roster?: Record<string, unknown>[] }
    if (result?.roster?.length) {
      todayRoster = result.roster[0] ?? null
    }
  } catch {
    // ignore
  }

  let todayAttendance: MyWorkdayAttendanceRecord | null = null
  try {
    let record: MyWorkdayAttendanceRecord | null = null
    try {
      const todayRaw = await fetchAttendanceToday({ employeeId: empId })
      const todayData = (todayRaw as { data?: Record<string, unknown> })?.data ?? (todayRaw as Record<string, unknown>)
      if (todayData && typeof todayData === 'object') {
        const clockIn = todayData.clockIn ?? todayData.checkIn
        const clockOut = todayData.clockOut ?? todayData.checkOut
        const isClockedIn =
          typeof todayData.isClockedIn === 'boolean' ? todayData.isClockedIn : !!(clockIn && !clockOut)
        const checkInStr = toDisplayTime(clockIn) || undefined
        const checkOutStr = toDisplayTime(clockOut) || undefined
        const locationStr = toDisplayLocation(todayData.location) || undefined
        record = {
          id: String(todayData.id ?? todayData._id ?? ''),
          employeeId: String(todayData.employeeId ?? empId),
          date: String(todayData.date ?? date),
          checkIn: checkInStr,
          checkOut: checkOutStr,
          totalHours: typeof todayData.totalHours === 'number' ? todayData.totalHours : undefined,
          status:
            (todayData.status === 'CLOCKED_IN' || isClockedIn ? 'Present' : String(todayData.status ?? '')) ||
            'Present',
          location: locationStr ?? (typeof todayData.location === 'string' ? todayData.location : undefined),
          approved: Boolean(todayData.approved),
          isClockedIn,
        }
      }
    } catch {
      // fallback below
    }
    if (!record) {
      const listPayload = await fetchAttendanceRecords({ date, employeeId: empId })
      const result = listPayload as Record<string, unknown> | unknown[]
      const data = Array.isArray(result) ? result : ((result as { data?: unknown[] })?.data ?? [])
      if (data.length > 0) {
        const raw = data[0] as Record<string, unknown>
        const rCheckIn = raw.checkIn ?? raw.check_in ?? raw.clockIn
        const rCheckOut = raw.checkOut ?? raw.check_out ?? raw.clockOut
        record = {
          ...raw,
          id: String(raw.id ?? raw._id ?? ''),
          employeeId: String(raw.employeeId ?? raw.employee_id ?? empId),
          date: String(raw.date ?? date),
          checkIn: toDisplayTime(rCheckIn) || undefined,
          checkOut: toDisplayTime(rCheckOut) || undefined,
          location: toDisplayLocation(raw.location) || (typeof raw.location === 'string' ? raw.location : undefined),
          status: String(raw.status ?? ''),
          approved: Boolean(raw.approved),
        } as MyWorkdayAttendanceRecord
      }
    }
    if (record && !record.id) {
      try {
        const listPayload = await fetchAttendanceRecords({ date, employeeId: empId })
        const listRoot = listPayload as Record<string, unknown> | unknown[]
        const listData = Array.isArray(listRoot) ? listRoot : ((listRoot as { data?: unknown[] })?.data ?? [])
        const first = listData[0] as { id?: string } | undefined
        if (first?.id) {
          record = { ...record, id: String(first.id) }
        }
      } catch {
        // keep
      }
    }
    todayAttendance = record
  } catch {
    todayAttendance = null
  }

  let todayTimeEntries: Array<Record<string, unknown>> = []
  let activeTimer: Record<string, unknown> | null = null
  try {
    const timePayload = await fetchHrTimeTracking({ employeeId: empId, date })
    const timeResult = timePayload as Record<string, unknown> | unknown[]
    const entries = (Array.isArray(timeResult) ? timeResult : ((timeResult as { data?: unknown[] })?.data ?? [])) as Array<Record<string, unknown>>
    todayTimeEntries = entries
    activeTimer = entries.find((e) => e.status === 'running') ?? null
  } catch {
    todayTimeEntries = []
    activeTimer = null
  }

  let todayTasks: unknown[] = []
  try {
    const tasks = await jtsClient.getTasks({ employeeId: empId, date })
    if (tasks.data) todayTasks = tasks.data
  } catch {
    todayTasks = []
  }

  const stats = {
    weeklyHours: 0,
    monthlyAttendance: 0,
    activeTasks: 0,
    completedTasks: 0,
  }

  try {
    const weekStart = new Date(date)
    weekStart.setDate(weekStart.getDate() - weekStart.getDay())
    const weekStartStr = weekStart.toISOString().split('T')[0]
    const timeWeekPayload = await fetchHrTimeTracking({ employeeId: empId, startDate: weekStartStr })
    const timeResult = timeWeekPayload as Record<string, unknown> | unknown[]
    const entries = (Array.isArray(timeResult) ? timeResult : ((timeResult as { data?: unknown[] })?.data ?? [])) as Array<Record<string, unknown>>
    stats.weeklyHours = entries
      .filter((e) => e.status === 'completed')
      .reduce((sum: number, e) => sum + (Number(e.duration) || 0), 0)

    const monthStart = new Date(date)
    monthStart.setDate(1)
    const monthEnd = new Date(monthStart.getFullYear(), monthStart.getMonth() + 1, 0)
    const startIso = `${monthStart.toISOString().split('T')[0]}T00:00:00.000Z`
    const endIso = `${monthEnd.toISOString().split('T')[0]}T23:59:59.999Z`
    try {
      const sumPayload = await fetchAttendanceSummary({
        startDate: startIso,
        endDate: endIso,
        employeeId: empId,
      })
      const raw = sumPayload as { data?: Record<string, unknown> }
      const sd = raw?.data ?? (sumPayload as Record<string, unknown>)
      const present =
        typeof sd?.presentDays === 'number'
          ? sd.presentDays
          : typeof sd?.present === 'number'
            ? sd.present
            : typeof sd?.daysPresent === 'number'
              ? sd.daysPresent
              : typeof sd?.totalPresent === 'number'
                ? sd.totalPresent
                : null
      if (present != null && Number.isFinite(present)) {
        stats.monthlyAttendance = Math.round(present as number)
      } else {
        throw new Error('summary shape')
      }
    } catch {
      const monthStartStr = monthStart.toISOString().split('T')[0]
      const attendancePayload = await fetchAttendanceRecords({ employeeId: empId, startDate: monthStartStr })
      const attendanceResult = attendancePayload as Record<string, unknown> | unknown[]
      const records = Array.isArray(attendanceResult)
        ? attendanceResult
        : ((attendanceResult as { data?: unknown[] })?.data ?? [])
      stats.monthlyAttendance = (records as MyWorkdayAttendanceRecord[]).filter((r) => r.status === 'Present').length
    }

    const taskSummary = await jtsClient.getTaskSummary()
    stats.activeTasks = taskSummary.inProgress + taskSummary.pending
    stats.completedTasks = taskSummary.completed
  } catch {
    // keep zeros
  }

  return {
    todayRoster,
    todayAttendance,
    todayTimeEntries,
    activeTimer,
    todayTasks,
    stats,
  }
}
