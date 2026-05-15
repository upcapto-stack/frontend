'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { appendShellAuthToCrossOriginUrl } from '@/lib/append-shell-auth-cross-origin'
import { getFinancialUrl, buildMicroserviceUrl, getShellUrl } from '@/lib/microservice-urls'
import { getShellReferrerForStoredSession } from '@/lib/shell-referrer-from-permissions'

export default function FinancialCatchAll() {
  const pathname = usePathname()

  useEffect(() => {
    if (typeof window === 'undefined') return

    const redirectShellHomeForUser = (shellUrl: string) => {
      window.location.href = getShellReferrerForStoredSession(shellUrl)
    }

    try {
      const FINANCIAL_URL = getFinancialUrl()
      const SHELL_URL = getShellUrl()

      if (!FINANCIAL_URL || FINANCIAL_URL.trim() === '') {
        console.error('❌ Financial URL not configured properly:', FINANCIAL_URL)
        redirectShellHomeForUser(SHELL_URL ?? window.location.origin)
        return
      }

      // Get the full path
      const fullPath = pathname || '/financial'
      
      // Remove /financial prefix if present (since Financial MFE expects paths without prefix)
      const remainingPath = fullPath.startsWith('/financial') 
        ? fullPath.replace('/financial', '') || '/'
        : fullPath
      
      // Store referrer for Financial back button - ALWAYS store shell dashboard URL
      // This ensures back navigation always goes to a valid shell dashboard, not another microservice
      let referrerUrl = sessionStorage.getItem('financial_referrer')
      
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
        sessionStorage.setItem('financial_referrer', referrerUrl)
      }

      // Build the target URL (add auth query when leaving shell origin so Financial middleware + client can establish session)
      const targetUrl = buildMicroserviceUrl(FINANCIAL_URL, remainingPath)
      const targetWithHandoff = appendShellAuthToCrossOriginUrl(targetUrl, window.location.origin)

      console.log('🔍 Financial Catch-All Redirect:', {
        pathname,
        fullPath,
        remainingPath,
        FINANCIAL_URL,
        targetUrl: targetWithHandoff.split('?')[0],
      })

      window.location.href = targetWithHandoff
    } catch (err) {
      console.error('Error redirecting to Financial:', err)
      redirectShellHomeForUser(getShellUrl())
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

