'use client'

import { useEffect } from 'react'

export default function SuperAdminDashboardRedirect() {
  useEffect(() => {
    // Super-admin should go to Admin MFE
    const adminMfeUrl = process.env.NEXT_PUBLIC_ADMIN_MFE_URL
    if (adminMfeUrl) {
      window.location.href = `${adminMfeUrl}/super-admin`
    } else {
      // Fallback to tenant-admin if admin MFE not configured
      window.location.href = '/tenant-admin'
    }
  }, [])

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="text-gray-600 text-lg">Redirecting to Super Admin Dashboard...</p>
      </div>
    </div>
  )
}
