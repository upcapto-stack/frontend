/**
 * Backend API configuration for Shell proxy routes.
 * Flow: Browser → Shell (e.g. localhost:3000) → Shell API route → Backend.
 * Set NEXT_PUBLIC_API_BASE_URL in .env.local (dev) or deployment (prod).
 */

/**
 * Backend base URL for proxy requests. Env only (no hardcoded URL in source).
 * Use NEXT_PUBLIC_API_BASE_URL or NEXT_PUBLIC_DEFAULT_BACKEND_URL for fallback.
 */
export function getBackendApiBaseUrl(): string {
  return (
    process.env.NEXT_PUBLIC_API_BASE_URL?.trim() ||
    process.env.NEXT_PUBLIC_DEFAULT_BACKEND_URL?.trim() ||
    ''
  )
}

/** @deprecated Use getBackendApiBaseUrl(). */
export const DEFAULT_BACKEND_ALB_URL = getBackendApiBaseUrl()

/**
 * Backend /api base (e.g. .../api). Use for paths like /api/attendance/clock-in.
 */
export function getBackendApiUrl(): string {
  const base = getBackendApiBaseUrl()
  return base.endsWith('/api') ? base : `${base}/api`
}

/** @deprecated Use getBackendApiBaseUrl(). Kept for docs/compatibility. */
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL?.trim() || DEFAULT_BACKEND_ALB_URL
