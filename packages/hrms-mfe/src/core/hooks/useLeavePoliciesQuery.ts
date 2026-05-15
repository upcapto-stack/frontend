'use client'

import { useQuery } from '@tanstack/react-query'
import { coreQueryKeys, fetchLeavePolicies } from '@/core/api'

export function useLeavePoliciesQuery() {
  return useQuery({
    queryKey: coreQueryKeys.hrLeavePolicies(),
    queryFn: () => fetchLeavePolicies(),
    staleTime: 60 * 1000,
  })
}
