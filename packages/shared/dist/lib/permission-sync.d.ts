export declare function refreshEffectivePermissionsFromBackend(): Promise<boolean>;
/**
 * Merge JWT permissions into the user, then if still no effective list, fetch from backend.
 * Safe to call on app mount after login.
 */
export declare function ensureEffectivePermissionsLoaded(): Promise<boolean>;
