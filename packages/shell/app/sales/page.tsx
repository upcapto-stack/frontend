'use client'

import { useEffect } from 'react'

export default function SalesPage() {
  useEffect(() => {
    // Get Sales URL from environment variable
    const SALES_URL = process.env.NEXT_PUBLIC_SALES_URL || 'http://localhost:3005'
    window.location.href = SALES_URL
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-rose-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
        <p className="text-purple-600 font-medium">Redirecting to Sales...</p>
      </div>
    </div>
  )
}