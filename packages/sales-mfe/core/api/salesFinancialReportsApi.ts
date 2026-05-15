import { fetchWithBrowserAuth } from '@etelios/shared/lib/fetch-with-browser-auth'
import { salesMfeApiUrl } from '@/lib/sales-mfe-base-path'
import type { PLData } from '@/core/api/reportsTypes'
import {
  devRouteMissingMockEnabled,
  mockPlData,
  upstreamBodyLooksLikeRouteNotFound,
} from '@/lib/reports-route-missing-dev-mocks'

const TIMEOUT_MS = 15_000

function qs(params: Record<string, string | undefined>): string {
  const sp = new URLSearchParams()
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== '') sp.set(k, v)
  }
  const s = sp.toString()
  return s ? `?${s}` : ''
}

function throwFromFailedResponse(res: Response, raw: string): never {
  let message = `HTTP ${res.status}`
  try {
    const err = JSON.parse(raw) as { message?: string; code?: string }
    message = err.message || err.code || message
  } catch {
    if (raw?.trim()) message = `${message}: ${raw.trim().slice(0, 240)}`
  }
  throw new Error(message)
}

async function parseSuccessJsonBody<T>(res: Response): Promise<T> {
  const json = (await res.json()) as { success?: boolean; data?: T; message?: string }
  if (json.success === false) {
    throw new Error(json.message || 'Request failed')
  }
  if (json.data === undefined || json.data === null) {
    throw new Error(json.message || 'No data in response (expected { data: ... })')
  }
  return json.data as T
}

async function parseJsonOrRouteMissingDevMock<T>(
  res: Response,
  label: string,
  buildMock: () => T
): Promise<T> {
  if (!res.ok) {
    const raw = await res.text().catch(() => '')
    if (
      devRouteMissingMockEnabled() &&
      res.status === 404 &&
      upstreamBodyLooksLikeRouteNotFound(raw)
    ) {
      return buildMock()
    }
    throwFromFailedResponse(res, raw)
  }
  return parseSuccessJsonBody<T>(res)
}

export async function fetchPLStatement(params: { month: string }): Promise<PLData> {
  const url = salesMfeApiUrl(`/api/financial/reports/pl${qs({ month: params.month })}`)
  const res = await fetchWithBrowserAuth(url, { signal: AbortSignal.timeout(TIMEOUT_MS) })
  return parseJsonOrRouteMissingDevMock(res, 'GET /api/financial/reports/pl', () => mockPlData(params.month))
}
