'use client'

import { useCallback } from 'react'
import { useQuery } from '@tanstack/react-query'
import { fetchHrEmployeesResponse } from '@/core/api'
import { coreQueryKeys } from '@/core/api/queryKeys'
import { mapRawEmployeesToOptions, type EmployeeOption } from '@/modules/hrms/services/employeeOptionsMapper'

export type { EmployeeOption }

export interface UseEmployeesListResult {
  employees: EmployeeOption[]
  loading: boolean
  error: Error | null
  refetch: () => Promise<void>
}

/**
 * Fetches employees list for dropdowns (e.g. payroll/salaries/add, benefits/enroll).
 * Uses TanStack Query + `core/api` (same URL/params as before).
 */
export function useEmployeesList(enabled = true, limit = 100): UseEmployeesListResult {
  const params = { limit: String(limit) }
  const query = useQuery({
    queryKey: coreQueryKeys.hrEmployeesList(params),
    queryFn: async () => {
      const result = await fetchHrEmployeesResponse(params)
      return mapRawEmployeesToOptions(result)
    },
    enabled,
    staleTime: 60 * 1000,
    retry: 1,
  })

  const refetch = useCallback(async () => {
    await query.refetch()
  }, [query])

  return {
    employees: query.data ?? [],
    loading: enabled && (query.isPending || query.isFetching),
    error: query.error instanceof Error ? query.error : query.error ? new Error(String(query.error)) : null,
    refetch,
  }
}
