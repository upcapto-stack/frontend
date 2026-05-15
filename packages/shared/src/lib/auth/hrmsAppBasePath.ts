/**
 * Same-origin base path for HRMS MFE: `/api/*`, `/api/auth/refresh`, etc.
 * Must match NavigationContextHandler `window.__BASE_PATH__` and refresh flows.
 */

export function getHrmsAppBasePath(): string {
  if (typeof window !== 'undefined') {
    const w = window as Window & { __BASE_PATH__?: string }
    const runtime = typeof w.__BASE_PATH__ === 'string' ? w.__BASE_PATH__.trim().replace(/\/+$/, '') : ''
    if (runtime) return runtime
    try {
      const p = window.location.pathname
      if (p.startsWith('/hrms')) return '/hrms'
    } catch {
      /* ignore */
    }
  }
  const env = (typeof process !== 'undefined' && process.env?.NEXT_PUBLIC_BASE_PATH) || ''
  return env.replace(/\/+$/, '')
}
