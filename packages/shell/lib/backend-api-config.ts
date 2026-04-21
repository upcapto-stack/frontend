/**
 * Backend API configuration for Shell proxy routes.
 * Flow: Browser → Shell (e.g. localhost:3000) → Shell API route → Backend.
 *
 * Prefer **server-only** vars in production (`BACKEND_API_BASE_URL` or `INTERNAL_API_BASE_URL`)
 * so the URL is controlled at deploy/runtime on ECS/ALB without relying only on `NEXT_PUBLIC_*`
 * build-time inlining. Fall back to `NEXT_PUBLIC_API_BASE_URL` for local/dev.
 */

/**
 * Backend base URL for proxy requests. Env only (no hardcoded URL in source).
 * Order: server runtime → public (dev/build).
 */
export function getBackendApiBaseUrl(): string {
  return (
    process.env.BACKEND_API_BASE_URL?.trim() ||
    process.env.INTERNAL_API_BASE_URL?.trim() ||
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
export const API_BASE_URL = getBackendApiBaseUrl()
