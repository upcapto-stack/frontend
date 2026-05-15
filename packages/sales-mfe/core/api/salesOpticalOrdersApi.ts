import { fetchWithBrowserAuth } from '@etelios/shared/lib/fetch-with-browser-auth'
import { salesMfeApiUrl } from '@/lib/sales-mfe-base-path'
import type {
  AddPaymentPayload,
  CreateOrderPayload,
  OpticalOrder,
  OpticalOrdersListResponse,
  UpdateStatusPayload,
} from '@/types/opticalOrder'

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

export type OpticalOrderListFilters = {
  page?: number
  limit?: number
  storeId?: string
  customerId?: string
  status?: string
  paymentStatus?: string
  dateFrom?: string
  dateTo?: string
}

export async function fetchOpticalOrdersList(
  filters: OpticalOrderListFilters
): Promise<OpticalOrdersListResponse> {
  const url = salesMfeApiUrl(`/api/sales/optical-orders${qs(filters)}`)
  const res = await fetchWithBrowserAuth(url, { signal: AbortSignal.timeout(TIMEOUT_MS) })
  await throwIfNotOk(res)
  const json = (await res.json()) as { success?: boolean; data?: OpticalOrdersListResponse }
  if (json.success === false || !json.data) {
    throw new Error((json as { message?: string }).message || 'Failed to load orders')
  }
  return json.data
}

export async function fetchOpticalOrder(id: string): Promise<OpticalOrder> {
  const url = salesMfeApiUrl(`/api/sales/optical-orders/${encodeURIComponent(id)}`)
  const res = await fetchWithBrowserAuth(url, { signal: AbortSignal.timeout(TIMEOUT_MS) })
  await throwIfNotOk(res)
  const json = (await res.json()) as { success?: boolean; data?: OpticalOrder }
  if (json.success === false || !json.data) {
    throw new Error((json as { message?: string }).message || 'Order not found')
  }
  const d = json.data as OpticalOrder & { _id?: string }
  const oid = d.id || d._id
  if (!oid) throw new Error('Order payload missing id')
  return { ...d, id: oid }
}

export async function fetchCustomerOpticalOrders(
  customerId: string,
  page = 1,
  limit = 20
): Promise<OpticalOrdersListResponse> {
  const url = salesMfeApiUrl(
    `/api/sales/optical-orders/customer/${encodeURIComponent(customerId)}${qs({ page, limit })}`
  )
  const res = await fetchWithBrowserAuth(url, { signal: AbortSignal.timeout(TIMEOUT_MS) })
  await throwIfNotOk(res)
  const json = (await res.json()) as { success?: boolean; data?: OpticalOrdersListResponse }
  if (json.success === false || !json.data) {
    throw new Error((json as { message?: string }).message || 'Failed to load customer orders')
  }
  return json.data
}

export async function postCreateOpticalOrder(payload: CreateOrderPayload): Promise<OpticalOrder> {
  const url = salesMfeApiUrl('/api/sales/optical-orders')
  const res = await fetchWithBrowserAuth(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  })
  await throwIfNotOk(res)
  const json = (await res.json()) as {
    success?: boolean
    data?: OpticalOrder & { _id?: string }
    message?: string
  }
  if (!json.data) throw new Error(json.message || 'Order creation failed')
  const d = json.data
  const oid = d.id || d._id
  if (!oid) throw new Error(json.message || 'Order creation failed: missing id')
  return { ...d, id: oid }
}

export async function patchOpticalOrderStatus(
  orderId: string,
  body: UpdateStatusPayload
): Promise<unknown> {
  const url = salesMfeApiUrl(`/api/sales/optical-orders/${encodeURIComponent(orderId)}/status`)
  const res = await fetchWithBrowserAuth(url, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  })
  await throwIfNotOk(res)
  return res.json()
}

export async function patchOpticalOrderPayment(
  orderId: string,
  body: AddPaymentPayload
): Promise<unknown> {
  const url = salesMfeApiUrl(`/api/sales/optical-orders/${encodeURIComponent(orderId)}/payment`)
  const res = await fetchWithBrowserAuth(url, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  })
  await throwIfNotOk(res)
  return res.json()
}

export async function patchOpticalOrderCancel(orderId: string, reason?: string): Promise<unknown> {
  const url = salesMfeApiUrl(`/api/sales/optical-orders/${encodeURIComponent(orderId)}/cancel`)
  const res = await fetchWithBrowserAuth(url, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ reason }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  })
  await throwIfNotOk(res)
  return res.json()
}
