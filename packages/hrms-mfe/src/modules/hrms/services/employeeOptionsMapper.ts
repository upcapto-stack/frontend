export type EmployeeOption = {
  code: string
  name: string
  department?: string
}

/** Same mapping as legacy `useEmployeesList` (code / employeeCode, name / employeeName). */
export function mapRawEmployeesToOptions(result: unknown): EmployeeOption[] {
  const data = Array.isArray(result) ? result : (result as { data?: unknown[] })?.data ?? []
  return data.map((emp: Record<string, unknown>) => ({
    code: String(emp.code ?? emp.employeeCode ?? ''),
    name: String(emp.name ?? emp.employeeName ?? ''),
    department: emp.department != null ? String(emp.department) : undefined,
  }))
}
