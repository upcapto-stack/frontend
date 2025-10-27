'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function PayrollRedirect() {
  const router = useRouter()

  useEffect(() => {
    // Redirect to HRMS microservice payroll
    window.location.href = 'http://localhost:3002/payroll'
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
        <p className="text-green-600 font-medium">Redirecting to Payroll Management...</p>
      </div>
    </div>
  )
}