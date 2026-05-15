'use client'

import { useQuery } from '@tanstack/react-query'
import { coreQueryKeys, fetchEmployeeSalaryDetail } from '@/core/api'

export function useEmployeeSalaryDetailQuery(employeeId: string | undefined) {
  return useQuery({
    queryKey: coreQueryKeys.payrollEmployeeSalary(employeeId ?? ''),
    queryFn: () => fetchEmployeeSalaryDetail(employeeId as string),
    enabled: !!employeeId,
    staleTime: 60 * 1000,
  })
}
