import { apiClient } from '@etelios/shared'

/** GET `/api/payroll/summary/:month/:year` */
export async function fetchPayrollMonthSummary(monthNum: number, yearNum: number): Promise<unknown> {
  const response = await apiClient.get(`/api/payroll/summary/${monthNum}/${yearNum}`)
  return response.data
}
