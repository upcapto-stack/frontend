/**
 * Client-Safe Auth Readiness Hook
 * Ensures useAuthReady is only called on client-side
 * Prevents SSG/SSR evaluation errors
 */
'use client';
import { useAuthReady as useAuthReadyBase } from './useAuthReady';
/**
 * Client-safe wrapper for useAuthReady
 * Only executes on client side, returns false on server
 */
export function useAuthReadyClient() {
    // Check if we're on client side
    if (typeof window === 'undefined') {
        // Return false for SSR/SSG (auth not ready during build)
        return false;
    }
    // Client-side: use actual hook
    return useAuthReadyBase();
}
