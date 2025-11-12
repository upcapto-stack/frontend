'use client'

import { useEffect } from 'react'

export default function FinancialPage() {
  useEffect(() => {
    // Get Financial URL from environment variable
    const FINANCIAL_URL = process.env.NEXT_PUBLIC_FINANCIAL_URL || process.env.NEXT_PUBLIC_FINANCE_URL || 'http://localhost:3004'
    window.location.href = FINANCIAL_URL
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mx-auto mb-4"></div>
        <p className="text-emerald-600 font-medium">Redirecting to Financial...</p>
      </div>
    </div>
  )
}