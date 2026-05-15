'use client'

import { useQuery } from '@tanstack/react-query'
import { coreQueryKeys, fetchIncentiveMyClaims } from '@/core/api'

export function useIncentiveMyClaimsQuery() {
  return useQuery({
    queryKey: coreQueryKeys.incentiveMyClaims(),
    queryFn: () => fetchIncentiveMyClaims(),
    staleTime: 60 * 1000,
  })
}
