'use client'
export const dynamic = 'force-dynamic'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  useAuthClient as useAuth,
  hasAnyPermission,
  PLATFORM_SUPER_ADMIN_PERMISSION_CODES,
  resolvePostLoginShellPath,
} from '@etelios/shared'
import { AlertCircle, Loader2 } from 'lucide-react'
import { Button } from '@etelios/shared/components/ui'
import Layout from '@/components/layout/Layout'

export default function SuperAdminDashboard() {
  const router = useRouter()
  const { user, isAuthenticated, loading: authLoading, isReady } = useAuth()
  const [redirectError, setRedirectError] = useState<string | null>(null)
  const [isRedirecting, setIsRedirecting] = useState(true)

  useEffect(() => {
    // Check authentication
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
    if (!hasAnyPermission(user as any, [...PLATFORM_SUPER_ADMIN_PERMISSION_CODES])) {
      router.replace(resolvePostLoginShellPath(user as any))
      return
    }

    // Get Admin MFE URL - check both variable names for compatibility
    // Priority: 1. NEXT_PUBLIC_ADMIN_MFE_URL, 2. NEXT_PUBLIC_ADMIN_URL
    let adminMfeUrl = process.env.NEXT_PUBLIC_ADMIN_MFE_URL || process.env.NEXT_PUBLIC_ADMIN_URL

    if (!adminMfeUrl || adminMfeUrl === 'undefined' || adminMfeUrl.trim() === '') {
      // Admin MFE URL not configured
      setRedirectError('Admin MFE URL is not configured. Please set NEXT_PUBLIC_ADMIN_MFE_URL or NEXT_PUBLIC_ADMIN_URL environment variable.')
      setIsRedirecting(false)
      return
    }

    // Trim whitespace
    adminMfeUrl = adminMfeUrl.trim()

    // Handle relative paths (e.g., "/admin" - convert to full URL)
    if (adminMfeUrl.startsWith('/')) {
      // It's a relative path, convert to full URL using current origin
      adminMfeUrl = window.location.origin + adminMfeUrl
      // Don't log URLs to prevent exposing sensitive environment variables
    }

    // Redirect to Admin MFE
    const redirectUrl = `${adminMfeUrl}/super-admin`
    // Don't log URLs to prevent exposing sensitive environment variables
    
    // Small delay to show loading state
    setTimeout(() => {
      window.location.href = redirectUrl
    }, 500)
  }, [isReady, authLoading, isAuthenticated, user])

  // CRITICAL FIX: Wait for auth to be ready before showing loading
  if (!isReady || authLoading || isRedirecting) {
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

  // Show error if Admin MFE URL not configured
  if (redirectError) {
    return (
      <Layout>
        <div className="min-h-screen bg-gray-50 dark:bg-slate-900 flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-white dark:bg-slate-800 rounded-lg shadow-lg border border-red-200 dark:border-red-800 p-6">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0">
                <AlertCircle className="h-6 w-6 text-red-600 dark:text-red-400" />
              </div>
              <div className="flex-1">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-slate-100 mb-2">
                  Admin MFE Not Configured
                </h2>
                <p className="text-sm text-gray-600 dark:text-slate-400 mb-4">
                  {redirectError}
                </p>
                <div className="bg-gray-50 dark:bg-slate-900 rounded-md p-3 mb-4 space-y-2">
                  <p className="text-xs font-mono text-gray-700 dark:text-slate-300">
                    Variables checked:
                  </p>
                  <p className="text-xs text-gray-600 dark:text-slate-400">
                    NEXT_PUBLIC_ADMIN_MFE_URL: {process.env.NEXT_PUBLIC_ADMIN_MFE_URL || 'undefined'}
                  </p>
                  <p className="text-xs text-gray-600 dark:text-slate-400">
                    NEXT_PUBLIC_ADMIN_URL: {process.env.NEXT_PUBLIC_ADMIN_URL || 'undefined'}
                  </p>
                </div>
                <div className="flex gap-3">
                  <Button
                    onClick={() =>
                      router.replace(resolvePostLoginShellPath(user as { permissions?: string[] | null }))
                    }
                    variant="outline"
                    className="flex-1"
                  >
                    Go to home
                  </Button>
                  <Button
                    onClick={() => window.location.reload()}
                    className="flex-1"
                  >
                    Retry
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Layout>
    )
  }

  return null
}

