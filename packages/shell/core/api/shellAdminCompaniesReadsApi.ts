import { getBrowserApiHeaders } from '@etelios/shared/lib/browser-api-headers'
import { mapTenantRowToCompany, type ShellAdminCompany } from '@/core/api/shellAdminCompaniesModel'

export async function fetchShellAdminCompaniesList(): Promise<ShellAdminCompany[]> {
  const response = await fetch('/api/admin/tenants', {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      ...getBrowserApiHeaders(),
    },
    credentials: 'include',
  })

  if (!response.ok) {
    throw new Error(`Failed to load companies: ${response.statusText}`)
  }

  const parsed = (await response.json()) as unknown
  let tenants: unknown[] = []
  if (Array.isArray(parsed)) {
    tenants = parsed
  } else if (parsed && typeof parsed === 'object' && Array.isArray((parsed as { data?: unknown }).data)) {
    tenants = (parsed as { data: unknown[] }).data
  }
  return tenants
    .filter((t): t is Record<string, unknown> => t !== null && typeof t === 'object')
    .map((t) => mapTenantRowToCompany(t))
}
