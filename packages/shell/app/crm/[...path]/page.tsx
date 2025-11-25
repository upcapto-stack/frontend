'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { getCRMUrl, buildMicroserviceUrl, getShellUrl } from '@/lib/microservice-urls'

export default function CRMCatchAll() {
  const pathname = usePathname()

  useEffect(() => {
    if (typeof window === 'undefined') return

    try {
      const CRM_URL = getCRMUrl()
      const SHELL_URL = getShellUrl()

      if (!CRM_URL || CRM_URL.trim() === '') {
        console.error('❌ CRM URL not configured properly:', CRM_URL)
        window.location.href = `${SHELL_URL}/tenant-admin`
        return
      }

      // Get the full path
      const fullPath = pathname || '/crm'
      
      // Remove /crm prefix if present
      const remainingPath = fullPath.startsWith('/crm') 
        ? fullPath.replace('/crm', '') || '/'
        : fullPath
      
      // Store referrer for CRM back button - ALWAYS store shell dashboard URL
      // This ensures back navigation always goes to a valid shell dashboard, not another microservice
      let referrerUrl = sessionStorage.getItem('crm_referrer')
      
      // Validate existing referrer - only use if it's from shell
      if (referrerUrl) {
        try {
          const referrerUrlObj = new URL(referrerUrl)
          const shellUrlObj = new URL(SHELL_URL)
          // If referrer is NOT from shell (e.g., from another microservice), ignore it
          if (referrerUrlObj.origin !== shellUrlObj.origin && !referrerUrlObj.hostname.includes('shell')) {
            referrerUrl = null // Invalid referrer, will be replaced
          }
        } catch {
          referrerUrl = null // Invalid URL, will be replaced
        }
      }
      
      // If no valid referrer, determine correct shell dashboard URL based on user role
      if (!referrerUrl) {
        // Get user role to determine correct dashboard
        let userRole = 'employee'
        try {
          const userStr = localStorage.getItem('user') || sessionStorage.getItem('user')
          if (userStr) {
            try {
              const user = JSON.parse(userStr)
              userRole = user.role || 'employee'
            } catch {
              userRole = localStorage.getItem('userRole') || sessionStorage.getItem('userRole') || 'employee'
            }
          } else {
            userRole = localStorage.getItem('userRole') || sessionStorage.getItem('userRole') || 'employee'
          }
        } catch (error) {
          console.error('Error getting user role:', error)
        }
        
        // Determine dashboard based on role
        const role = userRole.toLowerCase()
        if (role === 'super-admin' || role === 'superadmin') {
          const adminMfeUrl = process.env.NEXT_PUBLIC_ADMIN_MFE_URL
          if (adminMfeUrl && !adminMfeUrl.includes('$(') && !adminMfeUrl.includes('${')) {
            referrerUrl = `${adminMfeUrl}/super-admin`
          } else {
            referrerUrl = `${SHELL_URL}/tenant-admin`
          }
        } else if (role === 'admin' || role === 'tenant-admin') {
          referrerUrl = `${SHELL_URL}/tenant-admin`
        } else {
          // All employees go to unified dashboard
          referrerUrl = `${SHELL_URL}/dashboard`
        }
        
        sessionStorage.setItem('crm_referrer', referrerUrl)
        console.log('✅ Stored shell dashboard URL as CRM referrer:', referrerUrl, 'for role:', role)
      }

      // Build the target URL
      const targetUrl = buildMicroserviceUrl(CRM_URL, remainingPath)
      
      console.log('🔍 CRM Catch-All Redirect:', {
        pathname,
        fullPath,
        remainingPath,
        CRM_URL,
        targetUrl
      })

      // Redirect to CRM microservice
      window.location.href = targetUrl
    } catch (err) {
      console.error('Error redirecting to CRM:', err)
      const SHELL_URL = getShellUrl()
      window.location.href = `${SHELL_URL}/tenant-admin`
    }
  }, [pathname])

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="text-blue-600 font-medium">Redirecting to CRM...</p>
      </div>
    </div>
  )
}

