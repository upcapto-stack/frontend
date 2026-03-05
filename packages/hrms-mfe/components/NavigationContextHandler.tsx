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

// Dynamic imports to ensure client-side only
let NavigationContextManager: any = null
let NAV_PARAMS: any = null

export function NavigationContextHandler() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const hasProcessed = useRef(false)
  const [sdkLoaded, setSdkLoaded] = useState(false)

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

    // Process legacy token params (backwards compatibility)
    // This handles tokens passed directly in URL (before SDK migration)
    if (tokenParam || codeParam) {
      handleLegacyTokenParams(tokenParam, codeParam, refreshTokenParam, userParam)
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
 * Store tokens in localStorage (for client-side access)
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
      localStorage.setItem('access_token', token)
      console.log('✅ [NavContextHandler] Token stored in localStorage')
    }

    if (refreshToken && refreshToken.length > 20) {
      localStorage.setItem('refresh_token', refreshToken)
    }

    if (user) {
      try {
        const decoded = atob(user)
        const userData = JSON.parse(decoded)
        localStorage.setItem('user_data', JSON.stringify(userData))
        console.log('✅ [NavContextHandler] User data stored')
      } catch (e) {
        console.warn('⚠️ [NavContextHandler] Failed to parse user data:', e)
      }
    }

    // Auth store not used in HRMS MFE - tokens stored in localStorage only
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
