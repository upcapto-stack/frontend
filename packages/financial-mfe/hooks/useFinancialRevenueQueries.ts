'use client'

import { useQuery } from '@tanstack/react-query'
import { QUERY_STALE_TIME_MS } from '@/constants/queryDefaults'
import { financialQueryKeys } from '@/core/api/queryKeys'
import {
  fetchFinancialRevenueList,
  fetchFinancialRevenueSummary,
  type FinancialRevenueListFilters,
  type FinancialRevenueSummaryFilters,
} from '@/core/api/financialRevenueReadsApi'

export function useFinancialRevenue(filters: FinancialRevenueListFilters = {}) {
  const key = {
    page: filters.page ?? 1,
    limit: filters.limit ?? 20,
    storeId: filters.storeId,
    source: filters.source,
    status: filters.status,
    dateFrom: filters.dateFrom,
    dateTo: filters.dateTo,
  }
  return useQuery({
    queryKey: financialQueryKeys.revenueList(key),
    queryFn: () => fetchFinancialRevenueList(filters),
    staleTime: QUERY_STALE_TIME_MS,
  })
}

export function useFinancialRevenueSummary(filters: FinancialRevenueSummaryFilters = {}) {
  const key = {
    storeId: filters.storeId,
    dateFrom: filters.dateFrom,
    dateTo: filters.dateTo,
  }
  return useQuery({
    queryKey: financialQueryKeys.revenueSummary(key),
    queryFn: () => fetchFinancialRevenueSummary(filters),
    staleTime: QUERY_STALE_TIME_MS,
  })
}
