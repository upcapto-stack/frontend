'use client'

import { useEffect } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { refreshEffectivePermissionsFromBackend, useAuth, useAuthStore } from '@etelios/shared'
import { setAccessToken, setRefreshToken, setUserDataJson } from '@etelios/shared/lib/auth/tokenManager'

/**
 * Token Handler Component
 * 
 * Handles token reception from URL params (cross-origin navigation from Shell)
 * - Extracts token, user, and refreshToken from URL
 * - Stores in localStorage
 * - Updates Zustand auth store
 * - Removes sensitive data from URL
 * 
 * Usage: Add to any page that can receive tokens via URL params
 * <TokenHandler />
 */
export function TokenHandler() {
  const searchParams = useSearchParams() ?? new URLSearchParams()
  const router = useRouter()
  const { setAuth } = useAuth()
  
  useEffect(() => {
    if (typeof window === 'undefined') return
    
    // Use window.location.search as fallback if searchParams is not ready
    let urlParams: URLSearchParams
    try {
      urlParams = searchParams ? searchParams : new URLSearchParams(window.location.search)
    } catch (e) {
      urlParams = new URLSearchParams(window.location.search)
    }
    
    const tokenFromUrl = urlParams.get('token')
    const userFromUrl = urlParams.get('user')
    const refreshTokenFromUrl = urlParams.get('refreshToken')
    
    // Only process if token exists in URL
    if (!tokenFromUrl || tokenFromUrl.length < 20 || tokenFromUrl.includes('mock') || tokenFromUrl.startsWith('mock-')) {
      return
    }
    
    console.log('✅ [TokenHandler] Token received from URL params')
    
    // Store token via centralized token manager
    setAccessToken(tokenFromUrl)
    
    // Process user data
    let user: any = null
    if (userFromUrl) {
      try {
        const userDataDecoded = atob(decodeURIComponent(userFromUrl))
        user = JSON.parse(userDataDecoded)
        setUserDataJson(JSON.stringify(user))
        console.log('✅ [TokenHandler] User data decoded and stored')
      } catch (e) {
        console.error('❌ [TokenHandler] Error decoding user data:', e)
      }
    }
    
    // Process refresh token
    let refreshToken: string | null = null
    if (refreshTokenFromUrl && !refreshTokenFromUrl.includes('mock') && !refreshTokenFromUrl.startsWith('mock-')) {
      refreshToken = refreshTokenFromUrl
      setRefreshToken(refreshToken)
      console.log('✅ [TokenHandler] Refresh token stored')
    }
    
    // Update Zustand store
    if (user && user.email) {
      setAuth(user, tokenFromUrl, refreshToken || '')
      void refreshEffectivePermissionsFromBackend()
      console.log('✅ [TokenHandler] Zustand store updated')
    }
    
    // Remove sensitive data from URL
    const currentUrl = new URL(window.location.href)
    currentUrl.searchParams.delete('token')
    currentUrl.searchParams.delete('user')
    currentUrl.searchParams.delete('refreshToken')
    
    const pathname = currentUrl.pathname
    // CRITICAL: With basePath (e.g. /hrms), router.replace(pathname) would duplicate it → .../hrms/hrms. Strip basePath.
    const basePath = (typeof process !== 'undefined' && process.env?.NEXT_PUBLIC_BASE_PATH) || (pathname.startsWith('/hrms') ? '/hrms' : '')
    const pathForRouter = !basePath ? pathname : (pathname === basePath || pathname === basePath + '/') ? '/' : pathname.startsWith(basePath + '/') ? pathname.slice(basePath.length) || '/' : pathname
    const newUrl = pathname + currentUrl.search + currentUrl.hash
    window.history.replaceState({}, '', newUrl)
    console.log('🔒 [TokenHandler] Tokens removed from URL')
    
    // Force a gentle re-render by using router.replace (path WITHOUT basePath to avoid .../hrms/hrms)
    setTimeout(() => {
      router.replace(pathForRouter + currentUrl.search + currentUrl.hash, { scroll: false })
    }, 100)
  }, []) // Empty deps - only run once on mount
  
  return null // This is a utility component, no UI
}
