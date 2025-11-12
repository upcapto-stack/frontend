'use client'

import { useEffect } from 'react'

export default function AdminPage() {
  useEffect(() => {
    // Get Admin URL from environment variable
    const ADMIN_URL = process.env.NEXT_PUBLIC_ADMIN_URL || 'http://localhost:3006'
    window.location.href = ADMIN_URL
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-slate-50 to-zinc-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-600 mx-auto mb-4"></div>
        <p className="text-gray-600 font-medium">Redirecting to Admin...</p>
      </div>
    </div>
  )
}