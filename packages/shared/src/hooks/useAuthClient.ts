/**
 * Client-Safe Auth Hook Wrapper
 * Ensures useAuth is only called on client-side
 * Prevents SSG/SSR evaluation errors
 */

'use client'

import { useAuth as useAuthBase, type AuthState } from './useAuth'

/**
 * Client-safe wrapper for useAuth
 * Only executes on client side, returns default values on server
 */
export function useAuthClient(): AuthState {
  // Check if we're on client side
  if (typeof window === 'undefined') {
    // Return default values for SSR/SSG
    return {
      user: null,
      token: null,
      refreshToken: null,
      isAuthenticated: false,
      isReady: false,
      loading: true,
      setUser: () => {},
      setAuth: () => {},
      logout: () => {},
    }
  }

  // Client-side: use actual hook
  return useAuthBase()
}

// Re-export the type
export type { AuthState } from './useAuth'

