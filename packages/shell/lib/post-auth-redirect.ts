import { resolvePostLoginShellPath } from '@etelios/shared'
import type { BrowserStoredUser } from '@etelios/shared/lib/shell-referrer-from-permissions'
import { resolveShellReferrerForUser } from './permission-redirect'

/**
 * Minimal user shape for shell post-auth routing (permissions-first; `role` optional legacy).
 */
export type UserLike = { role?: string | null; permissions?: string[] | null }

export { resolvePostLoginShellPath }

/**
 * Default shell path when embedding MFEs need a “home” referrer (`/tenant-admin` vs `/dashboard`).
 * Delegates to shared: wildcard / platform super / tenant-admin area → `/tenant-admin`, else `/dashboard`.
 */
export function resolveModuleEmbedShellPath(user: UserLike | null | undefined): string {
  return resolvePostLoginShellPath(user)
}

export function parseUserLikeFromBrowserStorage(): UserLike | null {
  if (typeof window === 'undefined') return null
  try {
    const userStr = localStorage.getItem('user') || sessionStorage.getItem('user')
    if (!userStr) return null
    return JSON.parse(userStr) as UserLike
  } catch {
    return null
  }
}

/** Absolute shell URL for default MFE referrer (permission + JWT merge; Admin MFE from env / getAdminUrl). */
export function defaultShellEmbedReferrerUrl(shellOrigin: string, user: UserLike | null): string {
  return resolveShellReferrerForUser(user as BrowserStoredUser, { shellBase: shellOrigin })
    .shellDashboardUrl
}
