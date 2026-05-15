import { apiClient } from '@etelios/shared'

/** GET `/api/attendance` with no params (legacy HR attendance hub). */
export async function fetchAttendanceRoot(): Promise<unknown> {
  const response = await apiClient.get('/api/attendance')
  return response.data
}

export async function fetchRoster(params: Record<string, string>): Promise<unknown> {
  const response = await apiClient.get('/api/roster', { params })
  return response.data
}

export async function fetchRosterSettings(): Promise<unknown> {
  const response = await apiClient.get('/api/roster/settings')
  return response.data
}

export async function fetchAttendanceToday(params: Record<string, string>): Promise<unknown> {
  const response = await apiClient.get('/api/attendance/today', { params })
  return response.data
}

export async function fetchAttendanceRecords(params: Record<string, string>): Promise<unknown> {
  const response = await apiClient.get('/api/attendance', { params })
  return response.data
}

export async function fetchAttendanceSummary(params: Record<string, string>): Promise<unknown> {
  const response = await apiClient.get('/api/attendance/summary', { params })
  return response.data
}

export async function fetchAttendanceReports(params: Record<string, string>): Promise<unknown> {
  const response = await apiClient.get('/api/attendance/reports', { params })
  return response.data
}

export async function fetchAttendanceStats(params: Record<string, string>): Promise<unknown> {
  const response = await apiClient.get('/api/attendance/stats', { params })
  return response.data
}

export async function fetchHrTimeTracking(params: Record<string, string>): Promise<unknown> {
  const response = await apiClient.get('/api/hr/time-tracking', { params })
  return response.data
}

export async function fetchLeavesGeneric(params: Record<string, string>): Promise<unknown> {
  const response = await apiClient.get('/api/leaves', { params })
  return response.data
}

export async function fetchPerformanceGeneric(params: Record<string, string>): Promise<unknown> {
  const response = await apiClient.get('/api/performance', { params })
  return response.data
}
