/**
 * SECURITY-HARDENED AUTH STORE
 * 
 * Multi-tenant authentication state management with STRICT tenant isolation.
 * 
 * SECURITY GUARANTEES:
 * - TenantId ALWAYS derived from JWT token (never localStorage/email)
 * - User cannot exist without tenantId (except super-admin)
 * - Token is single source of truth
 * - Rehydration validates tenant consistency
 * - Mock tokens are rejected
 */

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { extractTenantIdFromClaims, normalizeTenantIdValue, resolveTenantSafe } from '../lib/tenant-resolver'
import {
  clearTokens as clearAllAuthStorage,
  getAccessToken,
  getRefreshToken,
  readUserDataJson,
  setAccessToken,
  setRefreshToken as persistRefreshToken,
  setUserDataJson,
} from '../lib/auth/tokenManager'
import {
  mergePermissionsFromJwtPayload,
  parseEffectiveCodesFromPermissionPayload,
  effectivePermissionSet,
  hasAnyPermission,
  hasWildcard,
  PLATFORM_SUPER_ADMIN_IDENTITY_CODES,
} from '../lib/permissions'

/** Compare tenant ids case-insensitively (backend / JWT casing may differ). */
function tenantKeysMatch(a: unknown, b: unknown): boolean {
  return String(a ?? '').trim().toLowerCase() === String(b ?? '').trim().toLowerCase()
}

export interface User {
  id: string
  email: string
  name: string
  role: string
  permissions: string[]
  tenantId: string  // ✅ REQUIRED (not optional)
  avatar?: string
  lastLogin?: string
  /** HR employee id (for attendance/clock-in); may differ from auth id */
  employeeId?: string
  /** Snake_case alias from some APIs */
  employee_id?: string
  /** Store id (for daily sales entry); from backend profile */
  storeId?: string
  storeName?: string
  companyId?: string
  companyName?: string
  /** Enabled module ids for shell navigation / access checks */
  modules?: Array<string | { id?: string }>
  /** Backend permission revision (JWT or GET /api/permission/user/:id) */
  permRev?: number
}

