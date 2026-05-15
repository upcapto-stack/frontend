import { apiClient } from '@etelios/shared'

/** GET `/api/payroll/payslips` — same params as employee self-view in `app/payroll/payslips/page.tsx`. */
export async function fetchPayslipsForEmployee(employeeId: string): Promise<unknown[]> {
  const response = await apiClient.get('/api/payroll/payslips', {
    params: { employeeId },
  })
  const result = response.data
  if (result) {
    const raw = Array.isArray(result) ? result : (result as { data?: unknown }).data
    return Array.isArray(raw) ? raw : []
  }
  return []
}
