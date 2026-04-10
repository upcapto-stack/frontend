'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { getCRMUrl, getShellUrl } from '@/lib/microservice-urls'
import { getShellDashboardUrlForStoredUser } from '@/lib/permission-redirect'

export default function CRMPage() {
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  useEffect(() => {
    try {
      const CRM_URL = getCRMUrl()
      const SHELL_URL = getShellUrl()

      if (!CRM_URL || CRM_URL.trim() === '') {
        setError('CRM URL is not configured. Please set NEXT_PUBLIC_CRM_URL environment variable.')
        console.error('❌ CRM URL not configured properly:', CRM_URL)
        return
      }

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

      // Always redirect to full URL (separate app services = different origins)
      window.location.href = CRM_URL
    } catch (err) {
      console.error('Error redirecting to CRM:', err)
      setError('Failed to redirect to CRM. Please check configuration.')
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
              const SHELL_URL = getShellUrl()
              window.location.href = getShellDashboardUrlForStoredUser(SHELL_URL)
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
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="text-blue-600 font-medium">Redirecting to CRM...</p>
      </div>
    </div>
  )
}