/**
 * Migration Helpers
 * Utilities to help migrate from localStorage to Zustand store
 */
import { useAuthStore } from '../stores/authStore';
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
export function getAuthToken() {
    if (typeof window === 'undefined')
        return null;
    const store = useAuthStore.getState();
    return store.token;
}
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
export function getUser() {
    if (typeof window === 'undefined')
        return null;
    const store = useAuthStore.getState();
    return store.user;
}
/**
 * Get refresh token from store (replaces localStorage.getItem('refresh_token'))
 */
export function getRefreshToken() {
    if (typeof window === 'undefined')
        return null;
    const store = useAuthStore.getState();
    return store.refreshToken;
}
/**
 * Check if user is authenticated (replaces localStorage checks)
 */
export function isAuthenticated() {
    if (typeof window === 'undefined')
        return false;
    const store = useAuthStore.getState();
    return store.isAuthenticated && store.isReady;
}
/**
 * Wait for auth to be ready (for use in non-React contexts)
 *
 * @example
 * // In API client or service
 * await waitForAuthReady()
 * const token = getAuthToken()
 */
export async function waitForAuthReady() {
    if (typeof window === 'undefined')
        return;
    const store = useAuthStore.getState();
    if (store.isReady)
        return;
    await store.waitForAuth();
}
