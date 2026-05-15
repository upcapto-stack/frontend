import { apiClient } from '@etelios/shared'

export type LeaveListApiResponse = {
  list: unknown[]
  totalPages: number
}

/** GET `/api/attendance/leave` — same params as `app/leaves/page.tsx` fetchLeaves. */
export async function fetchAttendanceLeaveList(params: Record<string, string>): Promise<LeaveListApiResponse> {
  const response = await apiClient.get('/api/attendance/leave', { params })
  const body = response.data as {
    success?: boolean
    data?: unknown[]
    pagination?: { totalPages?: number }
  }
  const list = Array.isArray(body)
    ? body
    : Array.isArray(body?.data)
      ? body.data
      : []
  return {
    list,
    totalPages: (!Array.isArray(body) && body?.pagination?.totalPages) ? body.pagination.totalPages : 1,
  }
}
