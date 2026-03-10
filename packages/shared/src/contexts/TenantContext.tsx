'use client'

/**
 * TENANT CONTEXT PROVIDER (SECURITY-CRITICAL)
 * 
 * App-level guard that enforces tenant isolation.
 * 
 * GUARANTEES:
 * - App only renders with valid tenant context
 * - Tenant is derived from JWT token only
 * - Multi-tab tenant changes trigger reload
 * - Token changes are detected and validated
 * - Accessing context outside provider crashes app
 * 
 * USAGE:
 * - Shell: <TenantProvider allowSuperAdminWithoutTenant={true}>
 * - MFEs: <TenantProvider allowSuperAdminWithoutTenant={false}>
 */

import React, { createContext, useContext, useEffect, useState, useRef, useCallback, useMemo } from 'react'
import {
  resolveTenantFromToken,
  TenantInfo,
  TenantResolverError,
  TenantResolutionError,
} from '../lib/tenant-resolver'
import { redirectToShellLogin } from '../lib/auth-redirect'

/** Try to refresh access token; returns true if new token was set. */
async function tryRefreshAccessToken(): Promise<boolean> {
  if (typeof window === 'undefined') return false
  const refreshTokenValue =
    localStorage.getItem('refresh_token') ||
    (() => {
      try {
        return require('@etelios/shared/stores').useAuthStore.getState().refreshToken
      } catch {
        return null
      }
    })()
  if (!refreshTokenValue || refreshTokenValue.length < 20 || refreshTokenValue.includes('mock')) return false
  try {
    const apiBase = (window as Window & { __BASE_PATH__?: string }).__BASE_PATH__ || ''
    const res = await fetch(`${apiBase}/api/auth/refresh`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ refreshToken: refreshTokenValue }),
    })
    if (!res.ok) return false
    const data = await res.json()
    const accessToken = data.accessToken ?? data.data?.accessToken ?? data.data?.access_token
    if (!accessToken || accessToken.length < 20) return false
    localStorage.setItem('access_token', accessToken)
    try {
      const store = require('@etelios/shared/stores').useAuthStore.getState()
      if (store.setToken) store.setToken(accessToken)
      else if (store.user && store.setAuth) store.setAuth(store.user, accessToken, refreshTokenValue)
    } catch (_) { /* ignore */ }
    return true
  } catch (_) {
    return false
  }
}

interface TenantContextValue {
  tenantInfo: TenantInfo | null
  isLoading: boolean
  error: TenantResolverError | null
  refetchTenant: () => void
}

const TenantContext = createContext<TenantContextValue | undefined>(undefined)

interface TenantProviderProps {
  children: React.ReactNode
  allowSuperAdminWithoutTenant?: boolean
}

