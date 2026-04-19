import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'

function asRecord(b: unknown): Record<string, unknown> {
  return typeof b === 'object' && b !== null && !Array.isArray(b) ? (b as Record<string, unknown>) : {}
}

/** Avoid `http://host/api` + `/api/hr/...` → double `/api`. */
function policiesLeaveFromApiBase(): string | null {
  const apiBase = getApiBaseUrl().replace(/\/+$/, '')
  if (!apiBase.startsWith('http')) return null
  return apiBase.endsWith('/api') ? `${apiBase}/hr/policies/leave` : `${apiBase}/api/hr/policies/leave`
}

/**
 * Ordered upstream attempts for creating a leave type.
 * hr-service often exposes GET …/policies/leave but not …/leave-policy/types (POST).
 */
export function leaveTypeCreateAttempts(body: unknown): { url: string; payload: unknown }[] {
  const HRMS = getHrApiUrl()
  const BACKEND = getBackendApiUrl()
  const hrPoliciesLeave = `${HRMS}/policies/leave`
  const backPoliciesLeave = `${BACKEND}/hr/policies/leave`
  const viaApi = policiesLeaveFromApiBase()

  const attempts: { url: string; payload: unknown }[] = [
    { url: `${BACKEND}/hr/policies/leave/types`, payload: body },
    { url: `${HRMS}/policies/leave/types`, payload: body },
    { url: `${BACKEND}/hr/policies/leave/leave-types`, payload: body },
  ]
  if (viaApi) {
    attempts.push({ url: `${viaApi}/types`, payload: body })
  }

  for (const base of [hrPoliciesLeave, backPoliciesLeave]) {
    if (!base.startsWith('http')) continue
    attempts.push({ url: base, payload: body })
    attempts.push({ url: base, payload: { leaveType: body } })
    attempts.push({ url: base, payload: { leave_type: body } })
  }

  if (BACKEND.startsWith('http')) {
    attempts.push({ url: `${BACKEND}/hr/leave-policy`, payload: body })
    attempts.push({ url: `${BACKEND}/hr/leave-policy`, payload: { leaveType: body } })
  }

  return attempts.filter((a) => a.url.startsWith('http'))
}

export function leaveTypeUpdateAttempts(id: string, body: unknown): { url: string; payload: unknown }[] {
  const enc = encodeURIComponent(id)
  const HRMS = getHrApiUrl()
  const BACKEND = getBackendApiUrl()
  const hrPoliciesLeave = `${HRMS}/policies/leave`
  const backPoliciesLeave = `${BACKEND}/hr/policies/leave`
  const viaApi = policiesLeaveFromApiBase()

  const attempts: { url: string; payload: unknown }[] = [
    { url: `${BACKEND}/hr/policies/leave/types/${enc}`, payload: body },
    { url: `${HRMS}/policies/leave/types/${enc}`, payload: body },
    { url: `${BACKEND}/hr/policies/leave/leave-types/${enc}`, payload: body },
  ]
  if (viaApi) {
    attempts.push({ url: `${viaApi}/types/${enc}`, payload: body })
  }

  const fields = asRecord(body)
  for (const base of [hrPoliciesLeave, backPoliciesLeave]) {
    if (!base.startsWith('http')) continue
    attempts.push({ url: base, payload: { id, ...fields } })
    attempts.push({ url: base, payload: { leaveType: { id, ...fields } } })
    attempts.push({ url: base, payload: { leave_type: { id, ...fields } } })
  }

  if (BACKEND.startsWith('http')) {
    attempts.push({ url: `${BACKEND}/hr/leave-policy`, payload: { id, ...fields } })
  }

  return attempts.filter((a) => a.url.startsWith('http'))
}
