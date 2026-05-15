import { apiClient } from '@etelios/shared'

export async function fetchHrLeaveReports(params: Record<string, string>): Promise<unknown> {
  const response = await apiClient.get('/api/hr/leave/reports', { params })
  return response.data
}

export async function fetchHrLeaveWorkflow(): Promise<unknown> {
  const response = await apiClient.get('/api/hr/leave/workflow')
  return response.data
}

export async function fetchHrLeaveNotificationSettings(): Promise<unknown> {
  const response = await apiClient.get('/api/hr/leave/notification-settings')
  return response.data
}

export async function fetchHrLeaveRequestById(leaveId: string): Promise<unknown> {
  const response = await apiClient.get(`/api/hr/leave-requests/${encodeURIComponent(leaveId)}`)
  return response.data
}

export async function fetchAttendanceLeaveBalances(params: Record<string, string>): Promise<unknown> {
  const response = await apiClient.get('/api/attendance/leave/balances', { params })
  return response.data
}
