import { fetchAttendanceRecords, fetchHrTimeTracking, fetchRoster } from './attendanceRosterTimeApi'
import { fetchHrEmployeesResponse } from './hrEmployeesListApi'

/** Parallel GETs for Workday oversight main grid (same params as `WorkdayOversightPanel`). */
export async function fetchWorkdayOversightMainParallel(selectedDate: string): Promise<{
  employees: unknown
  attendance: unknown
  roster: unknown
}> {
  const [employees, attendance, roster] = await Promise.all([
    fetchHrEmployeesResponse({ limit: '500', page: '1' }),
    fetchAttendanceRecords({ date: selectedDate, limit: '500', page: '1' }),
    fetchRoster({ startDate: selectedDate, endDate: selectedDate, limit: '500', page: '1' }),
  ])
  return { employees, attendance, roster }
}

export async function fetchWorkdayTeamEmployeeIds(managerId: string): Promise<unknown> {
  return fetchHrEmployeesResponse({ manager: managerId, limit: '300', page: '1' })
}

export async function fetchWorkdayTeamEmployeeIdsFallback(): Promise<unknown> {
  return fetchHrEmployeesResponse({ limit: '500', page: '1' })
}

export async function fetchWorkdayTimeTrackingForEmployee(employeeId: string, date: string): Promise<unknown> {
  return fetchHrTimeTracking({ employeeId, date })
}
