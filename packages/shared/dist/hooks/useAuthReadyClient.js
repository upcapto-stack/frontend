/**
 * Client-Safe Auth Readiness Hook
 * Wrapper for useAuthReady - MUST call the same hooks every render (Rules of Hooks).
 * Never conditionally call useAuthReadyBase - that causes "Rendered fewer hooks than expected".
 */
'use client';
import { useAuthReady as useAuthReadyBase } from './useAuthReady';
/**
 * Client-safe wrapper for useAuthReady.
 * Always calls useAuthReadyBase so hook count is consistent (SSR + client).
 */
export function useAuthReadyClient() {
    const ready = useAuthReadyBase();
    if (typeof window === 'undefined')
        return false;
    return ready;
}
