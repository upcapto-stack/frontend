'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { getCRMUrl, buildMicroserviceUrl, getShellUrl } from '@/lib/microservice-urls'

export default function CRMCatchAll() {
  const pathname = usePathname()

  useEffect(() => {
    if (typeof window === 'undefined') return

    try {
      const CRM_URL = getCRMUrl()
      const SHELL_URL = getShellUrl()

      if (!CRM_URL || CRM_URL.trim() === '') {
        console.error('❌ CRM URL not configured properly:', CRM_URL)
        window.location.href = `${SHELL_URL}/tenant-admin`
        return
      }

      // Get the full path
      const fullPath = pathname || '/crm'
      
      // Remove /crm prefix if present
      const remainingPath = fullPath.startsWith('/crm') 
        ? fullPath.replace('/crm', '') || '/'
        : fullPath
      
      // Store referrer for CRM back button - only if not already set
      // Priority: 1. Already stored referrer (from sidebar), 2. document.referrer if from shell, 3. current location
      let referrerUrl = sessionStorage.getItem('crm_referrer')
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
        sessionStorage.setItem('crm_referrer', referrerUrl)
      }

      // Build the target URL
      const targetUrl = buildMicroserviceUrl(CRM_URL, remainingPath)
      
      console.log('🔍 CRM Catch-All Redirect:', {
        pathname,
        fullPath,
        remainingPath,
        CRM_URL,
        targetUrl
      })

      // Redirect to CRM microservice
      window.location.href = targetUrl
    } catch (err) {
      console.error('Error redirecting to CRM:', err)
      const SHELL_URL = getShellUrl()
      window.location.href = `${SHELL_URL}/tenant-admin`
    }
  }, [pathname])

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="text-blue-600 font-medium">Redirecting to CRM...</p>
      </div>
    </div>
  )
}

