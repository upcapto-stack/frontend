import { getBrowserApiHeaders } from '@etelios/shared/lib/browser-api-headers'
import type { Tenant } from '../../types/roles'

function parseTenantsPayload(payload: unknown): Tenant[] {
  if (!payload || typeof payload !== 'object') return []
  const obj = payload as Record<string, unknown>
  const list = obj.data ?? obj.tenants ?? obj
  return Array.isArray(list) ? (list as Tenant[]) : []
}

export async function fetchShellAdminTenantsList(): Promise<Tenant[]> {
  const response = await fetch('/api/admin/tenants', {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      ...getBrowserApiHeaders(),
    },
    credentials: 'include',
  })
  if (!response.ok) {
    throw new Error(`Failed to load tenants (${response.status})`)
  }
  const data: unknown = await response.json()
  return parseTenantsPayload(data)
}
