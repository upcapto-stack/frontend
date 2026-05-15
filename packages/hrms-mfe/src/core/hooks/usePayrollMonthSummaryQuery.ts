'use client'

import { useQuery } from '@tanstack/react-query'
import { coreQueryKeys, fetchPayrollMonthSummary } from '@/core/api'

export function usePayrollMonthSummaryQuery(monthNum: number, yearNum: number, enabled = true) {
  return useQuery({
    queryKey: coreQueryKeys.payrollMonthSummary(monthNum, yearNum),
    queryFn: () => fetchPayrollMonthSummary(monthNum, yearNum),
    enabled,
    staleTime: 30 * 1000,
  })
}
