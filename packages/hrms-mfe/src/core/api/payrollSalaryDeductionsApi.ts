import { apiClient } from '@etelios/shared'

/** GET `/api/payroll/salary/deductions` */
export async function fetchPayrollSalaryDeductionsList(): Promise<unknown[]> {
  const response = await apiClient.get('/api/payroll/salary/deductions')
  const body = response.data as unknown[] | { data?: unknown[] } | null
  if (Array.isArray(body)) return body
  if (body && typeof body === 'object' && Array.isArray((body as { data?: unknown[] }).data)) {
    return (body as { data: unknown[] }).data
  }
  return []
}
