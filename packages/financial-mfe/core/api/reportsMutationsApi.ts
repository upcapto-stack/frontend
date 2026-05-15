import { fetchWithBrowserAuth } from '@etelios/shared/lib/fetch-with-browser-auth'
import { financialMfeApiUrl } from '@/lib/financial-mfe-base-path'

const TIMEOUT_MS = 20_000

/** Mark a vendor return as resolved (analytics). Backend: POST …/return-pending/:returnId/resolve */
export async function resolveVendorReturnPending(returnId: string): Promise<void> {
  const url = financialMfeApiUrl(
    `/api/analytics/vendor/return-pending/${encodeURIComponent(returnId)}/resolve`
  )
  const res = await fetchWithBrowserAuth(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({}),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  })
  if (!res.ok) {
    const err = (await res.json().catch(() => ({}))) as { message?: string }
    throw new Error(err.message || `HTTP ${res.status}`)
  }
}

/** Complete a JTS task (closes vendor return when linked). Backend: POST /api/jts/tasks/:id/complete */
export async function completeJtsTask(taskId: string, notes?: string): Promise<void> {
  const url = financialMfeApiUrl(`/api/jts/tasks/${encodeURIComponent(taskId)}/complete`)
  const res = await fetchWithBrowserAuth(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(notes ? { notes } : {}),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  })
  if (!res.ok) {
    const err = (await res.json().catch(() => ({}))) as { message?: string }
    throw new Error(err.message || `HTTP ${res.status}`)
  }
}

/** BFF task for lab training follow-up (same contract as dead-stock). */
export async function createLabTrainingJtsTask(body: {
  technicianEmployeeId: string
  storeId: string
  month: string
  technicianName?: string
}): Promise<unknown> {
  const url = financialMfeApiUrl('/api/v1/tasks')
  const res = await fetchWithBrowserAuth(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      type: 'lab-training-request',
      ...body,
      title: body.technicianName
        ? `Lab training — ${body.technicianName}`
        : 'Lab training — technician follow-up',
      description: `Raised from Reports Hub (technician breakage). Month ${body.month}, store ${body.storeId}.`,
    }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  })
  if (!res.ok) {
    const err = (await res.json().catch(() => ({}))) as { message?: string }
    throw new Error(err.message || `HTTP ${res.status}`)
  }
  return res.json().catch(() => ({}))
}
