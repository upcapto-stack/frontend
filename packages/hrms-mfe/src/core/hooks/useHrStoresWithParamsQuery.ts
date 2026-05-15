'use client'

import { useQuery } from '@tanstack/react-query'
import { coreQueryKeys, fetchHrStoresWithParams } from '@/core/api'

export function useHrStoresWithParamsQuery(params: Record<string, string>) {
  return useQuery({
    queryKey: coreQueryKeys.hrStoresWithParams(params),
    queryFn: () => fetchHrStoresWithParams(params),
    staleTime: 60 * 1000,
  })
}
