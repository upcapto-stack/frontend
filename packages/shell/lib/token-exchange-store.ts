/**
 * In-memory store for one-time token exchange codes (POST /api/auth/exchange-code).
 * Route handlers must only export HTTP methods — helpers live here.
 */

const exchangeCodeStore = new Map<
  string,
  {
    token: string
    refreshToken?: string
    user?: unknown
    expiresAt: number
    used: boolean
  }
>()

if (typeof setInterval !== 'undefined') {
  setInterval(() => {
    const now = Date.now()
    for (const [code, data] of exchangeCodeStore.entries()) {
      if (data.expiresAt < now || data.used) {
        exchangeCodeStore.delete(code)
      }
    }
  }, 60000)
}

export function getExchangeCodeStore() {
  return exchangeCodeStore
}

/**
 * Store token with one-time exchange code (Shell → MFE handoff).
 */
export function storeTokenForExchange(
  token: string,
  refreshToken?: string,
  user?: unknown
): string {
  const code = `exc_${crypto.randomUUID()}`
  exchangeCodeStore.set(code, {
    token,
    refreshToken,
    user,
    expiresAt: Date.now() + 60000,
    used: false,
  })
  return code
}
