'use client'

import { fetchWithBrowserAuth } from '@etelios/shared/lib/fetch-with-browser-auth'
import React, { useEffect, useState } from 'react'
import {
  hasAnyPermission,
  mergePermissionsFromJwtPayload,
  PLATFORM_SUPER_ADMIN_PERMISSION_CODES,
  resolvePostLoginShellPath,
} from '@etelios/shared'

export default function SecureLoginPage() {
  const [status, setStatus] = useState<'checking' | 'success' | 'failed' | 'idle'>('idle')
  const [message, setMessage] = useState<string>('')

  useEffect(() => {
    async function acceptToken() {
      setStatus('checking')
      try {
        const params = new URLSearchParams(window.location.search)
        const token = params.get('token')
        const userParam = params.get('user')
        const refreshToken = params.get('refreshToken')

        if (!token) {
          setMessage('No token provided')
          setStatus('failed')
          return
        }

        // Send token to server to validate against backend
        const res = await fetchWithBrowserAuth('/api/auth/verify-token', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ token }),
        })

        if (!res.ok) {
          const err = await res.json().catch(() => ({}))
          setMessage(err.message || 'Token validation failed')
          setStatus('failed')
          return
        }

        const data = await res.json()

        // Persist token and user locally for admin MFE usage
        try {
          localStorage.setItem('access_token', token)
          if (refreshToken) localStorage.setItem('refresh_token', refreshToken)
          const user = data.user || (userParam ? JSON.parse(decodeURIComponent(userParam)) : null)
          if (user) localStorage.setItem('user_data', JSON.stringify(user))
        } catch (e) {
          // ignore storage errors
        }

        setStatus('success')

        setTimeout(() => {
          try {
            const user = data.user || (userParam ? JSON.parse(decodeURIComponent(userParam)) : null)
            const merged = user
              ? mergePermissionsFromJwtPayload(user as { permissions?: string[] }, token)
              : null
            if (merged && hasAnyPermission(merged, [...PLATFORM_SUPER_ADMIN_PERMISSION_CODES])) {
              window.location.href = '/super-admin'
              return
            }
            const shell = (process.env.NEXT_PUBLIC_SHELL_URL || 'http://localhost:3000').replace(/\/$/, '')
            window.location.href = merged ? `${shell}${resolvePostLoginShellPath(merged)}` : `${shell}/auth/login`
          } catch {
            window.location.href = '/super-admin'
          }
        }, 600)
      } catch (e: any) {
        setMessage(e?.message || 'Unexpected error')
        setStatus('failed')
      }
    }

    acceptToken()
  }, [])

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="max-w-md w-full p-6 text-center">
        {status === 'checking' && (
          <>
            <div className="animate-spin h-10 w-10 border-2 rounded-full border-blue-600 mx-auto mb-4" />
            <p className="text-gray-700">Validating token with backend...</p>
          </>
        )}
        {status === 'success' && (
          <>
            <h2 className="text-xl font-semibold">Welcome</h2>
            <p className="text-gray-600">Token validated. Redirecting to dashboard...</p>
          </>
        )}
        {status === 'failed' && (
          <>
            <h2 className="text-xl font-semibold text-red-600">Token validation failed</h2>
            <p className="text-gray-600">{message}</p>
            <p className="mt-4">Please sign in via the Shell login page.</p>
            <div className="mt-4">
              <a href={process.env.NEXT_PUBLIC_SHELL_URL || 'http://localhost:3000'} className="text-blue-600 underline">Go to Shell Login</a>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
