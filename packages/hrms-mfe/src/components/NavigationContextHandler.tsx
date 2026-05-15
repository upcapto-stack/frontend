/**
 * @file Navigation Context Handler - Client-Side Context & Token Processing
 * @purpose Handle navigation context and token transfer WITHOUT creating history pollution
 * 
 * PROBLEM SOLVED (from forensic analysis):
 * - Section 5: History pollution from middleware redirects
 * - Section 11 Bug #3: Stale redirect page in history
 * 
 * STRATEGY:
 * - Process URL params on CLIENT-SIDE (not middleware)
 * - Use history.replaceState to clean URL (no new history entry)
 * - Store navigation context for back navigation
 * - Handle token transfer securely
 */

'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { setAccessToken, setRefreshToken, setUserDataJson } from '@etelios/shared/lib/auth/tokenManager'
import { getHrmsAppBasePath } from '@etelios/shared/lib/auth/hrmsAppBasePath'
import { isTrustedShellReturnUrl } from '@/lib/is-trusted-shell-return-url'

// Dynamic imports to ensure client-side only
let NavigationContextManager: any = null
let NAV_PARAMS: any = null

export function NavigationContextHandler() {
  const searchParams = useSearchParams() ?? new URLSearchParams()
  const router = useRouter()
  const hasProcessed = useRef(false)
  const hasProcessedLegacy = useRef(false)
  const shellReturnHydrated = useRef(false)
  const [sdkLoaded, setSdkLoaded] = useState(false)

  // Shell → HRMS cross-port: `_shell_return` carries the dashboard URL (sessionStorage does not cross origins).
  useLayoutEffect(() => {
    if (typeof window === 'undefined' || shellReturnHydrated.current) return
    const params = new URLSearchParams(window.location.search)
    const raw = params.get('_shell_return')
    if (!raw) return
    shellReturnHydrated.current = true
    try {
      const decoded = decodeURIComponent(raw)
      if (isTrustedShellReturnUrl(decoded)) {
        sessionStorage.setItem('hrms_referrer', decoded)
      }
    } catch {
      /* ignore */
    }
    try {
      const url = new URL(window.location.href)
      url.searchParams.delete('_shell_return')
      const q = url.searchParams.toString()
      window.history.replaceState(window.history.state, '', url.pathname + (q ? `?${q}` : '') + url.hash)
    } catch {
      /* ignore */
    }
  }, [])

  // CRITICAL: Process token from URL in useLayoutEffect so it runs BEFORE any child (e.g. attendance page)
  // runs its useEffect/useQuery. Otherwise the child may call API with no token → 401 → logout.
  // Read from window.location.search directly so we don't wait on useSearchParams (which can suspend).
  useLayoutEffect(() => {
    if (typeof window === 'undefined' || hasProcessedLegacy.current) return
    const search = window.location.search
    if (!search) return
    const params = new URLSearchParams(search)
    const tokenParam = params.get('token')
    const codeParam = params.get('code')
    if (!tokenParam && !codeParam) return
    hasProcessedLegacy.current = true
    handleLegacyTokenParams(
      tokenParam,
      codeParam,
      params.get('refreshToken'),
      params.get('user')
    )
  }, []) // Run once on mount - we read window.location directly

  // Fallback: also process when searchParams from Next.js is available (in case URL was updated)
  useEffect(() => {
    if (typeof window === 'undefined' || hasProcessedLegacy.current) return
    const tokenParam = searchParams?.get('token')
    const codeParam = searchParams?.get('code')
    if (!tokenParam && !codeParam) return
    hasProcessedLegacy.current = true
    handleLegacyTokenParams(
      tokenParam,
      codeParam,
      searchParams?.get('refreshToken') ?? null,
      searchParams?.get('user') ?? null
    )
  }, [searchParams])

  // Set base path for apiClient so /api/* requests hit /hrms/api/* when app is under /hrms
  useEffect(() => {
    if (typeof window === 'undefined') return
    const base =
      (typeof process !== 'undefined' && process.env?.NEXT_PUBLIC_BASE_PATH) ||
      (window.location.pathname.startsWith('/hrms') ? '/hrms' : '')
    ;(window as Window & { __BASE_PATH__?: string }).__BASE_PATH__ = base || ''
  }, [])

  // Load SDK on client side only
  useEffect(() => {
    if (typeof window !== 'undefined' && !NavigationContextManager) {
      import('@etelios/shared/lib/navigation-sdk')
        .then((module) => {
          NavigationContextManager = module.NavigationContextManager
          NAV_PARAMS = module.NAV_PARAMS
          setSdkLoaded(true)
        })
        .catch((error) => {
          console.error('Failed to load navigation SDK:', error)
        })
    } else if (NavigationContextManager) {
      setSdkLoaded(true)
    }
  }, [])

  useEffect(() => {
    // Wait for SDK to load
    if (!sdkLoaded || !NavigationContextManager || !NAV_PARAMS) return
    
    // Only process once per mount
    if (hasProcessed.current) return
    hasProcessed.current = true

    // Check for navigation context in URL
    const contextParam = searchParams?.get(NAV_PARAMS.CONTEXT)
    const authCodeParam = searchParams?.get(NAV_PARAMS.AUTH_CODE)
    
    // Also check for legacy token params (backwards compatibility)
    const tokenParam = searchParams?.get('token')
    const codeParam = searchParams?.get('code')
    const refreshTokenParam = searchParams?.get('refreshToken')
    const userParam = searchParams?.get('user')
    
    const hasNavParams = !!(
      contextParam || 
      authCodeParam || 
      tokenParam || 
      codeParam || 
      refreshTokenParam || 
      userParam
    )
    
    if (!hasNavParams) {
      console.log('📍 [NavContextHandler] No navigation params to process')
      return
    }

    console.log('🔄 [NavContextHandler] Processing navigation params...', {
      hasContext: !!contextParam,
      hasAuthCode: !!authCodeParam,
      hasLegacyToken: !!tokenParam,
      hasLegacyCode: !!codeParam,
    })

    // Process navigation context
    if (contextParam) {
      const context = NavigationContextManager.retrieve()
      if (context) {
        console.log('✅ [NavContextHandler] Navigation context retrieved:', {
          sourceUrl: context.sourceUrl,
          sourceModule: context.sourceModule,
        })
      }
    }

    // Process legacy token params if not already done by early effect
    if ((tokenParam || codeParam) && !hasProcessedLegacy.current) {
      hasProcessedLegacy.current = true
      handleLegacyTokenParams(tokenParam, codeParam, refreshTokenParam, userParam)
    }

    // Clean URL using history.replaceState (NO new history entry!)
    // FORENSIC ANALYSIS FIX: Section 5 - History pollution elimination
    cleanUrlParams()

    // Trigger a gentle re-render after cleanup
    // CRITICAL: With basePath (e.g. /hrms), router.replace(pathname) would duplicate it → .../hrms/hrms. Strip basePath.
    const pathname = typeof window !== 'undefined' ? window.location.pathname : '/'
    const basePath = (typeof process !== 'undefined' && process.env?.NEXT_PUBLIC_BASE_PATH) || (pathname.startsWith('/hrms') ? '/hrms' : '')
    const pathForRouter = !basePath ? pathname : (pathname === basePath || pathname === basePath + '/') ? '/' : pathname.startsWith(basePath + '/') ? pathname.slice(basePath.length) || '/' : pathname
    setTimeout(() => {
      router.replace(pathForRouter + (typeof window !== 'undefined' ? window.location.search : ''), { scroll: false })
    }, 100)
  }, [searchParams, router, sdkLoaded])

  return null
}

