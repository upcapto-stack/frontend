import { apiClient } from '@etelios/shared'

/** GET `/api/hr/leaves` — same as bulk-approve / dashboard callers. */
export async function fetchHrLeavesList(params: Record<string, string>): Promise<unknown[]> {
  const res = await apiClient.get('/api/hr/leaves', { params })
  const data = res.data as unknown[] | { data?: unknown[] } | null
  if (Array.isArray(data)) return data
  if (data && typeof data === 'object' && Array.isArray(data.data)) return data.data
  return []
}
