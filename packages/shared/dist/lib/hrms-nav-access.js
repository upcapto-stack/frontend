/**
 * HRMS / Shell navigation tier hints.
 * Prefers effective permission codes from backend; falls back to role string for migration.
 */
import { effectivePermissionSet, hasAnyPermission, hasWildcard } from './permissions';
const TIER_RANK = {
    employee: 1,
    manager: 2,
    hr: 3,
    admin: 4,
};
const NAV_ADMIN_HINT_CODES = [
    'route:/tenant-admin',
    'route:/admin',
    '*',
    '**',
    'ALL',
    'manage_permission_matrix',
    'view_admin_dashboard',
    'view_tenant_admin',
];
function tierFromPermissions(user) {
    if (!user)
        return null;
    const set = effectivePermissionSet(user);
    if (hasWildcard(set))
        return 'admin';
    if (hasAnyPermission(user, [...NAV_ADMIN_HINT_CODES]))
        return 'admin';
    return null;
}
/**
 * Map free-text role from JWT/backend to a navigation tier (fallback when permissions are silent).
 */
export function getNavTierFromRole(role) {
    const r = (role || '').toLowerCase().trim();
    if (!r)
        return 'employee';
    if ((r.includes('super') && r.includes('admin')) || r === 'superadmin' || r === 'super_admin') {
        return 'admin';
    }
    if (r.includes('founder'))
        return 'admin';
    if (r.includes('admin') || r.includes('tenant_admin') || r.includes('tenant admin')) {
        return 'admin';
    }
    if (r.includes('hr') && !r.includes('admin'))
        return 'hr';
    if (r.includes('manager') ||
        r.includes('lead') ||
        r.includes('dept') ||
        r.includes('department') ||
        r.includes('head') ||
        r.includes('reviewer')) {
        return 'manager';
    }
    if (r === 'employee' || r === 'staff' || r.includes('associate')) {
        return 'employee';
    }
    return 'employee';
}
/**
 * Navigation tier: permission codes first, then role heuristics (temporary migration).
 */
export function getNavTier(roleOrUser) {
    if (roleOrUser != null && typeof roleOrUser === 'object') {
        const fromPerm = tierFromPermissions(roleOrUser);
        if (fromPerm)
            return fromPerm;
        return getNavTierFromRole(roleOrUser.role ?? null);
    }
    return getNavTierFromRole(roleOrUser);
}
/** User can see items that require at most their tier (higher tiers see more). */
export function canSeeNavItem(userTier, itemMinTier) {
    return TIER_RANK[userTier] >= TIER_RANK[itemMinTier];
}
