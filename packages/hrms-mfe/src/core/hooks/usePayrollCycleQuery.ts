'use client'

import { useQuery } from '@tanstack/react-query'
import { coreQueryKeys, fetchPayrollCycleSnapshot } from '@/core/api'

export function usePayrollCycleQuery(cycleRef: string, enabled = true) {
  return useQuery({
    queryKey: coreQueryKeys.payrollWorkflowCycle(cycleRef),
    queryFn: () => fetchPayrollCycleSnapshot(cycleRef),
    enabled: Boolean(enabled && cycleRef),
    staleTime: 30 * 1000,
  })
}
