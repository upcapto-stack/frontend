'use client'

import { useQuery } from '@tanstack/react-query'
import { coreQueryKeys, fetchAttendanceHistoryBundle } from '@/core/api'

export function useAttendanceHistoryQuery(params: { from: string; to: string; employeeId: string }) {
  return useQuery({
    queryKey: coreQueryKeys.attendanceHistory(params),
    queryFn: () => fetchAttendanceHistoryBundle(params),
    enabled: Boolean(params.from && params.to),
    staleTime: 30 * 1000,
  })
}
