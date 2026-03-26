/**
 * HRMS / Shell JTS visibility by app role (from auth store `user.role`).
 * Tiers: employee < manager < hr < admin.
 */

export type NavTier = 'employee' | 'manager' | 'hr' | 'admin'

const TIER_RANK: Record<NavTier, number> = {
  employee: 1,
  manager: 2,
  hr: 3,
  admin: 4,
}

/**
 * Map free-text role from JWT/backend to a navigation tier.
 */
export function getNavTier(role: string | null | undefined): NavTier {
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

/** User can see items that require at most their tier (higher tiers see more). */
export function canSeeNavItem(userTier: NavTier, itemMinTier: NavTier): boolean {
  return TIER_RANK[userTier] >= TIER_RANK[itemMinTier]
}
