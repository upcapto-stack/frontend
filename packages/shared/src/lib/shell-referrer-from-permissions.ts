/**
 * Shell back-home / iframe referrer URLs from effective permission codes (aligned with post-login routing).
 */

import {
  hasAnyPermission,
  mergePermissionsFromJwtPayload,
  PLATFORM_SUPER_ADMIN_IDENTITY_CODES,
  resolvePostLoginShellPath,
} from './permissions'

export type BrowserStoredUser = { permissions?: unknown; role?: string | null }

function readAccessTokenFromBrowser(): string | null {
  if (typeof window === 'undefined') return null
  return (
    localStorage.getItem('access_token') ||
    localStorage.getItem('auth-token') ||
    localStorage.getItem('accessToken') ||
    sessionStorage.getItem('access_token') ||
    null
  )
}

function isResolvedAdminMfeUrl(raw: string | undefined): boolean {
  if (!raw?.trim()) return false
  if (raw.includes('$(') || raw.includes('${')) return false
  return true
}

export function hydrateUserPermissionsFromBrowserStorage(
  user: BrowserStoredUser | null
): { permissions?: string[]; role?: string | null } | null {
  if (!user) return null
  const token = readAccessTokenFromBrowser()
  const perms = Array.isArray(user.permissions) ? (user.permissions as string[]) : []
  return mergePermissionsFromJwtPayload({ ...user, permissions: perms }, token) as {
    permissions?: string[]
    role?: string | null
  }
}

export function resolveShellReferrerUrl(shellBase: string, userLike: BrowserStoredUser | null): string {
  const base = shellBase.replace(/\/+$/, '')
  const u = hydrateUserPermissionsFromBrowserStorage(userLike)
  if (!u) {
    return base + '/dashboard'
  }
  const adminMfe = process.env.NEXT_PUBLIC_ADMIN_MFE_URL
  if (isResolvedAdminMfeUrl(adminMfe) && hasAnyPermission(u, [...PLATFORM_SUPER_ADMIN_IDENTITY_CODES])) {
    const m = adminMfe!.replace(/\/+$/, '')
    return m + '/super-admin'
  }
  const path = resolvePostLoginShellPath(u)
  const suffix = path.startsWith('/') ? path : '/' + path
  return base + suffix
}

/**
 * First path segment for Shell routes that only bounce the browser to an external MFE.
 * Not valid "return to main dashboard" targets (would re-enter HRMS / other MFEs).
 */
const SHELL_CROSS_MFE_REDIRECT_FIRST_SEGMENTS = [
  'hr',
  'crm',
  'attendance',
  'leaves',
  'employees',
  'financial',
  'purchase',
  'inventory',
  'sales',
] as const

/**
 * True when pathname is Shell's same-origin redirect hop (e.g. `/hr`, `/hr/departments`).
 * Does not match `/hrms` (first segment `hrms`).
 */
export function isShellMfeRedirectGatewayPath(pathname: string): boolean {
  const trimmed = pathname.replace(/\/+$/, '') || '/'
  if (trimmed === '/') return false
  const first = trimmed.split('/').filter(Boolean)[0]
  if (!first) return false
  return (SHELL_CROSS_MFE_REDIRECT_FIRST_SEGMENTS as readonly string[]).includes(
    first as (typeof SHELL_CROSS_MFE_REDIRECT_FIRST_SEGMENTS)[number]
  )
}

export function resolveShellReferrerUrlFromBrowserStorage(shellBase: string): string {
  const base = shellBase.replace(/\/+$/, '')
  if (typeof window === 'undefined') {
    return `${base}/dashboard`
  }
  const raw =
    localStorage.getItem('user_data') ||
    localStorage.getItem('user') ||
    sessionStorage.getItem('user') ||
    null
  let userLike: BrowserStoredUser | null = null
  if (raw) {
    try {
      userLike = JSON.parse(raw) as BrowserStoredUser
    } catch {
      userLike = null
    }
  }
  return resolveShellReferrerUrl(shellBase, userLike)
}
