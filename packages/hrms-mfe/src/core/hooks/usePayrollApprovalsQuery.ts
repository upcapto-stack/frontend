'use client'

import { useQuery } from '@tanstack/react-query'
import { coreQueryKeys, fetchPayrollApprovalsList } from '@/core/api'

export function usePayrollApprovalsQuery(params: Record<string, string>) {
  return useQuery({
    queryKey: coreQueryKeys.payrollApprovals(params),
    queryFn: () => fetchPayrollApprovalsList(params),
    staleTime: 30 * 1000,
  })
}
