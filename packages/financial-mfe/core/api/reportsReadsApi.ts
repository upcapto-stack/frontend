import { fetchWithBrowserAuth } from '@etelios/shared/lib/fetch-with-browser-auth'
import { financialMfeApiUrl } from '@/lib/financial-mfe-base-path'
import {
  devRouteMissingMockEnabled,
  mockGstLiabilityData,
  mockPlData,
  mockTechnicianBreakageData,
  upstreamBodyLooksLikeRouteNotFound,
} from '@/lib/reports-route-missing-dev-mocks'
import type {
  AttendancePayrollData,
  AuditMismatchesData,
  CLStockData,
  DamageReportData,
  DeadStockData,
  GstLiabilityData,
  JTSProductivityData,
  LabBreakageValueData,
  LabDelayData,
  LabPendingData,
  LensPowerStockData,
  PLData,
  QCRejectionsData,
  TechnicianBreakageData,
  VendorReturnPendingData,
  VendorScorecardData,
} from './reportsTypes'

const TIMEOUT_MS = 15_000

function appendResponseUrl(message: string, res: Response): string {
  const u = res.url?.trim()
  if (!u || message.includes(u)) return message
  return `${message}\n${u}`
}

function throwFromFailedResponse(res: Response, raw: string): never {
  let message = `HTTP ${res.status}`
  try {
    const err = JSON.parse(raw) as { message?: string; code?: string }
    message = err.message || err.code || message
  } catch {
    if (raw?.trim()) message = `${message}: ${raw.trim().slice(0, 240)}`
  }
  throw new Error(appendResponseUrl(message, res))
}

async function parseSuccessJsonBody<T>(res: Response): Promise<T> {
  const json = (await res.json()) as { success?: boolean; data?: T; message?: string }
  if (json.success === false) {
    throw new Error(appendResponseUrl(json.message || 'Request failed', res))
  }
  if (json.data === undefined || json.data === null) {
    throw new Error(
      appendResponseUrl(
        json.message || 'No data in response (expected { data: ... } from gateway)',
        res
      )
    )
  }
  return json.data as T
}

async function parseJson<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const raw = await res.text().catch(() => '')
    throwFromFailedResponse(res, raw)
  }
  return parseSuccessJsonBody<T>(res)
}

/** Upstream 404 “route not found” → demo payload in non-production unless opted out. */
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
      if (
        process.env.NODE_ENV === 'development' &&
        process.env.NEXT_PUBLIC_FINANCIAL_REPORTS_DEV_MOCK_VERBOSE === 'true'
      ) {
        console.info(
          `[financial-reports] Demo data for ${label} (upstream 404). Silence: unset NEXT_PUBLIC_FINANCIAL_REPORTS_DEV_MOCK_VERBOSE; disable mocks: NEXT_PUBLIC_FINANCIAL_REPORTS_DEV_MOCK=false`
        )
      }
      return buildMock()
    }
    throwFromFailedResponse(res, raw)
  }
  return parseSuccessJsonBody<T>(res)
}

function qs(params: Record<string, string | undefined>): string {
  const sp = new URLSearchParams()
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== '') sp.set(k, v)
  }
  const s = sp.toString()
  return s ? `?${s}` : ''
}

export async function fetchLensPowerStock(params: {
  storeId: string
  brand?: string
  index?: string
}): Promise<LensPowerStockData> {
  const url = financialMfeApiUrl(
    `/api/analytics/inventory/lens-power-stock${qs({
      storeId: params.storeId,
      brand: params.brand,
      index: params.index,
    })}`
  )
  const res = await fetchWithBrowserAuth(url, { signal: AbortSignal.timeout(TIMEOUT_MS) })
  return parseJson<LensPowerStockData>(res)
}

export async function fetchCLStock(params: {
  storeId: string
  brand?: string
  modality?: string
}): Promise<CLStockData> {
  const url = financialMfeApiUrl(
    `/api/analytics/inventory/cl-stock${qs({
      storeId: params.storeId,
      brand: params.brand,
      modality: params.modality,
    })}`
  )
  const res = await fetchWithBrowserAuth(url, { signal: AbortSignal.timeout(TIMEOUT_MS) })
  return parseJson<CLStockData>(res)
}

