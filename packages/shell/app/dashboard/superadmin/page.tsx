'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import {
  hasAnyPermission,
  PLATFORM_SUPER_ADMIN_PERMISSION_CODES,
  resolvePostLoginShellPath,
  useAuthClient,
} from '@etelios/shared'

function isResolvedAdminMfeUrl(raw: string | undefined): boolean {
  if (!raw?.trim()) return false
  if (raw.includes('$(') || raw.includes('${')) return false
  return true
}

export default function SuperAdminDashboardRedirect() {
  const router = useRouter()
  const { user, isReady, isAuthenticated } = useAuthClient()

  useEffect(() => {
    if (!isReady) return
    if (!isAuthenticated || !user) {
      router.replace('/auth/login')
      return
    }
    if (!hasAnyPermission(user, PLATFORM_SUPER_ADMIN_PERMISSION_CODES)) {
      router.replace(resolvePostLoginShellPath(user))
      return
    }
    const adminMfe = process.env.NEXT_PUBLIC_ADMIN_MFE_URL
    if (isResolvedAdminMfeUrl(adminMfe)) {
      const m = adminMfe!.trim().replace(/\/+$/, '')
      window.location.href = m + '/super-admin'
      return
    }
    router.replace('/super-admin')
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
