'use client'

import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { Eye,
  EyeOff,
  User as UserIcon,
  Lock,
  Smartphone,
  AlertCircle,
  Mail,
  Key,
  Check} from 'lucide-react'
// Types moved to shared - using authStore directly
import type { User } from '@etelios/shared/stores'
import { getHRMSUrl, buildMicroserviceUrl } from '@/lib/microservice-urls'
import { useAuthStore, transferTokenToMFE } from '@etelios/shared'

export default function LoginPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { setAuth } = useAuthStore()
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  })
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [successMessage, setSuccessMessage] = useState<string | null>(null)
  
  // Check for success messages from URL params
  useEffect(() => {
    const message = searchParams?.get('message')
    if (message === 'password_changed') {
      setSuccessMessage('Password changed successfully! Please login with your new password.')
      // Clear message from URL after 5 seconds
      setTimeout(() => {
        setSuccessMessage(null)
      }, 5000)
    }
  }, [searchParams])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}
    
    if (!formData.email) {
      newErrors.email = 'Email is required'
    } else {
      // Support both email and employee-id style logins.
      // If it looks like an email, validate basic email structure; otherwise allow it.
      const looksLikeEmail = formData.email.includes('@')
      if (looksLikeEmail && !/\S+@\S+\.\S+/.test(formData.email)) {
        newErrors.email = 'Email is invalid'
      }
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required'
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    e.stopPropagation() // Prevent event bubbling
    
    if (!validateForm()) return
    
    setIsLoading(true)
    setErrors({})
    
    try {
      // CRITICAL: Server-driven authentication with server-side redirect
      // Server sets HttpOnly cookie and returns HTTP redirect (307/308)
      // We intercept the redirect and manually navigate to ensure cookie is sent
      
      console.log('🔐 Starting login process...')
      
      // Call login API - server sets cookie and returns JSON with redirect path
      const loginResponse = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
          rememberMe: formData.rememberMe
        }),
        credentials: 'include', // Important: include cookies
        // No redirect: 'manual' needed - server returns JSON response
      })
      
      console.log('📡 Login response status:', loginResponse.status)
      console.log('📡 Login response type:', loginResponse.type)
      
      // Check if response is successful (200 OK)
      if (loginResponse.ok) {
        // Server returned JSON response with redirect path
        const data = await loginResponse.json()
        console.log('📦 Login response data:', data)
        
        // CRITICAL: Store access token in localStorage for client-side API calls
        // Backend expects Authorization: Bearer <token> header
        // HttpOnly cookie is for server-side API routes, localStorage is for client-side
        const accessToken = data.accessToken || data.data?.accessToken
        if (accessToken) {
          localStorage.setItem('access_token', accessToken)
          console.log('✅ Stored access token in localStorage for client-side API calls')
          
          // Dispatch event to notify Sidebar to update menu items with tokens
          if (typeof window !== 'undefined') {
            window.dispatchEvent(new Event('tokenUpdated'))
            console.log('📢 [Shell Login] Dispatched tokenUpdated event for Sidebar')
          }
        } else {
          console.warn('⚠️ No accessToken in login response - client-side API calls may fail')
        }
        
        // Store refresh token from backend response (if available)
        const refreshToken = data.refreshToken || data.data?.refreshToken
        if (refreshToken && !refreshToken.includes('mock') && !refreshToken.startsWith('mock-')) {
          localStorage.setItem('refresh_token', refreshToken)
          localStorage.setItem('refreshToken', refreshToken) // Also store camelCase variant
          console.log('✅ Stored refresh token in localStorage')
        } else if (refreshToken) {
          console.warn('⚠️ Mock refresh token detected, not storing:', refreshToken?.substring(0, 30))
          // Remove any existing mock refresh token
          localStorage.removeItem('refresh_token')
          localStorage.removeItem('refreshToken')
        }
        
        // CRITICAL: Update Zustand store with user data and tokens
        // This ensures the dashboard page sees authenticated state immediately
        const user = data.user || data.data?.user
        
        if (user && accessToken) {
          console.log('✅ Updating Zustand auth store with user data')
          setAuth(user, accessToken, refreshToken || '')
          console.log('✅ Zustand store updated - user authenticated:', user.email || user.name)
          
          // CRITICAL: Store user data in localStorage for cross-origin token transfer
          // HRMS needs to read this when receiving token via URL params
          // Store as both user_data (Zustand persist format) and userData (legacy)
          try {
            localStorage.setItem('user_data', JSON.stringify(user))
            localStorage.setItem('userData', JSON.stringify(user)) // Legacy support
            console.log('✅ User data stored in localStorage for cross-origin transfer')
          } catch (e) {
            console.error('❌ Failed to store user data in localStorage:', e)
          }
          
          // BROADCAST TOKEN TO ALL TABS/WINDOWS (for cross-tab/origin communication)
          const hrmsUrl = process.env.NEXT_PUBLIC_HRMS_URL
          if (hrmsUrl) {
            try {
              transferTokenToMFE(accessToken, hrmsUrl, user, refreshToken || '')
              console.log('✅ Token broadcasted via BroadcastChannel for cross-tab/origin transfer')
            } catch (error) {
              console.warn('⚠️ Failed to broadcast token (non-critical):', error)
              // Non-critical - URL params will still work
            }
          }
        } else {
          console.warn('⚠️ Missing user or accessToken in response, cannot update Zustand store')
        }
        
        // ✅ FIRST LOGIN FLOW: Check for mustChangePassword flag
        const mustChangePassword = data.mustChangePassword || 
                                   data.data?.mustChangePassword || 
                                   user?.mustChangePassword || 
                                   user?.passwordTemporary
        
        if (mustChangePassword) {
          console.log('🔐 [First Login] mustChangePassword detected - redirecting to change password')
          
          // Store access token temporarily for password change API
          if (accessToken) {
            sessionStorage.setItem('temp_auth_token', accessToken)
          }
          
          // Redirect to change password page with reason
          router.push('/auth/change-password?reason=first_login')
          return
        }
        
        // ✅ SUPER ADMIN REDIRECT: Route to Admin MFE Super Admin Dashboard
        const userRole = user?.role?.toLowerCase()
        if (userRole === 'superadmin' || userRole === 'super-admin') {
          console.log('🔐 [Super Admin] Redirecting to Admin MFE Super Admin Dashboard')
          const adminMfeUrl = process.env.NEXT_PUBLIC_ADMIN_URL || 'http://localhost:3006'
          const superAdminUrl = `${adminMfeUrl}/super-admin`
          
          // Store user data in localStorage for Admin MFE
          try {
            localStorage.setItem('user_data', JSON.stringify(user))
            localStorage.setItem('userData', JSON.stringify(user))
          } catch (e) {
            console.error('Failed to store user data:', e)
          }
          
          // Pass token to Admin MFE via URL params (Navigation SDK will handle it)
          if (accessToken) {
            const urlWithToken = `${superAdminUrl}?_auth_code=${encodeURIComponent(accessToken)}`
            console.log('🚀 [Super Admin] Navigating to:', urlWithToken)
            window.location.href = urlWithToken
            return
          }
        }
        
        // Get redirect path from JSON response
        let redirectUrl = data.redirectPath || '/dashboard'
        
        console.log('🔍 [Shell Login] Starting token transfer logic:', {
          redirectPath: data.redirectPath,
          redirectUrl,
          currentOrigin: window.location.origin,
          hrmsUrl: process.env.NEXT_PUBLIC_HRMS_URL,
          hasAccessToken: !!accessToken,
          hasUser: !!user
        })
        
        // CRITICAL: ALWAYS pass token if redirecting to HRMS or different origin
        // This ensures HRMS can store the token in its own localStorage
        // Uses environment variables instead of hardcoded ports
        if (accessToken) {
          const currentOrigin = window.location.origin // e.g., http://localhost:3000
          const hrmsUrl = process.env.NEXT_PUBLIC_HRMS_URL // e.g., http://localhost:3002
          let shouldPassToken = false
          
          console.log('🔍 [Shell Login] Token transfer check:', {
            currentOrigin,
            hrmsUrl,
            redirectUrl,
            redirectUrlStartsWithHttp: redirectUrl.startsWith('http')
          })
          
          // Strategy 1: Check if redirect is to different origin (most reliable)
          try {
            const redirectUrlObj = redirectUrl.startsWith('http') 
              ? new URL(redirectUrl) 
              : new URL(redirectUrl, currentOrigin)
            
            console.log('🔍 [Shell Login] Strategy 1 - URL parsing:', {
              redirectUrl,
              redirectUrlObjOrigin: redirectUrlObj.origin,
              currentOrigin,
              isDifferentOrigin: redirectUrlObj.origin !== currentOrigin
            })
            
            if (redirectUrlObj.origin !== currentOrigin) {
              shouldPassToken = true
              console.log('✅ [Shell Login] Strategy 1 SUCCESS - Cross-origin redirect detected:', redirectUrlObj.origin, '≠', currentOrigin)
            } else {
              console.log('ℹ️ [Shell Login] Strategy 1 - Same origin, checking other strategies')
            }
          } catch (e) {
            // URL parsing failed - continue to other checks
            console.warn('⚠️ [Shell Login] Strategy 1 FAILED - Failed to parse redirect URL:', e)
          }
          
          // Strategy 2: If HRMS URL is configured, check if redirect is to HRMS
          if (hrmsUrl && !shouldPassToken) {
            try {
              const hrmsUrlObj = new URL(hrmsUrl)
              const redirectUrlObj = redirectUrl.startsWith('http') 
                ? new URL(redirectUrl) 
                : new URL(redirectUrl, currentOrigin)
              
              console.log('🔍 [Shell Login] Strategy 2 - HRMS URL check:', {
                hrmsUrlObjOrigin: hrmsUrlObj.origin,
                redirectUrlObjOrigin: redirectUrlObj.origin,
                originsMatch: redirectUrlObj.origin === hrmsUrlObj.origin,
                redirectUrlIncludesHrmsUrl: redirectUrl.includes(hrmsUrl),
                redirectUrlIncludesHrmsPathname: redirectUrl.includes(hrmsUrlObj.pathname)
              })
              
              // Check if redirect is to HRMS origin
              if (redirectUrlObj.origin === hrmsUrlObj.origin) {
                shouldPassToken = true
                console.log('✅ [Shell Login] Strategy 2 SUCCESS - Redirect to HRMS detected - passing token')
              }
              // Also check if redirect path suggests HRMS (e.g., contains HRMS pathname)
              else if (redirectUrl.includes(hrmsUrlObj.pathname) || redirectUrl.includes(hrmsUrl)) {
                shouldPassToken = true
                console.log('✅ [Shell Login] Strategy 2 SUCCESS - HRMS URL pattern detected in redirect path')
              } else {
                console.log('ℹ️ [Shell Login] Strategy 2 - No HRMS match, checking Strategy 3')
              }
            } catch (e) {
              // Invalid HRMS URL or redirect URL, skip
              console.warn('⚠️ [Shell Login] Strategy 2 FAILED - Failed to parse HRMS URL or redirect URL:', e)
            }
          } else if (!hrmsUrl) {
            console.warn('⚠️ [Shell Login] Strategy 2 SKIPPED - NEXT_PUBLIC_HRMS_URL not configured')
          } else {
            console.log('ℹ️ [Shell Login] Strategy 2 SKIPPED - shouldPassToken already true')
          }
          
          // Strategy 3: If redirect path suggests HRMS (e.g., /hrms, /employees, etc.)
          // This is a fallback for when redirect path is relative
          // BUT ONLY if different origin - same origin uses cookies!
          if (!shouldPassToken && hrmsUrl) {
            try {
              const redirectUrlObj = redirectUrl.startsWith('http') 
                ? new URL(redirectUrl) 
                : new URL(redirectUrl, currentOrigin)
              
              // CRITICAL: Only pass token if truly different origin
              if (redirectUrlObj.origin !== currentOrigin) {
                const hrmsPaths = ['/hrms', '/employees', '/dashboard', '/roster', '/payroll', '/attendance']
                const isHrmsPath = hrmsPaths.some(path => redirectUrl.includes(path))
                console.log('🔍 [Shell Login] Strategy 3 - HRMS path check (cross-origin only):', {
                  hrmsPaths,
                  redirectUrl,
                  isHrmsPath,
                  redirectOrigin: redirectUrlObj.origin,
                  currentOrigin,
                  isDifferentOrigin: redirectUrlObj.origin !== currentOrigin
                })
                if (isHrmsPath) {
                  shouldPassToken = true
                  console.log('✅ [Shell Login] Strategy 3 SUCCESS - Cross-origin HRMS path detected - passing token')
                } else {
                  console.log('ℹ️ [Shell Login] Strategy 3 - No HRMS path match')
                }
              } else {
                console.log('ℹ️ [Shell Login] Strategy 3 SKIPPED - Same origin (/dashboard on :3000) - using cookies, NOT URL tokens')
              }
            } catch (e) {
              console.warn('⚠️ [Shell Login] Strategy 3 FAILED - URL parsing error:', e)
            }
          } else if (!hrmsUrl) {
            console.warn('⚠️ [Shell Login] Strategy 3 SKIPPED - NEXT_PUBLIC_HRMS_URL not configured')
          } else {
            console.log('ℹ️ [Shell Login] Strategy 3 SKIPPED - shouldPassToken already true')
          }
          
          console.log('🔍 [Shell Login] Final decision:', {
            shouldPassToken,
            redirectUrl,
            willAddToken: shouldPassToken
          })
          
          if (shouldPassToken) {
            // SECURITY: Use one-time code instead of token in URL
            try {
              const { storeTokenWithCode } = await import('@etelios/shared/lib/secure-token-transfer')
              const code = storeTokenWithCode(accessToken, user, refreshToken || undefined)
              
              const separator = redirectUrl.includes('?') ? '&' : '?'
              redirectUrl = `${redirectUrl}${separator}code=${encodeURIComponent(code)}`
              
              console.log('🔐 [Shell Login] Secure code generated and added to redirect URL (token not exposed)')
            } catch (error) {
              console.error('❌ [Shell Login] Failed to use secure token transfer, falling back to direct token (INSECURE):', error)
              // Fallback: Use direct token (INSECURE - should not happen in production)
              if (process.env.NODE_ENV === 'development') {
                const separator = redirectUrl.includes('?') ? '&' : '?'
                redirectUrl = `${redirectUrl}${separator}token=${encodeURIComponent(accessToken)}`
                if (user) {
                  try {
                    const userDataEncoded = btoa(JSON.stringify(user))
                    redirectUrl = `${redirectUrl}&user=${encodeURIComponent(userDataEncoded)}`
                  } catch (e) {
                    console.error('❌ Failed to encode user data for URL:', e)
                  }
                }
                if (refreshToken && !refreshToken.includes('mock') && !refreshToken.startsWith('mock-')) {
                  redirectUrl = `${redirectUrl}&refreshToken=${encodeURIComponent(refreshToken)}`
                }
              }
            }
          } else {
            console.log('ℹ️ Token not added to redirect URL (same origin or not HRMS)')
          }
        }
        
        console.log('✅ Login successful, server returned redirect path:', redirectUrl)
        console.log('🍪 HttpOnly cookie set by server in response headers')
        console.log('💾 Access token stored in localStorage for Authorization header')
        console.log('🔄 Zustand store updated with auth state')
        
        // CRITICAL: The cookie is set in the API response headers
        // But we need to ensure it's processed before navigation
        // HttpOnly cookies are processed synchronously by the browser
        // However, we add a delay to be safe
        
        console.log('⏳ Navigating immediately - HttpOnly cookies are synchronous')
        
        // PERFORMANCE OPTIMIZATION: HttpOnly cookies are set synchronously by browser
        // No need to wait - navigation happens immediately
        // Zustand store is already updated synchronously via setAuth()
        // Cookie will be sent with next request automatically
        
        // Verify cookie is set before navigation
        // NOTE: HttpOnly cookies won't appear in document.cookie
        // But we can check the verification cookie if it exists
        const cookies = document.cookie.split(';').map(c => c.trim())
        const hasAccessTokenCheck = cookies.some(c => c.startsWith('access_token_check='))
        console.log('🍪 Cookie check before navigation:', {
          hasAccessTokenCheck, // This is the non-HttpOnly verification cookie
          cookieCount: cookies.length,
          cookies: cookies.filter(c => c.includes('token') || c.includes('auth') || c.includes('check')),
          note: 'HttpOnly access_token cookie will not appear in document.cookie (this is expected)'
        })
        
        // CRITICAL: Even if we can't see HttpOnly cookie, it should be set by server
        // The verification cookie confirms the server is setting cookies
        if (!hasAccessTokenCheck) {
          console.warn('⚠️ Verification cookie not found - server might not be setting cookies properly')
        }
        
        console.log('🚀 Navigating to:', redirectUrl)
        console.log('📍 Current URL before navigation:', window.location.href)
        
        // CRITICAL: Use window.location.href (not replace) for this case
        // href ensures the cookie is definitely sent with the request
        // Full page navigation guarantees middleware sees the cookie
        window.location.href = redirectUrl
        
        // IMPORTANT: Don't return immediately - let the navigation happen
        // But also don't execute any more code
        return
      }
      
      // Fallback: Check for redirect status (307, 308) or opaque redirect (status 0)
      // This is for backward compatibility if server still returns redirect
      const isRedirect = loginResponse.status === 307 || 
                        loginResponse.status === 308 || 
                        (loginResponse.status === 0 && loginResponse.type === 'opaqueredirect')
      
      if (isRedirect) {
        // Server returned redirect - cookie is already set in response headers
        let redirectUrl = '/dashboard'
        
        // Try to get redirect URL from custom header first (most reliable)
        try {
          const customRedirectPath = loginResponse.headers.get('X-Redirect-Path')
          if (customRedirectPath) {
            redirectUrl = customRedirectPath.startsWith('/') ? customRedirectPath : `/${customRedirectPath}`
            console.log('📍 Custom redirect path found:', redirectUrl)
          } else {
            // Fallback to Location header (might not be accessible for opaque redirects)
            const location = loginResponse.headers.get('Location')
            if (location) {
              // Location header might be a full URL or relative path
              // Extract pathname if it's a full URL
              try {
                const url = new URL(location, window.location.origin)
                redirectUrl = url.pathname + url.search + url.hash
              } catch {
                // If URL parsing fails, assume it's already a relative path
                redirectUrl = location.startsWith('/') ? location : `/${location}`
              }
              console.log('📍 Location header found:', location, '→ Using path:', redirectUrl)
            } else {
              console.warn('⚠️ Neither X-Redirect-Path nor Location header found, using default:', redirectUrl)
            }
          }
        } catch (e) {
          // Headers not accessible (opaque redirect)
          console.warn('⚠️ Headers not accessible, using default:', redirectUrl)
        }
        
        console.log('✅ Login successful, server redirected to:', redirectUrl)
        console.log('🍪 HttpOnly cookie set by server in response headers')
        
        // PERFORMANCE: HttpOnly cookies are set synchronously by browser
        // No wait needed - navigation happens immediately
        console.log('🚀 Navigating immediately - cookies are synchronous')
        window.location.href = redirectUrl
        return
      }
      
      // Check for error status (4xx, 5xx)
      if (loginResponse.status >= 400) {
        const errorData = await loginResponse.json().catch(() => ({}))
        console.error('❌ Login failed:', loginResponse.status, errorData)
        setErrors({ 
          general: errorData.message || errorData.error || 'Login failed. Please check your credentials.' 
        })
        setIsLoading(false)
        return
      }
      
      // Status 0 might also indicate a network error, but if it's not a redirect, try default
      if (loginResponse.status === 0 && loginResponse.type !== 'opaqueredirect') {
        console.warn('⚠️ Network error or CORS issue - status 0, attempting default redirect')
        await new Promise(resolve => setTimeout(resolve, 300))
        window.location.href = '/dashboard'
        return
      }
      
      // If we get here, something unexpected happened
      console.error('❌ Unexpected response:', {
        status: loginResponse.status,
        type: loginResponse.type
      })
      setErrors({ general: 'Unexpected response from server. Please try again.' })
      setIsLoading(false)
    } catch (error: any) {
      console.error('❌ Login error:', error)
      console.error('Error details:', {
        message: error.message,
        stack: error.stack,
        name: error.name
      })
      setErrors({ 
        general: error.message || 'Login failed. Please check your credentials and try again.' 
      })
      setIsLoading(false)
    } finally {
      // CRITICAL: Only reset loading state if still on login page
      // If redirect happened, we're already on a different page
      // Don't reset state if redirect is in progress (prevents blocking redirect)
      // Check immediately (not in setTimeout) to avoid interfering with redirect
      if (typeof window !== 'undefined' && window.location.pathname === '/auth/login') {
        setIsLoading(false)
      }
    }
  }



  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-teal-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Main Container */}
        <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm border border-gray-300/30 dark:border-gray-700/50 rounded-2xl shadow-2xl overflow-hidden">
          
          {/* Header Section */}
          <div className="bg-gradient-to-r from-blue-800 via-blue-900 to-blue-800 p-8">
            <div className="flex items-center justify-center mb-6">
              {/* Etelios Logo */}
              <div className="flex items-center justify-center">
                <img
                  src="/Etelios.png"
                  alt="Etelios Logo"
                  className="h-16 sm:h-20 object-contain"
                  style={{
                    maxHeight: '80px',
                  }}
                  onError={(e) => {
                    console.error('Logo image failed to load:', e);
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
            </div>
            <div className="text-center">
              <h1 className="text-3xl font-bold text-white mb-2">LOGIN</h1>
              <p className="text-blue-200 text-lg">your business operating system</p>
            </div>
          </div>

          <div className="p-8">
            {/* Login Form Section */}
            <div className="max-w-md mx-auto">
              <div className="bg-white/10 dark:bg-gray-700/20 backdrop-blur-sm border border-white/20 dark:border-gray-600/20 rounded-xl p-6 shadow-lg transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
                <h2 className="text-xl font-bold text-center text-gray-900 dark:text-white mb-6">
                  LOGIN FORM
                </h2>
                
                {/* Success Message Banner */}
                {successMessage && (
                  <div className="mb-4 bg-green-50 dark:bg-green-900/20 border-2 border-green-500 dark:border-green-600 rounded-lg p-4">
                    <div className="flex items-center">
                      <Check className="h-5 w-5 text-green-600 dark:text-green-400 mr-3 flex-shrink-0" />
                      <p className="text-sm font-medium text-green-800 dark:text-green-200">
                        {successMessage}
                      </p>
                    </div>
                  </div>
                )}
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* General Error Display */}
                  {errors.general && (
                    <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
                      <div className="flex items-center">
                        <AlertCircle className="h-5 w-5 text-red-500 mr-2" />
                        <p className="text-sm text-red-700 dark:text-red-300">{errors.general}</p>
                      </div>
                    </div>
                  )}

                  {/* Email/Employee ID Field */}
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Email/Employee ID:
                    </Label>
                    <div className="relative">
                      <UserIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="Enter your email or employee ID"
                        value={formData.email}
                        onChange={handleInputChange}
                        className={`pl-10 h-12 text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 ${errors.email ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/20' : 'border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'}`}
                      />
                    </div>
                    {errors.email && (
                      <p className="text-sm text-red-600 dark:text-red-400 flex items-center font-medium">
                        <AlertCircle className="h-4 w-4 mr-1" />
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Password Field */}
                  <div className="space-y-2">
                    <Label htmlFor="password" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Password:
                    </Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        id="password"
                        name="password"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Enter your password"
                        value={formData.password}
                        onChange={handleInputChange}
                        className={`pl-10 pr-10 h-12 text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 ${errors.password ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/20' : 'border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'}`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                    {errors.password && (
                      <p className="text-sm text-red-600 dark:text-red-400 flex items-center font-medium">
                        <AlertCircle className="h-4 w-4 mr-1" />
                        {errors.password}
                      </p>
                    )}
                  </div>


                  {/* Remember Me */}
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="rememberMe"
                      name="rememberMe"
                      checked={formData.rememberMe}
                      onCheckedChange={(checked) => 
                        setFormData(prev => ({ ...prev, rememberMe: checked as boolean }))
                      }
                      className="border-gray-300 dark:border-gray-600 data-[state=checked]:bg-blue-500 data-[state=checked]:border-blue-500"
                    />
                    <Label htmlFor="rememberMe" className="text-sm text-gray-700 dark:text-gray-300">
                      Remember Me
                    </Label>
                  </div>

                  {/* Login Button */}
                  <Button
                    type="submit"
                    className="w-full h-12 text-base font-semibold bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <div className="flex items-center">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Logging in...
                      </div>
                    ) : (
                      'LOGIN'
                    )}
                  </Button>

                  {/* Forgot Password */}
                  <div className="text-center">
                    <button
                      type="button"
                      onClick={() => router.push('/auth/forgot-password')}
                      className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 hover:underline font-medium transition-colors"
                    >
                      Forgot Password?
                    </button>
                  </div>

                </form>
              </div>
            </div>

            {/* Alternative Login Methods */}
            <div className="mt-8">
              <div className="bg-white/10 dark:bg-gray-700/20 backdrop-blur-sm border border-white/20 dark:border-gray-600/20 rounded-xl p-4 md:p-6 shadow-lg transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
                <h3 className="text-base md:text-lg font-bold text-center text-gray-900 dark:text-white mb-3 md:mb-4">
                  ALTERNATIVE LOGIN METHODS
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4">
                  <Button 
                    variant="outline" 
                    className="flex items-center justify-center p-4 md:p-6 h-auto min-h-[60px] md:min-h-[80px] border-gray-300 dark:border-gray-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-400 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 transform hover:scale-110 active:scale-95 shadow-md hover:shadow-lg w-full"
                    onClick={() => {
                      router.push('/auth/2fa')
                    }}
                  >
                    <Smartphone className="h-6 w-6 md:h-8 md:w-8 text-blue-500" />
                  </Button>
                  <Button 
                    variant="outline" 
                    className="flex items-center justify-center p-4 md:p-6 h-auto min-h-[60px] md:min-h-[80px] border-gray-300 dark:border-gray-600 hover:bg-green-50 dark:hover:bg-green-900/20 hover:border-green-400 text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 transition-all duration-300 transform hover:scale-110 active:scale-95 shadow-md hover:shadow-lg w-full"
                    onClick={() => {
                      router.push('/auth/2fa')
                    }}
                  >
                    <Key className="h-6 w-6 md:h-8 md:w-8 text-green-500" />
                  </Button>
                  <Button 
                    variant="outline" 
                    className="flex items-center justify-center p-4 md:p-6 h-auto min-h-[60px] md:min-h-[80px] border-gray-300 dark:border-gray-600 hover:bg-purple-50 dark:hover:bg-purple-900/20 hover:border-purple-400 text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-all duration-300 transform hover:scale-110 active:scale-95 shadow-md hover:shadow-lg w-full"
                    onClick={() => {
                      router.push('/auth/2fa')
                    }}
                  >
                    <Mail className="h-6 w-6 md:h-8 md:w-8 text-purple-500" />
                  </Button>
                  <Button 
                    variant="outline" 
                    className="flex items-center justify-center p-4 md:p-6 h-auto min-h-[60px] md:min-h-[80px] border-gray-300 dark:border-gray-600 hover:bg-orange-50 dark:hover:bg-orange-900/20 hover:border-orange-400 text-gray-700 dark:text-gray-300 hover:text-orange-600 dark:hover:text-orange-400 transition-all duration-300 transform hover:scale-110 active:scale-95 shadow-md hover:shadow-lg w-full"
                    onClick={() => {
                      alert('SSO Login - Coming Soon!')
                    }}
                  >
                    <Key className="h-6 w-6 md:h-8 md:w-8 text-orange-500" />
                  </Button>
                </div>
              </div>
            </div>


          </div>
        </div>
      </div>
    </div>
  )
}