export async function fetchDeadStock(params: { storeId: string }): Promise<DeadStockData> {
  const url = financialMfeApiUrl(`/api/analytics/inventory/dead-stock${qs({ storeId: params.storeId })}`)
  const res = await fetchWithBrowserAuth(url, { signal: AbortSignal.timeout(TIMEOUT_MS) })
  return parseJson<DeadStockData>(res)
}

export async function fetchAuditMismatches(params: {
  storeId: string
  month: string
}): Promise<AuditMismatchesData> {
  const url = financialMfeApiUrl(
    `/api/analytics/inventory/audit-mismatches${qs({ storeId: params.storeId, month: params.month })}`
  )
  const res = await fetchWithBrowserAuth(url, { signal: AbortSignal.timeout(TIMEOUT_MS) })
  return parseJson<AuditMismatchesData>(res)
}

export async function fetchDamageReport(params: {
  storeId: string
  dateFrom: string
  dateTo: string
}): Promise<DamageReportData> {
  const url = financialMfeApiUrl(
    `/api/analytics/inventory/damage${qs({
      storeId: params.storeId,
      dateFrom: params.dateFrom,
      dateTo: params.dateTo,
    })}`
  )
  const res = await fetchWithBrowserAuth(url, { signal: AbortSignal.timeout(TIMEOUT_MS) })
  return parseJson<DamageReportData>(res)
}

export async function fetchVendorScorecard(params: {
  dateFrom: string
  dateTo: string
}): Promise<VendorScorecardData> {
  const url = financialMfeApiUrl(
    `/api/analytics/vendor/scorecard${qs({ dateFrom: params.dateFrom, dateTo: params.dateTo })}`
  )
  const res = await fetchWithBrowserAuth(url, { signal: AbortSignal.timeout(TIMEOUT_MS) })
  return parseJson<VendorScorecardData>(res)
}

export async function fetchVendorReturnPending(params: { minDays?: string }): Promise<VendorReturnPendingData> {
  const url = financialMfeApiUrl(`/api/analytics/vendor/return-pending${qs({ minDays: params.minDays })}`)
  const res = await fetchWithBrowserAuth(url, { signal: AbortSignal.timeout(TIMEOUT_MS) })
  return parseJson<VendorReturnPendingData>(res)
}

export async function fetchLabPending(params: { storeId: string }): Promise<LabPendingData> {
  const url = financialMfeApiUrl(`/api/analytics/lab/pending${qs({ storeId: params.storeId })}`)
  const res = await fetchWithBrowserAuth(url, { signal: AbortSignal.timeout(TIMEOUT_MS) })
  return parseJson<LabPendingData>(res)
}

export async function fetchLabDelay(params: {
  storeId: string
  dateFrom: string
  dateTo: string
}): Promise<LabDelayData> {
  const url = financialMfeApiUrl(
    `/api/analytics/lab/delay${qs({
      storeId: params.storeId,
      dateFrom: params.dateFrom,
      dateTo: params.dateTo,
    })}`
  )
  const res = await fetchWithBrowserAuth(url, { signal: AbortSignal.timeout(TIMEOUT_MS) })
  return parseJson<LabDelayData>(res)
}

export async function fetchLabQCRejections(params: {
  storeId: string
  dateFrom: string
  dateTo: string
}): Promise<QCRejectionsData> {
  const url = financialMfeApiUrl(
    `/api/analytics/lab/qc-rejections${qs({
      storeId: params.storeId,
      dateFrom: params.dateFrom,
      dateTo: params.dateTo,
    })}`
  )
  const res = await fetchWithBrowserAuth(url, { signal: AbortSignal.timeout(TIMEOUT_MS) })
  return parseJson<QCRejectionsData>(res)
}

