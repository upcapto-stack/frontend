export interface ShellPayrollDeduction {
  id: string
  employeeCode?: string
  type: string
  amount: number
  description: string
  category: string
  effectiveDate: string
  isActive: boolean
  month?: number
  year?: number
}
