/**
 * HRMS / Shell navigation tier hints.
 * Tier is permission-driven for user objects (effective permission codes from backend/JWT).
 * Legacy {@link getNavTierFromRole} remains for callers that map free-text role strings explicitly.
 */
export type NavTier = 'employee' | 'manager' | 'hr' | 'admin';
export type NavUserLike = {
    role?: string | null;
    permissions?: string[] | null;
} | null | undefined;
/**
 * Map free-text role to a navigation tier (legacy helper; prefer permission-driven UI).
 */
export declare function getNavTierFromRole(role: string | null | undefined): NavTier;
/**
 * Navigation tier from a user object (permissions only) or `'employee'` for non-object inputs.
 * String arguments do not elevate via role mapping — use {@link getNavTierFromRole} if needed.
 */
export declare function getNavTier(roleOrUser: string | null | undefined | NavUserLike): NavTier;
/**
 * Resolves nav tier from a session/API user: coerces structured permissions to strings **and**
 * passes `role` so admins/managers still resolve when JWT lacks `route:/tenant-admin` style hints.
 *
 * Prefer this over `getNavTier({ permissions: coalesceEffectivePermissionStrings(user) })` (role was dropped).
 */
export declare function getNavTierForUser(user: {
    role?: string | null;
    permissions?: unknown;
} | null | undefined): NavTier;
/** User can see items that require at most their tier (higher tiers see more). */
export declare function canSeeNavItem(userTier: NavTier, itemMinTier: NavTier): boolean;
