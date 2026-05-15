'use client'

import { useQuery } from '@tanstack/react-query'
import { coreQueryKeys, fetchHrStores } from '@/core/api'

export function useHrStoresQuery() {
  return useQuery({
    queryKey: coreQueryKeys.hrStoresList(),
    queryFn: () => fetchHrStores(),
    staleTime: 60 * 1000,
  })
}
