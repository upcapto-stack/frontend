/**
 * Payroll cycle workflow — same-origin `/api/payroll-workflow/*` (Next BFF → gateway).
 * Backend is source of truth: use getPayrollCycle + allowedActions; send version on mutations.
 */
import type { ApiResponse } from '../api-utils'
import { safeFetch } from '../api-utils'
import { getAuthHeaders } from '../api-auth'
import { buildPayrollCycleRef } from '../payroll-cycle-ref'
import type { PayrollCycleSnapshot } from '../types/payroll-workflow'

export { buildPayrollCycleRef }

const WF = '/api/payroll-workflow'

function jsonHeaders(extra?: Record<string, string>): Record<string, string> {
  return {
    ...getAuthHeaders(),
    'Content-Type': 'application/json',
    ...extra,
  }
}

/** Optimistic concurrency: many gateways honor If-Match with cycle version. */
function mutationHeaders(version?: number | string | null, extra?: Record<string, string>): Record<string, string> {
  const h = jsonHeaders(extra)
  if (version !== undefined && version !== null && version !== '') {
    const v = String(version)
    h['If-Match'] = v.startsWith('"') ? v : `"${v}"`
  }
  return h
}

function withVersionBody(base: Record<string, unknown>, version?: number | string | null): string {
  const o = { ...base }
  if (version !== undefined && version !== null && version !== '') {
    o.version = version
  }
  return JSON.stringify(o)
}

/** GET /api/payroll-workflow/cycle/:cycleRef — authoritative cycle state */
export async function getPayrollCycle(
  cycleRef: string
): Promise<ApiResponse<PayrollCycleSnapshot>> {
  return safeFetch<PayrollCycleSnapshot>(
    `${WF}/cycle/${encodeURIComponent(cycleRef)}`,
    { method: 'GET', headers: getAuthHeaders() }
  )
}

/** POST /api/payroll-workflow/cycle/:cycleRef/unlock — SUPER_ADMIN / policy */
export async function unlockPayrollCycle(
  cycleRef: string,
  body?: Record<string, unknown>,
  version?: number | string | null
): Promise<ApiResponse<unknown>> {
  return safeFetch(`${WF}/cycle/${encodeURIComponent(cycleRef)}/unlock`, {
    method: 'POST',
    headers: mutationHeaders(version),
    body: withVersionBody(body ?? {}, version),
  })
}

/** GET /api/payroll-workflow/cycle/:cycleRef/audit-trail */
export async function getPayrollCycleAuditTrail(
  cycleRef: string
): Promise<ApiResponse<unknown>> {
  return safeFetch(`${WF}/cycle/${encodeURIComponent(cycleRef)}/audit-trail`, {
    method: 'GET',
    headers: getAuthHeaders(),
  })
}

/** POST /api/payroll-workflow/cycle/:cycleRef/freeze */
export async function freezePayrollCycle(
  cycleRef: string,
  version?: number | string | null
): Promise<ApiResponse<unknown>> {
  return safeFetch(`${WF}/cycle/${encodeURIComponent(cycleRef)}/freeze`, {
    method: 'POST',
    headers: mutationHeaders(version),
    body: withVersionBody({}, version),
  })
}

/** POST /api/payroll-workflow/cycle/:cycleRef/post */
export async function postPayrollCycleToFinance(
  cycleRef: string,
  body: { store_id: string; payment_method: string },
  version?: number | string | null
): Promise<ApiResponse<unknown>> {
  return safeFetch(`${WF}/cycle/${encodeURIComponent(cycleRef)}/post`, {
    method: 'POST',
    headers: mutationHeaders(version),
    body: withVersionBody(
      { store_id: body.store_id, payment_method: body.payment_method },
      version
    ),
  })
}

/** GET /api/payroll-workflow/cycle/:cycleRef/reconcile */
export async function getPayrollCycleReconcile(cycleRef: string): Promise<ApiResponse<unknown>> {
  return safeFetch(`${WF}/cycle/${encodeURIComponent(cycleRef)}/reconcile`, {
    method: 'GET',
    headers: getAuthHeaders(),
  })
}

/** POST .../hr-submit */
export async function submitPayrollCycleToHr(
  cycleRef: string,
  body?: Record<string, unknown>,
  version?: number | string | null
): Promise<ApiResponse<unknown>> {
  return safeFetch(`${WF}/cycle/${encodeURIComponent(cycleRef)}/hr-submit`, {
    method: 'POST',
    headers: mutationHeaders(version),
    body: withVersionBody(body ?? {}, version),
  })
}

