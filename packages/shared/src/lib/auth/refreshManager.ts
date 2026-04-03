/**
 * Single-flight refresh: one /api/auth/refresh at a time; concurrent callers await the same promise.
 * Controlled logout: only treat refresh 400/401 as invalid session.
 */

import {
  getRefreshToken,
  setAccessToken,
  setRefreshToken as persistRefreshToken,
} from './tokenManager'
import { getHrmsAppBasePath } from './hrmsAppBasePath'
import { useAuthStore } from '../../stores/authStore'

const DEBUG_AUTH =
  typeof process !== 'undefined' &&
  process.env.NODE_ENV === 'development' &&
  process.env.NEXT_PUBLIC_DEBUG_AUTH === 'true'

function authLog(message: string, extra?: unknown): void {
  if (DEBUG_AUTH) {
    // eslint-disable-next-line no-console
    console.debug(`[auth] ${message}`, extra ?? '')
  }
}

export type RefreshFailureReason =
  | 'no_refresh_token'
  | 'network'
  | 'invalid_refresh'
  | 'malformed_response'
  | 'http_error'

export type RefreshResult =
  | { ok: true; accessToken: string; refreshToken?: string | null }
  | { ok: false; reason: RefreshFailureReason; status?: number }

/** Extract access token from multiple backend shapes; fail only if all missing. */
export function extractAccessTokenFromRefreshPayload(data: unknown): string | null {
  if (data == null || typeof data !== 'object') return null
  const d = data as Record<string, unknown>
  const nested = d.data
  const nestedObj = nested && typeof nested === 'object' ? (nested as Record<string, unknown>) : null
  const deep = nestedObj?.data
  const deepObj = deep && typeof deep === 'object' ? (deep as Record<string, unknown>) : null

  const candidates: unknown[] = [
    d.accessToken,
    d.access_token,
    d.token,
    nestedObj?.accessToken,
    nestedObj?.access_token,
    deepObj?.accessToken,
    deepObj?.access_token,
  ]

  for (const c of candidates) {
    if (typeof c === 'string' && c.length > 20 && !c.includes('mock') && !c.startsWith('mock-')) {
      return c
    }
  }
  return null
}

export function extractRefreshTokenFromRefreshPayload(data: unknown): string | null {
  if (data == null || typeof data !== 'object') return null
  const d = data as Record<string, unknown>
  const nested = d.data
  const nestedObj = nested && typeof nested === 'object' ? (nested as Record<string, unknown>) : null

  const candidates: unknown[] = [d.refreshToken, d.refresh_token, nestedObj?.refreshToken, nestedObj?.refresh_token]
  for (const c of candidates) {
    if (typeof c === 'string' && c.length > 10 && !c.includes('mock')) return c
  }
  return null
}

let refreshPromise: Promise<RefreshResult> | null = null

async function executeRefresh(): Promise<RefreshResult> {
  if (typeof window === 'undefined') {
    return { ok: false, reason: 'network' }
  }

  const store0 = useAuthStore.getState()
  if (!store0.isReady) {
    await store0.waitForAuth()
  }
  const store = useAuthStore.getState()
  const refreshTokenValue = store.refreshToken || getRefreshToken()

  if (!refreshTokenValue) {
    authLog('refresh skipped: no_refresh_token')
    return { ok: false, reason: 'no_refresh_token' }
  }

  authLog('refresh started')

  const apiBase = getHrmsAppBasePath()
  const refreshEndpoint = `${apiBase}/api/auth/refresh`

  let response: Response
  try {
    response = await fetch(refreshEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ refreshToken: refreshTokenValue, refresh_token: refreshTokenValue }),
      credentials: 'include',
      signal: typeof AbortSignal !== 'undefined' && 'timeout' in AbortSignal ? AbortSignal.timeout(20000) : undefined,
    })
  } catch (e) {
    authLog('refresh failed: network', e)
    return { ok: false, reason: 'network' }
  }

  if (response.status === 401 || response.status === 400) {
    // IMPORTANT (dev stability): not every 401 from refresh means "invalid refresh token".
    // During active development, backend/proxy/header mismatches can return 401 with
    // messages like "Access token required" or "Authorization header missing".
    // Those must NOT force logout.
    let payload: unknown = null
    try {
      payload = await response.json()
    } catch {
      // ignore parse errors and fallback to status-only behavior below
    }
    const p = (payload && typeof payload === 'object' ? payload : {}) as Record<string, unknown>
    const msg = String(p.message ?? p.error ?? p.hint ?? '').toLowerCase()
    const code = String(p.code ?? '').toLowerCase()

    const looksLikeInvalidRefresh =
      code.includes('invalid_refresh') ||
      code.includes('refresh_token_invalid') ||
      msg.includes('invalid refresh token') ||
      msg.includes('refresh token is invalid') ||
      msg.includes('refresh token expired') ||
      msg.includes('token is invalid or expired')

    if (looksLikeInvalidRefresh) {
      authLog('refresh failed: invalid_refresh', { status: response.status, code, msg })
      return { ok: false, reason: 'invalid_refresh', status: response.status }
    }

    authLog('refresh failed: http_error (non-terminal 4xx)', { status: response.status, code, msg })
    return { ok: false, reason: 'http_error', status: response.status }
  }

  if (!response.ok) {
    authLog('refresh failed: http_error', { status: response.status })
    return { ok: false, reason: 'http_error', status: response.status }
  }

  let data: unknown
  try {
    data = await response.json()
  } catch (e) {
    authLog('refresh failed: malformed_response (json)', e)
    return { ok: false, reason: 'malformed_response' }
  }

  const accessToken = extractAccessTokenFromRefreshPayload(data)
  if (!accessToken) {
    authLog('refresh failed: malformed_response (no access token in body)')
    return { ok: false, reason: 'malformed_response' }
  }

  const newRt = extractRefreshTokenFromRefreshPayload(data)

  setAccessToken(accessToken)
  if (newRt) {
    persistRefreshToken(newRt)
  }

  const storeAfter = useAuthStore.getState()
  if (typeof storeAfter.setToken === 'function') {
    storeAfter.setToken(accessToken)
  }
  if (newRt && typeof storeAfter.setRefreshToken === 'function') {
    storeAfter.setRefreshToken(newRt)
  }

  authLog('refresh success')
  return { ok: true, accessToken, refreshToken: newRt ?? null }
}

/**
 * Single-flight refresh. Concurrent callers share one in-flight request.
 */
export function refreshAccessTokenSingleFlight(): Promise<RefreshResult> {
  if (typeof window === 'undefined') {
    return Promise.resolve({ ok: false, reason: 'network' })
  }
  if (refreshPromise) {
    return refreshPromise
  }
  refreshPromise = executeRefresh().finally(() => {
    refreshPromise = null
  })
  return refreshPromise
}

export function logoutTriggered(reason: string): void {
  if (DEBUG_AUTH || process.env.NODE_ENV === 'development') {
    // eslint-disable-next-line no-console
    console.warn(`[auth] logout triggered: ${reason}`)
  }
}
