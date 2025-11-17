'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function SalesRootRedirect() {
  const router = useRouter()

  useEffect(() => {
    // Redirect to /sales which is the main dashboard
    router.replace('/sales')
  }, [router])

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-rose-50 flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-white text-2xl">🛒</span>
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Loading Sales Dashboard...</h2>
        <p className="text-gray-600">Please wait while we redirect you.</p>
      </div>
    </div>
  )
}