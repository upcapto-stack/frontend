'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

/**
 * Employees list placeholder – redirects to tenant-admin.
 * Add a full employees list here later if needed.
 */
export default function EmployeesPage() {
  const router = useRouter()

  useEffect(() => {
    router.replace('/tenant-admin')
  }, [router])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
      <p className="text-gray-500 dark:text-gray-400">Redirecting to dashboard...</p>
    </div>
  )
}
