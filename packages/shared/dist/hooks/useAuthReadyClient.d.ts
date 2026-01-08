/**
 * Client-Safe Auth Readiness Hook
 * Ensures useAuthReady is only called on client-side
 * Prevents SSG/SSR evaluation errors
 */
/**
 * Client-safe wrapper for useAuthReady
 * Only executes on client side, returns false on server
 */
export declare function useAuthReadyClient(): boolean;
