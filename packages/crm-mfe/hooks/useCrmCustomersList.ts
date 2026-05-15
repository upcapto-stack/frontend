'use client'

import { useQuery } from '@tanstack/react-query'
import { fetchCrmCustomersList } from '@/core/api/crmCustomersReadsApi'
import { crmQueryKeys } from '@/core/api/queryKeys'

export function useCrmCustomersList() {
  const q = useQuery({
    queryKey: crmQueryKeys.customersList(),
    queryFn: fetchCrmCustomersList,
  })

  const bundle = q.data

  return {
    customers: bundle?.customers ?? [],
    loading: q.isLoading,
    error: bundle?.loadError ?? (q.error instanceof Error ? q.error.message : q.error ? 'Failed to load customers. Please try again.' : null),
    refetch: q.refetch,
  }
}
