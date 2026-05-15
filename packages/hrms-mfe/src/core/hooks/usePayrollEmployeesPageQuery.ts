'use client'

import { useQuery } from '@tanstack/react-query'
import { coreQueryKeys, fetchPayrollEmployeesPage } from '@/core/api'

export function usePayrollEmployeesPageQuery(params: Record<string, string>) {
  return useQuery({
    queryKey: coreQueryKeys.payrollEmployeesPage(params),
    queryFn: () => fetchPayrollEmployeesPage(params),
    staleTime: 30 * 1000,
  })
}
