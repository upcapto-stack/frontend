'use client'

import { useQuery } from '@tanstack/react-query'
import { QUERY_GC_TIME_MS, QUERY_STALE_TIME_MS } from '@/constants/queryDefaults'
import { shellQueryKeys } from '@/core/api/queryKeys'
import { fetchShellAdminCompaniesList } from '@/core/api/shellAdminCompaniesReadsApi'

export function useShellAdminCompaniesList() {
  return useQuery({
    queryKey: shellQueryKeys.adminCompaniesList(),
    queryFn: fetchShellAdminCompaniesList,
    staleTime: QUERY_STALE_TIME_MS,
    gcTime: QUERY_GC_TIME_MS,
    retry: 1,
    retryDelay: 1000,
  })
}