/**
 * Handle legacy token parameters (backwards compatibility)
 * Stores tokens in localStorage and cookies
 */
function handleLegacyTokenParams(
  token: string | null,
  code: string | null,
  refreshToken: string | null,
  user: string | null
): void {
  if (typeof window === 'undefined') return

  let actualToken = token
  let actualRefreshToken = refreshToken
  let actualUser = user

  // If code param exists, try to exchange for token
  if (code && !token) {
    try {
      // Import dynamically
      import('@etelios/shared/lib/secure-token-transfer').then(({ exchangeCodeForToken }) => {
        const tokenData = exchangeCodeForToken(code)
        
        if (tokenData && tokenData.token) {
          actualToken = tokenData.token
          actualRefreshToken = tokenData.refreshToken
          
          if (tokenData.user) {
            actualUser = btoa(JSON.stringify(tokenData.user))
          }
          
          storeTokens(actualToken, actualRefreshToken, actualUser)
        }
      }).catch(error => {
        console.error('❌ [NavContextHandler] Error exchanging code for token:', error)
      })
      
      return
    } catch (error) {
      console.error('❌ [NavContextHandler] Error processing code param:', error)
    }
  }

  // Store token params. If token is expired, still store so TenantContext can try refresh; also kick off refresh to replace with new token.
  if (actualToken) {
    storeTokens(actualToken, actualRefreshToken, actualUser)
    if (isTokenExpired(actualToken) && actualRefreshToken && actualRefreshToken.length > 20) {
      refreshAndStoreTokens(actualRefreshToken, actualUser).catch((e) => {
        console.warn('⚠️ [NavContextHandler] Refresh failed:', e)
      })
    }
  }
}

/** Decode JWT and check if exp is in the past (with 30s grace). */
function isTokenExpired(token: string): boolean {
  try {
    const payload = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')))
    const exp = payload.exp
    if (!exp) return false
    const now = Math.floor(Date.now() / 1000)
    return exp < now - 30
  } catch {
    return false
  }
}

/** Call HRMS refresh API and store new tokens + sync auth store. */
async function refreshAndStoreTokens(refreshToken: string, userB64: string | null): Promise<void> {
  const base = getHrmsAppBasePath()
  const url = `${typeof window !== 'undefined' ? window.location.origin : ''}${base}/api/auth/refresh`
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ refreshToken }),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok || !data.success || !data.data?.accessToken) {
    throw new Error(data.message || data.error || 'Refresh failed')
  }
  const newToken = data.data.accessToken || data.data.access_token
  const newRefresh = data.data.refreshToken || data.data.refresh_token || refreshToken
  storeTokens(newToken, newRefresh, userB64)
  console.log('✅ [NavContextHandler] Token refreshed from URL (was expired)')
}

