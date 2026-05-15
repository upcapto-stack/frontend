'use client'

import { useQuery } from '@tanstack/react-query'
import { coreQueryKeys, fetchPayrollProcessRealtimeBundle } from '@/core/api'

export function usePayrollProcessRealtimeBundleQuery(monthNum: number, yearNum: number) {
  return useQuery({
    queryKey: coreQueryKeys.payrollProcessRealtime(monthNum, yearNum),
    queryFn: () => fetchPayrollProcessRealtimeBundle(monthNum, yearNum),
    staleTime: 30 * 1000,
  })
}