/** POST .../finance-review */
export async function startFinanceReview(
  cycleRef: string,
  body?: Record<string, unknown>,
  version?: number | string | null
): Promise<ApiResponse<unknown>> {
  return safeFetch(`${WF}/cycle/${encodeURIComponent(cycleRef)}/finance-review`, {
    method: 'POST',
    headers: mutationHeaders(version),
    body: withVersionBody(body ?? {}, version),
  })
}

/** POST .../finance-decision — MFA may be required upstream */
export async function postFinanceDecision(
  cycleRef: string,
  body: { decision: string; comment?: string },
  version?: number | string | null
): Promise<ApiResponse<unknown>> {
  return safeFetch(`${WF}/cycle/${encodeURIComponent(cycleRef)}/finance-decision`, {
    method: 'POST',
    headers: mutationHeaders(version),
    body: withVersionBody(
      { decision: body.decision, ...(body.comment !== undefined ? { comment: body.comment } : {}) },
      version
    ),
  })
}

/** Gate helpers — BFF proxies must exist under /api/hr/gates/* and /api/payroll/validation */
export async function getEmployeeMasterGate(
  month: number,
  year: number
): Promise<ApiResponse<unknown>> {
  const q = new URLSearchParams({ month: String(month), year: String(year) })
  return safeFetch(`/api/hr/gates/employee-master?${q}`, {
    method: 'GET',
    headers: getAuthHeaders(),
  })
}

export async function getAttendanceLeaveGate(
  month: number,
  year: number
): Promise<ApiResponse<unknown>> {
  const q = new URLSearchParams({ month: String(month), year: String(year) })
  return safeFetch(`/api/hr/gates/attendance-leave?${q}`, {
    method: 'GET',
    headers: getAuthHeaders(),
  })
}

export async function getPayrollValidationGate(
  month: number,
  year: number
): Promise<ApiResponse<unknown>> {
  const q = new URLSearchParams({ month: String(month), year: String(year) })
  return safeFetch(`/api/payroll/validation?${q}`, {
    method: 'GET',
    headers: getAuthHeaders(),
  })
}

/** Whether all gate payloads report ok (flexible field names). */
export function gatesAllOk(
  employeeMaster: unknown,
  attendanceLeave: unknown,
  validation: unknown
): boolean {
  const ok = (p: unknown) => {
    if (p == null || typeof p !== 'object') return false
    const o = p as Record<string, unknown>
    const data = o.data && typeof o.data === 'object' ? (o.data as Record<string, unknown>) : o
    if (typeof data.ok === 'boolean') return data.ok
    if (typeof data.passed === 'boolean') return data.passed
    if (data.status === 'PASS' || data.status === 'OK') return true
    return false
  }
  return ok(employeeMaster) && ok(attendanceLeave) && ok(validation)
}

export function actionAllowed(
  allowed: PayrollCycleSnapshot['allowedActions'],
  action: string
): boolean {
  if (!allowed || !Array.isArray(allowed)) return false
  return allowed.some((a) => String(a).toLowerCase() === action.toLowerCase())
}

export type AllowedActionsMode = 'unknown' | 'empty' | 'list'

/** How the backend exposed `allowedActions` (unknown = list not sent — permissive UI with banner). */
export function allowedActionsMode(
  allowed: PayrollCycleSnapshot['allowedActions'] | undefined | null
): AllowedActionsMode {
  if (allowed === undefined || allowed === null) return 'unknown'
  if (Array.isArray(allowed) && allowed.length === 0) return 'empty'
  if (Array.isArray(allowed)) return 'list'
  return 'unknown'
}

/**
 * Whether to enable a workflow control.
 * - `empty` list → deny all (backend said “no actions”).
 * - `unknown` → allow (legacy gateway without allowedActions; rely on HTTP 403/412).
 * - `list` → strict match.
 */
export function canPerformAction(
  allowed: PayrollCycleSnapshot['allowedActions'],
  action: string
): boolean {
  const mode = allowedActionsMode(allowed)
  if (mode === 'empty') return false
  if (mode === 'unknown') return true
  return actionAllowed(allowed!, action)
}
