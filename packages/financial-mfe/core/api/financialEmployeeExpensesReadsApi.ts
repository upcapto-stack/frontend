import { fetchWithBrowserAuth } from '@etelios/shared/lib/fetch-with-browser-auth'
import { financialMfeApiUrl } from '@/lib/financial-mfe-base-path'

export interface FinancialExpenseRow {
  id: string
  status?: string
  category?: string
  description?: string
  expenseDate?: string
  submissionDate?: string
  amount?: string | number
  currency?: string
}

export interface EmployeeExpenseStats {
  totalExpenses: number
  pendingApprovals: number
  approvedThisMonth: number
  totalAmount: string
}

export async function fetchEmployeeExpensesList(employeeId: string): Promise<FinancialExpenseRow[]> {
  const result = await fetchWithBrowserAuth(
    financialMfeApiUrl(`/api/financial/expenses?employeeId=${encodeURIComponent(employeeId)}`)
  )
  if (!result.ok) {
    throw new Error('Failed to fetch expenses')
  }
  const data = (await result.json()) as { success?: boolean; data?: unknown }
  if (data.success && data.data) {
    return Array.isArray(data.data) ? (data.data as FinancialExpenseRow[]) : []
  }
  return []
}

export function deriveEmployeeExpenseStats(rows: FinancialExpenseRow[]): EmployeeExpenseStats {
  const totalExpenses = rows.length
  const pendingApprovals = rows.filter((e) => {
    const s = e.status?.toLowerCase()
    return s === 'pending' || s === 'submitted'
  }).length
  const approvedThisMonth = rows.filter((e) => {
    const isApproved = e.status?.toLowerCase() === 'approved'
    const expenseDate = new Date(e.expenseDate || e.submissionDate || 0)
    const now = new Date()
    const isThisMonth =
      expenseDate.getMonth() === now.getMonth() && expenseDate.getFullYear() === now.getFullYear()
    return isApproved && isThisMonth
  }).length

  const totalAmountNum = rows.reduce((sum, e) => sum + (parseFloat(String(e.amount)) || 0), 0)

  return {
    totalExpenses,
    pendingApprovals,
    approvedThisMonth,
    totalAmount:
      totalAmountNum >= 100_000
        ? `₹${(totalAmountNum / 100_000).toFixed(1)}L`
        : `₹${totalAmountNum.toLocaleString('en-IN')}`,
  }
}
