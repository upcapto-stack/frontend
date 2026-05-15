'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { getHRMSUrl, buildMicroserviceUrl, getShellUrl } from '@/lib/microservice-urls'
import { appendHrmsShellReturnQueryParam } from '@/lib/hrms-external-return-url'
import { appendShellAuthToCrossOriginUrl } from '@/lib/append-shell-auth-cross-origin'
import { getShellReferrerForStoredSession } from '@/lib/shell-referrer-from-permissions'

export default function LeavesCatchAll() {
  const pathname = usePathname()

  useEffect(() => {
    if (typeof window === 'undefined') return

    try {
      const HRMS_URL = getHRMSUrl()
      const SHELL_URL = getShellUrl()

      if (!HRMS_URL || HRMS_URL.trim() === '') {
        console.error('❌ HRMS URL not configured properly:', HRMS_URL)
        window.location.href = getShellReferrerForStoredSession(
          SHELL_URL || (typeof window !== 'undefined' ? window.location.origin : '')
        )
        return
      }

      // Get the full path including /leaves prefix
      const fullPath = pathname || '/leaves'
      
      // Store referrer for HRMS back button - ALWAYS store shell dashboard URL
      // This ensures back navigation always goes to a valid shell dashboard, not another microservice
      let referrerUrl = sessionStorage.getItem('hrms_referrer')
      
      // Validate existing referrer - only use if it's from shell
      if (referrerUrl) {
        try {
          const referrerUrlObj = new URL(referrerUrl)
          const shellUrlObj = new URL(SHELL_URL ?? window.location.origin)
          // If referrer is NOT from shell (e.g., from another microservice), ignore it
          if (referrerUrlObj.origin !== shellUrlObj.origin && !referrerUrlObj.hostname.includes('shell')) {
            referrerUrl = null // Invalid referrer, will be replaced
          }
        } catch {
          referrerUrl = null // Invalid URL, will be replaced
        }
      }
      
      if (!referrerUrl) {
        referrerUrl = getShellReferrerForStoredSession(
          SHELL_URL || (typeof window !== 'undefined' ? window.location.origin : '')
        )
        sessionStorage.setItem('hrms_referrer', referrerUrl)
      }

      // Build the target URL
      const targetUrl = buildMicroserviceUrl(HRMS_URL, fullPath)
      
      console.log('🔍 Leaves Catch-All Redirect:', {
        pathname,
        fullPath,
        HRMS_URL,
        targetUrl
      })

      window.location.href = appendShellAuthToCrossOriginUrl(
        appendHrmsShellReturnQueryParam(targetUrl, referrerUrl),
        window.location.origin
      )
    } catch (err) {
      console.error('Error redirecting to HRMS:', err)
      const SHELL_URL = getShellUrl()
      window.location.href = getShellReferrerForStoredSession(
        SHELL_URL || (typeof window !== 'undefined' ? window.location.origin : '')
      )
    }
  }, [pathname])

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="text-blue-600 font-medium">Redirecting to Leave Management...</p>
      </div>
    </div>
  )
}

