/**
 * Single source of truth for auth token storage keys (browser).
 * All API layers should read/write tokens through this module to avoid Shell/MFE drift.
 */

const ACCESS_KEYS = ['access_token', 'accessToken', 'token', 'auth_token', 'auth-token'] as const
const CANONICAL_ACCESS_KEY = 'access_token'

/** Exported for diagnostics / logging (same keys as getAccessToken scans) */
export const ACCESS_TOKEN_STORAGE_KEYS: readonly string[] = [...ACCESS_KEYS]

const REFRESH_KEYS = ['refresh_token', 'refreshToken'] as const
const CANONICAL_REFRESH_KEY = 'refresh_token'
const CANONICAL_USER_KEY = 'user_data'

function isMockToken(t: string): boolean {
  return t.includes('mock') || t.startsWith('mock-')
}

/** Minimum length heuristic for JWT-like access tokens */
function isPlausibleAccessToken(t: string): boolean {
  return t.length > 20 && !isMockToken(t)
}

function isPlausibleRefreshToken(t: string): boolean {
  return t.length > 10 && !isMockToken(t)
}

function hasRequiredAccessClaims(token: string): boolean {
  try {
    const parts = token.split('.')
    if (parts.length !== 3) return false
    const payloadPart = parts[1]
    const decoded = atob(payloadPart.replace(/-/g, '+').replace(/_/g, '/'))
    const payload = JSON.parse(decoded) as {
      sub?: string
      userId?: string
      id?: string
      email?: string
    }
    // Backend refresh/access tokens may include userId without email; profile/email lives in user_data.
    const hasUserId = Boolean(payload.sub || payload.userId || payload.id)
    return hasUserId
  } catch {
    return false
  }
}

export function getAccessToken(): string | null {
  if (typeof window === 'undefined') return null
  try {
    for (const key of ACCESS_KEYS) {
      const t = localStorage.getItem(key)
      if (t?.trim() && isPlausibleAccessToken(t.trim()) && hasRequiredAccessClaims(t.trim())) return t.trim()
    }
    for (const key of ACCESS_KEYS) {
      const t = sessionStorage.getItem(key)
      if (t?.trim() && isPlausibleAccessToken(t.trim()) && hasRequiredAccessClaims(t.trim())) return t.trim()
    }
  } catch {
    /* storage blocked */
  }
  return null
}

/**
 * Token to append on cross-origin Shell → MFE navigations when `getAccessToken()` is empty
 * because the JWT omits fields required by {@link hasRequiredAccessClaims} but is still a valid bearer.
 */
export function getAccessTokenForCrossOriginHandoff(): string | null {
  const strict = getAccessToken()
  if (strict) return strict
  if (typeof window === 'undefined') return null
  try {
    for (const key of ACCESS_KEYS) {
      for (const store of [localStorage.getItem(key), sessionStorage.getItem(key)]) {
        const t = store?.trim()
        if (!t || !isPlausibleAccessToken(t)) continue
        const parts = t.split('.')
        if (parts.length === 3 && parts.every((p) => p.length > 0)) return t
      }
    }
  } catch {
    /* storage blocked */
  }
  return null
}

export function setAccessToken(token: string): void {
  if (typeof window === 'undefined') return
  try {
    // Write one canonical key; keep read-side backward-compatible via ACCESS_KEYS scan.
    localStorage.setItem(CANONICAL_ACCESS_KEY, token)
    sessionStorage.setItem(CANONICAL_ACCESS_KEY, token)
    for (const key of ACCESS_KEYS) {
      if (key === CANONICAL_ACCESS_KEY) continue
      localStorage.removeItem(key)
      sessionStorage.removeItem(key)
    }
  } catch {
    /* ignore */
  }
}

export function getRefreshToken(): string | null {
  if (typeof window === 'undefined') return null
  try {
    for (const key of REFRESH_KEYS) {
      const t = localStorage.getItem(key)
      if (t?.trim() && isPlausibleRefreshToken(t.trim())) return t.trim()
    }
  } catch {
    /* ignore */
  }
  return null
}

export function setRefreshToken(token: string): void {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(CANONICAL_REFRESH_KEY, token)
    sessionStorage.setItem(CANONICAL_REFRESH_KEY, token)
    for (const key of REFRESH_KEYS) {
      if (key === CANONICAL_REFRESH_KEY) continue
      localStorage.removeItem(key)
      sessionStorage.removeItem(key)
    }
  } catch {
    /* ignore */
  }
}

export function readUserDataJson(): string | null {
  if (typeof window === 'undefined') return null
  try {
    return localStorage.getItem('user_data') || localStorage.getItem('userData')
  } catch {
    return null
  }
}

export function setUserDataJson(json: string): void {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(CANONICAL_USER_KEY, json)
    localStorage.removeItem('userData')
  } catch {
    /* ignore */
  }
}

/**
 * Clear all known auth token keys + session copies. Does NOT remove user_data by default
 * so tenant/profile can survive transient auth failures.
 */
export function clearTokenKeysOnly(): void {
  if (typeof window === 'undefined') return
  try {
    for (const key of ACCESS_KEYS) {
      localStorage.removeItem(key)
      sessionStorage.removeItem(key)
    }
    for (const key of REFRESH_KEYS) {
      localStorage.removeItem(key)
      sessionStorage.removeItem(key)
    }
  } catch {
    /* ignore */
  }
}

/**
 * Full session wipe: tokens + user_data. Use for explicit logout or invalid refresh token.
 */
export function clearTokens(): void {
  if (typeof window === 'undefined') return
  clearTokenKeysOnly()
  try {
    localStorage.removeItem('user_data')
    localStorage.removeItem('userData')
  } catch {
    /* ignore */
  }
}
