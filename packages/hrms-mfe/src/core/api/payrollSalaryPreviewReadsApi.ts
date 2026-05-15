import { apiClient } from '@etelios/shared'

export async function fetchPayrollSalaryPreview(params: Record<string, string>): Promise<unknown> {
  const response = await apiClient.get('/api/payroll/salary/preview', { params })
  return response.data
}

export async function fetchPayrollSalaryAdjustments(params: Record<string, string>): Promise<unknown> {
  const response = await apiClient.get('/api/payroll/salary/adjustments', { params })
  return response.data
}
