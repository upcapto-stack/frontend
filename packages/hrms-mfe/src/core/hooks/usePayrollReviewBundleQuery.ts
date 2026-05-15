'use client'

import { useQuery } from '@tanstack/react-query'
import { coreQueryKeys, fetchPayrollReviewBundle } from '@/core/api'

export function usePayrollReviewBundleQuery(monthNum: number, yearNum: number) {
  return useQuery({
    queryKey: coreQueryKeys.payrollReviewBundle(monthNum, yearNum),
    queryFn: () => fetchPayrollReviewBundle(monthNum, yearNum),
    staleTime: 30 * 1000,
  })
}
