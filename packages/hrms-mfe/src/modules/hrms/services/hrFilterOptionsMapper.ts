import type { AxiosError } from 'axios'

export type HrFilterOptionsMapped = {
  departments: string[]
  stores: string[]
  managers: string[]
  error: Error | null
}

function normalizeListBody(raw: unknown): Record<string, unknown>[] {
  if (Array.isArray(raw)) return raw as Record<string, unknown>[]
  if (raw && typeof raw === 'object' && raw !== null && 'data' in raw) {
    const inner = (raw as { data: unknown }).data
    return Array.isArray(inner) ? (inner as Record<string, unknown>[]) : []
  }
  return []
}

function is403Rejected(r: PromiseSettledResult<unknown>): boolean {
  return (
    r.status === 'rejected' &&
    typeof r.reason === 'object' &&
    r.reason !== null &&
    'response' in r.reason &&
    (r.reason as AxiosError).response?.status === 403
  )
}

/**
 * Builds HR filter dropdown labels from three parallel API payloads.
 * Mirrors legacy `useHrFilterOptions` behavior (403 → no thrown error object; other failures → error).
 */
export function buildHrFilterOptionsFromSettled(
  deptSettled: PromiseSettledResult<unknown>,
  storesSettled: PromiseSettledResult<unknown>,
  employeesSettled: PromiseSettledResult<unknown>
): HrFilterOptionsMapped {
  if (is403Rejected(deptSettled) || is403Rejected(storesSettled) || is403Rejected(employeesSettled)) {
    return {
      departments: ['All Departments'],
      stores: ['All Stores'],
      managers: ['All Managers'],
      error: null,
    }
  }

  if (deptSettled.status === 'rejected' || storesSettled.status === 'rejected' || employeesSettled.status === 'rejected') {
    const err =
      deptSettled.status === 'rejected'
        ? deptSettled.reason
        : storesSettled.status === 'rejected'
          ? storesSettled.reason
          : (employeesSettled as PromiseRejectedResult).reason
    return {
      departments: ['All Departments'],
      stores: ['All Stores'],
      managers: ['All Managers'],
      error: err instanceof Error ? err : new Error(String(err)),
    }
  }

  const deptData = deptSettled.status === 'fulfilled' ? normalizeListBody(deptSettled.value) : []
  const storesData = storesSettled.status === 'fulfilled' ? normalizeListBody(storesSettled.value) : []
  const employeesData = employeesSettled.status === 'fulfilled' ? normalizeListBody(employeesSettled.value) : []

  const departments = [
    'All Departments',
    ...deptData.map((d) => String(d.name ?? d.code ?? '')).filter(Boolean),
  ]
  const stores = [
    'All Stores',
    ...storesData.map((s) => String(s.name ?? s.storeName ?? '')).filter(Boolean),
  ]

  const uniqueManagers = new Set<string>()
  employeesData.forEach((emp) => {
    if (emp.reportingManager) uniqueManagers.add(String(emp.reportingManager))
    const roleFamily = String(emp.roleFamily ?? '').toLowerCase()
    const designation = String(emp.designation ?? '').toLowerCase()
    if (roleFamily.includes('manager') || designation.includes('manager')) {
      const name =
        String(emp.fullName ?? '').trim() ||
        `${String(emp.firstName ?? '')} ${String(emp.lastName ?? '')}`.trim() ||
        String(emp.name ?? '')
      if (name) uniqueManagers.add(name)
    }
  })

  return {
    departments,
    stores,
    managers: ['All Managers', ...Array.from(uniqueManagers)],
    error: null,
  }
}
