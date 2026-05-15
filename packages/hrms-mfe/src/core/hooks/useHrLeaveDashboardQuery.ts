'use client'

import { useQuery } from '@tanstack/react-query'
import { coreQueryKeys, fetchHrLeaveDashboard } from '@/core/api'

export function useHrLeaveDashboardQuery() {
  return useQuery({
    queryKey: coreQueryKeys.hrLeaveDashboard(),
    queryFn: () => fetchHrLeaveDashboard(),
    staleTime: 60 * 1000,
  })
}
