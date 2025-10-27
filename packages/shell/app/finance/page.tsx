'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function FinancePage() {
  const router = useRouter()

  useEffect(() => {
    // Redirect to the new financial page
    router.replace('/financial')
  }, [router])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-emerald-50 to-teal-50 dark:from-slate-900 dark:via-emerald-900 dark:to-teal-900 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mx-auto mb-4"></div>
        <p className="text-white text-lg">Redirecting to Financial Dashboard...</p>
        <p className="text-gray-200 text-sm">Please wait...</p>
      </div>
    </div>
  )
}