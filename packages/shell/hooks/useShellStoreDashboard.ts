'use client'

import { useQuery } from '@tanstack/react-query'
import { hasAnyPermission } from '@etelios/shared'
import { QUERY_GC_TIME_MS, QUERY_STALE_TIME_MS } from '@/constants/queryDefaults'
import { shellQueryKeys } from '@/core/api/queryKeys'
import {
  fetchStoreDashboardBundle,
  type StoreDashboardFetchMode,
} from '@/core/api/shellStoreDashboardReadsApi'
import type { StoreDashboardUserLike } from '@/core/api/shellStoreDashboardModel'

function resolveStoreDashboardMode(user: StoreDashboardUserLike | null | undefined): StoreDashboardFetchMode {
  const u = user as { permissions?: string[] } | null | undefined
  if (!u) return 'staff'
  const useManager = hasAnyPermission(u, ['store:manager', 'route:/store-management', 'store_manager'])
  return useManager ? 'manager' : 'staff'
}

function storeDashboardUserKey(user: StoreDashboardUserLike | null | undefined): string {
  if (!user) return 'none'
  const id = user.id ?? user.sub
  if (typeof id === 'string' && id) return id
  return user.name ?? user.storeName ?? 'unknown'
}

export function useShellStoreDashboard(
  user: StoreDashboardUserLike | null | undefined,
  isAuthenticated: boolean
) {
  const mode = resolveStoreDashboardMode(user ?? null)
  const userKey = storeDashboardUserKey(user ?? null)

  return useQuery({
    queryKey: shellQueryKeys.storeDashboard(mode, userKey),
    queryFn: () => fetchStoreDashboardBundle(mode, user ?? null),
    enabled: Boolean(isAuthenticated && user),
    staleTime: QUERY_STALE_TIME_MS,
    gcTime: QUERY_GC_TIME_MS,
    retry: 1,
    retryDelay: 1000,
  })
}
