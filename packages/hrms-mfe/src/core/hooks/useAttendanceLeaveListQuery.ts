'use client'

import { useQuery } from '@tanstack/react-query'
import { coreQueryKeys, fetchAttendanceLeaveList } from '@/core/api'

export function useAttendanceLeaveListQuery(params: Record<string, string>, enabled: boolean) {
  return useQuery({
    queryKey: coreQueryKeys.attendanceLeaveRequests(params),
    queryFn: () => fetchAttendanceLeaveList(params),
    enabled,
    staleTime: 30 * 1000,
  })
}
