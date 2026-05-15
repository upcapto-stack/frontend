import { apiClient } from '@etelios/shared'

export type EmployeeSalaryDetailPayload = {
  employee: Record<string, unknown>
  salary: Record<string, unknown>
  history: unknown[]
  performance: Record<string, unknown>
}

const EMPTY_EMPLOYEE = {
  id: '',
  name: '',
  code: '',
  department: '',
  category: '',
  designation: '',
  store: '',
  joiningDate: '',
  status: '',
  reportingManager: '',
}

const EMPTY_SALARY_DATA = {
  earnings: {
    basicSalary: 0,
    hra: 0,
    specialAllowance: 0,
    variablePay: 0,
  },
  deductions: {
    epfEmployee: 0,
    esicEmployee: 0,
    professionalTax: 0,
    tds: 0,
  },
  employerContributions: {
    epfEmployer: 0,
    esicEmployer: 0,
    gratuity: 0,
  },
  statutory: {
    pfApplicable: false,
    esicApplicable: false,
    ptApplicable: false,
    tdsApplicable: false,
  },
}

/** GET `/api/payroll/salary/employee/:id` — same as `app/payroll/employees/[id]/salary/page.tsx`. */
export async function fetchEmployeeSalaryDetail(employeeId: string) {
  const response = await apiClient.get(`/api/payroll/salary/employee/${employeeId}`)
  const result = response.data
  const payload = result?.data ?? result

  if (!payload) {
    return {
      employee: EMPTY_EMPLOYEE,
      salaryData: EMPTY_SALARY_DATA,
      salaryHistory: [] as { effectiveDate: string; grossSalary: number; netTakeHome: number; status: string }[],
      performanceData: {
        targetSales: 0,
        actualSales: 0,
        achievement: 0,
        status: '',
        variablePay: 0,
        currentPeriod: '',
      },
    }
  }

  return {
    employee: (payload.employee || EMPTY_EMPLOYEE) as typeof EMPTY_EMPLOYEE,
    salaryData: (payload.salary || EMPTY_SALARY_DATA) as typeof EMPTY_SALARY_DATA,
    salaryHistory: Array.isArray(payload.history) ? payload.history : [],
    performanceData:
      payload.performance || {
        targetSales: 0,
        actualSales: 0,
        achievement: 0,
        status: '',
        variablePay: 0,
        currentPeriod: '',
      },
  }
}
