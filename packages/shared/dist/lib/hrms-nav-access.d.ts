/**
 * HRMS / Shell navigation tier hints.
 * Prefers effective permission codes from backend; falls back to role string for migration.
 */
export type NavTier = 'employee' | 'manager' | 'hr' | 'admin';
export type NavUserLike = {
    role?: string | null;
    permissions?: string[] | null;
} | null | undefined;
/**
 * Map free-text role from JWT/backend to a navigation tier (fallback when permissions are silent).
 */
export declare function getNavTierFromRole(role: string | null | undefined): NavTier;
/**
 * Navigation tier: permission codes first, then role heuristics (temporary migration).
 */
export declare function getNavTier(roleOrUser: string | null | undefined | NavUserLike): NavTier;
/** User can see items that require at most their tier (higher tiers see more). */
export declare function canSeeNavItem(userTier: NavTier, itemMinTier: NavTier): boolean;
