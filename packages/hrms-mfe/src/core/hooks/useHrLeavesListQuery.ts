'use client'

import { useQuery } from '@tanstack/react-query'
import { coreQueryKeys, fetchHrLeavesList } from '@/core/api'

export function useHrLeavesListQuery(params: Record<string, string>, enabled = true) {
  return useQuery({
    queryKey: coreQueryKeys.hrLeavesList(params),
    queryFn: () => fetchHrLeavesList(params),
    enabled,
    staleTime: 30 * 1000,
  })
}
