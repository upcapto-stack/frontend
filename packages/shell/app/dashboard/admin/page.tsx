'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import {
  canAccessTenantAdminArea,
  resolvePostLoginShellPath,
  useAuthClient,
} from '@etelios/shared'

export default function AdminDashboardRedirect() {
  const router = useRouter()
  const { user, isReady, isAuthenticated } = useAuthClient()

  useEffect(() => {
    if (!isReady) return
    if (!isAuthenticated || !user) {
      router.replace('/auth/login')
      return
    }
    if (!canAccessTenantAdminArea(user)) {
      router.replace('/dashboard')
      return
    }
    router.replace(resolvePostLoginShellPath(user))
  }, [router, isReady, isAuthenticated, user])

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="text-gray-600 text-lg">Redirecting...</p>
      </div>
    </div>
  )
}
