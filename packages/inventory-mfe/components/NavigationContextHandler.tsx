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

import { useEffect, useRef, useState } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { setAccessToken, setRefreshToken, setUserDataJson } from '@etelios/shared/lib/auth/tokenManager'

// Dynamic imports to ensure client-side only
let NavigationContextManager: any = null
let NAV_PARAMS: any = null

export function NavigationContextHandler() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const hasProcessed = useRef(false)
  const [sdkLoaded, setSdkLoaded] = useState(false)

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

    // Process legacy token params (backwards compatibility)
    // This handles tokens passed directly in URL (before SDK migration)
    if (tokenParam || codeParam) {
      handleLegacyTokenParams(
        tokenParam ?? null,
        codeParam ?? null,
        refreshTokenParam ?? null,
        userParam ?? null
      )
    }

    // Clean URL using history.replaceState (NO new history entry!)
    // FORENSIC ANALYSIS FIX: Section 5 - History pollution elimination
    cleanUrlParams()

    // Trigger a gentle re-render after cleanup
    setTimeout(() => {
      router.replace(window.location.pathname + window.location.search, { scroll: false })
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

  // Store direct token params
  if (actualToken) {
    storeTokens(actualToken, actualRefreshToken, actualUser)
  }
}

/**
 * Store tokens via tokenManager and sync auth store (Zustand)
 * so permission gates use the latest auth context immediately.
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
        const decoded = atob(user)
        userData = JSON.parse(decoded) as Record<string, unknown>
        setUserDataJson(JSON.stringify(userData))
        console.log('✅ [NavContextHandler] User data stored')
      } catch (e) {
        console.warn('⚠️ [NavContextHandler] Failed to parse user data:', e)
      }
    }

    if (token && token.length > 20 && !token.includes('mock')) {
      try {
        const minimalUserFromToken = (() => {
          try {
            const payloadRaw = token.split('.')[1]
            if (!payloadRaw) return null
            const payload = JSON.parse(atob(payloadRaw.replace(/-/g, '+').replace(/_/g, '/'))) as Record<string, unknown>
            const userId = String(payload.userId ?? payload.id ?? payload.sub ?? '').trim()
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
          setAuth(
            (userData as any) ??
              (minimalUserFromToken as any) ??
              ({ id: 'temp', email: 'loading@example.com', name: 'Loading...', role: 'employee', tenantId: '', permissions: [] } as any),
            token,
            ref
          )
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
