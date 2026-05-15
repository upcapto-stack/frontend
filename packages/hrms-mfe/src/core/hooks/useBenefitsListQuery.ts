'use client'

import { useQuery } from '@tanstack/react-query'
import { coreQueryKeys, fetchBenefitsListPage } from '@/core/api'

export function useBenefitsListQuery(params: Record<string, string>) {
  return useQuery({
    queryKey: coreQueryKeys.benefitsListPage(params),
    queryFn: () => fetchBenefitsListPage(params),
    staleTime: 30 * 1000,
  })
}
