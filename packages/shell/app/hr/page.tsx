'use client'

import { useEffect } from 'react'

export default function HRPage() {
  useEffect(() => {
    // Get HRMS URL from environment variable
    const HRMS_URL = process.env.NEXT_PUBLIC_HRMS_URL || 'http://localhost:3002'
    const SHELL_URL = process.env.NEXT_PUBLIC_SHELL_URL || (typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000')
    
    // Store the referrer URL (where user came from) for HRMS back button
    // If no referrer, default to tenant-admin
    const referrerUrl = document.referrer || `${SHELL_URL}/tenant-admin`
    console.log('HR Page - Setting hrms_referrer to:', referrerUrl)
    console.log('HR Page - Document referrer:', document.referrer)
    sessionStorage.setItem('hrms_referrer', referrerUrl)
    window.location.href = HRMS_URL
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
        <p className="text-green-600 font-medium">Redirecting to HRMS...</p>
      </div>
    </div>
  )
}