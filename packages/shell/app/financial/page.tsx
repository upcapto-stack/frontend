'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { appendShellAuthToCrossOriginUrl } from '@/lib/append-shell-auth-cross-origin'
import { getFinancialUrl, getShellUrl } from '@/lib/microservice-urls'
import { getShellDashboardUrlForStoredUser } from '@/lib/permission-redirect'

export default function FinancialPage() {
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  useEffect(() => {
    try {
      const FINANCIAL_URL = getFinancialUrl()

      if (!FINANCIAL_URL) {
        setError('Financial URL is not configured. Please set NEXT_PUBLIC_FINANCIAL_URL environment variable.')
        console.error('❌ Financial URL not configured properly:', FINANCIAL_URL)
        return
      }

      const currentUrl = new URL(window.location.href)
      let financialUrl: URL

      try {
        financialUrl = new URL(FINANCIAL_URL)
      } catch {
        // If FINANCIAL_URL is not a valid URL, treat it as a path
        financialUrl = new URL(FINANCIAL_URL, window.location.origin)
      }

      // If same origin, use Next.js router for navigation
      if (currentUrl.origin === financialUrl.origin) {
        // Same origin - use router.push for client-side navigation
        const targetPath = financialUrl.pathname || '/financial'
        
        // If already on the target path, do nothing
        if (currentUrl.pathname === targetPath || currentUrl.pathname.startsWith('/financial')) {
          // Already on financial path, let the financial-mfe handle it
          return
        }
        
        // Navigate using Next.js router (no page reload)
        router.push(targetPath + financialUrl.search + financialUrl.hash)
        return
      }

      // Store referrer for Financial back button - only if not already set
      // Priority: 1. Already stored referrer (from sidebar), 2. document.referrer if from shell, 3. current location
      const SHELL_URL = getShellUrl()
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

      // Different origin - redirect with session handoff (Financial MFE cannot read Shell cookies)
      window.location.href = appendShellAuthToCrossOriginUrl(FINANCIAL_URL, window.location.origin)
    } catch (err) {
      console.error('Error redirecting to Financial:', err)
      setError('Failed to redirect to Financial. Please check configuration.')
    }
  }, [router])

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 via-rose-50 to-pink-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-6">
          <div className="text-red-600 text-4xl mb-4">⚠️</div>
          <h2 className="text-xl font-bold text-red-800 mb-2">Configuration Error</h2>
          <p className="text-red-600 mb-4">{error}</p>
          <button
            onClick={() => {
              window.location.href = getShellDashboardUrlForStoredUser(getShellUrl())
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
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mx-auto mb-4"></div>
        <p className="text-emerald-600 font-medium">Redirecting to Financial...</p>
      </div>
    </div>
  )
}