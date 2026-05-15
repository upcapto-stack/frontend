import { getPayrollCycle } from '@/lib/services/payroll-workflow-api'
import type { ApiResponse } from '@/lib/api-utils'
import type { PayrollCycleSnapshot } from '@/lib/types/payroll-workflow'

/** GET `/api/payroll-workflow/cycle/:ref` via existing `getPayrollCycle`. */
export async function fetchPayrollCycleSnapshot(
  cycleRef: string
): Promise<ApiResponse<PayrollCycleSnapshot>> {
  return getPayrollCycle(cycleRef)
}
