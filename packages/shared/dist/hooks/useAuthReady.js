/**
 * Auth Readiness Hook
 * Waits for auth state to be ready (hydrated from localStorage)
 * Prevents race conditions where APIs fire before auth is loaded
 */
'use client';
import { useEffect, useState } from 'react';
import { useAuthStore } from '../stores/authStore';
/**
 * Hook to wait for auth state to be ready (hydrated)
 * Prevents race conditions where APIs fire before auth is loaded
 *
 * @returns boolean - true when auth state is ready
 *
 * @example
 * ```tsx
 * function MyComponent() {
 *   const isAuthReady = useAuthReady()
 *
 *   if (!isAuthReady) {
 *     return <div>Loading...</div>
 *   }
 *
 *   // Safe to make API calls now
 *   return <div>Content</div>
 * }
 * ```
 */
export function useAuthReady() {
    // CRITICAL: Always call hooks in the same order (Rules of Hooks)
    // Must call useAuthStore first, then useState, then useEffect - always in same order
    const store = useAuthStore();
    const [isReady, setIsReady] = useState(() => store.isReady);
    useEffect(() => {
        // If already ready, update state and return early
        if (store.isReady) {
            setIsReady(true);
            return;
        }
        // Wait for hydration
        const unsubscribe = useAuthStore.subscribe((state) => {
            if (state.isReady) {
                setIsReady(true);
                unsubscribe();
            }
        });
        return unsubscribe;
    }, [store.isReady]);
    // Return the ready state (either from store or local state)
    return store.isReady || isReady;
}
