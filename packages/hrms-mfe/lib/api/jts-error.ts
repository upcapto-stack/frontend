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
  if (!text && !code) return null

  let details: unknown[] | undefined
  if (Array.isArray(raw.details)) {
    details = raw.details
  }

  return {
    code,
    message: text || code || 'Request failed',
    details,
  }
}

/**
 * User-facing error string. In production, still avoids leaking stack traces;
 * uses API `message` when present (contract: user-safe).
 */
export function formatJtsApiErrorMessage(status: number, raw: unknown, isProd: boolean): string {
  const parsed = parseJtsApiErrorBody(raw)
  if (isProd) {
    if (status === 401 || status === 403) {
      return parsed?.message && parsed.message.length < 200 ? parsed.message : 'Not authorized'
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
    if (parsed.details?.length) parts.push(`details=${JSON.stringify(parsed.details).slice(0, 500)}`)
    return parts.join(' — ')
  }
  return `HTTP ${status}`
}
