'use client'

import { useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'
import { normalizeTenantIdForUpstream, resolveTenantSafe } from '@etelios/shared'
import { useAuthStore } from '@etelios/shared/stores'
import { QUERY_GC_TIME_MS, QUERY_STALE_TIME_TENANT_ADMIN_DASHBOARD_MS } from '@/constants/queryDefaults'
import { shellQueryKeys } from '@/core/api/queryKeys'
import {
  fetchTenantDashboardRecentActivities,
  fetchTenantDashboardStats,
  fetchTenantDashboardTopPerformers,
  fetchTenantDashboardTopSales,
  isTenantDashboardRemoteEnabled,
  normalizeCompanyStats,
  normalizeTopPerformers,
} from '@/core/api/tenantDashboardReadsApi'

export function useTenantAdminDashboard() {
  const enabled = isTenantDashboardRemoteEnabled()
  const token = useAuthStore((s) => s.token)
  const userTenantId = useAuthStore((s) => s.user?.tenantId)

  const tenantScopeKey = useMemo(() => {
    const fromJwt = token ? resolveTenantSafe(token)?.tenantId : undefined
    const normalized = normalizeTenantIdForUpstream(fromJwt || userTenantId || '')
    return normalized.length > 0 ? normalized : '_no_tenant'
  }, [token, userTenantId])

  const statsQ = useQuery({
    queryKey: shellQueryKeys.tenantDashboardStats(tenantScopeKey),
    queryFn: fetchTenantDashboardStats,
    enabled,
    staleTime: QUERY_STALE_TIME_TENANT_ADMIN_DASHBOARD_MS,
    gcTime: QUERY_GC_TIME_MS,
  })
  const performersQ = useQuery({
    queryKey: shellQueryKeys.tenantDashboardTopPerformers(tenantScopeKey),
    queryFn: fetchTenantDashboardTopPerformers,
    enabled,
    staleTime: QUERY_STALE_TIME_TENANT_ADMIN_DASHBOARD_MS,
    gcTime: QUERY_GC_TIME_MS,
  })
  const salesQ = useQuery({
    queryKey: shellQueryKeys.tenantDashboardTopSales(tenantScopeKey),
    queryFn: fetchTenantDashboardTopSales,
    enabled,
    staleTime: QUERY_STALE_TIME_TENANT_ADMIN_DASHBOARD_MS,
    gcTime: QUERY_GC_TIME_MS,
  })
  const activitiesQ = useQuery({
    queryKey: shellQueryKeys.tenantDashboardRecentActivities(tenantScopeKey),
    queryFn: fetchTenantDashboardRecentActivities,
    enabled,
    staleTime: QUERY_STALE_TIME_TENANT_ADMIN_DASHBOARD_MS,
    gcTime: QUERY_GC_TIME_MS,
  })

  const isLoading =
    enabled &&
    (statsQ.isPending || performersQ.isPending || salesQ.isPending || activitiesQ.isPending)

  const companyStats = useMemo(() => normalizeCompanyStats(statsQ.data ?? undefined), [statsQ.data])

  const topPerformers = useMemo(() => normalizeTopPerformers(performersQ.data ?? []), [performersQ.data])
  const topSales = useMemo(() => (Array.isArray(salesQ.data) ? salesQ.data : []), [salesQ.data])
  const recentActivities = useMemo(
    () => (Array.isArray(activitiesQ.data) ? activitiesQ.data : []),
    [activitiesQ.data]
  )

  return {
    companyStats,
    topPerformers,
    topSales,
    recentActivities,
    isLoading,
  }
}
