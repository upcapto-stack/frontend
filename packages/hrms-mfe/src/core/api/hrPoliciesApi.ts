import { apiClient } from '@etelios/shared'

export type LeavePoliciesQueryResult = {
  leaveTypesRaw: unknown[] | null
  /** Dev-only mirror of parsed payload for debugging (same as previous page state). */
  debugPayload: unknown | undefined
}

/** GET `/api/hr/policies/leave` — same URL and parsing as `app/hr/leave/policies/page.tsx`. */
export async function fetchLeavePolicies(): Promise<LeavePoliciesQueryResult> {
  const res = await apiClient.get('/api/hr/policies/leave')
  const body = (res as { data?: unknown }).data
  const data =
    body && typeof body === 'object' && (body as Record<string, unknown>).data != null
      ? (body as Record<string, unknown>).data
      : body

  let debugPayload: unknown | undefined
  if (process.env.NODE_ENV === 'development' && data !== undefined) {
    debugPayload = data
  }

  const raw = data as Record<string, unknown> | unknown[] | null | undefined
  let types: unknown[] | undefined
  if (Array.isArray(raw)) {
    types = raw
  } else if (raw && typeof raw === 'object') {
    types = (raw.leaveTypes ?? raw.leave_types) as unknown[] | undefined
  }

  return {
    leaveTypesRaw: Array.isArray(types) ? types : null,
    debugPayload,
  }
}
