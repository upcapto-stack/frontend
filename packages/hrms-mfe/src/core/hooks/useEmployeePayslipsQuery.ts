'use client'

import { useQuery } from '@tanstack/react-query'
import { coreQueryKeys, fetchPayslipsForEmployee } from '@/core/api'

export function useEmployeePayslipsQuery(employeeId: string | null | undefined, enabled: boolean) {
  return useQuery({
    queryKey: coreQueryKeys.payrollPayslipsByEmployee(employeeId ?? ''),
    queryFn: () => fetchPayslipsForEmployee(employeeId as string),
    enabled: Boolean(enabled && employeeId),
    staleTime: 60 * 1000,
  })
}
