'use client'

import { useQuery } from '@tanstack/react-query'
import { coreQueryKeys, fetchEmployeesForPayrollSalariesPage } from '@/core/api'

const LIST_PARAMS = { limit: 500, page: 1 } as const

export function usePayrollEmployeesListQuery() {
  return useQuery({
    queryKey: coreQueryKeys.hrEmployeesPayrollSalaries(LIST_PARAMS),
    queryFn: () => fetchEmployeesForPayrollSalariesPage(),
    staleTime: 60 * 1000,
  })
}
