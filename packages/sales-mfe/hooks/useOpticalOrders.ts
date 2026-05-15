'use client'

import { useQuery } from '@tanstack/react-query'
import { OPTICAL_QUERY_STALE_TIME_MS } from '@/constants/queryDefaults'
import { salesQueryKeys } from '@/core/api/queryKeys'
import {
  fetchCustomerOpticalOrders,
  fetchOpticalOrder,
  fetchOpticalOrdersList,
  type OpticalOrderListFilters,
} from '@/core/api/salesOpticalOrdersApi'

export function useOpticalOrders(filters: OpticalOrderListFilters = {}) {
  const key = {
    page: filters.page ?? 1,
    limit: filters.limit ?? 20,
    storeId: filters.storeId,
    customerId: filters.customerId,
    status: filters.status,
    paymentStatus: filters.paymentStatus,
    dateFrom: filters.dateFrom,
    dateTo: filters.dateTo,
  }
  return useQuery({
    queryKey: salesQueryKeys.opticalOrdersList(key),
    queryFn: () => fetchOpticalOrdersList(filters),
    staleTime: OPTICAL_QUERY_STALE_TIME_MS,
  })
}

export function useOpticalOrder(id: string | undefined) {
  return useQuery({
    queryKey: salesQueryKeys.opticalOrderDetail(id ?? ''),
    queryFn: () => fetchOpticalOrder(id!),
    enabled: Boolean(id?.trim()),
    staleTime: OPTICAL_QUERY_STALE_TIME_MS,
  })
}

export function useCustomerOpticalOrders(customerId: string | undefined, page = 1, limit = 20) {
  return useQuery({
    queryKey: salesQueryKeys.opticalCustomerOrders(customerId ?? '', page, limit),
    queryFn: () => fetchCustomerOpticalOrders(customerId!, page, limit),
    enabled: Boolean(customerId?.trim()),
    staleTime: OPTICAL_QUERY_STALE_TIME_MS,
  })
}

/** Doc name: `useCustomerOrders` — same as `useCustomerOpticalOrders`. */
export { useCustomerOpticalOrders as useCustomerOrders }
