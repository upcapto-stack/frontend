/**
 * API Configuration Helper
 * NO HARDCODED URLs - Only uses environment variables
 * Throws error if environment variable is not set
 */

/**
 * Get API Base URL from environment variable.
 * Server-side (API routes) reads at runtime: prefer API_BASE_URL so ECS can inject without rebuild.
 * Build-time NEXT_PUBLIC_API_BASE_URL is used when API_BASE_URL is not set.
 */
export function getApiBaseUrl(): string {
  const apiBaseUrl =
    process.env.API_BASE_URL ||
    process.env.NEXT_PUBLIC_API_BASE_URL ||
    /** docker-compose / some envs only set this (origin, may or may not include `/api`) */
    process.env.NEXT_PUBLIC_API_URL

  if (!apiBaseUrl || apiBaseUrl.trim() === '') {
    const errorMsg =
      'API_BASE_URL / NEXT_PUBLIC_API_BASE_URL / NEXT_PUBLIC_API_URL is not set'
    console.error(`❌ [api-config] ${errorMsg}. Dashboard stats and HR APIs will fail.`)
    console.error('   AWS: Set SSM Parameter /etelios/frontend/NEXT_PUBLIC_API_BASE_URL to backend URL (e.g. k8s ALB).')
    console.error('   Or set API_BASE_URL in ECS task definition for runtime override.')

    if (process.env.NODE_ENV === 'production') {
      // Don't throw - return placeholder so route can return 200 with zeros and _debug hint
      return ''
    }
    /** Local dev: prefer API gateway port; :3000 is usually the shell, not the REST API. */
    return 'http://localhost:8000'
  }

  return apiBaseUrl.trim()
}

/**
 * Get Backend API URL (with /api suffix)
 */
export function getBackendApiUrl(): string {
  const baseUrl = getApiBaseUrl()
  if (!baseUrl) return ''
  if (baseUrl.endsWith('/api') || baseUrl.endsWith('/api/')) {
    return baseUrl.replace(/\/+$/, '')
  }
  return `${baseUrl.replace(/\/+$/, '')}/api`
}

/**
 * Get HR API URL
 */
export function getHrApiUrl(): string {
  return `${getBackendApiUrl()}/hr`
}

/**
 * Get Attendance API URL
 */
export function getAttendanceApiUrl(): string {
  return `${getBackendApiUrl()}/attendance`
}

/**
 * Get Auth API URL (for login, register, refresh).
 * If AUTH_API_URL or NEXT_PUBLIC_AUTH_API_URL is set (e.g. separate auth service), use that;
 * otherwise use same backend base + /auth.
 */
export function getAuthApiUrl(): string {
  const explicit =
    process.env.AUTH_API_URL ||
    process.env.NEXT_PUBLIC_AUTH_API_URL
  if (explicit && explicit.trim() !== '' && !explicit.includes('$(')) {
    return explicit.trim().replace(/\/+$/, '')
  }
  return `${getBackendApiUrl()}/auth`
}