/**
 * Store tokens in localStorage and sync auth store (Zustand)
 * So when user lands on e.g. /attendance?token=... from shell, they stay logged in
 * Cookies are set by middleware for HTTP requests
 */
function storeTokens(
  token: string | null,
  refreshToken: string | null,
  user: string | null
): void {
  if (typeof window === 'undefined') return

  try {
    if (token && token.length > 20 && !token.includes('mock')) {
      setAccessToken(token)
      console.log('✅ [NavContextHandler] Token stored via tokenManager')
    }

    if (refreshToken && refreshToken.length > 20) {
      setRefreshToken(refreshToken)
    }

    let userData: Record<string, unknown> | null = null
    if (user) {
      try {
        const decoded = typeof user === 'string' && user.startsWith('eyJ') ? atob(decodeURIComponent(user)) : atob(user)
        userData = JSON.parse(decoded) as Record<string, unknown>
        setUserDataJson(JSON.stringify(userData))
        console.log('✅ [NavContextHandler] User data stored')
      } catch (e) {
        console.warn('⚠️ [NavContextHandler] Failed to parse user data:', e)
      }
    }

    // Sync auth store so app (e.g. attendance page) sees user as logged in; prevents "logout" when opening from shell
    if (token && token.length > 20 && !token.includes('mock')) {
      try {
        const minimalUserFromToken = (() => {
          try {
            const payloadRaw = token.split('.')[1]
            if (!payloadRaw) return null
            const payload = JSON.parse(atob(payloadRaw.replace(/-/g, '+').replace(/_/g, '/'))) as Record<string, unknown>
            const userId = String(
              payload.userId ?? payload.id ?? payload.sub ?? payload.employee_id ?? ''
            ).trim()
            if (!userId) return null
            return {
              id: userId,
              email: String(payload.email ?? 'loading@example.com'),
              name: String(payload.name ?? payload.fullName ?? 'Loading...'),
              role: String(payload.role ?? payload.userRole ?? 'employee'),
              tenantId: String(payload.tenantId ?? payload.tenant_id ?? ''),
              permissions: Array.isArray(payload.permissions) ? (payload.permissions as string[]) : [],
            }
          } catch {
            return null
          }
        })()

        const { useAuthStore } = require('@etelios/shared/stores')
        const store = useAuthStore.getState()
        const setAuth = store?.setAuth
        if (typeof setAuth === 'function') {
          const ref = (refreshToken && refreshToken.length > 20 ? refreshToken : store?.refreshToken) || ''
          if (userData && userData.email) {
            setAuth(userData as any, token, ref)
            console.log('✅ [NavContextHandler] Auth store updated with user from URL')
          } else {
            setAuth(
              (minimalUserFromToken ??
                { id: 'temp', email: 'loading@example.com', name: 'Loading...', role: 'employee', permissions: [] }) as any,
              token,
              ref
            )
            console.log('✅ [NavContextHandler] Auth store updated with token (minimal user)')
          }
        }
      } catch (e) {
        console.warn('⚠️ [NavContextHandler] Failed to sync auth store:', e)
      }
    }
  } catch (error) {
    console.error('❌ [NavContextHandler] Error storing tokens:', error)
  }
}

/**
 * Clean navigation and auth params from URL
 * Uses history.replaceState to avoid creating new history entry
 * 
 * FORENSIC ANALYSIS FIX: Section 5 - Eliminate history pollution
 */
function cleanUrlParams(): void {
  if (typeof window === 'undefined') return

  try {
    const url = new URL(window.location.href)
    let hasChanges = false

    // Remove navigation params
    const navParams = [
      NAV_PARAMS.CONTEXT,
      NAV_PARAMS.AUTH_CODE,
      NAV_PARAMS.INTENT,
    ]

    navParams.forEach(param => {
      if (url.searchParams.has(param)) {
        url.searchParams.delete(param)
        hasChanges = true
      }
    })

    // Remove legacy token params
    const legacyParams = [
      'token',
      'code',
      'refreshToken',
      'user',
      '_shell_return',
    ]

    legacyParams.forEach(param => {
      if (url.searchParams.has(param)) {
        url.searchParams.delete(param)
        hasChanges = true
      }
    })

    if (hasChanges) {
      const newUrl = url.pathname + (url.search || '') + url.hash
      
      // Use replaceState to update URL WITHOUT creating history entry
      // This is the KEY fix for history pollution
      window.history.replaceState(
        window.history.state,
        '',
        newUrl
      )
      
      console.log('🔒 [NavContextHandler] URL cleaned (no history pollution):', newUrl)
    }
  } catch (error) {
    console.error('❌ [NavContextHandler] Error cleaning URL:', error)
  }
}
