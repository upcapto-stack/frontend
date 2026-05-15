'use client'

import { useEffect, useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { getHRMSUrl, buildMicroserviceUrl, getShellUrl } from '@/lib/microservice-urls'
import { appendHrmsShellReturnQueryParam } from '@/lib/hrms-external-return-url'
import { appendShellAuthToCrossOriginUrl } from '@/lib/append-shell-auth-cross-origin'
import { getShellDashboardUrlForStoredUser } from '@/lib/permission-redirect'
import { getShellReferrerForStoredSession } from '@/lib/shell-referrer-from-permissions'
import { isShellMfeRedirectGatewayPath } from '@etelios/shared/lib/shell-referrer-from-permissions'

export default function HRPage() {
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    try {
      const HRMS_URL = getHRMSUrl()
      const SHELL_URL = getShellUrl()
      
      // Debug logging
      // Validate and fix URL if needed
      if (!HRMS_URL || HRMS_URL.trim() === '') {
        setError('HRMS URL is not configured. Please set NEXT_PUBLIC_HRMS_URL environment variable.')
        console.error('❌ HRMS URL not configured properly:', HRMS_URL)
        return
      }
      
      // Get the current pathname (could be /hr or /hr/something)
      const currentPath = pathname || '/hr'
      
      // Same contract as `hr/[...path]/page.tsx`: never persist `/hr` as return URL (causes HRMS "back" → /hr → HRMS loop).
      let referrerUrl = sessionStorage.getItem('hrms_referrer')
      if (referrerUrl) {
        try {
          const referrerUrlObj = new URL(referrerUrl)
          const shellUrlObj = new URL(SHELL_URL)
          if (
            (referrerUrlObj.origin !== shellUrlObj.origin && !referrerUrlObj.hostname.includes('shell')) ||
            isShellMfeRedirectGatewayPath(referrerUrlObj.pathname)
          ) {
            referrerUrl = ''
          }
        } catch {
          referrerUrl = ''
        }
      }
      if (!referrerUrl) {
        if (document.referrer) {
          try {
            const refObj = new URL(document.referrer)
            const shellUrlObj = new URL(SHELL_URL)
            if (
              (refObj.origin === shellUrlObj.origin || refObj.hostname.includes('shell')) &&
              !isShellMfeRedirectGatewayPath(refObj.pathname)
            ) {
              referrerUrl = document.referrer
            }
          } catch {
            // ignore
          }
        }
        if (!referrerUrl) {
          referrerUrl = getShellReferrerForStoredSession(SHELL_URL)
        }
        sessionStorage.setItem('hrms_referrer', referrerUrl)
      }

      // Build target URL with the full path
      const targetUrl = buildMicroserviceUrl(HRMS_URL, currentPath)
      
      console.log('🔍 HR Page Redirect:', {
        pathname: currentPath,
        HRMS_URL,
        targetUrl
      })

      window.location.href = appendShellAuthToCrossOriginUrl(
        appendHrmsShellReturnQueryParam(targetUrl, referrerUrl),
        window.location.origin
      )
    } catch (err) {
      console.error('Error redirecting to HRMS:', err)
      setError('Failed to redirect to HRMS. Please check configuration.')
    }
  }, [router, pathname])

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 via-rose-50 to-pink-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-6">
          <div className="text-red-600 text-4xl mb-4">⚠️</div>
          <h2 className="text-xl font-bold text-red-800 mb-2">Configuration Error</h2>
          <p className="text-red-600 mb-4">{error}</p>
          <button
            onClick={() => {
              const SHELL_URL = getShellUrl()
              window.location.href = getShellDashboardUrlForStoredUser(SHELL_URL)
            }}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
          >
            Go to Dashboard
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
        <p className="text-green-600 font-medium">Redirecting to HRMS...</p>
      </div>
    </div>
  )
}