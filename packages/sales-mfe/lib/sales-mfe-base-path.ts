/**
 * Same-origin base path for Sales MFE (matches next.config.js getBasePath).
 */

export function getSalesAppBasePath(): string {
  if (typeof window !== 'undefined') {
    const w = window as Window & { __BASE_PATH__?: string }
    const runtime = typeof w.__BASE_PATH__ === 'string' ? w.__BASE_PATH__.trim().replace(/\/+$/, '') : ''
    if (runtime) return runtime
    try {
      if (window.location.pathname.startsWith('/sales')) return '/sales'
    } catch {
      /* ignore */
    }
  }
  const env = (typeof process !== 'undefined' && process.env?.NEXT_PUBLIC_BASE_PATH) || ''
  if (env) return env.replace(/\/+$/, '')
  try {
    const url = process.env.NEXT_PUBLIC_SALES_URL || ''
    if (url) {
      const pathname = new URL(url).pathname.replace(/\/$/, '')
      if (pathname) return pathname
    }
  } catch {
    /* ignore */
  }
  if (process.env.NODE_ENV === 'production') return '/sales'
  return ''
}

export function salesMfeApiUrl(path: string): string {
  const bp = getSalesAppBasePath()
  const p = path.startsWith('/') ? path : `/${path}`
  return bp ? `${bp}${p}` : p
}
