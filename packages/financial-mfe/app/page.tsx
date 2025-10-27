'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function HomePage() {
  const router = useRouter()

  useEffect(() => {
    // Automatically redirect to /financial when someone visits the root page
    router.push('/financial')
  }, [router])

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Redirecting to Financial Dashboard...
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Please wait while we redirect you to the financial management system.
        </p>
      </div>
    </div>
  )
}