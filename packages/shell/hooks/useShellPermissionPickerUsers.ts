'use client'

import { useQuery } from '@tanstack/react-query'
import { QUERY_GC_TIME_MS, QUERY_STALE_TIME_MS } from '@/constants/queryDefaults'
import { shellQueryKeys } from '@/core/api/queryKeys'
import { normalizeId } from '@/core/api/shellPermissionsModel'
import {
  fetchPermissionPickerUsers,
  type SessionUserFallback,
} from '@/core/api/shellPermissionsReadsApi'

export function useShellPermissionPickerUsers(enabled: boolean, sessionUser: SessionUserFallback) {
  const sessionKey = sessionUser?.id != null ? normalizeId(sessionUser.id) || 'anon' : 'anon'
  return useQuery({
    queryKey: shellQueryKeys.permissionPickerUsers(sessionKey),
    queryFn: () => fetchPermissionPickerUsers(sessionUser),
    enabled,
    staleTime: QUERY_STALE_TIME_MS,
    gcTime: QUERY_GC_TIME_MS,
    retry: 1,
    retryDelay: 1000,
  })
}
