/**
 * Maps payroll / gateway API failures to operator-facing copy and follow-up actions.
 */
import type { ApiResponse } from './api-utils'

export interface PayrollWorkflowErrorInterpretation {
  /** User-visible message (no raw stack traces). */
  message: string
  /** Auto-refresh cycle state (e.g. after 409 conflict). */
  shouldRefreshCycle: boolean
  /** Step-up authentication may be required. */
  isMfaRequired: boolean
  /** Cycle is immutable / locked. */
  isCycleLocked: boolean
  /** Optimistic concurrency — user should reload and retry. */
  isStaleVersion: boolean
  /** Same user cannot approve (4-eyes). */
  isSameUserApproval: boolean
  /** Another run is in progress. */
  isConcurrentRun: boolean
}

function norm(s: string | null | undefined): string {
  return String(s ?? '')
    .toUpperCase()
    .replace(/[^A-Z0-9_]/g, '_')
}

/**
 * Interpret a failed `safeFetch` / workflow `ApiResponse`.
 */
export function interpretPayrollWorkflowFailure(
  res: ApiResponse<unknown>
): PayrollWorkflowErrorInterpretation {
  const code = norm(res.errorCode ?? undefined)
  const http = res.httpStatus ?? 0
  const err = norm(res.error ?? undefined)
  const msg = norm(res.message ?? undefined)
  const combined = `${code}_${err}_${msg}`

  const isStaleVersion =
    http === 409 ||
    code === 'STALE_VERSION' ||
    combined.includes('STALE') ||
    combined.includes('CONFLICT')
  const isMfaRequired =
    (http === 403 || http === 428) &&
    (code === 'MFA_REQUIRED' ||
      combined.includes('MFA') ||
      msg.includes('STEP_UP') ||
      combined.includes('PRECONDITION_REQUIRED'))
  const isCycleLocked =
    http === 423 ||
    code === 'CYCLE_LOCKED' ||
    combined.includes('LOCKED') ||
    combined.includes('IMMUTABLE')
  const isSameUserApproval =
    http === 403 &&
    (code === 'SAME_USER_FINANCE_APPROVAL' || combined.includes('SAME_USER') || combined.includes('4_EYES'))
  const isConcurrentRun =
    http === 409 && (code === 'CONCURRENT_RUN_IN_PROGRESS' || combined.includes('CONCURRENT_RUN'))

  let message =
    res.message ||
    res.error ||
    'This action could not be completed. Try again or contact support.'

  if (isStaleVersion) {
    message =
      'This payroll cycle was updated elsewhere. Refresh the page and try again (stale version / conflict).'
  } else if (isMfaRequired) {
    message =
      'Additional verification (MFA) is required. Complete step-up authentication, then retry this action.'
  } else if (isCycleLocked) {
    message =
      'This payroll cycle is locked or frozen. No further edits are allowed until policy allows (e.g. super-admin unlock).'
  } else if (isSameUserApproval) {
    message =
      'Finance approver must be a different person than the HR submitter (four-eyes control).'
  } else if (isConcurrentRun) {
    message = 'Another payroll run is already in progress for this cycle. Wait for it to finish or cancel it upstream.'
  } else if (http === 412) {
    message = 'Precondition failed — cycle state may have changed. Refresh and try again.'
  } else if (http === 401) {
    message = 'Your session is not valid for this action. Sign in again.'
  }

  return {
    message,
    shouldRefreshCycle: isStaleVersion || http === 409 || http === 412,
    isMfaRequired,
    isCycleLocked,
    isStaleVersion,
    isSameUserApproval,
    isConcurrentRun,
  }
}

/** Axios-style error from `apiClient` (run start). */
export function interpretPayrollRunAxiosError(e: unknown): PayrollWorkflowErrorInterpretation {
  const ax = e as {
    response?: { status?: number; data?: { message?: string; code?: string; error?: string } }
    message?: string
  }
  const http = ax.response?.status ?? 0
  const body = ax.response?.data
  const synthetic: ApiResponse<unknown> = {
    success: false,
    data: null,
    error: body?.error ?? null,
    message: body?.message ?? ax.message ?? null,
    httpStatus: http,
    errorCode: typeof body?.code === 'string' ? body.code : null,
  }
  return interpretPayrollWorkflowFailure(synthetic)
}
