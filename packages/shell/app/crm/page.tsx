'use client'

import { useEffect, useState } from 'react'
import { getCRMUrl } from '@/lib/microservice-urls'

export default function CRMPage() {
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    try {
      const CRM_URL = getCRMUrl()
      
      if (!CRM_URL || CRM_URL === window.location.origin) {
        setError('CRM URL is not configured. Please set NEXT_PUBLIC_CRM_URL environment variable.')
        console.error('❌ CRM URL not configured properly:', CRM_URL)
        return
      }
      
      console.log('CRM Page - Redirecting to CRM:', CRM_URL)
      window.location.href = CRM_URL
    } catch (err) {
      console.error('Error redirecting to CRM:', err)
      setError('Failed to redirect to CRM. Please check configuration.')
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
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="text-blue-600 font-medium">Redirecting to CRM...</p>
      </div>
    </div>
  )
}