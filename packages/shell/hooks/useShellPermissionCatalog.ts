'use client'

import { useQuery } from '@tanstack/react-query'
import { QUERY_GC_TIME_MS, QUERY_STALE_TIME_MS } from '@/constants/queryDefaults'
import { shellQueryKeys } from '@/core/api/queryKeys'
import { fetchPermissionCatalog } from '@/core/api/shellPermissionsReadsApi'

export function useShellPermissionCatalog(enabled: boolean) {
  return useQuery({
    queryKey: shellQueryKeys.permissionCatalog(),
    queryFn: fetchPermissionCatalog,
    enabled,
    staleTime: QUERY_STALE_TIME_MS,
    gcTime: QUERY_GC_TIME_MS,
    retry: 1,
    retryDelay: 1000,
  })
}
