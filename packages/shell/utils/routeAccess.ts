/**
 * Shell route/menu access: effective permission codes only (`route:*`, wildcards).
 * No role→route map — backend must issue `route:/path` (or `*`) for navigation.
 */

import {
  canAccessTenantAdminArea,
  coalesceEffectivePermissionStrings,
  effectivePermissionSet,
  hasWildcard,
  userCanAccessRouteByPermissions,
} from '@etelios/shared'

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
