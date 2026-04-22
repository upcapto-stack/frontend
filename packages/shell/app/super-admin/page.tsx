'use client'
export const dynamic = 'force-dynamic'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import {
  useAuthClient as useAuth,
  hasAnyPermission,
  PLATFORM_SUPER_ADMIN_IDENTITY_CODES,
  resolvePostLoginShellPath,
} from '@etelios/shared'
import { Loader2 } from 'lucide-react'
import Layout from '@/components/layout/Layout'
import { getConfiguredAdminMfeBaseUrl } from '@/lib/microservice-urls'

export default function SuperAdminDashboard() {
  const router = useRouter()
  const { user, isAuthenticated, loading: authLoading, isReady } = useAuth()

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      window.location.href = '/auth/login'
      return
    }
    if (authLoading || !isReady) {
      return
    }
    if (!user) {
      return
    }
    if (!hasAnyPermission(user as { permissions?: string[] }, [...PLATFORM_SUPER_ADMIN_IDENTITY_CODES])) {
      router.replace(resolvePostLoginShellPath(user as { permissions?: string[] }))
      return
    }

    const configuredBase = getConfiguredAdminMfeBaseUrl()
    let adminMfeUrl = configuredBase || ''

    if (!adminMfeUrl) {
      router.replace(resolvePostLoginShellPath(user as { permissions?: string[] | null }))
      return
    }

    if (adminMfeUrl.startsWith('/')) {
      adminMfeUrl = window.location.origin + adminMfeUrl
    }

    const redirectUrl = `${adminMfeUrl}/super-admin`
    setTimeout(() => {
      window.location.href = redirectUrl
    }, 500)
  }, [isReady, authLoading, isAuthenticated, user, router])

  if (!isReady || authLoading) {
    return (
      <Layout>
        <div className="min-h-screen bg-gray-50 dark:bg-slate-900 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4">
              <Loader2 className="h-12 w-12 text-purple-600" />
            </div>
            <p className="text-gray-600 dark:text-gray-400 text-lg font-medium">
              Redirecting to Super Admin Dashboard...
            </p>
            <p className="text-gray-500 dark:text-gray-500 text-sm mt-2">
              Please wait while we redirect you to the Admin MFE
            </p>
          </div>
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      <div className="min-h-screen bg-gray-50 dark:bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4">
            <Loader2 className="h-12 w-12 text-purple-600" />
          </div>
          <p className="text-gray-600 dark:text-gray-400 text-lg font-medium">
            Redirecting to Super Admin Dashboard...
          </p>
        </div>
      </div>
    </Layout>
  )
}
