'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { getHRMSUrl, buildMicroserviceUrl, getShellUrl } from '@/lib/microservice-urls'
import { appendHrmsShellReturnQueryParam } from '@/lib/hrms-external-return-url'
import { appendShellAuthToCrossOriginUrl } from '@/lib/append-shell-auth-cross-origin'
import { getShellReferrerForStoredSession } from '@/lib/shell-referrer-from-permissions'

type Props = {
  /** Default path if pathname is empty, e.g. "/benefits" */
  segment: string
  loadingLabel?: string
}

export function HrmsSegmentCatchAll({ segment, loadingLabel = 'HR module' }: Props) {
  const pathname = usePathname()
  const base = segment.startsWith('/') ? segment : `/${segment}`

  useEffect(() => {
    if (typeof window === 'undefined') return

    try {
      const HRMS_URL = getHRMSUrl()
      const SHELL_URL = getShellUrl()

      if (!HRMS_URL || HRMS_URL.trim() === '') {
        console.error('❌ HRMS URL not configured:', HRMS_URL)
        window.location.href = getShellReferrerForStoredSession(
          SHELL_URL || (typeof window !== 'undefined' ? window.location.origin : '')
        )
        return
      }

      const fullPath = pathname || base

      let referrerUrl = sessionStorage.getItem('hrms_referrer')
      if (referrerUrl) {
        try {
          const referrerUrlObj = new URL(referrerUrl)
          const shellUrlObj = new URL(SHELL_URL ?? window.location.origin)
          if (referrerUrlObj.origin !== shellUrlObj.origin && !referrerUrlObj.hostname.includes('shell')) {
            referrerUrl = null
          }
        } catch {
          referrerUrl = null
        }
      }

      if (!referrerUrl) {
        referrerUrl = getShellReferrerForStoredSession(
          SHELL_URL || (typeof window !== 'undefined' ? window.location.origin : '')
        )
        sessionStorage.setItem('hrms_referrer', referrerUrl)
      }

      const targetUrl = buildMicroserviceUrl(HRMS_URL, fullPath)
      window.location.href = appendShellAuthToCrossOriginUrl(
        appendHrmsShellReturnQueryParam(targetUrl, referrerUrl),
        window.location.origin
      )
    } catch (err) {
      console.error('HrmsSegmentCatchAll redirect error:', err)
      const SHELL_URL = getShellUrl()
      window.location.href = getShellReferrerForStoredSession(
        SHELL_URL || (typeof window !== 'undefined' ? window.location.origin : '')
      )
    }
  }, [pathname, base])

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4" />
        <p className="text-blue-600 font-medium">Redirecting to {loadingLabel}…</p>
      </div>
    </div>
  )
}
