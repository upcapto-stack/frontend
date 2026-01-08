/**
 * Unified Auth Hook
 * Uses Zustand store as single source of truth
 * Replaces all direct localStorage reads
 */
'use client';
import { useAuthStore } from '../stores/authStore';
/**
 * Unified auth hook using Zustand store
 * This is the single source of truth for auth state
 *
 * @example
 * ```tsx
 * function MyComponent() {
 *   const { user, isAuthenticated, isReady } = useAuth()
 *
 *   if (!isReady) {
 *     return <div>Loading...</div>
 *   }
 *
 *   return <div>Welcome {user?.name}</div>
 * }
 * ```
 */
export function useAuth() {
    const store = useAuthStore();
    return {
        user: store.user,
        token: store.token,
        refreshToken: store.refreshToken,
        isAuthenticated: store.isAuthenticated,
        isReady: store.isReady, // NEW: Hydration status
        loading: store.loading,
        setUser: store.setUser,
        setAuth: store.setAuth,
        logout: store.logout,
    };
}
