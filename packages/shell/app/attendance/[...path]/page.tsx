'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { getHRMSUrl, buildMicroserviceUrl, getShellUrl } from '@/lib/microservice-urls'

export default function AttendanceCatchAll() {
  const pathname = usePathname()

  useEffect(() => {
    if (typeof window === 'undefined') return

    try {
      const HRMS_URL = getHRMSUrl()
      const SHELL_URL = getShellUrl()

      if (!HRMS_URL || HRMS_URL.trim() === '') {
        console.error('❌ HRMS URL not configured properly:', HRMS_URL)
        window.location.href = `${SHELL_URL}/tenant-admin`
        return
      }

      // Get the full path
      const fullPath = pathname || '/attendance'
      
      // Store referrer for HRMS back button - only if not already set
      // Priority: 1. Already stored referrer (from sidebar), 2. document.referrer if from shell, 3. current location
      let referrerUrl = sessionStorage.getItem('hrms_referrer')
      if (!referrerUrl) {
        if (document.referrer) {
          try {
            const referrerUrlObj = new URL(document.referrer)
            const shellUrlObj = new URL(SHELL_URL)
            // If referrer is from shell, use it
            if (referrerUrlObj.origin === shellUrlObj.origin || referrerUrlObj.hostname.includes('shell')) {
              referrerUrl = document.referrer
            }
          } catch {
            // Invalid referrer URL, continue to fallback
          }
        }
        // Fallback to current location if no valid referrer found
        if (!referrerUrl) {
          referrerUrl = window.location.href
        }
        sessionStorage.setItem('hrms_referrer', referrerUrl)
      }

      // Build the target URL
      const targetUrl = buildMicroserviceUrl(HRMS_URL, fullPath)
      
      console.log('🔍 Attendance Catch-All Redirect:', {
        pathname,
        fullPath,
        HRMS_URL,
        targetUrl
      })

      // Redirect to HRMS microservice
      window.location.href = targetUrl
    } catch (err) {
      console.error('Error redirecting to HRMS:', err)
      const SHELL_URL = getShellUrl()
      window.location.href = `${SHELL_URL}/tenant-admin`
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

