import { getEndpointUrl } from '@/lib/microservice-registry'
import type { ShellPayrollDeduction } from './shellPayrollDeductionsModel'

export async function fetchShellPayrollSalaryDeductionsList(params: {
  employeeCode?: string
}): Promise<ShellPayrollDeduction[]> {
  const search = new URLSearchParams()
  if (params.employeeCode) search.append('employeeCode', params.employeeCode)
  const now = new Date()
  search.append('month', String(now.getMonth() + 1))
  search.append('year', String(now.getFullYear()))

  const endpointUrl = getEndpointUrl(`/api/payroll/salary/deductions?${search}`)
  const response = await fetch(endpointUrl)
  const data = (await response.json()) as { success?: boolean; data?: ShellPayrollDeduction[] }
  if (!data?.success) return []
  return Array.isArray(data.data) ? data.data : []
}
