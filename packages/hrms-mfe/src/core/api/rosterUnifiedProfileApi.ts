import { apiClient } from '@etelios/shared'

/** Parallel GETs for unified roster employee profile sidebar (same URLs/params as legacy page). */
export async function fetchUnifiedRosterEmployeeProfile(employeeId: string): Promise<{
  attendance: unknown
  performance: unknown
  leaves: unknown
}> {
  const [attendanceResponse, performanceResponse, leavesResponse] = await Promise.all([
    apiClient.get('/api/attendance/stats', { params: { employeeId, days: 30 } }),
    apiClient.get('/api/performance', { params: { employeeId } }),
    apiClient.get('/api/leaves', { params: { employeeId, months: 6 } }),
  ])
  return {
    attendance: attendanceResponse.data,
    performance: performanceResponse.data,
    leaves: leavesResponse.data,
  }
}
