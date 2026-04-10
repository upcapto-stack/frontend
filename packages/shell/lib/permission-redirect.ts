'use client'

/**
 * Shell “home” URL for MFE iframe referrers from effective permissions (+ JWT merge).
 * Platform super → Admin MFE `/super-admin` when `NEXT_PUBLIC_ADMIN_MFE_URL` / `NEXT_PUBLIC_ADMIN_URL`
 * or {@link getAdminUrl} resolves; otherwise same origin + `/tenant-admin` (matches shared referrer behavior).
 */

import {
  hydrateUserPermissionsFromBrowserStorage,
  type BrowserStoredUser,
} from '@etelios/shared/lib/shell-referrer-from-permissions'

function readStoredUserJson(): BrowserStoredUser | null {
  if (typeof window === 'undefined') return null
  const raw =
    localStorage.getItem('user_data') ||
    localStorage.getItem('user') ||
    sessionStorage.getItem('user') ||
    null
  if (!raw) return null
  try {
    return JSON.parse(raw) as BrowserStoredUser
  } catch {
    return null
  }
}
import {
  effectivePermissionSet,
  hasAnyPermission,
  hasWildcard,
  PLATFORM_SUPER_ADMIN_PERMISSION_CODES,
  TENANT_ADMIN_AREA_PERMISSION_CODES,
} from '@etelios/shared'
import { getShellUrl, getAdminUrl } from './microservice-urls'

function pickAdminMfeBase(override?: string): string | null {
  const candidates = [
    override,
    typeof process !== 'undefined' ? process.env.NEXT_PUBLIC_ADMIN_MFE_URL : undefined,
    typeof process !== 'undefined' ? process.env.NEXT_PUBLIC_ADMIN_URL : undefined,
    getAdminUrl(),
  ]
  for (const c of candidates) {
    const x = c?.replace(/\/+$/, '').trim()
    if (x && !x.includes('$(') && !x.includes('${')) {
      return x
    }
  }
  return null
}

export function resolveShellReferrerForUser(
  user: BrowserStoredUser | null,
  options?: { adminMfeBase?: string; shellBase?: string }
): { shellDashboardUrl: string } {
  const shellBase = (options?.shellBase ?? getShellUrl()).replace(/\/+$/, '')
  const u = hydrateUserPermissionsFromBrowserStorage(user)
  if (!u) {
    return { shellDashboardUrl: `${shellBase}/dashboard` }
  }
  const synth = u as { permissions?: string[] }

  if (hasAnyPermission(synth, [...PLATFORM_SUPER_ADMIN_PERMISSION_CODES])) {
    let clean = pickAdminMfeBase(options?.adminMfeBase)
    if (clean?.startsWith('/')) {
      let origin = ''
      if (typeof window !== 'undefined') {
        origin = window.location.origin
      } else {
        try {
          origin = new URL(shellBase.startsWith('http') ? shellBase : 'http://localhost').origin
        } catch {
          origin = ''
        }
      }
      clean = origin ? origin + clean : clean
    }
    if (clean) {
      return { shellDashboardUrl: `${clean}/super-admin` }
    }
    return { shellDashboardUrl: `${shellBase}/super-admin` }
  }

  if (
    hasWildcard(effectivePermissionSet(synth)) ||
    hasAnyPermission(synth, [...TENANT_ADMIN_AREA_PERMISSION_CODES])
  ) {
    return { shellDashboardUrl: `${shellBase}/tenant-admin` }
  }
  return { shellDashboardUrl: `${shellBase}/dashboard` }
}

/** Same as reading `user` from local/session storage then {@link resolveShellReferrerForUser} (Admin MFE via getAdminUrl when env unset). */
export function resolveShellReferrerForBrowserStorage(
  shellBase: string,
  options?: { adminMfeBase?: string }
): { shellDashboardUrl: string } {
  return resolveShellReferrerForUser(readStoredUserJson(), {
    shellBase,
    ...options,
  })
}

/** String URL for current browser user (stored user + JWT merge); use in MFE proxies and error fallbacks. */
export function getShellDashboardUrlForStoredUser(
  shellBase: string,
  options?: { adminMfeBase?: string }
): string {
  return resolveShellReferrerForBrowserStorage(shellBase, options).shellDashboardUrl
}
