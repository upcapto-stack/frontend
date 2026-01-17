'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore, transferTokenToMFE } from '@etelios/shared'

export default function ChangePasswordPage() {
  const router = useRouter()
  const { setAuth } = useAuthStore()
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const returnUrl = typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('returnUrl') : null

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
      const res = await fetch('/api/auth/change-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify({ currentPassword, newPassword })
      })

      const data = await res.json().catch(() => ({}))
      if (res.ok) {
        // If backend returned new tokens/user, persist them (mirror login behavior)
        const accessToken = data.accessToken || data.data?.accessToken || data.data?.token || data.token || data.access_token
        const refreshToken = data.refreshToken || data.data?.refreshToken || data.data?.refresh_token || data.refresh_token
        const user = data.user || data.data?.user || null

        if (accessToken) {
          try {
            localStorage.setItem('access_token', accessToken)
            if (refreshToken) {
              localStorage.setItem('refresh_token', refreshToken)
            }
            if (user) {
              localStorage.setItem('user_data', JSON.stringify(user))
            }

            // Update Zustand store so app sees authenticated state immediately
            if (user && typeof setAuth === 'function') {
              setAuth(user, accessToken, refreshToken || '')
            }

            // Broadcast token to other MFEs (like login flow)
            try {
              const hrmsUrl = process.env.NEXT_PUBLIC_HRMS_URL
              if (typeof window !== 'undefined') {
                window.dispatchEvent(new Event('tokenUpdated'))
              }
              if (accessToken && hrmsUrl) {
                transferTokenToMFE(accessToken, hrmsUrl, user, refreshToken || '')
              }
            } catch (e) {
              // Non-fatal
            }
          } catch (e) {
            console.warn('Failed to persist tokens after password change', e)
          }
        }

        setSuccess(true)
        // After successful password change, redirect back to returnUrl or dashboard
        const destination = returnUrl || '/dashboard'
        // Small delay to show success message then navigate
        setTimeout(() => {
          window.location.href = destination
        }, 800)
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
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full bg-white p-8 rounded shadow">
        <h2 className="text-2xl font-semibold mb-4">Change your password</h2>
        <p className="text-sm text-gray-600 mb-4">You are required to change your password before accessing the dashboard.</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Current password</label>
            <input type="password" value={currentPassword} onChange={e => setCurrentPassword(e.target.value)} className="mt-1 block w-full border rounded p-2" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">New password</label>
            <input type="password" value={newPassword} onChange={e => setNewPassword(e.target.value)} className="mt-1 block w-full border rounded p-2" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Confirm new password</label>
            <input type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} className="mt-1 block w-full border rounded p-2" />
          </div>

          {error && <div className="text-sm text-red-600">{error}</div>}
          {success && <div className="text-sm text-green-600">Password changed successfully. Redirecting...</div>}

          <div className="flex items-center justify-between">
            <button type="submit" disabled={loading} className="bg-blue-600 text-white px-4 py-2 rounded">
              {loading ? 'Changing...' : 'Change password'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
