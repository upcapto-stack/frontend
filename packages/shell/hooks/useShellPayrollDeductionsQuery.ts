'use client'

import { useQuery } from '@tanstack/react-query'
import {
  QUERY_REFETCH_INTERVAL_PAYROLL_DEDUCTIONS_MS,
  QUERY_STALE_TIME_PAYROLL_DEDUCTIONS_MS,
} from '../constants/queryDefaults'
import { fetchShellPayrollSalaryDeductionsList } from '../core/api/shellPayrollDeductionsReadsApi'
import { shellQueryKeys } from '../core/api/queryKeys'

export function useShellPayrollDeductionsQuery(employeeCode?: string) {
  const key = employeeCode ?? ''
  return useQuery({
    queryKey: shellQueryKeys.payrollSalaryDeductions(key),
    queryFn: () => fetchShellPayrollSalaryDeductionsList({ employeeCode }),
    staleTime: QUERY_STALE_TIME_PAYROLL_DEDUCTIONS_MS,
    refetchInterval: QUERY_REFETCH_INTERVAL_PAYROLL_DEDUCTIONS_MS,
  })
}