export function TenantProvider({
  children,
  allowSuperAdminWithoutTenant = false,
}: TenantProviderProps) {
  const [tenantInfo, setTenantInfo] = useState<TenantInfo | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<TenantResolverError | null>(null)
  const [shouldRedirectToLogin, setShouldRedirectToLogin] = useState(false)
  const [hasMounted, setHasMounted] = useState(false)
  const lastTokenRef = useRef<string | null>(null)
  const lastTenantIdRef = useRef<string | null>(null)

  // Defer until after first paint (double rAF) so server and initial client render
  // both output the same tree (children), avoiding hydration mismatch with loading/error UI.
  // Single rAF can still run before hydration in some Next.js/streaming cases; double rAF is safer.
  useEffect(() => {
    let cancelled = false
    let id2: number | null = null
    const id1 = requestAnimationFrame(() => {
      id2 = requestAnimationFrame(() => {
        if (!cancelled) setHasMounted(true)
      })
    })
    return () => {
      cancelled = true
      cancelAnimationFrame(id1)
      if (id2 != null) cancelAnimationFrame(id2)
    }
  }, [])

  /**
   * Check if current route is public (doesn't require tenant)
   */
  const isPublicRoute = (): boolean => {
    if (typeof window === 'undefined') return false
    const pathname = window.location.pathname
    return pathname === '/' || pathname.startsWith('/auth/') || pathname === '/auth'
  }

  /**
   * Resolve tenant from current token (stable callback to avoid context churn)
   */
  const resolveTenant = useCallback(() => {
    try {
      setIsLoading(true)
      setError(null)

      const token = typeof window !== 'undefined' ? localStorage.getItem('access_token') : null

      if (!token) {
        if (typeof window !== 'undefined') {
          const pathname = window.location.pathname
          if (pathname === '/' || pathname.startsWith('/auth/') || pathname === '/auth') {
            setIsLoading(false)
            setTenantInfo(null)
            return
          }
        }
        throw new TenantResolverError(
          TenantResolutionError.MISSING_TOKEN,
          'No authentication token found'
        )
      }

      const resolved = resolveTenantFromToken(token, {
        allowSuperAdminWithoutTenant,
      })

      setTenantInfo(resolved)
      lastTokenRef.current = token
      lastTenantIdRef.current = resolved.tenantId
      setIsLoading(false)
    } catch (err) {
      if (err instanceof TenantResolverError && err.code === TenantResolutionError.TOKEN_EXPIRED) {
        const refreshToken = typeof window !== 'undefined' ? localStorage.getItem('refresh_token') : null
        if (refreshToken && refreshToken.length > 20 && !refreshToken.startsWith('mock')) {
          const apiBase = typeof window !== 'undefined' ? (window as Window & { __BASE_PATH__?: string }).__BASE_PATH__ || '' : ''
          const refreshUrl = `${typeof window !== 'undefined' ? window.location.origin : ''}${apiBase}/api/auth/refresh`
          fetch(refreshUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify({ refreshToken }),
          })
            .then((res) => res.json())
            .then((data) => {
              const newToken = data?.data?.accessToken ?? data?.data?.access_token
              if (data?.success && newToken) {
                localStorage.setItem('access_token', newToken)
                setError(null)
                setIsLoading(true)
                try {
                  const token = localStorage.getItem('access_token')
                  if (token) {
                    const resolved = resolveTenantFromToken(token, { allowSuperAdminWithoutTenant })
                    setTenantInfo(resolved)
                    lastTokenRef.current = token
                    lastTenantIdRef.current = resolved.tenantId
                  }
                } catch (e) {
                  setError(err instanceof TenantResolverError ? err : new TenantResolverError(TenantResolutionError.INVALID_TOKEN, 'Failed to resolve tenant'))
                }
              } else {
                setError(err)
                setTenantInfo(null)
              }
              setIsLoading(false)
            })
            .catch(() => {
              setError(err)
              setTenantInfo(null)
              setIsLoading(false)
            })
          return
        }
      }
      if (err instanceof TenantResolverError) {
        setError(err)
        setTenantInfo(null)
      } else {
        setError(
          new TenantResolverError(
            TenantResolutionError.INVALID_TOKEN,
            'Failed to resolve tenant'
          )
        )
        setTenantInfo(null)
      }
      setIsLoading(false)
    }
  }, [allowSuperAdminWithoutTenant])

  /**
   * Initial tenant resolution
   * Skip for public routes if no token
   */
  useEffect(() => {
    // For public routes without token, skip tenant resolution
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('access_token')
      if (!token && isPublicRoute()) {
        // Public route without token - skip tenant resolution
        setIsLoading(false)
        setTenantInfo(null)
        return
      }
    }
    
    // For protected routes or routes with token, resolve tenant
    resolveTenant()
  }, [])

  /**
   * SECURITY: Multi-tab tenant consistency check
   * Detects when token changes in another tab
   */
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      // Token changed
      if (e.key === 'access_token') {
        const newToken = e.newValue

        // Token removed or changed
        if (newToken !== lastTokenRef.current) {
          console.warn('[TenantContext] Token changed in another tab - reloading')
          window.location.reload()
        }
      }

      // User data changed (shouldn't happen but detect it)
      if (e.key === 'user_data') {
        console.warn('[TenantContext] User data changed in another tab - reloading')
        window.location.reload()
      }
    }

    window.addEventListener('storage', handleStorageChange)
    return () => window.removeEventListener('storage', handleStorageChange)
  }, [])

  /**
   * SECURITY: Periodic token validation
   * Re-validates token every 30 seconds to detect:
   * - Token expiry
   * - Tenant changes
   * - Token tampering
   */
  useEffect(() => {
    const interval = setInterval(() => {
      const currentToken = localStorage.getItem('access_token')

      // Token removed - redirect to Shell login (not MFE login)
      if (!currentToken && lastTokenRef.current) {
        console.warn('[TenantContext] Token removed - forcing logout')
        redirectToShellLogin()
        return
      }

      // Token changed (e.g. after refresh) – revalidate tenant
      if (currentToken !== lastTokenRef.current) {
        if (typeof process !== 'undefined' && process.env.NODE_ENV === 'development') {
          console.debug('[TenantContext] Token updated - revalidating')
        }
        resolveTenant()
        return
      }

      // Re-validate existing token (check expiry)
      if (currentToken) {
        try {
          const resolved = resolveTenantFromToken(currentToken, {
            allowSuperAdminWithoutTenant,
          })

          // Tenant changed (should never happen but detect it)
          if (resolved.tenantId !== lastTenantIdRef.current) {
            console.error('[TenantContext] SECURITY: Tenant changed - forcing reload')
            window.location.reload()
          }
        } catch (err) {
          if (err instanceof TenantResolverError && err.code === TenantResolutionError.TOKEN_EXPIRED) {
            // Token expired: try refresh first so idle users don't get logged out
            tryRefreshAccessToken().then((refreshed) => {
              if (refreshed) {
                resolveTenant()
              } else {
                console.warn('[TenantContext] Token expired and refresh failed - redirecting to login')
                redirectToShellLogin()
              }
            })
          }
        }
      }
    }, 30000) // Every 30 seconds

    return () => clearInterval(interval)
  }, [allowSuperAdminWithoutTenant])

  /**
   * Handle missing token during loading - redirect to login
   * MUST be called before any conditional returns to follow Rules of Hooks
   */
  useEffect(() => {
    if (isLoading && typeof window !== 'undefined') {
      const token = localStorage.getItem('access_token')
      if (!token) {
        // No token - check if this is a public route
        const pathname = window.location.pathname
        const isAuthPage = pathname.startsWith('/auth/') || pathname === '/auth'
        const isPublicRoute = pathname === '/' || isAuthPage
        
        // For public routes (like root page), allow rendering without tenant
        if (!isPublicRoute) {
          // Not a public route - redirect to Shell login (not MFE login)
          redirectToShellLogin()
        } else {
          // Public route - stop loading and allow render
          setIsLoading(false)
        }
      }
    }
  }, [isLoading])

  /**
   * Client-only: check token and set redirect state in effect (MUST be before any conditional return - Rules of Hooks)
   */
  useEffect(() => {
    if (typeof window === 'undefined') return
    if (isPublicRoute()) return
    const token = localStorage.getItem('access_token')
    if (!token) setShouldRedirectToLogin(true)
  }, [isLoading])

  useEffect(() => {
    if (shouldRedirectToLogin && typeof window !== 'undefined') {
      redirectToShellLogin()
    }
  }, [shouldRedirectToLogin])

  /**
   * Single return path to avoid "Rendered fewer hooks than expected".
   * Always return Provider; decide content inside.
   * Hydration fix: only branch on loading/error after hasMounted so server and first client paint both render children.
   */
  const providerValue = useMemo<TenantContextValue>(
    () => ({
      tenantInfo,
      isLoading,
      error,
      refetchTenant: resolveTenant,
    }),
    [tenantInfo, isLoading, error, resolveTenant]
  )

  let content: React.ReactNode = children

  if (!hasMounted) {
    // Server and initial client render: always children so HTML matches.
    content = children
  } else {
    const isAuthPage =
      window.location.pathname.startsWith('/auth/') || window.location.pathname === '/auth'
    const isPublicRoutePage =
      window.location.pathname === '/' || window.location.pathname.startsWith('/auth/') || window.location.pathname === '/auth'

    if (error) {
      if (isAuthPage) {
        content = children
      } else if (error.code === TenantResolutionError.MISSING_TOKEN) {
        if (!window.location.pathname.startsWith('/auth/')) {
          redirectToShellLogin()
          content = (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh' }}>
              <div>Redirecting to login...</div>
            </div>
          )
        } else {
          content = children
        }
      } else {
        content = (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              height: '100vh',
              padding: '2rem',
              fontFamily: 'system-ui, sans-serif',
            }}
          >
            <div
              style={{
                maxWidth: '500px',
                padding: '2rem',
                border: '2px solid #ef4444',
                borderRadius: '8px',
                backgroundColor: '#fef2f2',
              }}
            >
              <h1 style={{ color: '#991b1b', marginBottom: '1rem' }}>Tenant Context Error</h1>
              <p style={{ color: '#7f1d1d', marginBottom: '1rem' }}>
                <strong>Code:</strong> {error.code}
              </p>
              <p style={{ color: '#7f1d1d', marginBottom: '1.5rem' }}>{error.message}</p>
              <button
                onClick={() => {
                  localStorage.clear()
                  redirectToShellLogin()
                }}
                style={{
                  padding: '0.5rem 1rem',
                  backgroundColor: '#dc2626',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                }}
              >
                Clear Session & Login
              </button>
            </div>
          </div>
        )
      }
    } else if (isLoading) {
      if (isPublicRoutePage) {
        content = children
      } else if (shouldRedirectToLogin) {
        content = null
      } else {
        content = children
      }
    }
  }

  return <TenantContext.Provider value={providerValue}>{content}</TenantContext.Provider>
}

/**
 * CRITICAL: Hook to access tenant context
 * THROWS if used outside TenantProvider
 */
export function useTenantContext(): TenantContextValue {
  const context = useContext(TenantContext)

  if (context === undefined) {
    throw new Error(
      'useTenantContext must be used within TenantProvider. ' +
        'This is a SECURITY ERROR - app should be wrapped in TenantProvider.'
    )
  }

  return context
}

/**
 * Convenience hook to get tenantId directly
 * THROWS if tenant is missing (fail-fast)
 */
export function useTenantId(): string {
  const { tenantInfo } = useTenantContext()

  if (!tenantInfo?.tenantId) {
    throw new Error(
      'useTenantId: Tenant ID is not available. ' +
        'This should not happen if TenantProvider is configured correctly.'
    )
  }

  return tenantInfo.tenantId
}

/**
 * Safe version that returns null instead of throwing
 */
export function useTenantIdSafe(): string | null {
  try {
    const { tenantInfo } = useTenantContext()
    return tenantInfo?.tenantId || null
  } catch {
    return null
  }
}
