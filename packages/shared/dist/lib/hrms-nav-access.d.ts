/**
 * HRMS / Shell JTS visibility by app role (from auth store `user.role`).
 * Tiers: employee < manager < hr < admin.
 */
export type NavTier = 'employee' | 'manager' | 'hr' | 'admin';
/**
 * Map free-text role from JWT/backend to a navigation tier.
 */
export declare function getNavTier(role: string | null | undefined): NavTier;
/** User can see items that require at most their tier (higher tiers see more). */
export declare function canSeeNavItem(userTier: NavTier, itemMinTier: NavTier): boolean;
