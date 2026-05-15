'use client'

import React, { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useAuthStore, parseDefaultLandingPath } from '@etelios/shared'
import { clearTokens, getAccessToken, setAccessToken, setRefreshToken } from '@etelios/shared/lib/auth/tokenManager'
import { shellQueryKeys } from '@/core/api/queryKeys'
import { postShellAuthChangePassword } from '@/core/api/shellAuthFormsApi'
import { Lock, Eye, EyeOff, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react'

function getStrength(pw: string): { level: 'weak' | 'medium' | 'strong'; score: number } {
  let score = 0
  if (pw.length >= 8) score++
  if (/[A-Z]/.test(pw)) score++
  if (/[a-z]/.test(pw)) score++
  if (/[0-9]/.test(pw)) score++
  if (/[^A-Za-z0-9]/.test(pw)) score++
  return {
    level: score <= 2 ? 'weak' : score <= 3 ? 'medium' : 'strong',
    score,
  }
}

export default function ChangePasswordPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const queryClient = useQueryClient()
  const { setAuth } = useAuthStore()

  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showCurrent, setShowCurrent] = useState(false)
  const [showNew, setShowNew] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [isFirstLogin, setIsFirstLogin] = useState(false)

  const changePasswordMutation = useMutation({
    mutationFn: (vars: {
      currentPassword: string
      newPassword: string
      headers: HeadersInit
    }) =>
      postShellAuthChangePassword(
        { currentPassword: vars.currentPassword, newPassword: vars.newPassword },
        vars.headers
      ),
  })
  const loading = changePasswordMutation.isPending

  useEffect(() => {
    const reason = searchParams?.get('reason')
    if (reason === 'first_login') setIsFirstLogin(true)
  }, [searchParams])

  const strength = getStrength(newPassword)
  const passwordsMatch = confirmPassword.length > 0 && newPassword === confirmPassword

  const validate = (): boolean => {
    if (!currentPassword) { setError('Current password is required'); return false }
    if (newPassword.length < 8) { setError('New password must be at least 8 characters'); return false }
    if (!/[A-Z]/.test(newPassword)) { setError('Must contain at least one uppercase letter'); return false }
    if (!/[a-z]/.test(newPassword)) { setError('Must contain at least one lowercase letter'); return false }
    if (!/[0-9]/.test(newPassword)) { setError('Must contain at least one number'); return false }
    if (newPassword !== confirmPassword) { setError('Passwords do not match'); return false }
    return true
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    if (!validate()) return

    try {
      const tempToken = sessionStorage.getItem('temp_auth_token') || getAccessToken()
      const headers: HeadersInit = {
        ...(tempToken ? { Authorization: `Bearer ${tempToken}` } : {}),
      }

      const res = await changePasswordMutation.mutateAsync({
        currentPassword,
        newPassword,
        headers,
      })

      const data = (await res.json().catch(() => ({}))) as Record<string, unknown>

      if (!res.ok) {
        const msg =
          (typeof data.message === 'string' && data.message) ||
          (typeof data.error === 'string' && data.error) ||
          (res.status === 400
            ? 'Password does not meet requirements: min 8 chars, uppercase, lowercase, and number required'
            : 'Failed to change password')
        setError(msg)
        return
      }

      void queryClient.invalidateQueries({ queryKey: shellQueryKeys.authMe() })
      setSuccess(true)

      const dataObj = data.data as Record<string, unknown> | undefined
      const landingFromApi =
        parseDefaultLandingPath(data.defaultLandingPath) ||
        parseDefaultLandingPath(dataObj?.defaultLandingPath)
      const rawReturn = searchParams?.get('returnTo') || searchParams?.get('returnUrl')
      const fromQueryPath = parseDefaultLandingPath(rawReturn)
      let stored: string | null = null
      try { stored = sessionStorage.getItem('post_login_landing') } catch { /* ignore */ }

      const pickLanding = (): string => {
        if (landingFromApi) return landingFromApi
        if (fromQueryPath) return fromQueryPath
        if (stored) {
          if (/^https?:\/\//i.test(stored)) return stored
          return parseDefaultLandingPath(stored) || stored
        }
        return '/dashboard'
      }

      const accessTokenNext =
        (typeof data.accessToken === 'string' && data.accessToken) ||
        (typeof dataObj?.accessToken === 'string' && dataObj.accessToken) ||
        ''
      const refreshTokenNext =
        (typeof data.refreshToken === 'string' && data.refreshToken) ||
        (typeof dataObj?.refreshToken === 'string' && dataObj.refreshToken) ||
        ''
      const userNext = data.user || dataObj?.user

      if (accessTokenNext && userNext && typeof userNext === 'object') {
        const dest = pickLanding()
        setAccessToken(accessTokenNext)
        if (refreshTokenNext && !refreshTokenNext.includes('mock')) {
          setRefreshToken(refreshTokenNext)
        }
        setAuth(userNext as never, accessTokenNext, refreshTokenNext)
        try {
          sessionStorage.removeItem('temp_auth_token')
          sessionStorage.removeItem('post_login_landing')
        } catch { /* ignore */ }
        setTimeout(() => {
          if (/^https?:\/\//i.test(dest)) {
            window.location.href = dest
            return
          }
          const p = parseDefaultLandingPath(dest) || (dest.startsWith('/') ? dest : '/dashboard')
          router.replace(p)
        }, 1500)
      } else {
        // No new tokens shipped — clear and bounce back to login with hint
        const dest = pickLanding()
        try {
          clearTokens()
          sessionStorage.removeItem('temp_auth_token')
          sessionStorage.removeItem('post_login_landing')
        } catch (e) {
          console.warn('Failed to clear auth data:', e)
        }
        const qs = new URLSearchParams({ message: 'password_changed' })
        const pathOnly = parseDefaultLandingPath(dest) || (dest.startsWith('/') ? dest : null)
        if (pathOnly) qs.set('returnTo', pathOnly)
        setTimeout(() => {
          router.push(`/auth/login?${qs.toString()}`)
        }, 1500)
      }
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Network error')
    }
  }

  const segmentBase = 'h-1.5 flex-1 rounded-full transition-colors'
  const seg1 = strength.level === 'weak'
    ? 'bg-red-500'
    : strength.level === 'medium' ? 'bg-amber-500' : 'bg-green-500'
  const seg2 = strength.level === 'weak'
    ? 'bg-gray-200 dark:bg-gray-700'
    : strength.level === 'medium' ? 'bg-amber-500' : 'bg-green-500'
  const seg3 = strength.level === 'strong' ? 'bg-green-500' : 'bg-gray-200 dark:bg-gray-700'
  const strengthLabel = strength.level === 'weak' ? 'Weak' : strength.level === 'medium' ? 'Medium' : 'Strong'
  const strengthColor = strength.level === 'weak' ? 'text-red-600' : strength.level === 'medium' ? 'text-amber-600' : 'text-green-600'

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-teal-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm border border-gray-300/30 dark:border-gray-700/50 rounded-2xl shadow-2xl overflow-hidden">

          {/* Gradient header */}
          <div className="bg-gradient-to-r from-blue-800 via-blue-900 to-blue-800 p-8 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/10 mb-4">
              <Lock className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-white mb-1">Set Your Password</h1>
            <p className="text-blue-200 text-sm">
              {isFirstLogin
                ? 'You must change your temporary password before continuing.'
                : 'You must change your password before continuing.'}
            </p>
          </div>

          {/* Form card */}
          <div className="p-8">
            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Current Password */}
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Current Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type={showCurrent ? 'text' : 'password'}
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    className="w-full pl-10 pr-10 h-11 rounded-lg border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none"
                    placeholder={isFirstLogin ? 'Enter temporary password' : 'Enter current password'}
                  />
                  <button
                    type="button"
                    onClick={() => setShowCurrent((v) => !v)}
                    aria-label={showCurrent ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                  >
                    {showCurrent ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {/* New Password */}
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  New Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type={showNew ? 'text' : 'password'}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full pl-10 pr-10 h-11 rounded-lg border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none"
                    placeholder="Min. 8 chars, 1 uppercase + 1 number"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNew((v) => !v)}
                    aria-label={showNew ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                  >
                    {showNew ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>

                {newPassword.length > 0 && (
                  <div className="pt-1">
                    <div className="flex gap-1.5">
                      <div className={`${segmentBase} ${seg1}`} />
                      <div className={`${segmentBase} ${seg2}`} />
                      <div className={`${segmentBase} ${seg3}`} />
                    </div>
                    <p className={`text-xs mt-1 font-medium ${strengthColor}`}>{strengthLabel}</p>
                  </div>
                )}
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  Requires: uppercase, lowercase, number, min 8 characters
                </p>
              </div>

              {/* Confirm Password */}
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type={showConfirm ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full pl-10 pr-16 h-11 rounded-lg border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none"
                    placeholder="Re-enter new password"
                  />
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                    {passwordsMatch && <CheckCircle2 className="h-4 w-4 text-green-600" />}
                    <button
                      type="button"
                      onClick={() => setShowConfirm((v) => !v)}
                      aria-label={showConfirm ? 'Hide password' : 'Show password'}
                      className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                    >
                      {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
              </div>

              {error && (
                <div className="bg-red-50 dark:bg-red-900/20 border border-red-300 dark:border-red-700 rounded-lg p-3 flex items-start gap-2">
                  <AlertCircle className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-red-700 dark:text-red-300">{error}</p>
                </div>
              )}

              {success ? (
                <div className="bg-green-50 dark:bg-green-900/20 border border-green-300 dark:border-green-700 rounded-lg p-3 flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0" />
                  <p className="text-sm text-green-700 dark:text-green-300 font-medium">
                    Password changed! Redirecting...
                  </p>
                </div>
              ) : (
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full h-12 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Changing Password...
                    </>
                  ) : (
                    'Set Password & Continue'
                  )}
                </button>
              )}

            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