export async function fetchLabBreakageValue(params: {
  storeId: string
  dateFrom: string
  dateTo: string
}): Promise<LabBreakageValueData> {
  const url = financialMfeApiUrl(
    `/api/analytics/lab/breakage-value${qs({
      storeId: params.storeId,
      dateFrom: params.dateFrom,
      dateTo: params.dateTo,
    })}`
  )
  const res = await fetchWithBrowserAuth(url, { signal: AbortSignal.timeout(TIMEOUT_MS) })
  return parseJson<LabBreakageValueData>(res)
}

export async function fetchGstLiability(params: { month: string }): Promise<GstLiabilityData> {
  const url = financialMfeApiUrl(`/api/financial/reports/gst-liability${qs({ month: params.month })}`)
  const res = await fetchWithBrowserAuth(url, { signal: AbortSignal.timeout(TIMEOUT_MS) })
  return parseJsonOrRouteMissingDevMock(res, 'GET /api/financial/reports/gst-liability', () =>
    mockGstLiabilityData(params.month)
  )
}

export async function fetchPLStatement(params: { month: string }): Promise<PLData> {
  const url = financialMfeApiUrl(`/api/financial/reports/pl${qs({ month: params.month })}`)
  const res = await fetchWithBrowserAuth(url, { signal: AbortSignal.timeout(TIMEOUT_MS) })
  return parseJsonOrRouteMissingDevMock(res, 'GET /api/financial/reports/pl', () => mockPlData(params.month))
}

export async function fetchAttendancePayroll(params: {
  storeId: string
  month: string
}): Promise<AttendancePayrollData> {
  const url = financialMfeApiUrl(
    `/api/analytics/hr/attendance-payroll${qs({ storeId: params.storeId, month: params.month })}`
  )
  const res = await fetchWithBrowserAuth(url, { signal: AbortSignal.timeout(TIMEOUT_MS) })
  return parseJson<AttendancePayrollData>(res)
}

export async function fetchJTSProductivity(params: {
  storeId: string
  month: string
}): Promise<JTSProductivityData> {
  const url = financialMfeApiUrl(
    `/api/analytics/jts/productivity${qs({ storeId: params.storeId, month: params.month })}`
  )
  const res = await fetchWithBrowserAuth(url, { signal: AbortSignal.timeout(TIMEOUT_MS) })
  return parseJson<JTSProductivityData>(res)
}

export async function fetchTechnicianBreakage(params: {
  storeId: string
  month: string
}): Promise<TechnicianBreakageData> {
  const url = financialMfeApiUrl(
    `/api/analytics/lab/technician-breakage${qs({ storeId: params.storeId, month: params.month })}`
  )
  const res = await fetchWithBrowserAuth(url, { signal: AbortSignal.timeout(TIMEOUT_MS) })
  return parseJsonOrRouteMissingDevMock(
    res,
    'GET /api/analytics/lab/technician-breakage',
    () => mockTechnicianBreakageData(params.month, params.storeId)
  )
}

export async function createDeadStockJtsTask(body: {
  action: 'transfer' | 'vendor_return' | 'write_off'
  lensMasterId: string
  storeId: string
}): Promise<unknown> {
  const url = financialMfeApiUrl('/api/v1/tasks')
  const res = await fetchWithBrowserAuth(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      type: 'dead-stock-action',
      ...body,
    }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  })
  if (!res.ok) {
    const err = (await res.json().catch(() => ({}))) as { message?: string }
    throw new Error(err.message || `HTTP ${res.status}`)
  }
  return res.json().catch(() => ({}))
}

export async function createLabQcConcernTask(payload: { labName: string; note?: string }): Promise<unknown> {
  const url = financialMfeApiUrl('/api/v1/tasks')
  const res = await fetchWithBrowserAuth(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      type: 'lab-qc-concern',
      ...payload,
    }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  })
  if (!res.ok) {
    const err = (await res.json().catch(() => ({}))) as { message?: string }
    throw new Error(err.message || `HTTP ${res.status}`)
  }
  return res.json().catch(() => ({}))
}
