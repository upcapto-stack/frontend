import { apiClient } from '@etelios/shared'

/** Raw `response.data` from GET `/api/hr/employees` (pagination, nested shapes). */
export async function fetchHrEmployeesResponse(params: Record<string, string>): Promise<unknown> {
  const response = await apiClient.get('/api/hr/employees', { params })
  return response.data
}

/** GET `/api/hr/employees` — generic list; same response shapes as legacy callers. */
export async function fetchHrEmployeesList(params: Record<string, string>): Promise<unknown[]> {
  const root = (await fetchHrEmployeesResponse(params)) as { data?: unknown[] } | unknown[] | null
  if (Array.isArray(root)) return root
  if (root && typeof root === 'object' && Array.isArray((root as { data?: unknown[] }).data)) {
    return (root as { data: unknown[] }).data
  }
  return []
}
