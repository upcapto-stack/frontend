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
  const [dashboardUrl, setDashboardUrl] = useState('http://localhost:3000/tenant-admin')

  useEffect(() => {
    // Get user role from localStorage or session
    const role = localStorage.getItem('userRole') || 'super-admin'
    
    // Set appropriate shell dashboard URL based on role
    // Default to tenant-admin dashboard
    switch (role) {
      case 'super-admin':
        setDashboardUrl('http://localhost:3000/tenant-admin')
        break
      case 'admin':
        setDashboardUrl('http://localhost:3000/tenant-admin')
        break
      case 'hr-manager':
      case 'hr':
        setDashboardUrl('http://localhost:3000/tenant-admin')
        break
      case 'employee':
        setDashboardUrl('http://localhost:3000/tenant-admin')
        break
      default:
        setDashboardUrl('http://localhost:3000/tenant-admin')
    }
  }, [])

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
    if (document.referrer && document.referrer.includes('localhost:3000') && !document.referrer.includes('localhost:3002')) {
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