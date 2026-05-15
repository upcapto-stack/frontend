'use client'

import { useCallback } from 'react'
import { useQuery } from '@tanstack/react-query'
import type { AxiosError } from 'axios'
import { fetchHrDepartmentsList } from '@/core/api'
import { coreQueryKeys } from '@/core/api/queryKeys'

const DEFAULT_PARAMS: Record<string, string> = { limit: '200', page: '1' }

type DeptQueryResult =
  | { kind: 'ok'; departments: any[] }
  | { kind: 'forbidden'; message: string }

export interface UseDepartmentsListResult {
  departments: any[]
  loading: boolean
  error: AxiosError | null
  accessError: string | null
  refetch: () => Promise<void>
}

/**
 * Single source of truth for fetching departments list.
 * Uses TanStack Query + `core/api` (same URL/params and 403 handling as before).
 */
export function useDepartmentsList(enabled = true): UseDepartmentsListResult {
  const query = useQuery({
    queryKey: coreQueryKeys.hrDepartmentsList(DEFAULT_PARAMS),
    queryFn: async (): Promise<DeptQueryResult> => {
      try {
        const raw = await fetchHrDepartmentsList(DEFAULT_PARAMS)
        const deptData = Array.isArray(raw) ? raw : (raw as { data?: any[] })?.data ?? []
        return { kind: 'ok', departments: deptData }
      } catch (err) {
        const axiosErr = err as AxiosError<{ error?: string; message?: string }>
        const status = axiosErr.response?.status
        const errData = axiosErr.response?.data
        if (status === 403) {
          return {
            kind: 'forbidden',
            message: errData?.message || errData?.error || 'You don’t have permission to view departments.',
          }
        }
        throw err
      }
    },
    enabled,
    staleTime: 60 * 1000,
    retry: 1,
  })

  const refetch = useCallback(async () => {
    await query.refetch()
  }, [query])

  const data = query.data
  const departments = data?.kind === 'ok' ? data.departments : []
  const accessError = data?.kind === 'forbidden' ? data.message : null

  return {
    departments,
    loading: enabled && (query.isPending || query.isFetching),
    error: query.error ? (query.error as AxiosError) : null,
    accessError,
    refetch,
  }
}
