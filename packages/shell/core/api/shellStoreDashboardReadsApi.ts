import type { StoreDashboardBundle, StoreDashboardUserLike } from '@/core/api/shellStoreDashboardModel'
import {
  buildMockStoreDashboardBundle,
  normalizeStoreDashboardApiResponse,
} from '@/core/api/shellStoreDashboardModel'

export type StoreDashboardFetchMode = 'manager' | 'staff'

export function storeDashboardEndpoint(mode: StoreDashboardFetchMode): string {
  return mode === 'manager' ? '/api/dashboard/store-manager' : '/api/dashboard/store-staff'
}

export async function fetchStoreDashboardBundle(
  mode: StoreDashboardFetchMode,
  user: StoreDashboardUserLike | null
): Promise<StoreDashboardBundle> {
  const apiEndpoint = storeDashboardEndpoint(mode)
  try {
    const response = await fetch(apiEndpoint, {
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
    })
    if (response.ok) {
      const data = (await response.json()) as Record<string, unknown>
      return normalizeStoreDashboardApiResponse(data, user)
    }
  } catch (e) {
    console.error('Error loading store data:', e)
  }
  return buildMockStoreDashboardBundle(user)
}
