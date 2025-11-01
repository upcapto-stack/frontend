'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function SalesDashboardRedirect() {
  const router = useRouter()

  useEffect(() => {
    // Redirect to main sales dashboard
    router.replace('/sales')
  }, [router])

  // Show loading state while redirecting
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F9FAFB]">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#2563EB]"></div>
    </div>
  )
}