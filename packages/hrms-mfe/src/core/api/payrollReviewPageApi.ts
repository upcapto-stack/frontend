import { apiClient } from '@etelios/shared'
import { buildPayrollCycleRef, getPayrollCycle } from '@/lib/services/payroll-workflow-api'
import type { PayrollCycleSnapshot } from '@/lib/types/payroll-workflow'

export type EmployeePayrollRow = {
  id: string
  name: string
  code: string
  gross: number
  net: number
  status: 'ready' | 'review' | 'rejected' | 'pending'
}

export type PayrollReviewBundle = {
  listError: string | null
  employees: EmployeePayrollRow[]
  payrollPeriod: {
    period: string
    status: string
    submitted: boolean
    approved: boolean
    totalEmployees: number
    processed: number
    pendingApproval: number
  }
  payrollSummary: {
    totalGross: number
    totalNetPay: number
    totalDeductions: number
    totalEmployerCost: number
    approvalStatus: {
      approved: number
      pendingReview: number
      rejected: number
    }
  }
}

/** Same `Promise.allSettled` + mapping as `app/payroll/review/page.tsx` `load()`. */
export async function fetchPayrollReviewBundle(monthNum: number, yearNum: number): Promise<PayrollReviewBundle> {
  const monthName = new Date(yearNum, monthNum - 1, 1).toLocaleString('en-US', { month: 'long' })
  const defaultPeriod: PayrollReviewBundle['payrollPeriod'] = {
    period: `${monthName} ${yearNum}`,
    status: '—',
    submitted: false,
    approved: false,
    totalEmployees: 0,
    processed: 0,
    pendingApproval: 0,
  }
  const defaultSummary: PayrollReviewBundle['payrollSummary'] = {
    totalGross: 0,
    totalNetPay: 0,
    totalDeductions: 0,
    totalEmployerCost: 0,
    approvalStatus: { approved: 0, pendingReview: 0, rejected: 0 },
  }

  let listError: string | null = null
  let employees: EmployeePayrollRow[] = []
  let payrollPeriod: PayrollReviewBundle['payrollPeriod'] = { ...defaultPeriod }
  let payrollSummary: PayrollReviewBundle['payrollSummary'] = { ...defaultSummary }

  const cycleRef = buildPayrollCycleRef(monthNum, yearNum)
  const [cycleRes, sumRes, empRes] = await Promise.allSettled([
    getPayrollCycle(cycleRef),
    apiClient.get(`/api/payroll/summary/${monthNum}/${yearNum}`),
    apiClient.get('/api/payroll/employees', { params: { limit: 500, page: 1 } }),
  ])

  if (cycleRes.status === 'fulfilled' && cycleRes.value.success && cycleRes.value.data) {
    const c = cycleRes.value.data as PayrollCycleSnapshot
    const st = String(c.status ?? '—')
    payrollPeriod = {
      ...payrollPeriod,
      status: st,
      submitted: /HR_|SUBMIT/i.test(st),
      approved: /FINANCE_|APPROVED|FROZEN|POSTED|RECONCILED/i.test(st),
      totalEmployees: Number(c.employeeCount ?? 0),
    }
  } else if (cycleRes.status === 'fulfilled' && !cycleRes.value.success) {
    payrollPeriod = { ...payrollPeriod, status: '—' }
  }

  if (sumRes.status === 'fulfilled') {
    const root = sumRes.value.data as { data?: Record<string, unknown> }
    const s = root?.data ?? {}
    const fin = (s.financial ?? s.summary ?? s) as Record<string, unknown>
    const appr = (s.approvalStatus ?? {}) as Record<string, number>
    payrollSummary = {
      totalGross: Number(fin.totalGross ?? fin.totalGrossSalary ?? 0),
      totalNetPay: Number(fin.totalNetPay ?? fin.netPayroll ?? 0),
      totalDeductions: Number(fin.totalDeductions ?? 0),
      totalEmployerCost: Number(fin.totalEmployerCost ?? fin.employerCost ?? 0),
      approvalStatus: {
        approved: Number(appr.approved ?? 0),
        pendingReview: Number(appr.pendingReview ?? appr.pending ?? 0),
        rejected: Number(appr.rejected ?? 0),
      },
    }
  }

  if (empRes.status === 'fulfilled') {
    const root = empRes.value.data as {
      data?: unknown
      unavailable?: boolean
      success?: boolean
    }
    if (root?.unavailable || root?.success === false) {
      listError = 'Payroll employee list unavailable.'
      employees = []
    } else {
      const rows = Array.isArray(root?.data) ? root?.data : []
      employees = (rows as Record<string, unknown>[]).map((r, i) => ({
        id: String(r.id ?? r.employeeId ?? i),
        name: String(r.name ?? r.fullName ?? r.employeeName ?? '—'),
        code: String(r.employeeId ?? r.code ?? r.employee_code ?? '—'),
        gross: Number(r.grossSalary ?? r.gross ?? r.totalGross ?? 0),
        net: Number(r.netSalary ?? r.net ?? r.netPay ?? 0),
        status: 'ready',
      }))
      payrollPeriod = {
        ...payrollPeriod,
        totalEmployees: employees.length,
        processed: employees.length,
      }
    }
  } else {
    listError = 'Payroll employee list unavailable.'
  }

  return { listError, employees, payrollPeriod, payrollSummary }
}
