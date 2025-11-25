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
  setUser: (user: User) => void
  setToken: (token: string) => void
  setRefreshToken: (token: string) => void
  setAuth: (user: User, token: string, refreshToken: string) => void
  logout: () => void
  setLoading: (loading: boolean) => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      refreshToken: null,
      isAuthenticated: false,
      loading: false,
      
      setUser: (user) => set({ user, isAuthenticated: true }),
      
      setToken: (token) => {
        set({ token })
        // Also update localStorage for backward compatibility
        if (typeof window !== 'undefined') {
          localStorage.setItem('access_token', token)
        }
      },
      
      setRefreshToken: (refreshToken) => {
        set({ refreshToken })
        // Also update localStorage for backward compatibility
        if (typeof window !== 'undefined') {
          localStorage.setItem('refresh_token', refreshToken)
        }
      },
      
      setAuth: (user, token, refreshToken) => {
        set({ 
          user, 
          token, 
          refreshToken, 
          isAuthenticated: true 
        })
        // Also update localStorage for backward compatibility
        if (typeof window !== 'undefined') {
          localStorage.setItem('access_token', token)
          localStorage.setItem('refresh_token', refreshToken)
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
    }),
    {
      name: 'auth-storage',
      // Only persist user and tokens, not loading state
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        refreshToken: state.refreshToken,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
)

// Helper hook for backward compatibility
export function useAuth() {
  const store = useAuthStore()
  return {
    user: store.user,
    isAuthenticated: store.isAuthenticated,
    loading: store.loading,
    setUser: store.setUser,
    setAuth: store.setAuth,
    logout: store.logout,
  }
}

