import { fetchWithBrowserAuth } from '@etelios/shared/lib/fetch-with-browser-auth'
import { financialMfeApiUrl } from '@/lib/financial-mfe-base-path'

export interface ReportStoreOption {
  id: string
  name: string
}

function normalizeStoreRow(raw: unknown): ReportStoreOption | null {
  if (!raw || typeof raw !== 'object') return null
  const o = raw as Record<string, unknown>
  const id = String(o.code ?? o.storeId ?? o.id ?? o._id ?? '').trim()
  if (!id) return null
  const name = String(o.name ?? o.storeName ?? o.title ?? o.code ?? id).trim() || id
  return { id, name }
}

export async function fetchReportStoresList(): Promise<ReportStoreOption[]> {
  const res = await fetchWithBrowserAuth(financialMfeApiUrl('/api/hr/stores?limit=200'), {
    signal: AbortSignal.timeout(15_000),
  })
  if (!res.ok) return []
  const json = (await res.json().catch(() => null)) as
    | { success?: boolean; data?: unknown }
    | unknown[]
    | Record<string, unknown>
    | null

  if (Array.isArray(json)) {
    return json.map(normalizeStoreRow).filter(Boolean) as ReportStoreOption[]
  }

  if (json && typeof json === 'object' && 'data' in json) {
    const data = (json as { data: unknown }).data
    if (Array.isArray(data)) {
      return data.map(normalizeStoreRow).filter(Boolean) as ReportStoreOption[]
    }
    if (data && typeof data === 'object' && Array.isArray((data as { stores?: unknown }).stores)) {
      return ((data as { stores: unknown[] }).stores).map(normalizeStoreRow).filter(Boolean) as ReportStoreOption[]
    }
    if (data && typeof data === 'object' && Array.isArray((data as { items?: unknown }).items)) {
      return ((data as { items: unknown[] }).items).map(normalizeStoreRow).filter(Boolean) as ReportStoreOption[]
    }
  }

  return []
}
