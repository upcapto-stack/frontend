'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { getHRMSUrl, buildMicroserviceUrl, getShellUrl } from '@/lib/microservice-urls'
import { getShellDashboardUrlForStoredUser } from '@/lib/permission-redirect'

export default function PayrollRedirect() {
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  useEffect(() => {
    try {
      const HRMS_URL = getHRMSUrl()
      
      // Debug logging
      // Validate and fix URL if needed
      if (!HRMS_URL || HRMS_URL.trim() === '') {
        setError('HRMS URL is not configured. Please set NEXT_PUBLIC_HRMS_URL environment variable.')
        console.error('❌ HRMS URL not configured properly:', HRMS_URL)
        return
      }
      
      // Build payroll URL - payroll is at /payroll in HRMS microservice
      const payrollUrl = buildMicroserviceUrl(HRMS_URL, '/payroll')

      // Always redirect to full URL (separate app services = different origins)
      window.location.href = payrollUrl
    } catch (err) {
      console.error('Error redirecting to Payroll:', err)
      setError('Failed to redirect to Payroll. Please check configuration.')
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
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
        <p className="text-green-600 font-medium">Redirecting to Payroll Management...</p>
      </div>
    </div>
  )
}