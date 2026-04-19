/**
 * Same-origin base path for Financial MFE (matches next.config.js getBasePath).
 * Ensures `/api/*` hits this app when using basePath e.g. `/financial`.
 */

export function getFinancialAppBasePath(): string {
  if (typeof window !== 'undefined') {
    const w = window as Window & { __BASE_PATH__?: string }
    const runtime = typeof w.__BASE_PATH__ === 'string' ? w.__BASE_PATH__.trim().replace(/\/+$/, '') : ''
    if (runtime) return runtime
    try {
      if (window.location.pathname.startsWith('/financial')) return '/financial'
    } catch {
      /* ignore */
    }
  }
  const env = (typeof process !== 'undefined' && process.env?.NEXT_PUBLIC_BASE_PATH) || ''
  if (env) return env.replace(/\/+$/, '')
  try {
    const url = process.env.NEXT_PUBLIC_FINANCIAL_URL || ''
    if (url) {
      const pathname = new URL(url).pathname.replace(/\/$/, '')
      if (pathname) return pathname
    }
  } catch {
    /* ignore */
  }
  if (process.env.NODE_ENV === 'production') return '/financial'
  return ''
}

/** Prefix a same-origin API path for fetch (e.g. `/api/financial/expenses`). */
export function financialMfeApiUrl(path: string): string {
  const bp = getFinancialAppBasePath()
  const p = path.startsWith('/') ? path : `/${path}`
  return bp ? `${bp}${p}` : p
}
