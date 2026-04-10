'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import {
  useAuthClient as useAuth,
  hasAnyPermission,
  PLATFORM_SUPER_ADMIN_PERMISSION_CODES,
  resolvePostLoginShellPath,
} from '@etelios/shared'

export default function SuperAdminDashboard() {
  const router = useRouter()
  const { user, isAuthenticated, loading, isReady } = useAuth()

  useEffect(() => {
    if (!isReady || loading) return
    if (!isAuthenticated || !user) {
      router.replace('/auth/login')
      return
    }
    if (!hasAnyPermission(user as { permissions?: string[] }, [...PLATFORM_SUPER_ADMIN_PERMISSION_CODES])) {
      router.replace(resolvePostLoginShellPath(user as { permissions?: string[] }))
      return
    }
    const adminMfeUrl = process.env.NEXT_PUBLIC_ADMIN_MFE_URL
    if (adminMfeUrl) {
      window.location.href = `${adminMfeUrl.replace(/\/+$/, '')}/super-admin`
    } else {
      router.replace(resolvePostLoginShellPath(user as { permissions?: string[] }))
    }
  }, [isReady, loading, isAuthenticated, user, router])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
        <p className="text-gray-600 dark:text-gray-400">Redirecting to Admin Dashboard...</p>
      </div>
    </div>
  )
}
