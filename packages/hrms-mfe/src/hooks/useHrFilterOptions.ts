'use client'

import { useCallback } from 'react'
import { useQuery } from '@tanstack/react-query'
import { fetchHrDepartmentsList, fetchHrEmployeesResponse, fetchHrStoresWithParams } from '@/core/api'
import { buildHrFilterOptionsFromSettled } from '@/modules/hrms/services/hrFilterOptionsMapper'

const LIMIT = 200
const PAGE = 1

const PARAMS: Record<string, string> = { limit: String(LIMIT), page: String(PAGE) }

export interface HrFilterOptions {
  departments: string[]
  stores: string[]
  managers: string[]
  isLoading: boolean
  error: Error | null
  refetch: () => void
}

const filterOptionsQueryKey = ['hr', 'filter-options', PARAMS.limit, PARAMS.page] as const

/**
 * Fetches HR filter options (departments, stores, managers) in parallel.
 * Uses TanStack Query + `core/api` fetchers (same URLs/params as before).
 */
export function useHrFilterOptions(enabled: boolean): HrFilterOptions {
  const query = useQuery({
    queryKey: filterOptionsQueryKey,
    enabled,
    queryFn: async () => {
      const settled = await Promise.allSettled([
        fetchHrDepartmentsList(PARAMS),
        fetchHrStoresWithParams(PARAMS),
        fetchHrEmployeesResponse(PARAMS),
      ])
      const mapped = buildHrFilterOptionsFromSettled(settled[0], settled[1], settled[2])
      if (mapped.error) {
        console.error('Error fetching HR filter options:', mapped.error)
      }
      return mapped
    },
    staleTime: 60 * 1000,
    retry: 1,
  })

  const refetch = useCallback(() => {
    void query.refetch()
  }, [query])

  const data = query.data

  return {
    departments: data?.departments ?? ['All Departments'],
    stores: data?.stores ?? ['All Stores'],
    managers: data?.managers ?? ['All Managers'],
    isLoading: enabled && (query.isPending || query.isFetching),
    error: data?.error ?? (query.error instanceof Error ? query.error : query.error ? new Error(String(query.error)) : null),
    refetch,
  }
}
