'use client'

import { useQuery } from '@tanstack/react-query'
import { coreQueryKeys, fetchRecruitmentDashboard } from '@/core/api'

export function useHrRecruitmentDashboardQuery() {
  return useQuery({
    queryKey: coreQueryKeys.hrRecruitmentDashboard(),
    queryFn: () => fetchRecruitmentDashboard(),
    staleTime: 60 * 1000,
  })
}
