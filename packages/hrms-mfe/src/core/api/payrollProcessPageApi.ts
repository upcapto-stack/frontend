import { apiClient } from '@etelios/shared'
import { buildPayrollCycleRef, getPayrollCycle } from '@/lib/services/payroll-workflow-api'
import type { PayrollCycleSnapshot } from '@/lib/types/payroll-workflow'

export type PayrollProcessEmployeeRow = {
  id: string
  employeeId: string
  name: string
  department: string
  joiningDate?: string
  lastRevision?: string
}

/** UI row for “Processing Steps”; shape comes from payroll cycle snapshot `steps`. */
export type PayrollProcessStepDistributionBucket = { count?: number; percentage?: number }

export type PayrollProcessStepDetails = {
  totalDays?: number
  avgPresentDays?: number
  leavesApplied?: number
  distribution?: {
    excellent?: PayrollProcessStepDistributionBucket
    good?: PayrollProcessStepDistributionBucket
    average?: PayrollProcessStepDistributionBucket
    belowAverage?: PayrollProcessStepDistributionBucket
    poor?: PayrollProcessStepDistributionBucket
  }
}

export type PayrollProcessStepRow = {
  id: number
  name: string
  status: string
  employees: number
  progress: number
  details: PayrollProcessStepDetails
}

export type PayrollProcessRealtimeBundle = {
  employees: PayrollProcessEmployeeRow[]
  employeeBreakdown: {
    total: number
    sales: number
    backend: number
    newJoiners: number
    salaryRevisions: number
  }
  steps: PayrollProcessStepRow[]
  cycleInfo: {
    status?: string
    cycleRef?: string
    allowedActions?: string[]
  } | null
  payrollSummary: {
    totalGrossSalary: number
    totalNetPay: number
    totalEmployeeDeductions: number
    totalEmployerContributions: number
    totalMonthlyCTC: number
    breakdown: {
      epfEmployee: number
      epfEmployer: number
      esicEmployee: number
      esicEmployer: number
      professionalTax: number
      tds: number
      gratuity: number
    }
  }
}

const emptySummary: PayrollProcessRealtimeBundle['payrollSummary'] = {
  totalGrossSalary: 0,
  totalNetPay: 0,
  totalEmployeeDeductions: 0,
  totalEmployerContributions: 0,
  totalMonthlyCTC: 0,
  breakdown: {
    epfEmployee: 0,
    epfEmployer: 0,
    esicEmployee: 0,
    esicEmployer: 0,
    professionalTax: 0,
    tds: 0,
    gratuity: 0,
  },
}

