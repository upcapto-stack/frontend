import { apiClient } from '@etelios/shared'

/** GET `/api/hr/incentive/my-claims` — same as `app/incentive/my-claims/page.tsx`. */
export async function fetchIncentiveMyClaims(): Promise<unknown[]> {
  const response = await apiClient.get('/api/hr/incentive/my-claims')
  const body = response.data as unknown[] | { data?: unknown[] } | null
  if (Array.isArray(body)) return body
  if (body && typeof body === 'object' && 'data' in body && Array.isArray((body as { data: unknown }).data)) {
    return (body as { data: unknown[] }).data
  }
  return []
}
