import { apiClient } from '@etelios/shared'

export type PayrollSalaryEmployeeRow = {
  id: string
  name: string
  code: string
  department: string
  gross: number
  net: number
  status: string
}

/** GET `/api/hr/employees` — same params and mapping as `app/payroll/salaries/page.tsx`. */
export async function fetchEmployeesForPayrollSalariesPage(): Promise<PayrollSalaryEmployeeRow[]> {
  const response = await apiClient.get('/api/hr/employees', {
    params: { limit: 500, page: 1 },
  })
  const payload = response.data as any
  const rows = Array.isArray(payload?.data) ? payload.data : Array.isArray(payload) ? payload : []
  return rows
    .map((r: any) => ({
      id: String(r.id ?? r._id ?? r.employeeId ?? r.employee_id ?? ''),
      name: String(r.fullName ?? r.full_name ?? r.name ?? '').trim(),
      code: String(r.employeeId ?? r.employee_id ?? r.code ?? '').trim(),
      department: String(r.department ?? '').trim(),
      gross: Number(r.grossSalary ?? r.gross_salary ?? r.salary ?? 0),
      net: Number(r.netSalary ?? r.net_salary ?? r.netPay ?? 0),
      status: String(r.status ?? r.employee_status ?? 'Active'),
    }))
    .filter((e: PayrollSalaryEmployeeRow) => !!e.id && !!e.name)
}
