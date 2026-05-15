'use client'

import { useQuery } from '@tanstack/react-query'
import { useAuth } from '@etelios/shared/hooks/useAuth'
import { fetchReportStoresList } from '@/core/api/reportStoresReadsApi'

export function useReportStoresQuery() {
  const { token, user, isReady } = useAuth()
  const tenantId = user?.tenantId ?? ''

  return useQuery({
    queryKey: ['inventory-reports', 'stores', tenantId || 'unknown'],
    queryFn: () => fetchReportStoresList(token!, tenantId),
    // Stores route now proxies through same-origin API; don't block fetch on client-side auth hydration.
    enabled: isReady,
    staleTime: 60_000,
  })
}