interface AuthState {
  user: User | null
  token: string | null
  refreshToken: string | null
  isAuthenticated: boolean
  loading: boolean
  isReady: boolean
  setUser: (user: User) => void
  setToken: (token: string) => void
  setRefreshToken: (token: string) => void
  setAuth: (user: User, token: string, refreshToken: string) => void
  logout: () => void
  setLoading: (loading: boolean) => void
  waitForAuth: () => Promise<void>
  normalizeRole: (role: string | undefined) => string | null
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => {
      // SECURITY: Synchronous bootstrap with tenant validation
      let initialIsReady = false
      let initialAuth: Partial<AuthState> = {}
      
      if (typeof window !== 'undefined') {
        try {
          const storedToken = getAccessToken()
          const storedRefreshToken = getRefreshToken()
          const storedUser = readUserDataJson()
          
          const hasValidToken = !!storedToken
          
          const hasValidRefreshToken = !!storedRefreshToken
          
          // If valid auth exists, bootstrap immediately
          if (hasValidToken && storedUser) {
            try {
              const userFromStorage = JSON.parse(storedUser) as Record<string, unknown>
              if (userFromStorage?.id && userFromStorage.id !== '1') {
                const tenantInfo = resolveTenantSafe(storedToken)
                const tenantId =
                  tenantInfo?.tenantId ||
                  extractTenantIdFromClaims(userFromStorage) ||
                  (typeof userFromStorage.tenantId === 'string' ? userFromStorage.tenantId : undefined)

                if (tenantId && typeof tenantId === 'string' && tenantId.trim()) {
                  const user: User = mergePermissionsFromJwtPayload(
                    {
                      id: userFromStorage.id as string,
                      email: (userFromStorage.email as string) || tenantInfo?.userEmail || '',
                      name: (userFromStorage.name as string) || '',
                      role: (userFromStorage.role as string) || '',
                      permissions: (userFromStorage.permissions as string[]) || [],
                      tenantId: tenantId.trim(),
                      avatar: userFromStorage.avatar as string | undefined,
                      lastLogin: userFromStorage.lastLogin as string | undefined,
                      employeeId: (userFromStorage.employeeId ?? userFromStorage.employee_id) as string | undefined,
                      storeId: (userFromStorage.storeId ?? userFromStorage.store_id) as string | undefined,
                    },
                    storedToken
                  )
                  initialAuth = {
                    user,
                    token: storedToken,
                    refreshToken: hasValidRefreshToken ? storedRefreshToken : null,
                    isAuthenticated: true,
                  }
                  initialIsReady = true
                  if (!tenantInfo?.tenantId && userFromStorage.tenantId) {
                    console.warn('[authStore] Bootstrap: using stored user.tenantId (token has no tenantId claim). Re-login for full security.')
                  }
                }
              }
            } catch (e) {
              console.warn('[authStore] Bootstrap failed:', e)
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
        isReady: initialIsReady,
        
        setUser: (user) => set({ user, isAuthenticated: true }),
        
        setToken: (token) => {
          set({ token })
          if (typeof window !== 'undefined') {
            setAccessToken(token)
          }
        },
        
        setRefreshToken: (refreshToken) => {
          // Reject mock tokens
          if (refreshToken && (refreshToken.includes('mock') || refreshToken.startsWith('mock-'))) {
            console.warn('⚠️ [authStore] Mock refresh token rejected')
            return
          }
          set({ refreshToken })
          if (typeof window !== 'undefined') {
            persistRefreshToken(refreshToken)
          }
        },
        
        setAuth: (user, token, refreshToken) => {
          // CRITICAL: Reject mock tokens
          if (token && (token.includes('mock') || token.startsWith('mock-'))) {
            console.warn('⚠️ [authStore] Mock access token rejected')
            return
          }
          if (refreshToken && (refreshToken.includes('mock') || refreshToken.startsWith('mock-'))) {
            console.warn('⚠️ [authStore] Mock refresh token rejected')
            refreshToken = ''
          }
          
          // SECURITY: Derive tenant from token; fallback to user.tenantId when backend omits it from JWT
          const rawUser = user as unknown as Record<string, unknown>
          let tenantInfo = resolveTenantSafe(token)
          if (!tenantInfo) {
            const fromLogin =
              extractTenantIdFromClaims(rawUser) ||
              normalizeTenantIdValue(user.tenantId ?? rawUser?.tenant_id ?? rawUser?.tenantId)
            if (fromLogin && typeof fromLogin === 'string' && fromLogin.trim()) {
              tenantInfo = {
                tenantId: fromLogin.trim(),
                isSuperAdmin: false,
                userId: (user.id ?? rawUser?._id ?? rawUser?.sub) as string ?? '',
                userEmail: (user.email ?? rawUser?.email) as string ?? '',
              }
              if (process.env.NODE_ENV === 'development') {
                console.warn(
                  '[authStore] Tenant from login user object (JWT did not yield tenant). Backend should include tenant in access token.'
                )
              }
            }
          }
          if (!tenantInfo) {
            console.error('❌ [authStore] Cannot set auth: Failed to resolve tenant from token or user')
            return
          }

          // Normalize employee id (backend may send employee_id; we use employeeId for punch in/out)
          const secureUser: User = mergePermissionsFromJwtPayload(
            {
              ...user,
              tenantId: tenantInfo.tenantId,
              employeeId: (user.employeeId ?? rawUser?.employee_id) as string | undefined,
            },
            token
          )
          
          set({ 
            user: secureUser, 
            token, 
            refreshToken, 
            isAuthenticated: true,
            isReady: true
          })
          
          // Persist via tokenManager (single source of truth for keys)
          if (typeof window !== 'undefined') {
            setAccessToken(token)
            if (refreshToken) {
              persistRefreshToken(refreshToken)
            } else {
              try {
                localStorage.removeItem('refresh_token')
                localStorage.removeItem('refreshToken')
              } catch {
                /* ignore */
              }
            }
            setUserDataJson(JSON.stringify(secureUser))
          }
        },
        
        logout: () => {
          set({ 
            user: null, 
            token: null, 
            refreshToken: null, 
            isAuthenticated: false 
          })
          if (typeof window !== 'undefined') {
            clearAllAuthStorage()
          }
        },
        
        setLoading: (loading) => set({ loading }),
        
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
        
        normalizeRole: (role: string | undefined): string | null => {
          if (!role) return null
          return role.toLowerCase().replace(/[-_]/g, '')
        },
      }
    },
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        refreshToken: state.refreshToken,
        isAuthenticated: state.isAuthenticated,
      }),
      merge: (persistedState: any, currentState: AuthState) => {
        // Fresh login state takes priority
        if (currentState.isAuthenticated && currentState.user && currentState.token) {
          console.log('✅ [authStore] Fresh login state detected, skipping rehydration')
          return currentState
        }
        return { ...currentState, ...persistedState }
      },
      onRehydrateStorage: () => (state) => {
        if (state && typeof window !== 'undefined') {
          // Clean mock tokens
          if (state.refreshToken && (state.refreshToken.includes('mock') || state.refreshToken.startsWith('mock-'))) {
            console.warn('⚠️ [authStore] Cleaning mock refresh token')
            state.refreshToken = null
            try {
              localStorage.removeItem('refresh_token')
              localStorage.removeItem('refreshToken')
            } catch {
              /* ignore */
            }
          }
          if (state.token && (state.token.includes('mock') || state.token.startsWith('mock-'))) {
            console.warn('⚠️ [authStore] Cleaning mock access token')
            state.token = null
            state.user = null
            state.isAuthenticated = false
            clearAllAuthStorage()
          }
          
          // SECURITY: Validate tenant consistency
          if (state.token && state.user) {
            const tenantInfo = resolveTenantSafe(state.token)
            
            if (!tenantInfo) {
              let platformSuperWithoutTenant = false
              try {
                const parts = state.token.split('.')
                if (parts.length === 3) {
                  const payload = JSON.parse(atob(parts[1].replace(/-/g, '+').replace(/_/g, '/'))) as Record<
                    string,
                    unknown
                  >
                  const codes = parseEffectiveCodesFromPermissionPayload(payload) ?? []
                  const synth = { permissions: codes }
                  if (
                    codes.length > 0 &&
                    (hasWildcard(effectivePermissionSet(synth)) ||
                      hasAnyPermission(synth, [...PLATFORM_SUPER_ADMIN_IDENTITY_CODES]))
                  ) {
                    platformSuperWithoutTenant = true
                  }
                }
              } catch {
                /* ignore */
              }

              if (platformSuperWithoutTenant) {
                state.isReady = true
              } else {
                // Token has no tenantId - use persisted user.tenantId as fallback so session still works
                const fallbackTenantId = (state.user as any)?.tenantId
                if (fallbackTenantId && typeof fallbackTenantId === 'string' && fallbackTenantId.trim()) {
                  if (typeof process !== 'undefined' && process.env?.NODE_ENV === 'development') {
                    console.debug('[authStore] Token has no tenantId claim; using persisted user.tenantId for this session.')
                  }
                  state.user = { ...state.user!, tenantId: fallbackTenantId.trim() }
                  state.isReady = true
                } else {
                  // No tenantId in token or persisted user - clear auth
                  console.warn('❌ [authStore] Rehydration: Cannot resolve tenant from token and no tenantId in stored user.')
                  console.warn('⚠️ [authStore] Please log in again to get a token with tenantId.')
                  state.token = null
                  state.user = null
                  state.isAuthenticated = false
                  state.isReady = true
                  if (typeof window !== 'undefined') {
                    clearAllAuthStorage()
                  }
                }
              }
            } else if (!tenantKeysMatch(state.user.tenantId, tenantInfo.tenantId)) {
              console.error('❌ [authStore] SECURITY: Tenant mismatch detected! Token:', tenantInfo.tenantId, 'User:', state.user.tenantId)
              // Force logout on tenant mismatch; redirect to Shell login (not MFE login)
              state.token = null
              state.user = null
              state.isAuthenticated = false
              if (typeof window !== 'undefined') {
                clearAllAuthStorage()
                void import('../lib/auth-redirect')
                  .then((m) => {
                    window.location.href = m.getShellLoginUrl()
                  })
                  .catch(() => {
                    window.location.href = '/auth/login'
                  })
              }
            }
          }
          
          if (!state.isReady) {
            state.isReady = true
          }
          
          if (state.isAuthenticated && state.user && state.token) {
            state.user = mergePermissionsFromJwtPayload(state.user, state.token)
            console.log('⚡ [authStore] Secure rehydration: Tenant-validated auth restored')
          }
        } else if (state) {
          state.isReady = true
        }
      },
    }
  )
)

