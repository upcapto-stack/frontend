'use client'

import { useQuery } from '@tanstack/react-query'
import { coreQueryKeys, fetchHrEmployeesList } from '@/core/api'

export function useHrEmployeesListQuery(params: Record<string, string>, enabled = true) {
  return useQuery({
    queryKey: coreQueryKeys.hrEmployeesList(params),
    queryFn: () => fetchHrEmployeesList(params),
    enabled,
    staleTime: 60 * 1000,
  })
}