/** Same `Promise.allSettled` + mapping as `app/payroll/process/page.tsx` `fetchRealtimeData`. */
export async function fetchPayrollProcessRealtimeBundle(
  monthNum: number,
  yearNum: number
): Promise<PayrollProcessRealtimeBundle> {
  const cycleRef = buildPayrollCycleRef(monthNum, yearNum)
  let employees: PayrollProcessEmployeeRow[] = []
  let employeeBreakdown: PayrollProcessRealtimeBundle['employeeBreakdown'] = {
    total: 0,
    sales: 0,
    backend: 0,
    newJoiners: 0,
    salaryRevisions: 0,
  }
  let steps: PayrollProcessStepRow[] = []
  let cycleInfo: PayrollProcessRealtimeBundle['cycleInfo'] = null
  let payrollSummary: PayrollProcessRealtimeBundle['payrollSummary'] = { ...emptySummary }

  const [employeeRes, cycleRes, summaryRes] = await Promise.allSettled([
    apiClient.get('/api/hr/employees', { params: { limit: 500, page: 1 } }),
    getPayrollCycle(cycleRef),
    apiClient.get(`/api/payroll/summary/${monthNum}/${yearNum}`),
  ])

  if (employeeRes.status === 'fulfilled') {
    const root = employeeRes.value.data as Record<string, unknown> | unknown[] | null
    const rows = Array.isArray(root)
      ? root
      : Array.isArray((root as { data?: unknown[] })?.data)
        ? ((root as { data: unknown[] }).data as unknown[])
        : []
    const mapped: PayrollProcessEmployeeRow[] = (rows as Record<string, unknown>[])
      .map((r) => ({
        id: String(r.id ?? r._id ?? r.employeeId ?? r.employee_id ?? ''),
        employeeId: String(r.employeeId ?? r.employee_id ?? r.code ?? ''),
        name: String(r.fullName ?? r.full_name ?? r.name ?? ''),
        department: String(r.department ?? ''),
        joiningDate: typeof r.doj === 'string' ? r.doj : undefined,
        lastRevision: typeof r.lastRevision === 'string' ? r.lastRevision : undefined,
      }))
      .filter((e) => !!e.id && !!e.name)
    employees = mapped

    const now = Date.now()
    const thirtyDaysAgo = now - 30 * 24 * 60 * 60 * 1000
    const isSales = (d: string) => d.toLowerCase().includes('sales')
    const newJoiners = mapped.filter((e) => {
      if (!e.joiningDate) return false
      const ts = Date.parse(e.joiningDate)
      return Number.isFinite(ts) && ts >= thirtyDaysAgo
    }).length
    const revisions = mapped.filter((e) => {
      if (!e.lastRevision) return false
      const ts = Date.parse(e.lastRevision)
      return Number.isFinite(ts) && ts >= thirtyDaysAgo
    }).length

    const sales = mapped.filter((e) => isSales(e.department)).length
    employeeBreakdown = {
      total: mapped.length,
      sales,
      backend: Math.max(mapped.length - sales, 0),
      newJoiners,
      salaryRevisions: revisions,
    }
  }

  if (cycleRes.status === 'fulfilled' && cycleRes.value.success && cycleRes.value.data) {
    const payload = cycleRes.value.data as PayrollCycleSnapshot
    cycleInfo = {
      status: payload?.status,
      cycleRef: (payload?.cycleRef as string | undefined) ?? cycleRef,
      allowedActions: Array.isArray(payload?.allowedActions) ? payload.allowedActions : undefined,
    }
    const rawSteps = (payload as Record<string, unknown>)?.steps
    steps = Array.isArray(rawSteps) ? (rawSteps as PayrollProcessStepRow[]) : []
  } else {
    steps = []
    cycleInfo = null
  }

  if (summaryRes.status === 'fulfilled') {
    const s = summaryRes.value.data as Record<string, unknown> | null
    const payload = (s?.data ?? s) as Record<string, unknown>
    const financial = (payload?.financial ?? payload?.summary ?? {}) as Record<string, unknown>
    const deductions = (payload?.breakdown ?? {}) as Record<string, unknown>
    payrollSummary = {
      totalGrossSalary: Number(financial.totalGross ?? financial.totalGrossSalary ?? 0),
      totalNetPay: Number(financial.totalNetPay ?? financial.netPayroll ?? 0),
      totalEmployeeDeductions: Number(financial.totalDeductions ?? financial.totalEmployeeDeductions ?? 0),
      totalEmployerContributions: Number(
        financial.totalEmployerCost ?? financial.totalEmployerContributions ?? 0
      ),
      totalMonthlyCTC: Number(financial.totalCTC ?? financial.totalMonthlyCTC ?? 0),
      breakdown: {
        epfEmployee: Number(deductions.epfEmployee ?? 0),
        epfEmployer: Number(deductions.epfEmployer ?? 0),
        esicEmployee: Number(deductions.esicEmployee ?? 0),
        esicEmployer: Number(deductions.esicEmployer ?? 0),
        professionalTax: Number(deductions.professionalTax ?? 0),
        tds: Number(deductions.tds ?? 0),
        gratuity: Number(deductions.gratuity ?? 0),
      },
    }
  }

  return { employees, employeeBreakdown, steps, cycleInfo, payrollSummary }
}
