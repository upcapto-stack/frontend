'use client'

import { useQuery } from '@tanstack/react-query'
import { fetchSalesTerritoriesList, type SalesTerritoriesListParams } from '@/core/api/salesTerritoriesReadsApi'
import { salesQueryKeys } from '@/core/api/queryKeys'

export function useSalesTerritoriesList(params: SalesTerritoriesListParams) {
  const key = {
    search: params.search,
    status: params.status,
    region: params.region,
    page: params.page,
    limit: params.limit,
  }

  return useQuery({
    queryKey: salesQueryKeys.territoriesList(key),
    queryFn: () => fetchSalesTerritoriesList(params),
  })
}
