'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { getSalesUrl, buildMicroserviceUrl, getShellUrl } from '@/lib/microservice-urls'

export default function SalesCatchAll() {
  const pathname = usePathname()

  useEffect(() => {
    if (typeof window === 'undefined') return

    try {
      const SALES_URL = getSalesUrl()
      const SHELL_URL = getShellUrl()

      if (!SALES_URL || SALES_URL.trim() === '') {
        console.error('❌ Sales URL not configured properly:', SALES_URL)
        window.location.href = `${SHELL_URL}/tenant-admin`
        return
      }

      // Get the full path
      const fullPath = pathname || '/sales'
      
      // Remove /sales prefix if present
      const remainingPath = fullPath.startsWith('/sales') 
        ? fullPath.replace('/sales', '') || '/'
        : fullPath
      
      // Store referrer for Sales back button - only if not already set
      // Priority: 1. Already stored referrer (from sidebar), 2. document.referrer if from shell, 3. current location
      let referrerUrl = sessionStorage.getItem('sales_referrer')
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
      const SHELL_URL = getShellUrl()
      window.location.href = `${SHELL_URL}/tenant-admin`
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

