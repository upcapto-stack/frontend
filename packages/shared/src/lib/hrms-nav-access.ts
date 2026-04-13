/**
 * HRMS / Shell navigation tier hints.
 * Tier is permission-driven for user objects (effective permission codes from backend/JWT).
 * Legacy {@link getNavTierFromRole} remains for callers that map free-text role strings explicitly.
 */

import {
  coalesceEffectivePermissionStrings,
  effectivePermissionSet,
  hasAnyPermission,
  hasWildcard,
} from './permissions'

export type NavTier = 'employee' | 'manager' | 'hr' | 'admin'

const TIER_RANK: Record<NavTier, number> = {
  employee: 1,
  manager: 2,
  hr: 3,
  admin: 4,
}

const NAV_ADMIN_HINT_CODES = [
  'route:/tenant-admin',
  'route:/admin',
  '*',
  '**',
  'ALL',
  'manage_permission_matrix',
  'view_admin_dashboard',
  'view_tenant_admin',
] as const

const NAV_HR_ROUTE_CODES = ['route:/sla/config', 'route:/tasks/founder-console'] as const
const NAV_MANAGER_ROUTE_CODES = [
  'route:/tasks/review-queue',
  'route:/tasks/approvals',
  'route:/tasks/analytics',
  'route:/workforce/workday',
  'route:/tasks/policy',
] as const

export type NavUserLike = { role?: string | null; permissions?: string[] | null } | null | undefined

function tierFromPermissionsOnly(user: NavUserLike): NavTier {
  if (!user) return 'employee'
  const set = effectivePermissionSet(user)
  if (hasWildcard(set)) return 'admin'
  if (hasAnyPermission(user, [...NAV_ADMIN_HINT_CODES])) return 'admin'
  if (hasAnyPermission(user, [...NAV_HR_ROUTE_CODES])) return 'hr'
  if (hasAnyPermission(user, [...NAV_MANAGER_ROUTE_CODES])) return 'manager'
  // JWT often has capability codes but not route:/tenant-admin — use role for header/sidebar tier.
  const fromRole = getNavTierFromRole(user.role)
  if (fromRole !== 'employee') return fromRole
  return 'employee'
}

/**
 * Map free-text role to a navigation tier (legacy helper; prefer permission-driven UI).
 */
export function getNavTierFromRole(role: string | null | undefined): NavTier {
  const r = (role || '').toLowerCase().trim()
  if (!r) return 'employee'

  if ((r.includes('super') && r.includes('admin')) || r === 'superadmin' || r === 'super_admin') {
    return 'admin'
  }
  if (r.includes('founder')) return 'admin'
  if (r.includes('admin') || r.includes('tenant_admin') || r.includes('tenant admin')) {
    return 'admin'
  }
  if (r.includes('hr') && !r.includes('admin')) return 'hr'
  if (
    r.includes('manager') ||
    r.includes('lead') ||
    r.includes('dept') ||
    r.includes('department') ||
    r.includes('head') ||
    r.includes('reviewer')
  ) {
    return 'manager'
  }
  if (r === 'employee' || r === 'staff' || r.includes('associate')) {
    return 'employee'
  }
  return 'employee'
}

/**
 * Navigation tier from a user object (permissions only) or `'employee'` for non-object inputs.
 * String arguments do not elevate via role mapping — use {@link getNavTierFromRole} if needed.
 */
export function getNavTier(roleOrUser: string | null | undefined | NavUserLike): NavTier {
  if (roleOrUser != null && typeof roleOrUser === 'object' && !Array.isArray(roleOrUser)) {
    return tierFromPermissionsOnly(roleOrUser as NavUserLike)
  }
  return 'employee'
}

/**
 * Resolves nav tier from a session/API user: coerces structured permissions to strings **and**
 * passes `role` so admins/managers still resolve when JWT lacks `route:/tenant-admin` style hints.
 *
 * Prefer this over `getNavTier({ permissions: coalesceEffectivePermissionStrings(user) })` (role was dropped).
 */
export function getNavTierForUser(
  user: { role?: string | null; permissions?: unknown } | null | undefined
): NavTier {
  if (!user) return 'employee'
  return getNavTier({
    role: user.role ?? null,
    permissions: coalesceEffectivePermissionStrings(user),
  })
}

/** User can see items that require at most their tier (higher tiers see more). */
export function canSeeNavItem(userTier: NavTier, itemMinTier: NavTier): boolean {
  return TIER_RANK[userTier] >= TIER_RANK[itemMinTier]
}
