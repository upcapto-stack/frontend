'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import {
  useAuthClient as useAuth,
  hasAnyPermission,
  PLATFORM_SUPER_ADMIN_IDENTITY_CODES,
  resolvePostLoginShellPath,
} from '@etelios/shared'
import { getConfiguredAdminMfeBaseUrl } from '@/lib/microservice-urls'

export default function SuperAdminDashboard() {
  const router = useRouter()
  const { user, isAuthenticated, loading, isReady } = useAuth()

  useEffect(() => {
    if (!isReady || loading) return
    if (!isAuthenticated || !user) {
      router.replace('/auth/login')
      return
    }
    if (!hasAnyPermission(user as { permissions?: string[] }, [...PLATFORM_SUPER_ADMIN_IDENTITY_CODES])) {
      router.replace(resolvePostLoginShellPath(user as { permissions?: string[] }))
      return
    }
    const adminMfeUrl = getConfiguredAdminMfeBaseUrl()
    if (adminMfeUrl) {
      // Pass token in URL — admin-mfe middleware needs it because shell's HttpOnly cookie
      // is origin-bound (localhost:3000) and not visible to admin-mfe (localhost:5006).
      const token =
        typeof window !== 'undefined'
          ? localStorage.getItem('access_token') || localStorage.getItem('auth-token')
          : null
      const base = `${adminMfeUrl.replace(/\/+$/, '')}/super-admin`
      window.location.href = token ? `${base}?_auth_code=${encodeURIComponent(token)}` : base
    } else {
      router.replace(resolvePostLoginShellPath(user as { permissions?: string[] }))
    }
  }, [isReady, loading, isAuthenticated, user, router])

  // Fallback: if auth store hasn't rehydrated within 2s (race after window.location.href),
  // read token directly from localStorage and forward to admin-mfe. Admin-mfe middleware
  // will validate the token and reject non-super-admins.
  useEffect(() => {
    const fallback = setTimeout(() => {
      const token =
        typeof window !== 'undefined'
          ? localStorage.getItem('access_token') || localStorage.getItem('auth-token')
          : null
      if (!token) {
        router.push('/auth/login')
        return
      }
      const adminBase = (
        process.env.NEXT_PUBLIC_ADMIN_MFE_URL ||
        process.env.NEXT_PUBLIC_ADMIN_URL ||
        'http://localhost:5006'
      ).replace(/\/+$/, '')

      window.location.href = `${adminBase}/super-admin?_auth_code=${encodeURIComponent(token)}`
    }, 2000)

    return () => clearTimeout(fallback)
  }, [router])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
        <p className="text-gray-600 dark:text-gray-400">Redirecting to Admin Dashboard...</p>
      </div>
    </div>
  )
}