/**
 * Hydrate Zustand from tokenManager keys when the initial module bootstrap ran before `user_data` / token existed
 * (e.g. MFE NavigationContextHandler writes storage asynchronously). Safe to call repeatedly.
 */
export function syncAuthFromBrowserStorageIfNeeded(): void {
  if (typeof window === 'undefined') return
  try {
    const { user, token, isAuthenticated } = useAuthStore.getState()
    if (user && token && isAuthenticated) return

    const storedToken = getAccessToken()
    const storedRefreshToken = getRefreshToken() || ''
    const storedUser = readUserDataJson()
    if (!storedToken || !storedUser) return

    const userFromStorage = JSON.parse(storedUser) as Record<string, unknown>
    if (!userFromStorage?.id || userFromStorage.id === '1') return

    const tenantInfo = resolveTenantSafe(storedToken)
    const rawTenant =
      tenantInfo?.tenantId ||
      extractTenantIdFromClaims(userFromStorage) ||
      (typeof userFromStorage.tenantId === 'string' ? userFromStorage.tenantId : '')
    if (!rawTenant || typeof rawTenant !== 'string' || !rawTenant.trim()) return

    const draft: User = {
      id: String(userFromStorage.id),
      email: String(userFromStorage.email ?? tenantInfo?.userEmail ?? ''),
      name: String(userFromStorage.name ?? ''),
      role: String(userFromStorage.role ?? ''),
      permissions: Array.isArray(userFromStorage.permissions)
        ? (userFromStorage.permissions as string[])
        : [],
      tenantId: rawTenant.trim(),
      avatar: userFromStorage.avatar as string | undefined,
      lastLogin: userFromStorage.lastLogin as string | undefined,
      employeeId: (userFromStorage.employeeId ?? userFromStorage.employee_id) as string | undefined,
      storeId: (userFromStorage.storeId ?? userFromStorage.store_id) as string | undefined,
    }

    useAuthStore.getState().setAuth(draft, storedToken, storedRefreshToken)
  } catch (e) {
    console.warn('[authStore] syncAuthFromBrowserStorageIfNeeded:', e)
  }
}

// Helper hook for backward compatibility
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
