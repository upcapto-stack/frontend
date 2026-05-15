import { apiClient } from '@etelios/shared'

export type PayrollEmployeesPageResult = {
  employees: Array<{ id: string; [key: string]: unknown }>
  pagination: {
    page: number
    limit: number
    totalRecords: number
    totalPages: number
    hasNext: boolean
    hasPrev: boolean
  }
}

const defaultPagination: PayrollEmployeesPageResult['pagination'] = {
  page: 1,
  limit: 10,
  totalRecords: 0,
  totalPages: 0,
  hasNext: false,
  hasPrev: false,
}

/** GET `/api/payroll/employees` — same as `app/payroll/employees/page.tsx`. */
export async function fetchPayrollEmployeesPage(
  params: Record<string, string>
): Promise<PayrollEmployeesPageResult> {
  const response = await apiClient.get('/api/payroll/employees', { params })
  const result = response.data as
    | unknown[]
    | {
        employees?: unknown[]
        data?: unknown[]
        pagination?: PayrollEmployeesPageResult['pagination']
      }
    | null

  if (!result) {
    return { employees: [], pagination: { ...defaultPagination } }
  }

  const employeesData = Array.isArray(result)
    ? result
    : (result.employees || result.data || [])

  const employees = (Array.isArray(employeesData) ? employeesData : []) as Array<{ id: string; [key: string]: unknown }>

  const paginationSource =
    !Array.isArray(result) && result.pagination && typeof result.pagination === 'object'
      ? result.pagination
      : null

  return {
    employees,
    pagination: paginationSource
      ? {
          page: paginationSource.page ?? (Number(params.page) || 1),
          limit: paginationSource.limit ?? (Number(params.limit) || 10),
          totalRecords: paginationSource.totalRecords ?? 0,
          totalPages: paginationSource.totalPages ?? 0,
          hasNext: paginationSource.hasNext ?? false,
          hasPrev: paginationSource.hasPrev ?? false,
        }
      : { ...defaultPagination, page: Number(params.page) || 1, limit: Number(params.limit) || 10 },
  }
}
