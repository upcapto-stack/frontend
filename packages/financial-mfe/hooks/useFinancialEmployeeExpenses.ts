'use client'

import { useQuery } from '@tanstack/react-query'
import {
  fetchEmployeeExpensesList,
} from '@/core/api/financialEmployeeExpensesReadsApi'
import { financialQueryKeys } from '@/core/api/queryKeys'

export function useFinancialEmployeeExpenses(employeeId: string | null, enabled: boolean) {
  return useQuery({
    queryKey: financialQueryKeys.employeeExpenses(employeeId ?? ''),
    queryFn: () => fetchEmployeeExpensesList(employeeId as string),
    enabled: enabled && !!employeeId,
  })
}
