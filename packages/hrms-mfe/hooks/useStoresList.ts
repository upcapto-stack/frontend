'use client'

import { useState, useEffect, useCallback } from 'react'
import { apiClient } from '@etelios/shared'

const DEFAULT_PARAMS = { limit: 200, page: 1 }

export interface UseStoresListResult {
  stores: any[]
  loading: boolean
  error: Error | null
  refetch: () => Promise<void>
}

/**
 * Single source of truth for fetching stores list.
 * Use across roster, step2, deductions, etc.
 */
export function useStoresList(enabled = true): UseStoresListResult {
  const [stores, setStores] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  const refetch = useCallback(async () => {
    if (!enabled) return
    setLoading(true)
    setError(null)
    try {
      const response = await apiClient.get('/api/hr/stores', {
        params: DEFAULT_PARAMS,
      })
      const result = response.data
      const data = Array.isArray(result) ? result : (result?.stores ?? result?.data ?? [])
      setStores(data)
    } catch (err) {
      setError(err instanceof Error ? err : new Error(String(err)))
      setStores([])
    } finally {
      setLoading(false)
    }
  }, [enabled])

  useEffect(() => {
    refetch()
  }, [refetch])

  return { stores, loading, error, refetch }
}
