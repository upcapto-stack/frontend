import { getBrowserApiHeaders } from '@etelios/shared/lib/browser-api-headers'
import type { Tenant } from '../../types/roles'

async function parseJson(response: Response): Promise<unknown> {
  return response.json() as Promise<unknown>
}

export async function postShellAdminTenant(body: Partial<Tenant>): Promise<unknown> {
  const response = await fetch('/api/admin/tenants', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...getBrowserApiHeaders(),
    },
    credentials: 'include',
    body: JSON.stringify(body),
  })
  if (!response.ok) {
    const err = (await parseJson(response).catch(() => ({}))) as { message?: string }
    throw new Error(err.message || `Failed to create tenant (${response.status})`)
  }
  return parseJson(response)
}

export async function putShellAdminTenant(tenantId: string, updates: Partial<Tenant>): Promise<unknown> {
  const response = await fetch(`/api/admin/tenants/${encodeURIComponent(tenantId)}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      ...getBrowserApiHeaders(),
    },
    credentials: 'include',
    body: JSON.stringify(updates),
  })
  if (!response.ok) {
    const err = (await parseJson(response).catch(() => ({}))) as { message?: string }
    throw new Error(err.message || `Failed to update tenant (${response.status})`)
  }
  return parseJson(response)
}

export async function deleteShellAdminTenant(tenantId: string): Promise<void> {
  const response = await fetch(`/api/admin/tenants/${encodeURIComponent(tenantId)}`, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
      ...getBrowserApiHeaders(),
    },
    credentials: 'include',
  })
  if (!response.ok) {
    const err = (await parseJson(response).catch(() => ({}))) as { message?: string }
    throw new Error(err.message || `Failed to delete tenant (${response.status})`)
  }
}
