import { fetchWithBrowserAuth } from '@etelios/shared/lib/fetch-with-browser-auth'
import { financialMfeApiUrl } from '@/lib/financial-mfe-base-path'

const TIMEOUT_MS = 28_000

function qs(params: Record<string, string | number | undefined | null>): string {
  const sp = new URLSearchParams()
  for (const [k, v] of Object.entries(params)) {
    if (v === undefined || v === null || v === '') continue
    sp.set(k, String(v))
  }
  const s = sp.toString()
  return s ? `?${s}` : ''
}

async function throwIfNotOk(res: Response): Promise<void> {
  if (res.ok) return
  let msg = `HTTP ${res.status}`
  try {
    const j = (await res.json()) as { message?: string }
    msg = j.message || msg
  } catch {
    /* ignore */
  }
  throw new Error(msg)
}

export type FinancialRevenueRecord = {
  id: string
  source: string
  sourceRef: string
  orderNo?: string
  invoiceNo?: string
  storeId: string
  totalAmt: number
  paidAmt: number
  dueAmt: number
  gstAmt: number
  gstInvoice: boolean
  status: string
  createdAt: string
}

export type FinancialRevenueListData = {
  records: FinancialRevenueRecord[]
  total: number
  page: number
  limit: number
  summary?: {
    totalRevenue: number
    totalPaid: number
    totalDue: number
  }
}

export type FinancialRevenueSummaryRow = {
  id: string
  revenue: number
  orders: number
  gstAmt: number
  collected: number
  due: number
}

export type FinancialRevenueListFilters = {
  storeId?: string
  source?: string
  status?: string
  dateFrom?: string
  dateTo?: string
  page?: number
  limit?: number
}

export async function fetchFinancialRevenueList(
  filters: FinancialRevenueListFilters
): Promise<FinancialRevenueListData> {
  const url = financialMfeApiUrl(`/api/financial/revenue${qs(filters)}`)
  const res = await fetchWithBrowserAuth(url, { signal: AbortSignal.timeout(TIMEOUT_MS) })
  await throwIfNotOk(res)
  const json = (await res.json()) as { success?: boolean; data?: FinancialRevenueListData; message?: string }
  if (json.success === false || !json.data) {
    throw new Error(json.message || 'Failed to load revenue')
  }
  return json.data
}

export type FinancialRevenueSummaryFilters = {
  storeId?: string
  dateFrom?: string
  dateTo?: string
}

export async function fetchFinancialRevenueSummary(
  filters: FinancialRevenueSummaryFilters
): Promise<FinancialRevenueSummaryRow[]> {
  const url = financialMfeApiUrl(`/api/financial/revenue/summary${qs(filters)}`)
  const res = await fetchWithBrowserAuth(url, { signal: AbortSignal.timeout(TIMEOUT_MS) })
  await throwIfNotOk(res)
  const json = (await res.json()) as {
    success?: boolean
    data?: FinancialRevenueSummaryRow[]
    message?: string
  }
  if (json.success === false || !json.data) {
    throw new Error(json.message || 'Failed to load revenue summary')
  }
  return json.data
}
