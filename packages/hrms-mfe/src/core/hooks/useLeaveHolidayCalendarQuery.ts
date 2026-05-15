'use client'

import { useQuery } from '@tanstack/react-query'
import { coreQueryKeys, fetchLeaveHolidayCalendarBundle } from '@/core/api'

export function useLeaveHolidayCalendarQuery(year: string) {
  return useQuery({
    queryKey: coreQueryKeys.leaveHolidayCalendar(year),
    queryFn: () => fetchLeaveHolidayCalendarBundle(year),
    staleTime: 60 * 1000,
  })
}
