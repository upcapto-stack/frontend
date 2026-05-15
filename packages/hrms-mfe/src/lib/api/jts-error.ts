/**
 * Normalizes JTS / HRMS proxy error bodies until backend fully adopts
 * `{ success, code, message, details? }` everywhere.
 */

function isRecord(v: unknown): v is Record<string, unknown> {
  return v !== null && typeof v === 'object' && !Array.isArray(v)
}

export type ParsedJtsApiError = {
  code?: string
  message: string
  details?: unknown[]
  /** Backend may return missing permission codes (e.g. FORBIDDEN + required: [...]). */
  required?: unknown
}

/** Extract human-readable text from known backend shapes (message, error, string). */
export function parseJtsApiErrorBody(raw: unknown): ParsedJtsApiError | null {
  if (raw == null) return null
  if (typeof raw === 'string' && raw.trim()) {
    return { message: raw.trim() }
  }
  if (!isRecord(raw)) return null

  const code =
    typeof raw.code === 'string' && raw.code.trim()
      ? raw.code.trim()
      : typeof raw.errorCode === 'string' && raw.errorCode.trim()
        ? raw.errorCode.trim()
        : undefined

  const fromMessage = typeof raw.message === 'string' ? raw.message.trim() : ''
  const fromError = typeof raw.error === 'string' ? raw.error.trim() : ''
  const text = fromMessage || fromError

  let details: unknown[] | undefined
  if (Array.isArray(raw.details)) {
    details = raw.details
  }

  const required = raw.required ?? raw.requiredPermissions ?? raw.required_permissions

  if (!text && !code && required === undefined) return null

  return {
    code,
    message: text || code || 'Request failed',
    details,
    ...(required !== undefined ? { required } : {}),
  }
}

/**
 * User-facing error string. In production, still avoids leaking stack traces;
 * uses API `message` when present (contract: user-safe).
 */
export function formatJtsApiErrorMessage(status: number, raw: unknown, isProd: boolean): string {
  const parsed = parseJtsApiErrorBody(raw)
  const codeUpper = (parsed?.code || '').toUpperCase()
  if (codeUpper === 'JTS_FORCE_COMPLETE_FORBIDDEN') {
    return isProd
      ? 'You do not have permission to force-complete tasks. This action is limited to managers and administrators.'
      : `${parsed?.message || 'JTS_FORCE_COMPLETE_FORBIDDEN'} — Only privileged roles may force-complete.`
  }
  if (
    codeUpper === 'JTS_ACTOR_EMPLOYEE_NOT_RESOLVED' ||
    /ACTOR_EMPLOYEE_NOT_RESOLVED/i.test(parsed?.message || '')
  ) {
    return isProd
      ? 'Your account is not linked to an employee in the task system. Sign out and sign in again, or ask HR to sync your profile with tasks.'
      : `${parsed?.message || 'JTS_ACTOR_EMPLOYEE_NOT_RESOLVED'} — The logged-in user must exist in the JTS employee catalog (bind-from-jwt). Assignee IDs must be HR document _id values, not EMP-* codes.`
  }

  /** Mongo duplicate key on task code (unique index tenant_id + code) — server-side generator issue; retry often works. */
  const dupBlob = `${parsed?.message || ''} ${parsed?.code || ''}`
  if (/E11000/i.test(dupBlob) && (/tenant_id_1_code_1|tasks.*code|index:.*code/i.test(dupBlob) || /duplicate key/i.test(dupBlob))) {
    return isProd
      ? 'Could not create this task because the system generated a reference number that already exists. Try again in a few seconds. If it keeps happening, ask your administrator to check JTS task numbering (database duplicate on task code).'
      : `${parsed?.message || 'E11000'} — Backend must assign a new unique task code per tenant (fix sequence / retry with atomic counter).`
  }

  if (isProd) {
    if (status === 401 || status === 403) {
      let m = parsed?.message && parsed.message.length < 200 ? parsed.message : 'Not authorized'
      if (status === 403 && parsed?.required != null) {
        const r =
          typeof parsed.required === 'string'
            ? parsed.required
            : JSON.stringify(parsed.required).slice(0, 120)
        m = `${m} (required: ${r})`
      }
      if (status === 403 && /permission|forbidden|denied/i.test(parsed?.message || '')) {
        m = `${m} If your access was updated, sign out and sign in again.`
      }
      return m.length < 280 ? m : 'Not authorized'
    }
    if (status === 404) {
      return parsed?.message && parsed.message.length < 200 ? parsed.message : 'Not found'
    }
    if (status >= 500) {
      return 'Service temporarily unavailable'
    }
    if (parsed?.message && parsed.message.length < 400) {
      return parsed.code ? `${parsed.message} (${parsed.code})` : parsed.message
    }
    return 'Request failed'
  }

  if (parsed) {
    const parts = [parsed.message]
    if (parsed.code) parts.push(`code=${parsed.code}`)
    if (parsed.required != null) {
      const r =
        typeof parsed.required === 'string'
          ? parsed.required
          : JSON.stringify(parsed.required).slice(0, 400)
      parts.push(`required=${r}`)
    }
    if (parsed.details?.length) parts.push(`details=${JSON.stringify(parsed.details).slice(0, 500)}`)
    if (status === 403 && /permission|forbidden|denied/i.test(parsed.message)) {
      parts.push(
        '(If an admin changed your role or permissions, sign out and sign in again to refresh your token.)'
      )
    }
    return parts.join(' — ')
  }
  return `HTTP ${status}`
}
