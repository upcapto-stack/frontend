'use client'

import { useCallback } from 'react'
import { useQuery } from '@tanstack/react-query'
import { fetchHrStoresWithParams } from '@/core/api'
import { coreQueryKeys } from '@/core/api/queryKeys'

const DEFAULT_PARAMS: Record<string, string> = { limit: '200', page: '1' }

export interface UseStoresListResult {
  stores: any[]
  loading: boolean
  error: Error | null
  refetch: () => Promise<void>
}

/**
 * Single source of truth for fetching stores list.
 * Uses TanStack Query + `core/api` (same URL/params as before).
 */
export function useStoresList(enabled = true): UseStoresListResult {
  const query = useQuery({
    queryKey: coreQueryKeys.hrStoresWithParams(DEFAULT_PARAMS),
    queryFn: () => fetchHrStoresWithParams(DEFAULT_PARAMS),
    enabled,
    staleTime: 60 * 1000,
    retry: 1,
  })

  const refetch = useCallback(async () => {
    await query.refetch()
  }, [query])

  return {
    stores: (query.data as any[]) ?? [],
    loading: enabled && (query.isPending || query.isFetching),
    error: query.error instanceof Error ? query.error : query.error ? new Error(String(query.error)) : null,
    refetch,
  }
}
