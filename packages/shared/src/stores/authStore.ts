/**
 * Unified Auth Store
 * Centralized authentication state management using Zustand
 */

import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface User {
  id: string
  email: string
  name: string
  role: string
  permissions: string[]
  tenantId?: string
  avatar?: string
  lastLogin?: string
}

interface AuthState {
  user: User | null
  token: string | null
  refreshToken: string | null
  isAuthenticated: boolean
  loading: boolean
  isReady: boolean  // NEW: Indicates store hydration is complete
  setUser: (user: User) => void
  setToken: (token: string) => void
  setRefreshToken: (token: string) => void
  setAuth: (user: User, token: string, refreshToken: string) => void
  logout: () => void
  setLoading: (loading: boolean) => void
  waitForAuth: () => Promise<void>  // NEW: Wait for auth to be ready
  normalizeRole: (role: string | undefined) => string | null  // NEW: Normalize role for comparison
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => {
      // PERFORMANCE: Synchronous bootstrap from localStorage
      // This runs immediately on store creation (before React hydration)
      // Provides instant isReady=true when valid auth exists
      let initialIsReady = false
      let initialAuth: Partial<AuthState> = {}
      
      if (typeof window !== 'undefined') {
        try {
          const storedToken = localStorage.getItem('access_token')
          const storedRefreshToken = localStorage.getItem('refresh_token')
          const storedUser = localStorage.getItem('user_data')
          
          // Validate tokens are not mock
          const hasValidToken = storedToken && 
            !storedToken.includes('mock') && 
            !storedToken.startsWith('mock-') &&
            storedToken.length > 20
          
          const hasValidRefreshToken = storedRefreshToken && 
            !storedRefreshToken.includes('mock') && 
            !storedRefreshToken.startsWith('mock-')
          
          // If valid auth exists, bootstrap immediately
          if (hasValidToken && storedUser) {
            try {
              const user = JSON.parse(storedUser)
              // Validate user is not mock
              if (user && user.id && user.id !== '1' && user.email !== 'admin@etelios.com') {
                initialAuth = {
                  user,
                  token: storedToken,
                  refreshToken: hasValidRefreshToken ? storedRefreshToken : null,
                  isAuthenticated: true,
                }
                initialIsReady = true
              }
            } catch (e) {
              // Invalid JSON, ignore
            }
          }
        } catch (e) {
          // localStorage access failed, ignore
        }
      }
      
      return {
        user: initialAuth.user || null,
        token: initialAuth.token || null,
        refreshToken: initialAuth.refreshToken || null,
        isAuthenticated: initialAuth.isAuthenticated || false,
        loading: false,
        isReady: initialIsReady,  // ✅ Set immediately if valid auth exists
        
        setUser: (user) => set({ user, isAuthenticated: true }),
        
        setToken: (token) => {
          set({ token })
          // Also update localStorage for backward compatibility
          if (typeof window !== 'undefined') {
            localStorage.setItem('access_token', token)
          }
        },
        
        setRefreshToken: (refreshToken) => {
          // CRITICAL: Reject mock refresh tokens
          if (refreshToken && (refreshToken.includes('mock') || refreshToken.startsWith('mock-'))) {
            console.warn('⚠️ [authStore] Mock refresh token rejected:', refreshToken.substring(0, 30))
            return // Don't store mock tokens
          }
          set({ refreshToken })
          // Also update localStorage for backward compatibility
          if (typeof window !== 'undefined') {
            localStorage.setItem('refresh_token', refreshToken)
          }
        },
        
        setAuth: (user, token, refreshToken) => {
          // CRITICAL: Reject mock tokens
          if (token && (token.includes('mock') || token.startsWith('mock-'))) {
            console.warn('⚠️ [authStore] Mock access token rejected')
            return
          }
          if (refreshToken && (refreshToken.includes('mock') || refreshToken.startsWith('mock-'))) {
            console.warn('⚠️ [authStore] Mock refresh token rejected:', refreshToken.substring(0, 30))
            refreshToken = '' // Clear mock refresh token
          }
          set({ 
            user, 
            token, 
            refreshToken, 
            isAuthenticated: true,
            isReady: true  // CRITICAL FIX: Mark as ready immediately on login
          })
          // Also update localStorage for backward compatibility
          if (typeof window !== 'undefined') {
            localStorage.setItem('access_token', token)
            if (refreshToken) {
              localStorage.setItem('refresh_token', refreshToken)
            } else {
              localStorage.removeItem('refresh_token')
            }
            localStorage.setItem('user_data', JSON.stringify(user))
          }
        },
        
        logout: () => {
          set({ 
            user: null, 
            token: null, 
            refreshToken: null, 
            isAuthenticated: false 
          })
          // Also clear localStorage for backward compatibility
          if (typeof window !== 'undefined') {
            localStorage.removeItem('access_token')
            localStorage.removeItem('refresh_token')
            localStorage.removeItem('user_data')
          }
        },
        
        setLoading: (loading) => set({ loading }),
        
        // NEW: Wait for auth to be ready (hydration complete)
        waitForAuth: async () => {
          const state = get()
          if (state.isReady) return Promise.resolve()
          
          return new Promise<void>((resolve) => {
            const unsubscribe = useAuthStore.subscribe((state) => {
              if (state.isReady) {
                unsubscribe()
                resolve()
              }
            })
          })
        },
        
        // NEW: Normalize role for case-insensitive comparison
        normalizeRole: (role: string | undefined): string | null => {
          if (!role) return null
          return role.toLowerCase().replace(/[-_]/g, '')
        },
      }
    },
    {
      name: 'auth-storage',
      // Only persist user and tokens, not loading state
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        refreshToken: state.refreshToken,
        isAuthenticated: state.isAuthenticated,
      }),
      // CRITICAL FIX: Merge function prevents stale localStorage from overwriting fresh state
      merge: (persistedState: any, currentState: AuthState) => {
        // If current state has auth data (from fresh login), prefer it over persisted
        if (currentState.isAuthenticated && currentState.user && currentState.token) {
          console.log('✅ [authStore] Fresh login state detected, skipping rehydration')
          return currentState // Use fresh state, ignore persisted
        }
        // Otherwise, use persisted state (for page refresh)
        return { ...currentState, ...persistedState }
      },
      // PERFORMANCE OPTIMIZATION: Fast rehydration with synchronous bootstrap
      // This runs immediately on client-side, before React hydration
      // Zustand persist middleware runs synchronously for localStorage reads
      onRehydrateStorage: () => (state) => {
        if (state && typeof window !== 'undefined') {
          // Clean mock refresh token
          if (state.refreshToken && (state.refreshToken.includes('mock') || state.refreshToken.startsWith('mock-'))) {
            console.warn('⚠️ [authStore] Cleaning mock refresh token on rehydrate:', state.refreshToken.substring(0, 30))
            state.refreshToken = null
            localStorage.removeItem('refresh_token')
            localStorage.removeItem('refreshToken')
          }
          // Clean mock access token
          if (state.token && (state.token.includes('mock') || state.token.startsWith('mock-'))) {
            console.warn('⚠️ [authStore] Cleaning mock access token on rehydrate')
            state.token = null
            localStorage.removeItem('access_token')
            localStorage.removeItem('accessToken')
          }
          // Clean mock user data
          if (state.user && state.user.id === '1' && state.user.email === 'admin@etelios.com' && state.user.role === 'employee') {
            console.warn('⚠️ [authStore] Cleaning mock user data on rehydrate')
            state.user = null
            state.isAuthenticated = false
            localStorage.removeItem('user_data')
          }
          
          // PERFORMANCE: Mark ready immediately after rehydration
          // This is fallback if bootstrap didn't set it
          if (!state.isReady) {
            state.isReady = true
          }
          
          // Log for debugging
          if (state.isAuthenticated && state.user && state.token) {
            console.log('⚡ [authStore] Fast rehydration: Valid auth restored, isReady=true')
          }
        } else if (state) {
          // Server-side: mark as ready immediately
          state.isReady = true
        }
      },
    }
  )
)

// Helper hook for backward compatibility
// Note: Primary useAuth export is in hooks/useAuth.ts
export function useAuth() {
  const store = useAuthStore()
  return {
    user: store.user,
    token: store.token,
    refreshToken: store.refreshToken,
    isAuthenticated: store.isAuthenticated,
    isReady: store.isReady,
    loading: store.loading,
    setUser: store.setUser,
    setAuth: store.setAuth,
    logout: store.logout,
  }
}

