'use client'

import { useQuery } from '@tanstack/react-query'
import { QUERY_GC_TIME_MS, QUERY_STALE_TIME_MS } from '@/constants/queryDefaults'
import { shellQueryKeys } from '@/core/api/queryKeys'
import { normalizeId } from '@/core/api/shellPermissionsModel'
import { fetchUserPermissionDetail } from '@/core/api/shellPermissionsReadsApi'

export function useShellPermissionUserState(userId: string, authReady: boolean) {
  const id = normalizeId(userId)
  return useQuery({
    queryKey: shellQueryKeys.permissionUserState(id || 'none'),
    queryFn: () => fetchUserPermissionDetail(id),
    enabled: authReady && !!id,
    staleTime: 30_000,
    gcTime: QUERY_GC_TIME_MS,
    retry: 1,
    retryDelay: 1000,
  })
}
