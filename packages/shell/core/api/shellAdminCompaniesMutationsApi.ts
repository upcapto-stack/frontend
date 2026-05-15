import { getBrowserApiHeaders } from '@etelios/shared/lib/browser-api-headers'

function stripUndefinedEntries(payload: Record<string, unknown>) {
  const out: Record<string, unknown> = {}
  for (const [key, value] of Object.entries(payload)) {
    if (value !== undefined) out[key] = value
  }
  return out
}

export async function createShellAdminTenant(payload: Record<string, unknown>): Promise<Record<string, unknown>> {
  const body = JSON.stringify(stripUndefinedEntries(payload))
  const response = await fetch('/api/admin/tenants', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...getBrowserApiHeaders(),
    },
    credentials: 'include',
    body,
  })

  if (!response.ok) {
    const errorData = (await response.json().catch(() => ({}))) as { message?: string }
    throw new Error(errorData.message || `Failed to create company: ${response.statusText}`)
  }

  const result = (await response.json()) as { data?: unknown }
  const created = result.data ?? result
  if (!created || typeof created !== 'object') {
    return {}
  }
  return created as Record<string, unknown>
}
