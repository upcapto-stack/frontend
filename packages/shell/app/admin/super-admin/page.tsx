'use client';

import { useEffect } from 'react';

export default function SuperAdminDashboard() {
  // Redirect to Admin MFE
  useEffect(() => {
    const adminMfeUrl = process.env.NEXT_PUBLIC_ADMIN_MFE_URL || 'http://localhost:3007'
    console.log('🔄 Redirecting to Admin MFE:', `${adminMfeUrl}/super-admin`)
    window.location.href = `${adminMfeUrl}/super-admin`
  }, [])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
        <p className="text-gray-600 dark:text-gray-400">Redirecting to Admin Dashboard...</p>
      </div>
    </div>
  )
}
