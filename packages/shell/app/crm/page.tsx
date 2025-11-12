'use client'

import { useEffect } from 'react'

export default function CRMPage() {
  useEffect(() => {
    // Get CRM URL from environment variable
    const CRM_URL = process.env.NEXT_PUBLIC_CRM_URL || 'http://localhost:3001'
    window.location.href = CRM_URL
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="text-blue-600 font-medium">Redirecting to CRM...</p>
      </div>
    </div>
  )
}