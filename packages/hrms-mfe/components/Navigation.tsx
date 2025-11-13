'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

interface NavigationProps {
  showBackButton?: boolean
  backButtonText?: string
  className?: string
}

export default function Navigation({ 
  showBackButton = true, 
  backButtonText = "← Back",
  className = ""
}: NavigationProps) {
  const router = useRouter()
  // Get Shell URL from environment variable
  const SHELL_URL = process.env.NEXT_PUBLIC_SHELL_URL || (typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000')
  const [dashboardUrl, setDashboardUrl] = useState(`${SHELL_URL}/tenant-admin`)

  useEffect(() => {
    // Get user role from localStorage or session
    const role = localStorage.getItem('userRole') || 'super-admin'
    
    // Set appropriate shell dashboard URL based on role
    // Default to tenant-admin dashboard
    switch (role) {
      case 'super-admin':
        setDashboardUrl(`${SHELL_URL}/tenant-admin`)
        break
      case 'admin':
        setDashboardUrl(`${SHELL_URL}/tenant-admin`)
        break
      case 'hr-manager':
      case 'hr':
        setDashboardUrl(`${SHELL_URL}/tenant-admin`)
        break
      case 'employee':
        setDashboardUrl(`${SHELL_URL}/tenant-admin`)
        break
      default:
        setDashboardUrl(`${SHELL_URL}/tenant-admin`)
    }
  }, [SHELL_URL])

  const handleBackNavigation = () => {
    console.log('=== Back Navigation Debug ===')
    console.log('Document referrer:', document.referrer)
    console.log('Session storage hrms_referrer:', sessionStorage.getItem('hrms_referrer'))
    console.log('History length:', window.history.length)
    console.log('Current URL:', window.location.href)
    
    // First priority: Check if there's a stored referrer in sessionStorage
    const storedReferrer = sessionStorage.getItem('hrms_referrer')
    if (storedReferrer) {
      console.log('✅ Navigating back to stored referrer:', storedReferrer)
      sessionStorage.removeItem('hrms_referrer')
      window.location.href = storedReferrer
      return
    }
    
    // Second priority: Check if we came from the shell app via referrer
    // Check if referrer is from shell (not from HRMS itself)
    if (document.referrer && 
        !document.referrer.includes(window.location.hostname) && 
        (document.referrer.includes(SHELL_URL) || document.referrer.includes('shell'))) {
      console.log('✅ Navigating back to document referrer:', document.referrer)
      window.location.href = document.referrer
      return
    }
    
    // Third priority: Direct navigation to tenant-admin dashboard
    console.log('✅ Navigating to tenant-admin dashboard:', dashboardUrl)
    window.location.href = dashboardUrl
  }

  const handleInternalNavigation = (path: string) => {
    router.push(path)
  }

  if (!showBackButton) return null

  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <button 
        onClick={handleBackNavigation}
        className="px-6 py-2 bg-blue-600 text-white rounded-lg font-semibold transition-all duration-300 shadow-lg hover:bg-blue-700 hover:scale-105"
      >
        {backButtonText}
      </button>
    </div>
  )
}

export { Navigation }