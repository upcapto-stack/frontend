import type { ApiResponse } from '@/lib/api-utils'
import { apiClient } from '@etelios/shared'

function normalizeStoresPayload(raw: unknown): unknown[] {
  const result = { success: true, data: raw } as ApiResponse
  if (result.success && result.data) {
    if (Array.isArray(result.data)) return result.data
    if (typeof result.data === 'object' && result.data !== null && 'data' in result.data) {
      const inner = (result.data as { data?: unknown }).data
      return Array.isArray(inner) ? inner : []
    }
  }
  return []
}

/** GET `/api/hr/stores` — same handling as `app/hr/stores/page.tsx`. */
export async function fetchHrStores(): Promise<unknown[]> {
  const response = await apiClient.get('/api/hr/stores')
  return normalizeStoresPayload(response.data)
}

/** GET `/api/hr/stores` with query params (e.g. `limit`). */
export async function fetchHrStoresWithParams(params: Record<string, string>): Promise<unknown[]> {
  const response = await apiClient.get('/api/hr/stores', { params })
  return normalizeStoresPayload(response.data)
}
