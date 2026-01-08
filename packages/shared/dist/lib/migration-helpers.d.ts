/**
 * Migration Helpers
 * Utilities to help migrate from localStorage to Zustand store
 */
/**
 * Get auth token from store (replaces localStorage.getItem('access_token'))
 *
 * @example
 * // OLD
 * const token = localStorage.getItem('access_token')
 *
 * // NEW
 * const token = getAuthToken()
 */
export declare function getAuthToken(): string | null;
/**
 * Get user from store (replaces localStorage.getItem('user'))
 *
 * @example
 * // OLD
 * const user = JSON.parse(localStorage.getItem('user') || '{}')
 *
 * // NEW
 * const user = getUser()
 */
export declare function getUser(): import("..").User | null;
/**
 * Get refresh token from store (replaces localStorage.getItem('refresh_token'))
 */
export declare function getRefreshToken(): string | null;
/**
 * Check if user is authenticated (replaces localStorage checks)
 */
export declare function isAuthenticated(): boolean;
/**
 * Wait for auth to be ready (for use in non-React contexts)
 *
 * @example
 * // In API client or service
 * await waitForAuthReady()
 * const token = getAuthToken()
 */
export declare function waitForAuthReady(): Promise<void>;
