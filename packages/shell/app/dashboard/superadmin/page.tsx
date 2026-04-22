'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import {
  hasAnyPermission,
  PLATFORM_SUPER_ADMIN_IDENTITY_CODES,
  resolvePostLoginShellPath,
  useAuthClient,
} from '@etelios/shared'
import { getConfiguredAdminMfeBaseUrl } from '@/lib/microservice-urls'

export default function SuperAdminDashboardRedirect() {
  const router = useRouter()
  const { user, isReady, isAuthenticated } = useAuthClient()

  useEffect(() => {
    if (!isReady) return
    if (!isAuthenticated || !user) {
      router.replace('/auth/login')
      return
    }
    if (!hasAnyPermission(user, [...PLATFORM_SUPER_ADMIN_IDENTITY_CODES])) {
      router.replace(resolvePostLoginShellPath(user))
      return
    }
    const adminMfe = getConfiguredAdminMfeBaseUrl()
    if (adminMfe) {
      window.location.href = `${adminMfe.replace(/\/+$/, '')}/super-admin`
      return
    }
    router.replace(resolvePostLoginShellPath(user))
  }, [isReady, isAuthenticated, user, router])

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="text-gray-600 text-lg">Redirecting to Super Admin Dashboard...</p>
      </div>
    </div>
  )
}
