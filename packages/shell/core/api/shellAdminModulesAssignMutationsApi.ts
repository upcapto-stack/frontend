import { getBrowserApiHeaders } from '@etelios/shared/lib/browser-api-headers'
import type { Module } from '../../types/roles'

async function parseJson(response: Response): Promise<unknown> {
  return response.json() as Promise<unknown>
}

export async function postShellAdminModuleAssign(payload: {
  tenantId: string
  moduleId: string
  module: Module
}): Promise<unknown> {
  const response = await fetch('/api/admin/modules/assign', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...getBrowserApiHeaders(),
    },
    credentials: 'include',
    body: JSON.stringify(payload),
  })
  if (!response.ok) {
    const err = (await parseJson(response).catch(() => ({}))) as { message?: string }
    throw new Error(err.message || `Failed to assign module (${response.status})`)
  }
  return parseJson(response)
}

export async function deleteShellAdminModuleAssign(tenantId: string, moduleId: string): Promise<unknown> {
  const qs = new URLSearchParams({ tenantId, moduleId })
  const response = await fetch(`/api/admin/modules/assign?${qs}`, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
      ...getBrowserApiHeaders(),
    },
    credentials: 'include',
  })
  if (!response.ok) {
    const err = (await parseJson(response).catch(() => ({}))) as { message?: string }
    throw new Error(err.message || `Failed to remove module (${response.status})`)
  }
  return response.status === 204 ? undefined : parseJson(response)
}
