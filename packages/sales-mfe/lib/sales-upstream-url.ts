/**
 * Resolve gateway base for server-side BFF proxy (same env contract as other MFes).
 */
export function getApiBaseUrl(): string {
  const apiBaseUrl =
    process.env.API_BASE_URL ||
    process.env.NEXT_PUBLIC_API_BASE_URL ||
    process.env.NEXT_PUBLIC_API_URL

  if (!apiBaseUrl || apiBaseUrl.trim() === '') {
    if (process.env.NODE_ENV === 'production') return ''
    return 'http://localhost:8000'
  }

  return apiBaseUrl.trim()
}

/** Base URL whose `/sales/*` path maps to sales-service (e.g. `https://host/api`). */
export function getBackendApiUrl(): string {
  const baseUrl = getApiBaseUrl()
  if (!baseUrl) return ''
  if (baseUrl.endsWith('/api') || baseUrl.endsWith('/api/')) {
    return baseUrl.replace(/\/+$/, '')
  }
  return `${baseUrl.replace(/\/+$/, '')}/api`
}

export function buildSalesUpstreamUrl(base: string, tail: string, search: string): string {
  const normalizedBase = base.replace(/\/+$/, '')
  const withApiSuffix =
    normalizedBase.endsWith('/api') || normalizedBase.endsWith('/api/')
      ? normalizedBase.replace(/\/+$/, '')
      : `${normalizedBase}/api`
  return `${withApiSuffix}/sales/${tail}${search}`
}
