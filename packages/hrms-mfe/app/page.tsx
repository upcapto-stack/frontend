'use client'

import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import AppLayout from '@/components/AppLayout'
import Navigation from '@/components/Navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useAuth, useAuthReady, apiClient, useAuthStore, getTokenBroadcastChannel, receiveTokenFromMFE } from '@etelios/shared'
import { 
  Users, 
  Clock, 
  DollarSign, 
  TrendingUp, 
  Building2, 
  UserPlus, 
  Calendar,
  Award,
  BarChart3,
  Heart,
  Shield,
  Package,
  FileText,
  ArrowRightLeft,
  Eye,
  Edit,
  Download,
  RefreshCw,
  CheckCircle,
  AlertCircle,
  XCircle
} from 'lucide-react'
import { toDeptValue } from '@/lib/dept-utils'

export default function HRMSDashboard() {
  // CRITICAL: Always call hooks in the same order (Rules of Hooks)
  // Call all hooks first, then use their values
  const { user, isReady: isAuthReady, setAuth } = useAuth() // Use isReady from useAuth instead of useAuthReady
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  
  // State to track if token is available (declared early so token detection can set it)
  const [tokenAvailable, setTokenAvailable] = useState(false)
  // Prevent duplicate dashboard fetch when tokenAvailable/isAuthReady flip during init (100ms/500ms/1000ms timeouts)
  const hasFetchedDashboardRef = useRef(false)

  // CRITICAL: Token detection and synchronization
  // Priority: URL params > localStorage > Zustand store > Redirect to login
  useEffect(() => {
    if (typeof window === 'undefined') return

    const urlParams = new URLSearchParams(window.location.search)
    const hasCodeOrToken = !!urlParams.get('code') || !!urlParams.get('token')
    // Fallback: if URL has auth params, allow dashboard to try after 1.5s (avoids infinite load if exchange is slow)
    const fallbackTimer = hasCodeOrToken
      ? setTimeout(() => setTokenAvailable(true), 1500)
      : undefined

    console.log('🔍 [HRMS] Starting token detection:', {
      currentUrl: window.location.href,
      searchParams: window.location.search,
      origin: window.location.origin
    })
    
    // PRIORITY 1: Secure code exchange (from Shell redirect)
    // SECURITY: Use one-time code instead of token in URL
    ;(async () => {
      try {
        const secureTokenTransfer = await import('@etelios/shared/lib/secure-token-transfer')
        const { getCodeFromUrl, exchangeCodeForToken, removeCodeFromUrl } = secureTokenTransfer
        const code = getCodeFromUrl()
        
        if (code) {
          console.log('🔐 [HRMS] Secure code found in URL, exchanging for token...')
          const { token: tokenFromCode, user: userFromCode, refreshToken: refreshTokenFromCode } = exchangeCodeForToken(code)
          
          if (tokenFromCode && tokenFromCode.length > 20 && !tokenFromCode.includes('mock') && !tokenFromCode.startsWith('mock-')) {
            localStorage.setItem('access_token', tokenFromCode)
            console.log('✅ [HRMS] PRIORITY 1 - Token received via secure code exchange')
            
            // Store refresh token if available
            if (refreshTokenFromCode && !refreshTokenFromCode.includes('mock') && !refreshTokenFromCode.startsWith('mock-')) {
              localStorage.setItem('refresh_token', refreshTokenFromCode)
              console.log('✅ [HRMS] Refresh token received from secure code')
            }
            
            // Store user data if available
            if (userFromCode) {
              localStorage.setItem('user_data', JSON.stringify(userFromCode))
              localStorage.setItem('userData', JSON.stringify(userFromCode)) // Legacy support
              setAuth(userFromCode, tokenFromCode, refreshTokenFromCode || '')
              console.log('✅ [HRMS] Zustand store updated with token and user from secure code')
            } else {
              const minimalUser = {
                id: 'temp',
                email: 'loading@example.com',
                name: 'Loading...',
                role: 'employee',
                permissions: []
              }
              setAuth(minimalUser, tokenFromCode, refreshTokenFromCode || '')
              console.log('✅ [HRMS] Zustand store updated with token (minimal user)')
            }
            
            // Remove code from URL immediately
            removeCodeFromUrl()

            // So dashboard stops loading and renders
            setTokenAvailable(true)

            // CRITICAL (production): persist token for middleware by setting HttpOnly cookie on HRMS origin
            try {
              await fetch('/api/auth/sync-token', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify({
                  accessToken: tokenFromCode,
                  refreshToken: refreshTokenFromCode || undefined,
                }),
              })
              console.log('🍪 [HRMS] Synced token to HttpOnly cookie')
            } catch (e) {
              console.warn('⚠️ [HRMS] Failed to sync token cookie (non-fatal):', e)
            }

            return // Exit early - token found and stored
          }
        }
      } catch (error) {
        console.error('❌ [HRMS] Secure code exchange failed:', error)
      }
    })()

    // FALLBACK: Legacy token from URL params (for backward compatibility - INSECURE)
    const tokenFromUrl = urlParams.get('token')
    const userFromUrl = urlParams.get('user')
    const refreshTokenFromUrl = urlParams.get('refreshToken')
    
    if (tokenFromUrl && tokenFromUrl.length > 20 && !tokenFromUrl.includes('mock') && !tokenFromUrl.startsWith('mock-')) {
      console.warn('⚠️ [HRMS] Using legacy token from URL (INSECURE - should migrate to secure code)')
      localStorage.setItem('access_token', tokenFromUrl)
      
      let user: any = null
      let refreshToken: string | null = null
      
      if (userFromUrl) {
        try {
          const userDataDecoded = atob(decodeURIComponent(userFromUrl))
          user = JSON.parse(userDataDecoded)
          localStorage.setItem('user_data', JSON.stringify(user))
          localStorage.setItem('userData', JSON.stringify(user))
        } catch (e) {
          console.error('❌ [HRMS] Error decoding user data from URL:', e)
        }
      }
      
      if (refreshTokenFromUrl && !refreshTokenFromUrl.includes('mock') && !refreshTokenFromUrl.startsWith('mock-')) {
        refreshToken = refreshTokenFromUrl
        localStorage.setItem('refresh_token', refreshToken)
      } else {
        refreshToken = localStorage.getItem('refresh_token')
      }
      
      if (user && user.email) {
        setAuth(user, tokenFromUrl, refreshToken || '')
      } else if (refreshToken) {
        const minimalUser = {
          id: 'temp',
          email: 'loading@example.com',
          name: 'Loading...',
          role: 'employee',
          permissions: []
        }
        setAuth(minimalUser, tokenFromUrl, refreshToken)
      }
      
      // Remove sensitive data from URL for security
      urlParams.delete('token')
      urlParams.delete('user')
      urlParams.delete('refreshToken')
      const newUrl = window.location.pathname + (urlParams.toString() ? '?' + urlParams.toString() : '')
      window.history.replaceState({}, '', newUrl)
      console.log('🔒 [HRMS] Legacy token removed from URL for security')
      setTokenAvailable(true)
      return // Exit early - token found and stored
    }

    // PRIORITY 2: Receive token from token transfer utilities (for direct navigation)
    const received = receiveTokenFromMFE()
    if (received.token) {
      console.log('✅ Token received from token transfer utilities')
      localStorage.setItem('access_token', received.token)
      
      if (received.user) {
        setAuth(received.user, received.token, received.refreshToken || '')
        setTokenAvailable(true)
        console.log('✅ Zustand store updated with token from transfer utilities')
      } else {
        // Try to get user from localStorage
        const userData = localStorage.getItem('user_data') || localStorage.getItem('userData')
        if (userData) {
          try {
            const user = JSON.parse(userData)
            if (user && user.email) {
              setAuth(user, received.token, received.refreshToken || '')
              setTokenAvailable(true)
              console.log('✅ Zustand store updated with token (user from localStorage)')
            }
          } catch (e) {
            // Invalid userData
          }
        }
      }
      setTokenAvailable(true)
      return // Exit early - token found and stored
    }
    
    // PRIORITY 3: Check localStorage for existing token
    const currentToken = localStorage.getItem('access_token') || 
                        localStorage.getItem('accessToken') ||
                        localStorage.getItem('token')
    
    if (currentToken && currentToken.length > 20 && !currentToken.includes('mock') && !currentToken.startsWith('mock-')) {
      // Token exists - verify Zustand store is synced
      const store = useAuthStore.getState()
      if (!store.token || store.token !== currentToken) {
        // Token in localStorage but not in store - sync it
        const userData = localStorage.getItem('user_data') || localStorage.getItem('userData')
        const refreshToken = localStorage.getItem('refresh_token')
        
        if (userData) {
          try {
            const user = JSON.parse(userData)
            if (user && user.email) {
              setAuth(user, currentToken, refreshToken || '')
              setTokenAvailable(true)
              console.log('✅ Zustand store synced with localStorage token')
            }
          } catch (e) {
            // Invalid userData
          }
        }
      }
      setTokenAvailable(true)
      return // Token found, exit
    }

    // PRIORITY 4: Check refresh token (access token may have expired)
    const refreshToken = localStorage.getItem('refresh_token')
    if (refreshToken && refreshToken.length > 20 && !refreshToken.includes('mock') && !refreshToken.startsWith('mock-')) {
      console.warn('⚠️ Access token missing but refresh token exists - token may have expired')
      console.warn('⚠️ API calls will attempt token refresh on 401')
      // Don't redirect - let apiClient handle token refresh
      return
    }
    
    // PRIORITY 5: Listen for BroadcastChannel token transfers (for cross-tab communication)
    const channel = getTokenBroadcastChannel()
    const unsubscribe = channel.onToken((token, user, refreshToken) => {
      console.log('✅ Token received via BroadcastChannel')
      localStorage.setItem('access_token', token)
      
      if (user) {
        setAuth(user, token, refreshToken || '')
        console.log('✅ Zustand store updated with token from BroadcastChannel')
      } else {
        // Try to get user from localStorage
        const userData = localStorage.getItem('user_data') || localStorage.getItem('userData')
        if (userData) {
          try {
            const parsedUser = JSON.parse(userData)
            if (parsedUser && parsedUser.email) {
              setAuth(parsedUser, token, refreshToken || '')
              console.log('✅ Zustand store updated with token (user from localStorage)')
            }
          } catch (e) {
            // Invalid userData
          }
        }
      }
    })
    
    // PRIORITY 6: No tokens found - wait for token transfer, then redirect to Shell login
    // CRITICAL FIX: Only set timeout if auth is ready AND no token was found in priorities 1-4
    // Do NOT set redirect when URL has token/code - we are still receiving auth from Shell (cross-origin)
    const hasAuthParamsInUrl = !!urlParams.get('token') || !!urlParams.get('code')
    let redirectTimeout: NodeJS.Timeout | null = null
    
    // Only set redirect timeout if we reached here (no token found in priorities 1-4)
    // AND auth store is ready (prevents race condition)
    // AND URL has no auth params (otherwise we're mid-transfer and would redirect too soon and "close" dashboard)
    if (isAuthReady && !hasAuthParamsInUrl) {
      redirectTimeout = setTimeout(() => {
        // Re-check token (might have arrived via BroadcastChannel or async storage)
        const finalToken = localStorage.getItem('access_token') || 
                           localStorage.getItem('accessToken') ||
                           localStorage.getItem('token')
        
        const store = useAuthStore.getState()
        const tokenFromStore = store.token
        
        // Also check URL params again (race condition protection)
        // Token might have been added to URL after initial check
        const currentUrlParams = new URLSearchParams(window.location.search)
        const tokenInUrl = currentUrlParams.get('token')
        const codeInUrl = currentUrlParams.get('code')
        // Never redirect while URL still has auth params (token/code) - client may still be processing
        if (tokenInUrl || (codeInUrl && String(codeInUrl).startsWith('etelios_auth_'))) {
          console.log('⏳ [HRMS] URL still has auth params - skipping redirect (dashboard stays open)')
          return
        }
        
        const isValidToken = (token: string | null) => {
          if (!token) return false
          if (token.length <= 20) return false
          if (token.includes('mock') || token.startsWith('mock-')) return false
          return true
        }
        
        const hasValidToken = isValidToken(finalToken) || 
                              isValidToken(tokenFromStore) || 
                              isValidToken(tokenInUrl)
        
        // CRITICAL: Only redirect if auth is ready AND explicitly unauthenticated
        // This prevents redirect during hydration, token transfer, or when user is authenticated
        // Rule: Logout/redirect ONLY when auth state is explicitly unauthenticated
        // In development, disable redirect entirely to allow testing
        const isDevelopment = process.env.NODE_ENV !== 'production'
        
        if (!hasValidToken && store.isReady && !store.isAuthenticated) {
          // In development, don't redirect - allow access for testing
          if (isDevelopment) {
            console.warn('⚠️ [HRMS DEV] No valid tokens found, but allowing access in development mode')
            console.warn('⚠️ [HRMS DEV] This allows testing without login. In production, this would redirect to Shell login.')
            return // Don't redirect in development
          }
          
          // Production: Redirect to Shell login
          console.warn('⚠️ [HRMS] No valid tokens found after waiting - redirecting to Shell login')
          console.warn('⚠️ [HRMS] Token check at timeout:', {
            finalToken: !!finalToken,
            tokenFromStore: !!tokenFromStore,
            tokenInUrl: !!tokenInUrl,
            storeIsReady: store.isReady,
            storeIsAuthenticated: store.isAuthenticated,
            reason: 'Explicitly unauthenticated - redirect is correct'
          })
          // Fallback to localhost:3000 if NEXT_PUBLIC_SHELL_URL is not set
          const shellUrl = process.env.NEXT_PUBLIC_SHELL_URL || 'http://localhost:3000'
          const loginUrl = `${shellUrl}/auth/login?redirect=${encodeURIComponent(window.location.href)}`
          console.log('🔗 [HRMS] Redirecting to Shell login:', loginUrl)
          window.location.href = loginUrl
        } else if (!hasValidToken && store.isReady && store.isAuthenticated) {
          // Token missing but user is authenticated - don't redirect, let API handle it
          console.warn('⚠️ [HRMS] Token missing but user is authenticated - not redirecting (API will handle)')
        } else if (!store.isReady) {
          // Auth not ready - don't redirect
          console.log('⏳ [HRMS] Auth not ready yet - not redirecting')
        } else {
          console.log('✅ [HRMS] Token found after waiting - no redirect needed:', {
            hasValidToken,
            storeIsReady: store.isReady
          })
        }
      }, 5000) // 5s to allow for slow networks and async token transfer; never redirect when URL has token/code
      
      console.log('⏳ [HRMS] Redirect timeout set (5s) - will check for token again')
    } else if (hasAuthParamsInUrl) {
      console.log('⏳ [HRMS] URL has token/code - not setting redirect (dashboard stays open)')
    } else {
      console.log('⏳ [HRMS] Auth not ready yet - skipping redirect timeout (will check when ready)')
    }
    
    // Cleanup: Cancel timeout and unsubscribe from BroadcastChannel
    return () => {
      unsubscribe()
      if (fallbackTimer) clearTimeout(fallbackTimer)
      if (redirectTimeout) {
        clearTimeout(redirectTimeout)
        console.log('🧹 [HRMS] Redirect timeout cancelled')
      }

      // CRITICAL: set HttpOnly cookie for middleware, then remove URL params to avoid token leakage
      ;(async () => {
        try {
          await fetch('/api/auth/sync-token', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify({
              accessToken: tokenFromUrl,
              refreshToken: refreshToken || undefined,
            }),
          })
          console.log('🍪 [HRMS] Synced token to HttpOnly cookie (legacy URL token)')
        } catch (e) {
          console.warn('⚠️ [HRMS] Failed to sync token cookie (legacy URL token):', e)
        } finally {
          try {
            const url = new URL(window.location.href)
            url.searchParams.delete('token')
            url.searchParams.delete('user')
            url.searchParams.delete('refreshToken')
            window.history.replaceState({}, '', url.pathname + (url.search ? url.search : '') + url.hash)
            console.log('🔒 [HRMS] Removed legacy token params from URL')
          } catch {
            // ignore
          }
        }
      })()
    }
  }, [setAuth, isAuthReady]) // Added isAuthReady to dependencies
  
  // CRITICAL: Re-check token availability after token detection completes
  // This ensures tokenAvailable state is updated when token is detected
  useEffect(() => {
    if (typeof window === 'undefined') return
    
    // Re-check token after a short delay to allow token detection to complete
    const checkToken = () => {
      const tokenFromStorage = localStorage.getItem('access_token') || 
                              localStorage.getItem('accessToken') ||
                              localStorage.getItem('token')
      
      const store = useAuthStore.getState()
      const tokenFromStore = store.token
      
      const isValidToken = (token: string | null) => {
        if (!token) return false
        if (token.length <= 20) return false
        if (token.includes('mock') || token.startsWith('mock-')) return false
        return true
      }
      
      const hasValidToken = isValidToken(tokenFromStorage) || isValidToken(tokenFromStore)
      
      if (hasValidToken) {
        setTokenAvailable(true)
        console.log('✅ Token available for API calls (re-checked):', {
          fromStorage: !!tokenFromStorage,
          fromStore: !!tokenFromStore,
          tokenPreview: (tokenFromStorage || tokenFromStore)?.substring(0, 30) + '...'
        })
      } else {
        console.warn('⚠️ Token still not available after re-check:', {
          storageKeys: ['access_token', 'accessToken', 'token'].map(k => ({
            key: k,
            exists: !!localStorage.getItem(k),
            value: localStorage.getItem(k)?.substring(0, 30) || 'null'
          })),
          storeState: {
            hasToken: !!store.token,
            isReady: store.isReady,
            isAuthenticated: store.isAuthenticated
          }
        })
      }
    }
    
    // Check immediately
    checkToken()
    
    // Also check after short delays (in case token detection is still running)
    const timeout1 = setTimeout(checkToken, 100)
    const timeout2 = setTimeout(checkToken, 500)
    const timeout3 = setTimeout(checkToken, 1000)
    
    return () => {
      clearTimeout(timeout1)
      clearTimeout(timeout2)
      clearTimeout(timeout3)
    }
  }, []) // Run once on mount
  
  // Also re-check when auth store becomes ready
  useEffect(() => {
    if (isAuthReady) {
      const tokenFromStorage = localStorage.getItem('access_token') || 
                              localStorage.getItem('accessToken') ||
                              localStorage.getItem('token')
      const store = useAuthStore.getState()
      const tokenFromStore = store.token
      
      if (tokenFromStorage || tokenFromStore) {
        setTokenAvailable(true)
        console.log('✅ Token available after auth store ready')
      }
    }
  }, [isAuthReady])
  
  // Get user role from store (replaces localStorage)
  const userRole = user?.role || 'super-admin'

  const [stats, setStats] = useState({
    totalEmployees: 0,
    activeEmployees: 0,
    newHires: 0,
    attendanceRate: 0,
    totalStores: 0,
    avgSalary: 0,
    pendingLeaves: 0,
    performanceScore: 0,
    totalPrograms: 0,
    activePrograms: 0,
    totalEnrolled: 0,
    avgCoverage: 0,
    totalCost: 0,
    satisfaction: 0
  })

  const [error, setError] = useState<string | null>(null)
  const [recentActivities, setRecentActivities] = useState<Array<{
    id: number
    type: string
    employee: string
    department: string
    time: string
    status: string
  }>>([])

  const [departments, setDepartments] = useState<Array<{
    name: string
    employees: number
    growth: number
    color?: string
  }>>([])

  // HR Modules - stats will be populated from fetched data (NO MOCK DATA)
  const [hrModules, setHrModules] = useState([
    {
      id: 'employees',
      title: 'Employee Management',
      description: 'Manage employee records, profiles, and lifecycle',
      icon: Users,
      color: 'bg-blue-500',
      href: '/employees',
      stats: { total: 0, new: 0 } // Will be updated from API
    },
    {
      id: 'attendance',
      title: 'Attendance & Geofencing',
      description: 'Track attendance, location-based check-ins, and time management',
      icon: Clock,
      color: 'bg-teal-500',
      href: '/attendance',
      stats: { present: 0, late: 0 } // Will be updated from API
    },
    {
      id: 'performance',
      title: 'Performance Management',
      description: 'Reviews, goals, and performance tracking',
      icon: Award,
      color: 'bg-purple-500',
      href: '/performance',
      stats: { rating: 0, reviews: 0 } // Will be updated from API
    },
    {
      id: 'recruitment',
      title: 'Recruitment',
      description: 'Hiring pipeline and candidate management',
      icon: UserPlus,
      color: 'bg-orange-500',
      href: '/recruitment',
      stats: { open: 0, hired: 0 } // Will be updated from API
    },
    {
      id: 'training',
      title: 'Training & Development',
      description: 'Learning programs and skill development',
      icon: Award,
      color: 'bg-indigo-500',
      href: '/training',
      stats: { programs: 0, completed: 0 } // Will be updated from API
    },
    {
      id: 'payroll',
      title: 'Payroll Management',
      description: 'Salary processing and compensation',
      icon: DollarSign,
      color: 'bg-emerald-500',
      href: '/payroll',
      stats: { processed: 0, pending: 0 } // Will be updated from API
    },
    {
      id: 'benefits',
      title: 'Benefits & Wellness',
      description: 'Employee benefits and wellness programs',
      icon: Heart,
      color: 'bg-pink-500',
      href: '/benefits',
      stats: { enrolled: 0, programs: 0 } // Will be updated from API
    },
    {
      id: 'compliance',
      title: 'Compliance & Legal',
      description: 'Legal compliance and policy management',
      icon: Shield,
      color: 'bg-red-500',
      href: '/compliance',
      stats: { compliance: 0, pending: 0 } // Will be updated from API
    }
  ])

  // User role is now from Zustand store (no useEffect needed)

  // CRITICAL: Ensure token is available before making API calls
  useEffect(() => {
    if (typeof window === 'undefined') return
    
    // Check for token in localStorage (priority 1)
    const tokenFromStorage = localStorage.getItem('access_token') || 
                            localStorage.getItem('accessToken') ||
                            localStorage.getItem('token')
    
    // Check for token in Zustand store (priority 2)
    const store = useAuthStore.getState()
    const tokenFromStore = store.token
    
    // Validate token (not mock, sufficient length)
    const isValidToken = (token: string | null) => {
      if (!token) return false
      if (token.length <= 20) return false
      if (token.includes('mock') || token.startsWith('mock-')) return false
      return true
    }
    
    const hasValidToken = isValidToken(tokenFromStorage) || isValidToken(tokenFromStore)
    
    if (hasValidToken) {
      setTokenAvailable(true)
      console.log('✅ Token available for API calls')
    } else {
      setTokenAvailable(false)
      console.warn('⚠️ Token not available yet - waiting...')
    }
  }, [isAuthReady]) // Re-check when auth is ready

  // Fetch HR dashboard data from backend API (once per mount to avoid burst of requests)
  useEffect(() => {
    // CRITICAL: Wait for BOTH auth ready AND token available
    if (!isAuthReady || !tokenAvailable) {
      console.log('⏳ Waiting for auth ready:', isAuthReady, 'token available:', tokenAvailable)
      return
    }
    // Avoid duplicate fetch when multiple useEffects set tokenAvailable at 100ms/500ms/1000ms
    if (hasFetchedDashboardRef.current) {
      return
    }
    hasFetchedDashboardRef.current = true

    const fetchDashboardData = async () => {
      try {
        setIsLoading(true)
        
        // Double-check token before making API calls
        // CRITICAL: Check multiple sources and wait a bit if needed
        let finalToken = localStorage.getItem('access_token') || 
                        localStorage.getItem('accessToken') ||
                        localStorage.getItem('token') ||
                        useAuthStore.getState().token
        
        // If no token found, wait a bit and retry (token detection might still be running)
        if (!finalToken || finalToken.length <= 20 || finalToken.includes('mock')) {
          console.warn('⚠️ Token not found immediately, waiting 200ms and retrying...')
          await new Promise(resolve => setTimeout(resolve, 200))
          
          // Retry after wait
          finalToken = localStorage.getItem('access_token') || 
                      localStorage.getItem('accessToken') ||
                      localStorage.getItem('token') ||
                      useAuthStore.getState().token
        }
        
        if (!finalToken || finalToken.length <= 20 || finalToken.includes('mock')) {
          console.error('❌ No valid token found before API calls - aborting', {
            localStorage: {
              access_token: localStorage.getItem('access_token')?.substring(0, 30) || 'null',
              accessToken: localStorage.getItem('accessToken')?.substring(0, 30) || 'null',
              token: localStorage.getItem('token')?.substring(0, 30) || 'null',
              userData: localStorage.getItem('userData') ? 'exists' : 'null'
            },
            store: {
              token: useAuthStore.getState().token?.substring(0, 30) || 'null',
              isReady: useAuthStore.getState().isReady,
              isAuthenticated: useAuthStore.getState().isAuthenticated
            },
            urlParams: new URLSearchParams(window.location.search).get('token')?.substring(0, 30) || 'null',
            recommendation: 'Please log in via Shell first, then navigate to HRMS. Token should be passed via URL params.'
          })
          setError('Authentication required. Please log in again.')
          return
        }
        
        console.log('✅ Making API calls with token available:', {
          tokenPreview: finalToken.substring(0, 30) + '...',
          tokenLength: finalToken.length,
          source: localStorage.getItem('access_token') ? 'localStorage' : 'store'
        })
        
        // NO HARDCODED URL - All APIs use env variables via safeFetch
        // safeFetch automatically uses NEXT_PUBLIC_API_BASE_URL from env
        if (process.env.NEXT_PUBLIC_API_BASE_URL) {
          try {
            // Fetch HR dashboard stats (8s timeout so dashboard loads even if backend is slow)
            const statsResponse = await apiClient.get<{
              success: boolean
              data?: {
                totalEmployees?: number
                activeEmployees?: number
                newHires?: number
                attendanceRate?: number
                totalStores?: number
                avgSalary?: number
                pendingLeaves?: number
                performanceScore?: number
                totalPrograms?: number
                activePrograms?: number
                totalEnrolled?: number
                avgCoverage?: number
                totalCost?: number
                satisfaction?: number
              }
            }>('/api/hrms/dashboard/stats', { timeout: 8000 })

            // apiClient.get() returns AxiosResponse, so access response.data
            const responseData = statsResponse.data
            if (responseData?.success && responseData.data) {
              const fetchedStats = responseData.data
              setStats(prevStats => ({
                ...prevStats,
                ...fetchedStats
              }))
              
              // Update HR modules stats with real-time data
              setHrModules(prevModules => prevModules.map(module => {
                switch (module.id) {
                  case 'employees':
                    return { ...module, stats: { ...module.stats, total: fetchedStats.totalEmployees ?? module.stats.total, new: fetchedStats.newHires ?? module.stats.new } } as typeof module
                  case 'attendance':
                    return { ...module, stats: { ...module.stats, present: fetchedStats.activeEmployees ?? module.stats.present } } as typeof module
                  case 'performance':
                    return { ...module, stats: { ...module.stats, rating: fetchedStats.performanceScore ?? module.stats.rating } } as typeof module
                  case 'training':
                    return { ...module, stats: { ...module.stats, programs: fetchedStats.totalPrograms ?? fetchedStats.activePrograms ?? module.stats.programs } } as typeof module
                  case 'payroll':
                    return { ...module, stats: { ...module.stats, processed: fetchedStats.totalEmployees ?? module.stats.processed } } as typeof module
                  case 'benefits':
                    return { ...module, stats: { ...module.stats, enrolled: fetchedStats.totalEnrolled ?? module.stats.enrolled, programs: fetchedStats.totalPrograms ?? fetchedStats.activePrograms ?? module.stats.programs } } as typeof module
                  default:
                    return module
                }
              }))
            }

            // Fetch recent activities (short timeout so dashboard doesn't wait 30s if API is slow)
            try {
              const activitiesResponse = await apiClient.get<Array<{
                id: number
                type: string
                employee: string
                department: string
                time: string
                status: string
              }>>('/api/hrms/dashboard/recent-activities', { timeout: 8000 })

              // Handle response - apiClient.get() returns AxiosResponse, so access .data
              const responseData = activitiesResponse.data as any
              const activitiesData = Array.isArray(responseData) 
                ? responseData 
                : (Array.isArray(responseData?.data) ? responseData.data : [])
              
              if (Array.isArray(activitiesData) && activitiesData.length > 0) {
                setRecentActivities(activitiesData)
              } else {
                // Empty activities - expected when backend API not available
                setRecentActivities([])
              }
            } catch (error) {
              // Handle timeout / network errors – show empty activities, don't block dashboard
              console.warn('Recent activities unavailable (timeout or error):', (error as Error)?.message || error)
              setRecentActivities([])
            }

            // Fetch department stats (short timeout so dashboard doesn't wait 30s if API is slow)
            try {
              const departmentsResponse = await apiClient.get<Array<{
                name: string
                employees: number
                growth: number
                color?: string
              }>>('/api/hrms/dashboard/departments', { timeout: 8000 })

              // Handle response - apiClient.get() returns AxiosResponse, so access .data
              const responseData = departmentsResponse.data as any
              const departmentsData = Array.isArray(responseData)
                ? responseData
                : (Array.isArray(responseData?.data) ? responseData.data : [])
              
              if (Array.isArray(departmentsData)) {
                  // Preserve colors if not provided by API
                  const colorMap: Record<string, string> = {
                    'Optometry': 'bg-blue-500',
                    'Sales': 'bg-green-500',
                    'HR': 'bg-purple-500',
                    'Technology': 'bg-orange-500',
                    'Finance': 'bg-pink-500',
                    'Marketing': 'bg-indigo-500',
                    'Operations': 'bg-cyan-500'
                  }
                  setDepartments(departmentsData.map(dept => ({
                    ...dept,
                    color: dept.color || colorMap[dept.name] || 'bg-gray-500'
                  })))
                } else {
                  console.warn('Departments data is not an array:', departmentsData)
                  setDepartments([])
                }
            } catch (error) {
              // Handle timeout / network errors – show empty departments, don't block dashboard
              console.warn('Departments unavailable (timeout or error):', (error as Error)?.message || error)
              setDepartments([])
            }
          } catch (apiError) {
            // If API fails, show error - don't use mock data
            console.error('API fetch failed:', apiError)
            // Don't set error state - just log it and show empty/default data
            // This allows the dashboard to still render with default values
            console.warn('Dashboard will show default/empty data due to API errors')
          }
        } else {
          // No backend URL configured - show error
          console.error('No backend URL configured')
          setError('Backend API URL not configured')
        }
      } catch (error) {
        console.error('Error fetching HR dashboard data:', error)
        setError('Failed to load dashboard data')
      } finally {
        setIsLoading(false)
      }
    }

    fetchDashboardData()
  }, [isAuthReady, tokenAvailable]) // Wait for auth readiness AND token availability

  if (isLoading) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 dark:text-gray-400">Loading HRMS Dashboard...</p>
          </div>
        </div>
      </AppLayout>
    )
  }
  
  return (
    <AppLayout>

      {/* Header */}
      <div className="mb-4 sm:mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-2">
              HRMS Dashboard
            </h1>
            <p className="text-sm sm:text-base lg:text-lg text-gray-600 dark:text-gray-300">
              Complete Human Resource Management System
            </p>
          </div>
          <Navigation 
            showBackButton={true}
            backButtonText="← Back to Main Dashboard"
            className="flex-shrink-0"
          />
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-4 sm:mb-6">
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300">
          <CardContent className="p-3 sm:p-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <Users className="w-4 h-4 text-blue-600" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs text-slate-600 dark:text-slate-400 truncate">Total Employees</p>
                <p className="text-lg font-bold text-slate-900 dark:text-white truncate">{stats.totalEmployees.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300">
          <CardContent className="p-3 sm:p-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-green-100 dark:bg-green-900/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <Clock className="w-4 h-4 text-green-600" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs text-slate-600 dark:text-slate-400 truncate">Attendance Rate</p>
                <p className="text-lg font-bold text-slate-900 dark:text-white truncate">{stats.attendanceRate}%</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300">
          <CardContent className="p-3 sm:p-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <DollarSign className="w-4 h-4 text-purple-600" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs text-slate-600 dark:text-slate-400 truncate">Avg Salary</p>
                <p className="text-lg font-bold text-slate-900 dark:text-white truncate">₹{stats.avgSalary.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300">
          <CardContent className="p-3 sm:p-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-orange-100 dark:bg-orange-900/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <Award className="w-4 h-4 text-orange-600" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs text-slate-600 dark:text-slate-400 truncate">Performance</p>
                <p className="text-lg font-bold text-slate-900 dark:text-white truncate">{stats.performanceScore}/5</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Additional Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-4 sm:mb-6">
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300">
          <CardContent className="p-3 sm:p-4">
            <div className="flex items-center justify-between">
              <div className="min-w-0 flex-1">
                <p className="text-xs text-slate-600 dark:text-slate-400 truncate">New Hires This Month</p>
                <p className="text-lg font-bold text-slate-900 dark:text-white truncate">{stats.newHires}</p>
              </div>
              <div className="w-8 h-8 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center flex-shrink-0 ml-2">
                <UserPlus className="w-4 h-4 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300">
          <CardContent className="p-3 sm:p-4">
            <div className="flex items-center justify-between">
              <div className="min-w-0 flex-1">
                <p className="text-xs text-slate-600 dark:text-slate-400 truncate">Pending Leaves</p>
                <p className="text-lg font-bold text-slate-900 dark:text-white truncate">{stats.pendingLeaves}</p>
              </div>
              <div className="w-8 h-8 bg-yellow-100 dark:bg-yellow-900/20 rounded-full flex items-center justify-center flex-shrink-0 ml-2">
                <Calendar className="w-4 h-4 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300 sm:col-span-2 lg:col-span-1">
          <CardContent className="p-3 sm:p-4">
            <div className="flex items-center justify-between">
              <div className="min-w-0 flex-1">
                <p className="text-xs text-slate-600 dark:text-slate-400 truncate">Total Stores</p>
                <p className="text-lg font-bold text-slate-900 dark:text-white truncate">{stats.totalStores}</p>
              </div>
              <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center flex-shrink-0 ml-2">
                <Building2 className="w-4 h-4 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-6">
        {/* Department Overview */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-bold text-slate-900 dark:text-white">Department Overview</CardTitle>
            <CardDescription className="text-xs text-slate-600 dark:text-slate-300">Employee distribution by department</CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-2">
              {departments.map((dept) => (
                <div key={dept.name} className="flex items-center justify-between p-2 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                  <div className="flex items-center space-x-2 min-w-0 flex-1">
                    <div className={`w-2 h-2 rounded-full ${dept.color} flex-shrink-0`}></div>
                    <span className="font-medium text-slate-900 dark:text-white text-xs truncate">{dept.name}</span>
                  </div>
                  <div className="flex items-center space-x-2 flex-shrink-0">
                    <span className="text-xs text-slate-600 dark:text-slate-400">{dept.employees}</span>
                    <span className="text-xs font-medium text-green-600">+{dept.growth}%</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activities */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-bold text-slate-900 dark:text-white">Recent Activities</CardTitle>
            <CardDescription className="text-xs text-slate-600 dark:text-slate-300">Latest HR activities and updates</CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-2">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-center space-x-2 p-2 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                  <div className="w-5 h-5 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <TrendingUp className="w-3 h-3 text-blue-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-slate-900 dark:text-white truncate">
                      {activity.type === 'hire' && 'New hire: '}
                      {activity.type === 'leave' && 'Leave request: '}
                      {activity.type === 'promotion' && 'Promotion: '}
                      {activity.type === 'training' && 'Training: '}
                      {activity.type === 'attendance' && 'Attendance: '}
                      {activity.employee}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{toDeptValue(activity.department)} • {activity.time}</p>
                  </div>
                  <span className={`px-1.5 py-0.5 text-xs font-medium rounded-full flex-shrink-0 ${
                    activity.status === 'completed' ? 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400' :
                    activity.status === 'pending' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400' :
                    'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400'
                  }`}>
                    {activity.status}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* HR Modules Grid */}
      <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-bold text-slate-900 dark:text-white">HR Management Modules</CardTitle>
          <CardDescription className="text-xs text-slate-600 dark:text-slate-300">Access all HR management features</CardDescription>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            {hrModules.map((module) => {
              const Icon = module.icon
              return (
                <div
                  key={module.id}
                  onClick={() => router.push(module.href)}
                  className="p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-600/50 cursor-pointer transition-all duration-300 hover:shadow-lg"
                >
                  <div className="flex items-center space-x-2 mb-2">
                    <div className={`w-8 h-8 ${module.color} rounded-lg flex items-center justify-center flex-shrink-0`}>
                      <Icon className="w-4 h-4 text-white" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-semibold text-slate-900 dark:text-white text-xs truncate">{module.title}</h3>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 mb-2">{module.description}</p>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-500 dark:text-slate-400">Stats</span>
                    <span className="font-medium text-slate-900 dark:text-white truncate">
                      {Object.values(module.stats)[0]} {Object.keys(module.stats)[0]}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </AppLayout>
  )
}