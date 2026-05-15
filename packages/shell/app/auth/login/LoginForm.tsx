'use client'

import { useState, useEffect, useMemo } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { getConfiguredAdminMfeBaseUrl, getHRMSUrl } from '@/lib/microservice-urls'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { Eye,
  EyeOff,
  User as UserIcon,
  Lock,
  Shield,
  AlertCircle,
  Check,
  CheckCircle,
  Loader2} from 'lucide-react'
import {
  ensureEffectivePermissionsLoaded,
  normalizeTenantIdForUpstream,
  resolvePostLoginShellPath,
  parseDefaultLandingPath,
  transferTokenToMFE,
  useAuthStore,
  parseEffectiveCodesFromJwtToken,
  hasAnyPermission,
  PLATFORM_SUPER_ADMIN_IDENTITY_CODES,
} from '@etelios/shared'
import { setAccessToken, setRefreshToken, setUserDataJson } from '@etelios/shared/lib/auth/tokenManager'
import { postShellAuthLoginForm } from '@/core/api/shellAuthFormsApi'

export function LoginForm() {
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
  const [detectedTenantId, setDetectedTenantId] = useState('')
  const [tenantLookupStatus, setTenantLookupStatus] = useState<'idle' | 'loading' | 'found' | 'not-found'>('idle')

  // Inferred from URL/localStorage/subdomain — used as fallback when the
  // email-based lookup hasn't resolved a tenant yet.
  const inferredTenantId = useMemo(() => {
    if (typeof window === 'undefined') return ''
    const fromQuery =
      searchParams?.get('tenantId') ||
      searchParams?.get('tenant') ||
      searchParams?.get('tenantSlug') ||
      ''
    if (fromQuery.trim()) return fromQuery.trim().toLowerCase()

    const fromStorage =
      localStorage.getItem('tenantId') ||
      localStorage.getItem('tenant_id') ||
      localStorage.getItem('tenant') ||
      ''
    if (fromStorage.trim()) return fromStorage.trim().toLowerCase()

    const host = window.location.hostname || ''
    const part = host.split('.')[0] || ''
    if (host.includes('.') && part && !['www', 'app', 'localhost', '127'].includes(part)) {
      return part.trim().toLowerCase()
    }
    return ''
  }, [searchParams])

  // Auto-detected wins; falls back to inferred for the submit payload.
  const tenantId = detectedTenantId || inferredTenantId

  const lookupTenant = async (email: string) => {
    if (!email || !email.includes('@') || !email.includes('.')) {
      setTenantLookupStatus('idle')
      setDetectedTenantId('')
      return
    }
    setTenantLookupStatus('loading')
    try {
      const res = await fetch(`/api/auth/tenant-lookup?email=${encodeURIComponent(email)}`)
      const data = await res.json().catch(() => ({}))
      if (data?.found && data?.tenantId) {
        setDetectedTenantId(String(data.tenantId).trim().toLowerCase())
        setTenantLookupStatus('found')
      } else {
        setDetectedTenantId('')
        setTenantLookupStatus('not-found')
      }
    } catch {
      setDetectedTenantId('')
      setTenantLookupStatus('idle')
    }
  }

  // Debounced lookup while typing (500ms). onBlur also triggers it for
  // the case where the user tabs out without pausing.
  useEffect(() => {
    const email = formData.email
    if (!email || !email.includes('@') || !email.includes('.')) {
      setTenantLookupStatus('idle')
      setDetectedTenantId('')
      return
    }
    const timer = setTimeout(() => { lookupTenant(email) }, 500)
    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formData.email])

  const returnFromQuery = useMemo(
    () => parseDefaultLandingPath(searchParams?.get('returnTo') || searchParams?.get('returnUrl')),
    [searchParams]
  )
  
  useEffect(() => {
    const message = searchParams?.get('message')
    if (message === 'password_changed') {
      setSuccessMessage('Password changed successfully! Please login with your new password.')
      setTimeout(() => setSuccessMessage(null), 5000)
    }
  }, [searchParams])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}
    if (!formData.email) {
      newErrors.email = 'Email is required'
    } else {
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
    e.stopPropagation()
    if (!validateForm()) return
    
    setIsLoading(true)
    setErrors({})
    
    try {
      const loginResponse = await postShellAuthLoginForm({
        email: formData.email,
        password: formData.password,
        rememberMe: formData.rememberMe,
        ...(tenantId ? { tenantId } : {}),
      })
      
      if (loginResponse.ok) {
        const data = await loginResponse.json()
        const accessToken = data.accessToken || data.data?.accessToken
        if (accessToken) {
          setAccessToken(accessToken)
          if (typeof window !== 'undefined') {
            window.dispatchEvent(new Event('tokenUpdated'))
          }
        }
        
        const refreshToken = data.refreshToken || data.data?.refreshToken
        if (refreshToken && !refreshToken.includes('mock') && !refreshToken.startsWith('mock-')) {
          setRefreshToken(refreshToken)
        } else if (refreshToken) {
          localStorage.removeItem('refresh_token')
          localStorage.removeItem('refreshToken')
        }
        
        const user = data.user || data.data?.user
        
        if (user && accessToken) {
          setAuth(user, accessToken, refreshToken || '')
          const u = user as Record<string, unknown>
          const tid = u.tenantId ?? u.tenant_id
          if (typeof tid === 'string' && tid.trim()) {
            try {
              localStorage.setItem('tenantId', normalizeTenantIdForUpstream(tid))
            } catch {
              /* ignore */
            }
          }
          await ensureEffectivePermissionsLoaded()
          const hrmsUrl = getHRMSUrl()
          if (hrmsUrl) {
            try {
              const merged = useAuthStore.getState().user
              transferTokenToMFE(accessToken, hrmsUrl, merged ?? user, refreshToken || '')
            } catch (error) {
              console.warn('Failed to broadcast token:', error)
            }
          }
        }
        
        // First login / must change password: sab roles (employee, admin, etc.) → change-password pe bhejo
        const mustChangePassword = !!(
          data.mustChangePassword ||
          data.data?.mustChangePassword ||
          user?.mustChangePassword ||
          (user as Record<string, unknown>)?.passwordTemporary ||
          (user as Record<string, unknown>)?.password_temporary ||
          (user as Record<string, unknown>)?.force_change_on_first_login ||
          (user as Record<string, unknown>)?.forceChange ||
          (user as Record<string, unknown>)?.force_change ||
          (user as Record<string, unknown>)?.force_change_password ||
          ((user as Record<string, unknown>)?.isFirstLogin === true)
        )
        if (mustChangePassword) {
          if (accessToken) sessionStorage.setItem('temp_auth_token', accessToken)
          const u = user as Record<string, unknown>
          const serverRedirectEarly = (data.redirectPath || data.data?.redirectPath || '').trim()
          const apiLandingEarly =
            parseDefaultLandingPath(data.defaultLandingPath ?? data.data?.defaultLandingPath) ?? ''
          const landing =
            serverRedirectEarly ||
            apiLandingEarly ||
            resolvePostLoginShellPath(u as { role?: string | null; permissions?: string[] | null }) ||
            '/dashboard'
          try {
            sessionStorage.setItem('post_login_landing', landing)
          } catch {
            /* ignore */
          }
          const qs = new URLSearchParams({ reason: 'first_login' })
          if (!/^https?:\/\//i.test(landing)) {
            const pathOnly = parseDefaultLandingPath(landing) || landing
            qs.set('returnTo', pathOnly)
          }
          router.push(`/auth/change-password?${qs.toString()}`)
          return
        }

        if (accessToken) {
          const codes = parseEffectiveCodesFromJwtToken(accessToken)
          const synth = { permissions: codes ?? [] }
          const adminMfeBase = getConfiguredAdminMfeBaseUrl()
          if (
            adminMfeBase &&
            codes &&
            codes.length > 0 &&
            hasAnyPermission(synth, [...PLATFORM_SUPER_ADMIN_IDENTITY_CODES])
          ) {
            const superAdminUrl = `${adminMfeBase.replace(/\/+$/, '')}/super-admin`
            try {
              setUserDataJson(JSON.stringify(user))
            } catch (e) {
              console.error('Failed to store user data:', e)
            }
            window.location.href = `${superAdminUrl}?_auth_code=${encodeURIComponent(accessToken)}`
            return
          }
        }
        
        const postAuthUser = useAuthStore.getState().user
        const clientShellPath = resolvePostLoginShellPath(
          postAuthUser ?? (user as Record<string, unknown> | null)
        )
        const serverRedirect = (data.redirectPath || data.data?.redirectPath || '').trim()
        const apiLanding =
          parseDefaultLandingPath(data.defaultLandingPath ?? data.data?.defaultLandingPath) ?? ''
        // BFF `redirectPath` is final (includes Admin MFE / HRMS overrides). Else auth-service `defaultLandingPath`, login `returnTo`, client role table.
        let redirectUrl = serverRedirect || apiLanding || returnFromQuery || clientShellPath
        const currentOrigin = window.location.origin
        let shouldPassToken = false
        
        try {
          const redirectUrlObj = redirectUrl.startsWith('http') 
            ? new URL(redirectUrl) 
            : new URL(redirectUrl, currentOrigin)
          if (redirectUrlObj.origin !== currentOrigin) shouldPassToken = true
        } catch {}
        
        const hrmsUrl = getHRMSUrl()
        if (hrmsUrl && !shouldPassToken) {
          try {
            const hrmsUrlObj = new URL(hrmsUrl)
            const redirectUrlObj = redirectUrl.startsWith('http') 
              ? new URL(redirectUrl) 
              : new URL(redirectUrl, currentOrigin)
            if (redirectUrlObj.origin === hrmsUrlObj.origin) shouldPassToken = true
          } catch {}
        }
        
        if (!shouldPassToken && hrmsUrl) {
          try {
            const redirectUrlObj = redirectUrl.startsWith('http') 
              ? new URL(redirectUrl) 
              : new URL(redirectUrl, currentOrigin)
            if (redirectUrlObj.origin !== currentOrigin) {
              const hrmsPaths = ['/hrms', '/employees', '/dashboard', '/roster', '/payroll', '/attendance']
              if (hrmsPaths.some(path => redirectUrl.includes(path))) shouldPassToken = true
            }
          } catch {}
        }
        
        if (shouldPassToken) {
          try {
            const { storeTokenWithCode } = await import('@etelios/shared/lib/secure-token-transfer')
            const code = storeTokenWithCode(accessToken, user, refreshToken || undefined)
            const separator = redirectUrl.includes('?') ? '&' : '?'
            redirectUrl = `${redirectUrl}${separator}code=${encodeURIComponent(code)}`
          } catch (error) {
            if (process.env.NODE_ENV === 'development') {
              const separator = redirectUrl.includes('?') ? '&' : '?'
              redirectUrl = `${redirectUrl}${separator}token=${encodeURIComponent(accessToken)}`
              if (user) {
                try {
                  redirectUrl = `${redirectUrl}&user=${encodeURIComponent(btoa(JSON.stringify(user)))}`
                } catch (e) {}
              }
              if (refreshToken && !refreshToken.includes('mock') && !refreshToken.startsWith('mock-')) {
                redirectUrl = `${redirectUrl}&refreshToken=${encodeURIComponent(refreshToken)}`
              }
            }
          }
        }
        
        // Brief delay so HttpOnly cookie from login response is committed before navigation (avoids access-denied on first load)
        await new Promise((r) => setTimeout(r, 350))
        try {
          const target = redirectUrl.startsWith('http')
            ? new URL(redirectUrl)
            : new URL(redirectUrl, currentOrigin)
          if (target.origin === currentOrigin) {
            router.replace(target.pathname + target.search + target.hash)
            return
          }
        } catch {
          /* fall through */
        }
        window.location.href = redirectUrl
        return
      }
      
      const isRedirect = loginResponse.status === 307 || 
                        loginResponse.status === 308 || 
                        (loginResponse.status === 0 && loginResponse.type === 'opaqueredirect')
      
      if (isRedirect) {
        let redirectUrl = '/dashboard'
        try {
          const customRedirectPath = loginResponse.headers.get('X-Redirect-Path')
          if (customRedirectPath) {
            redirectUrl = customRedirectPath.startsWith('/') ? customRedirectPath : `/${customRedirectPath}`
          } else {
            const location = loginResponse.headers.get('Location')
            if (location) {
              try {
                const url = new URL(location, window.location.origin)
                redirectUrl = url.pathname + url.search + url.hash
              } catch {
                redirectUrl = location.startsWith('/') ? location : `/${location}`
              }
            }
          }
        } catch {}
        window.location.href = redirectUrl
        return
      }
      
      if (loginResponse.status >= 400) {
        const errorData = await loginResponse.json().catch(() => ({}))
        const msg = errorData.message || errorData.error || 'Login failed. Please check your credentials.'
        const isDenied = /access denied|denied|forbidden/i.test(String(msg))
        setErrors({ 
          general: msg,
          ...(isDenied ? { firstLoginHint: 'First time with a temporary password? Your account should prompt you to change it. Ask your administrator to enable "Force password change on first login" so login succeeds and you can set a new password.' } : {})
        })
        setIsLoading(false)
        return
      }
      
      if (loginResponse.status === 0 && loginResponse.type !== 'opaqueredirect') {
        await new Promise(resolve => setTimeout(resolve, 300))
        window.location.href = '/dashboard'
        return
      }
      
      setErrors({ general: 'Unexpected response from server. Please try again.' })
      setIsLoading(false)
    } catch (error: any) {
      setErrors({ 
        general: error.message || 'Login failed. Please check your credentials and try again.' 
      })
      setIsLoading(false)
    } finally {
      if (typeof window !== 'undefined' && window.location.pathname === '/auth/login') {
        setIsLoading(false)
      }
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-teal-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm border border-gray-300/30 dark:border-gray-700/50 rounded-2xl shadow-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-blue-800 via-blue-900 to-blue-800 p-8">
            <div className="flex items-center justify-center mb-6">
              <div className="flex items-center justify-center">
                <img
                  src="/Etelios.png"
                  alt="Etelios Logo"
                  className="h-16 sm:h-20 object-contain"
                  style={{ maxHeight: '80px' }}
                  onError={(e) => {
                    e.currentTarget.style.display = 'none'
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
            <div className="max-w-md mx-auto">
              <div className="bg-white/10 dark:bg-gray-700/20 backdrop-blur-sm border border-white/20 dark:border-gray-600/20 rounded-xl p-6 shadow-lg">
                <h2 className="text-xl font-bold text-center text-gray-900 dark:text-white mb-6">
                  LOGIN FORM
                </h2>
                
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
                
                <form method="post" onSubmit={(e) => { e.preventDefault(); handleSubmit(e); }} className="space-y-6">
                  {errors.general && (
                    <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 space-y-2">
                      <div className="flex items-center">
                        <AlertCircle className="h-5 w-5 text-red-500 mr-2 flex-shrink-0" />
                        <p className="text-sm text-red-700 dark:text-red-300">{errors.general}</p>
                      </div>
                      {errors.firstLoginHint && (
                        <p className="text-sm text-amber-700 dark:text-amber-300 pl-7 border-t border-amber-200 dark:border-amber-800 pt-2 mt-2">
                          {errors.firstLoginHint}
                        </p>
                      )}
                    </div>
                  )}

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
                        onBlur={(e) => lookupTenant(e.target.value)}
                        className={`pl-10 h-12 text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 ${errors.email ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/20' : 'border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'}`}
                      />
                    </div>
                    {tenantLookupStatus === 'loading' && (
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 flex items-center gap-1">
                        <Loader2 className="h-3 w-3 animate-spin" />
                        Detecting organization...
                      </p>
                    )}
                    {tenantLookupStatus === 'found' && (
                      <p className="text-xs text-green-600 dark:text-green-400 mt-1 flex items-center gap-1">
                        <CheckCircle className="h-3 w-3" /> Organization: {tenantId}
                      </p>
                    )}
                    {tenantLookupStatus === 'not-found' && (
                      <p className="text-xs text-amber-600 dark:text-amber-400 mt-1">
                        Organization not found for this email
                      </p>
                    )}
                    {errors.email && (
                      <p className="text-sm text-red-600 dark:text-red-400 flex items-center font-medium">
                        <AlertCircle className="h-4 w-4 mr-1" />
                        {errors.email}
                      </p>
                    )}
                  </div>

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
                        className={`pl-10 pr-10 h-12 text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 ${errors.password ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/20' : 'border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'}`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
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

                  <Button
                    type="submit"
                    className="w-full h-12 text-base font-semibold bg-blue-600 hover:bg-blue-700 text-white"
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

                  <div className="text-center">
                    <button
                      type="button"
                      onClick={() => router.push('/auth/forgot-password')}
                      className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 hover:underline font-medium"
                    >
                      Forgot Password?
                    </button>
                  </div>
                </form>
              </div>
            </div>

            <div className="mt-8">
              <div className="bg-white/10 dark:bg-gray-700/20 backdrop-blur-sm border border-white/20 dark:border-gray-600/20 rounded-xl p-4 md:p-6 shadow-lg">
                <h3 className="text-base md:text-lg font-bold text-center text-gray-900 dark:text-white mb-3 md:mb-4">
                  ALTERNATIVE LOGIN METHODS
                </h3>
                <Button
                  variant="outline"
                  className="w-full flex items-center justify-center p-4 md:p-6 h-auto min-h-[60px] md:min-h-[80px] border-gray-300 dark:border-gray-600 hover:bg-blue-50 dark:hover:bg-blue-900/20"
                  onClick={() => router.push('/auth/2fa')}
                >
                  <Shield className="h-5 w-5 md:h-6 md:w-6 mr-2 text-blue-500" />
                  Authenticator App
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
