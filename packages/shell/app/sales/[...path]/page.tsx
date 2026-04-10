'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { getSalesUrl, buildMicroserviceUrl, getShellUrl } from '@/lib/microservice-urls'
import { getShellReferrerForStoredSession } from '@/lib/shell-referrer-from-permissions'

export default function SalesCatchAll() {
  const pathname = usePathname()

  useEffect(() => {
    if (typeof window === 'undefined') return

    const redirectShellHomeForUser = (shellUrl: string) => {
      const base =
        shellUrl ||
        (typeof window !== 'undefined' ? window.location.origin : '')
      window.location.href = getShellReferrerForStoredSession(base)
    }

    try {
      const SALES_URL = getSalesUrl()
      const SHELL_URL = getShellUrl()

      if (!SALES_URL || SALES_URL.trim() === '') {
        console.error('❌ Sales URL not configured properly:', SALES_URL)
        redirectShellHomeForUser(SHELL_URL ?? window.location.origin)
        return
      }

      // Get the full path
      const fullPath = pathname || '/sales'
      
      // Remove /sales prefix if present
      const remainingPath = fullPath.startsWith('/sales') 
        ? fullPath.replace('/sales', '') || '/'
        : fullPath
      
      // Store referrer for Sales back button - ALWAYS store shell dashboard URL
      // This ensures back navigation always goes to a valid shell dashboard, not another microservice
      let referrerUrl = sessionStorage.getItem('sales_referrer')
      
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
        referrerUrl = getShellReferrerForStoredSession(SHELL_URL ?? window.location.origin)
        sessionStorage.setItem('sales_referrer', referrerUrl)
      }

      // Build the target URL
      const targetUrl = buildMicroserviceUrl(SALES_URL, remainingPath)
      
      console.log('🔍 Sales Catch-All Redirect:', {
        pathname,
        fullPath,
        remainingPath,
        SALES_URL,
        targetUrl
      })

      // Redirect to Sales microservice
      window.location.href = targetUrl
    } catch (err) {
      console.error('Error redirecting to Sales:', err)
      redirectShellHomeForUser(getShellUrl() ?? window.location.origin)
    }
  }, [pathname])

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-rose-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
        <p className="text-purple-600 font-medium">Redirecting to Sales...</p>
      </div>
    </div>
  )
}

