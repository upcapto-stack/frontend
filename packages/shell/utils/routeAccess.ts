/**
 * Shell route/menu access: effective permission codes only (`route:*`, wildcards).
 * No role→route map — backend must issue `route:/path` (or `*`) for navigation.
 */

import {
  canAccessTenantAdminArea,
  coalesceEffectivePermissionStrings,
  effectivePermissionSet,
  hasWildcard,
  mergePermissionsFromJwtPayload,
  userCanAccessRouteByPermissions,
} from '@etelios/shared'
import { getAccessToken } from '@etelios/shared/lib/auth/tokenManager'

/**
 * When Zustand `user` is still null but a real access token exists (hydration race or async persist),
 * derive role + effective permissions from the JWT so shell nav is not empty. APIs still enforce ACL.
 */
export function resolveShellNavUser(
  storeUser: { role?: string | null; permissions?: unknown } | null | undefined
): { role?: string | null; permissions?: unknown } | null {
  if (storeUser) return storeUser
  if (typeof window === 'undefined') return null
  const token = getAccessToken()
  if (!token || token.length < 20 || token.includes('mock') || token.startsWith('mock-')) return null
  try {
    const parts = token.split('.')
    if (parts.length !== 3) return null
    const payload = JSON.parse(atob(parts[1].replace(/-/g, '+').replace(/_/g, '/'))) as Record<string, unknown>
    const rawRole = payload.role ?? payload.user_role ?? payload.userRole
    const roleStr = typeof rawRole === 'string' ? rawRole : ''
    return mergePermissionsFromJwtPayload({ role: roleStr, permissions: [] }, token)
  } catch {
    return null
  }
}

/** Always permission-driven; kept for older env checks / logging. */
export function isShellStrictPermissionRoutesEnabled(): boolean {
  return true
}

export function canAccessRouteForUser(
  user: { role?: string | null; permissions?: unknown } | null | undefined,
  path: string
): boolean {
  if (!user) return false
  const strings = coalesceEffectivePermissionStrings(user)
  const synth = { permissions: strings }
  if (hasWildcard(effectivePermissionSet(synth))) return true
  if (userCanAccessRouteByPermissions(synth, path)) return true
  // Tenant/org admins often have many capability codes but no route:/path rows; still show shell nav (APIs enforce ACL).
  if (
    canAccessTenantAdminArea({
      role: user.role,
      permissions: strings,
    })
  ) {
    return true
  }
  return false
}

/**
 * Filter menu trees by `path` or `href` (shell sidebars use `href` for MFE links).
 */
export function filterMenuItems<T extends { path?: string; href?: string; items?: T[] }>(
  items: T[],
  user: { role?: string | null; permissions?: unknown } | null | undefined
): T[] {
  if (!user) return []

  return items.filter((item) => {
    if (item.items && item.items.length > 0) {
      const filteredSubItems = filterMenuItems(item.items, user)
      if (filteredSubItems.length > 0) {
        item.items = filteredSubItems
        return true
      }
      const leaf = item.path ?? item.href
      if (leaf) {
        return canAccessRouteForUser(user, leaf)
      }
      return false
    }

    const leaf = item.path ?? item.href
    if (leaf) {
      return canAccessRouteForUser(user, leaf)
    }

    return true
  })
}
