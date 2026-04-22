'use client'

import React, { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useAuthStore, parseDefaultLandingPath } from '@etelios/shared'
import { clearTokens, getAccessToken, setAccessToken, setRefreshToken } from '@etelios/shared/lib/auth/tokenManager'
import { getBrowserApiHeaders } from '@etelios/shared/lib/browser-api-headers'

export default function ChangePasswordPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { setAuth } = useAuthStore()
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [isFirstLogin, setIsFirstLogin] = useState(false)

  useEffect(() => {
    // Check if this is first login (from login redirect)
    const reason = searchParams?.get('reason')
    if (reason === 'first_login') {
      setIsFirstLogin(true)
    }
  }, [searchParams])

  const validate = () => {
    if (!currentPassword) {
      setError('Current password is required')
      return false
    }
    if (!newPassword) {
      setError('New password is required')
      return false
    }
    if (newPassword.length < 8) {
      setError('New password must be at least 8 characters')
      return false
    }
    if (newPassword !== confirmPassword) {
      setError('New password and confirmation do not match')
      return false
    }
    return true
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    if (!validate()) return
    setLoading(true)
    try {
      // Get token from sessionStorage (set during login for first-time password change)
      const tempToken = sessionStorage.getItem('temp_auth_token') || 
                       getAccessToken()
      
      const headers: HeadersInit = {
        'Content-Type': 'application/json',
        ...getBrowserApiHeaders(),
        ...(tempToken ? { Authorization: `Bearer ${tempToken}` } : {}),
      }

      const res = await fetch('/api/auth/change-password', {
        method: 'POST',
        headers,
        credentials: 'include',
        body: JSON.stringify({ currentPassword, newPassword })
      })

      const data = await res.json().catch(() => ({}))
      if (res.ok) {
        setSuccess(true)

        const dataObj = data.data as Record<string, unknown> | undefined
        const landingFromApi =
          parseDefaultLandingPath(data.defaultLandingPath) ||
          parseDefaultLandingPath(dataObj?.defaultLandingPath)
        const rawReturn = searchParams?.get('returnTo') || searchParams?.get('returnUrl')
        const fromQueryPath = parseDefaultLandingPath(rawReturn)
        let stored: string | null = null
        try {
          stored = sessionStorage.getItem('post_login_landing')
        } catch {
          /* ignore */
        }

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
          } catch {
            /* ignore */
          }
          setTimeout(() => {
            if (/^https?:\/\//i.test(dest)) {
              window.location.href = dest
              return
            }
            const p = parseDefaultLandingPath(dest) || (dest.startsWith('/') ? dest : '/dashboard')
            router.replace(p)
          }, 600)
        } else {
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
      } else {
        setError(data.message || data.error || 'Failed to change password')
      }
    } catch (e: any) {
      setError(e.message || 'Network error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
      <div className="max-w-md w-full bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg">
        {/* First Login Banner */}
        {isFirstLogin && (
          <div className="mb-6 bg-yellow-50 dark:bg-yellow-900/20 border-2 border-yellow-400 dark:border-yellow-600 rounded-lg p-4">
            <div className="flex items-start">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-yellow-600 dark:text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-semibold text-yellow-800 dark:text-yellow-200">
                  🔐 First Login - Password Change Required
                </h3>
                <div className="mt-2 text-sm text-yellow-700 dark:text-yellow-300">
                  <p className="mb-2">You are using a temporary password. For security reasons, you must change it before accessing your dashboard.</p>
                  <ul className="list-disc list-inside space-y-1 text-xs">
                    <li>Enter your current temporary password</li>
                    <li>Choose a strong new password (min. 8 characters)</li>
                    <li>You'll be redirected to dashboard after successful change</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        <h2 className="text-2xl font-semibold mb-2 text-gray-900 dark:text-white">
          {isFirstLogin ? 'Change Temporary Password' : 'Change Your Password'}
        </h2>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
          {isFirstLogin 
            ? 'Create a new secure password to protect your account.' 
            : 'You are required to change your password before accessing the dashboard.'}
        </p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              {isFirstLogin ? 'Current Temporary Password' : 'Current Password'}
            </label>
            <input 
              type="password" 
              value={currentPassword} 
              onChange={e => setCurrentPassword(e.target.value)} 
              className="mt-1 block w-full border border-gray-300 dark:border-gray-600 rounded-md p-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
              placeholder={isFirstLogin ? "Enter your temporary password" : "Enter current password"}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">New Password</label>
            <input 
              type="password" 
              value={newPassword} 
              onChange={e => setNewPassword(e.target.value)} 
              className="mt-1 block w-full border border-gray-300 dark:border-gray-600 rounded-md p-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
              placeholder="Min. 8 characters"
            />
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Must be at least 8 characters long</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Confirm New Password</label>
            <input 
              type="password" 
              value={confirmPassword} 
              onChange={e => setConfirmPassword(e.target.value)} 
              className="mt-1 block w-full border border-gray-300 dark:border-gray-600 rounded-md p-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
              placeholder="Re-enter new password"
            />
          </div>

          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-300 dark:border-red-700 rounded-md p-3">
              <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
            </div>
          )}
          {success && (
            <div className="bg-green-50 dark:bg-green-900/20 border border-green-300 dark:border-green-700 rounded-md p-3">
              <p className="text-sm text-green-600 dark:text-green-400">
                ✅ Password changed successfully. Redirecting to dashboard...
              </p>
            </div>
          )}

          <div className="flex items-center justify-between pt-2">
            <button 
              type="submit" 
              disabled={loading} 
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold px-6 py-3 rounded-lg transition-all duration-200 transform hover:scale-105 active:scale-95 disabled:cursor-not-allowed disabled:transform-none"
            >
              {loading ? 'Changing Password...' : '🔒 Change Password'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
