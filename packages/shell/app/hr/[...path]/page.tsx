'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { getHRMSUrl, buildMicroserviceUrl, getShellUrl } from '@/lib/microservice-urls'
import { appendHrmsShellReturnQueryParam } from '@/lib/hrms-external-return-url'
import { appendShellAuthToCrossOriginUrl } from '@/lib/append-shell-auth-cross-origin'
import { getShellReferrerForStoredSession } from '@/lib/shell-referrer-from-permissions'
import { isShellMfeRedirectGatewayPath } from '@etelios/shared/lib/shell-referrer-from-permissions'

export default function HRCatchAll() {
  const pathname = usePathname()

  useEffect(() => {
    if (typeof window === 'undefined') return

    const redirectShellHomeForUser = (shellUrl: string) => {
      window.location.href = getShellReferrerForStoredSession(shellUrl)
    }

    try {
      const HRMS_URL = getHRMSUrl()
      const SHELL_URL = getShellUrl()

      if (!HRMS_URL || HRMS_URL.trim() === '') {
        console.error('❌ HRMS URL not configured properly:', HRMS_URL)
        redirectShellHomeForUser(SHELL_URL ?? window.location.origin)
        return
      }

      // Get the full path including /hr prefix
      const fullPath = pathname || '/hr'
      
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
          } else if (isShellMfeRedirectGatewayPath(referrerUrlObj.pathname)) {
            referrerUrl = null
          }
        } catch {
          referrerUrl = null // Invalid URL, will be replaced
        }
      }
      
      if (!referrerUrl) {
        referrerUrl = getShellReferrerForStoredSession(SHELL_URL ?? window.location.origin)
        sessionStorage.setItem('hrms_referrer', referrerUrl)
      }

      // Build the target URL
      const targetUrl = buildMicroserviceUrl(HRMS_URL, fullPath)
      
      // LOOP GUARD: If already on same HRMS URL, ALB is sending /hr/* to Shell — don't redirect
      try {
        const current = new URL(window.location.href)
        const target = new URL(targetUrl)
        const currentOriginPath = current.origin + current.pathname.replace(/\/+$/, '')
        const targetOriginPath = target.origin + target.pathname.replace(/\/+$/, '')
        if (currentOriginPath === targetOriginPath || (target.pathname !== '/' && currentOriginPath.startsWith(targetOriginPath))) {
          redirectShellHomeForUser(SHELL_URL ?? window.location.origin)
          return
        }
      } catch {
        // ignore
      }
      
      console.log('🔍 HR Catch-All Redirect:', {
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
      redirectShellHomeForUser(getShellUrl())
    }
  }, [pathname])

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
        <p className="text-green-600 font-medium">Redirecting to HRMS...</p>
      </div>
    </div>
  )
}

