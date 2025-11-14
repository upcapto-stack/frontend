'use client'

import { useEffect, useState } from 'react'
import { getFinancialUrl } from '@/lib/microservice-urls'

export default function FinancialPage() {
  const [error, setError] = useState<string | null>(null)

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

      // If same origin, check if we're already on the target path
      if (currentUrl.origin === financialUrl.origin) {
        // Same origin - if we're already on the target path, do nothing
        if (currentUrl.pathname === financialUrl.pathname || currentUrl.pathname.startsWith('/financial')) {
          // Already on financial path, let the financial-mfe handle it
          return
        }
        // Navigate to the path if we're not already there
        console.log('✅ Using Financial URL from env:', FINANCIAL_URL)
        console.log('Financial Page - Navigating to:', financialUrl.pathname)
        window.location.href = financialUrl.pathname + financialUrl.search + financialUrl.hash
        return
      }

      // Different origin - redirect to full URL
      console.log('✅ Using Financial URL from env:', FINANCIAL_URL)
      console.log('Financial Page - Redirecting to Financial:', FINANCIAL_URL)
      window.location.href = FINANCIAL_URL
    } catch (err) {
      console.error('Error redirecting to Financial:', err)
      setError('Failed to redirect to Financial. Please check configuration.')
    }
  }, [])

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 via-rose-50 to-pink-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-6">
          <div className="text-red-600 text-4xl mb-4">⚠️</div>
          <h2 className="text-xl font-bold text-red-800 mb-2">Configuration Error</h2>
          <p className="text-red-600 mb-4">{error}</p>
          <button
            onClick={() => window.location.href = '/tenant-admin'}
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