'use client'

import { useEffect, useState } from 'react'
import { getHRMSUrl, getShellUrl } from '@/lib/microservice-urls'

export default function HRPage() {
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    try {
      // Get HRMS URL from helper function (handles env vars properly)
      const HRMS_URL = getHRMSUrl()
      const SHELL_URL = getShellUrl()
      
      // Debug logging
      console.log('🔍 HR Page Debug:', {
        HRMS_URL,
        currentOrigin: window.location.origin,
        envVar: process.env.NEXT_PUBLIC_HRMS_URL,
        HRMS_URL_hasPath: HRMS_URL && HRMS_URL !== window.location.origin && (HRMS_URL.includes('/hrms') || HRMS_URL.includes('/hr'))
      })
      
      // Validate URL before redirecting
      // Allow same origin if it has a path (path-based routing)
      const isValidUrl = HRMS_URL && 
        HRMS_URL.trim() !== '' && 
        (HRMS_URL !== window.location.origin || HRMS_URL.includes('/hrms') || HRMS_URL.includes('/hr'))
      
      if (!isValidUrl) {
        setError('HRMS URL is not configured. Please set NEXT_PUBLIC_HRMS_URL environment variable.')
        console.error('❌ HRMS URL not configured properly:', HRMS_URL)
        console.error('   Expected format: https://your-app-service.azurewebsites.net/hrms')
        console.error('   Or relative path: /hrms')
        return
      }
      
      // Store the referrer URL (where user came from) for HRMS back button
      // If no referrer, default to tenant-admin
      const referrerUrl = document.referrer || `${SHELL_URL}/tenant-admin`
      console.log('HR Page - Redirecting to HRMS:', HRMS_URL)
      console.log('HR Page - Setting hrms_referrer to:', referrerUrl)
      console.log('HR Page - Document referrer:', document.referrer)
      sessionStorage.setItem('hrms_referrer', referrerUrl)
      window.location.href = HRMS_URL
    } catch (err) {
      console.error('Error redirecting to HRMS:', err)
      setError('Failed to redirect to HRMS. Please check configuration.')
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
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
        <p className="text-green-600 font-medium">Redirecting to HRMS...</p>
      </div>
    </div>
  )
}