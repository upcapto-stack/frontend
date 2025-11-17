'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { getFinancialUrl, buildMicroserviceUrl, getShellUrl } from '@/lib/microservice-urls'

export default function FinancialCatchAll() {
  const pathname = usePathname()

  useEffect(() => {
    if (typeof window === 'undefined') return

    try {
      const FINANCIAL_URL = getFinancialUrl()
      const SHELL_URL = getShellUrl()

      if (!FINANCIAL_URL || FINANCIAL_URL.trim() === '') {
        console.error('❌ Financial URL not configured properly:', FINANCIAL_URL)
        window.location.href = `${SHELL_URL}/tenant-admin`
        return
      }

      // Get the full path
      const fullPath = pathname || '/financial'
      
      // Remove /financial prefix if present (since Financial MFE expects paths without prefix)
      const remainingPath = fullPath.startsWith('/financial') 
        ? fullPath.replace('/financial', '') || '/'
        : fullPath
      
      // Store referrer for Financial back button - only if not already set
      // Priority: 1. Already stored referrer (from sidebar), 2. document.referrer if from shell, 3. current location
      let referrerUrl = sessionStorage.getItem('financial_referrer')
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
        sessionStorage.setItem('financial_referrer', referrerUrl)
      }

      // Build the target URL
      const targetUrl = buildMicroserviceUrl(FINANCIAL_URL, remainingPath)
      
      console.log('🔍 Financial Catch-All Redirect:', {
        pathname,
        fullPath,
        remainingPath,
        FINANCIAL_URL,
        targetUrl
      })

      // Redirect to Financial microservice
      window.location.href = targetUrl
    } catch (err) {
      console.error('Error redirecting to Financial:', err)
      const SHELL_URL = getShellUrl()
      window.location.href = `${SHELL_URL}/tenant-admin`
    }
  }, [pathname])

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mx-auto mb-4"></div>
        <p className="text-emerald-600 font-medium">Redirecting to Financial...</p>
      </div>
    </div>
  )
}

