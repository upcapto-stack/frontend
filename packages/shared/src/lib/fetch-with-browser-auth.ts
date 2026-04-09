/**
 * Browser fetch with credentials + Authorization + X-Tenant-Id (same-origin /api and cross-origin API URLs).
 * On the server, delegates to plain fetch with the same init (no auth headers).
 */
import { getBrowserApiHeaders } from './browser-api-headers'

export function fetchWithBrowserAuth(input: RequestInfo | URL, init: RequestInit = {}): Promise<Response> {
  if (typeof window === 'undefined') {
    return fetch(input, init)
  }

  const auth = getBrowserApiHeaders()
  const merged: Record<string, string> = { ...auth }
  const h = init.headers
  if (h instanceof Headers) {
    h.forEach((v, k) => {
      merged[k] = v
    })
  } else if (Array.isArray(h)) {
    for (const [k, v] of h) {
      merged[k] = v
    }
  } else if (h && typeof h === 'object') {
    Object.assign(merged, h as Record<string, string>)
  }

  if (init.body instanceof FormData) {
    delete merged['Content-Type']
  }

  return fetch(input, {
    ...init,
    credentials: init.credentials ?? 'include',
    headers: merged,
  })
}
