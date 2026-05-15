'use client'

import { useQuery } from '@tanstack/react-query'
import { QUERY_GC_TIME_MS } from '@/constants/queryDefaults'
import { shellQueryKeys } from '@/core/api/queryKeys'
import { fetchShellTenantWidgetConfig } from '@/core/api/shellTenantWidgetConfigReadsApi'

const WIDGET_CONFIG_STALE_MS = 5 * 60_000

export function useShellTenantWidgetConfigQuery(tenantId: string, enabled: boolean) {
  const id = tenantId.trim()
  return useQuery({
    queryKey: shellQueryKeys.tenantWidgetConfig(id || 'none'),
    queryFn: () => fetchShellTenantWidgetConfig(id),
    enabled: enabled && !!id,
    staleTime: WIDGET_CONFIG_STALE_MS,
    gcTime: QUERY_GC_TIME_MS,
  })
}
