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

import React, { createContext, useContext, useEffect, useState, useRef } from 'react'
import {
  resolveTenantFromToken,
  TenantInfo,
  TenantResolverError,
  TenantResolutionError,
} from '../lib/tenant-resolver'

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
  const lastTokenRef = useRef<string | null>(null)
  const lastTenantIdRef = useRef<string | null>(null)

  /**
   * Resolve tenant from current token
   */
  const resolveTenant = () => {
    try {
      setIsLoading(true)
      setError(null)

      // Read token from localStorage
      const token = localStorage.getItem('access_token')

      // Validate token exists
      if (!token) {
        throw new TenantResolverError(
          TenantResolutionError.MISSING_TOKEN,
          'No authentication token found'
        )
      }

      // Resolve tenant from token
      const resolved = resolveTenantFromToken(token, {
        allowSuperAdminWithoutTenant,
      })

      // Update state
      setTenantInfo(resolved)
      lastTokenRef.current = token
      lastTenantIdRef.current = resolved.tenantId

      setIsLoading(false)
    } catch (err) {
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
  }

  /**
   * Initial tenant resolution
   */
  useEffect(() => {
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

      // Token removed
      if (!currentToken && lastTokenRef.current) {
        console.warn('[TenantContext] Token removed - forcing logout')
        window.location.href = '/auth/login'
        return
      }

      // Token changed
      if (currentToken !== lastTokenRef.current) {
        console.warn('[TenantContext] Token changed - revalidating')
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
          if (err instanceof TenantResolverError) {
            if (err.code === TenantResolutionError.TOKEN_EXPIRED) {
              console.warn('[TenantContext] Token expired - forcing logout')
              window.location.href = '/auth/login'
            }
          }
        }
      }
    }, 30000) // Every 30 seconds

    return () => clearInterval(interval)
  }, [allowSuperAdminWithoutTenant])

  /**
   * FAIL-FAST: Block app render on critical errors
   */
  if (error) {
    // Allow auth pages to render even without tenant
    const isAuthPage =
      typeof window !== 'undefined' &&
      (window.location.pathname.startsWith('/auth/') ||
        window.location.pathname === '/auth')

    if (isAuthPage) {
      // Auth pages can render without tenant
      return <>{children}</>
    }

    // CRITICAL ERROR: Block app
    return (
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
          <h1 style={{ color: '#991b1b', marginBottom: '1rem' }}>
            Tenant Context Error
          </h1>
          <p style={{ color: '#7f1d1d', marginBottom: '1rem' }}>
            <strong>Code:</strong> {error.code}
          </p>
          <p style={{ color: '#7f1d1d', marginBottom: '1.5rem' }}>
            {error.message}
          </p>
          <button
            onClick={() => {
              localStorage.clear()
              window.location.href = '/auth/login'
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

  /**
   * LOADING STATE: Show while resolving tenant
   */
  if (isLoading) {
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          height: '100vh',
        }}
      >
        <div>Loading tenant context...</div>
      </div>
    )
  }

  /**
   * SAFE RENDER: Tenant validated
   */
  return (
    <TenantContext.Provider
      value={{
        tenantInfo,
        isLoading,
        error,
        refetchTenant: resolveTenant,
      }}
    >
      {children}
    </TenantContext.Provider>
  )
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
