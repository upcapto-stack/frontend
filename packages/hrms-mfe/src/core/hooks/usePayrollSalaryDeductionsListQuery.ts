'use client'

import { useQuery } from '@tanstack/react-query'
import { coreQueryKeys, fetchPayrollSalaryDeductionsList } from '@/core/api'

export function usePayrollSalaryDeductionsListQuery() {
  return useQuery({
    queryKey: coreQueryKeys.payrollSalaryDeductionsList(),
    queryFn: () => fetchPayrollSalaryDeductionsList(),
    staleTime: 30 * 1000,
  })
}
