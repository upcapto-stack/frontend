'use client'

import { useQuery } from '@tanstack/react-query'
import { QUERY_GC_TIME_MS, QUERY_STALE_TIME_MS } from '@/constants/queryDefaults'
import { fetchShellAuthMeProfile } from '@/core/api/shellProfileReadsApi'
import { shellQueryKeys } from '@/core/api/queryKeys'

export function useShellAuthMeProfile(options?: { enabled?: boolean }) {
  const enabled = options?.enabled !== false
  return useQuery({
    queryKey: shellQueryKeys.authMe(),
    queryFn: fetchShellAuthMeProfile,
    enabled,
    staleTime: QUERY_STALE_TIME_MS,
    gcTime: QUERY_GC_TIME_MS,
  })
}
