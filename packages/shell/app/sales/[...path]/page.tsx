'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { getSalesUrl, buildMicroserviceUrl, getShellUrl } from '@/lib/microservice-urls'

export default function SalesCatchAll() {
  const pathname = usePathname()

  useEffect(() => {
    if (typeof window === 'undefined') return

    try {
      const SALES_URL = getSalesUrl()
      const SHELL_URL = getShellUrl()

      if (!SALES_URL || SALES_URL.trim() === '') {
        console.error('❌ Sales URL not configured properly:', SALES_URL)
        window.location.href = `${SHELL_URL}/tenant-admin`
        return
      }

      // Get the full path
      const fullPath = pathname || '/sales'
      
      // Remove /sales prefix if present
      const remainingPath = fullPath.startsWith('/sales') 
        ? fullPath.replace('/sales', '') || '/'
        : fullPath
      
      // Store referrer for Sales back button - ALWAYS store shell dashboard URL
      // This ensures back navigation always goes to a valid shell dashboard, not another microservice
      let referrerUrl = sessionStorage.getItem('sales_referrer')
      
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
        
        sessionStorage.setItem('sales_referrer', referrerUrl)
        console.log('✅ Stored shell dashboard URL as Sales referrer:', referrerUrl, 'for role:', role)
      }

      // Build the target URL
      const targetUrl = buildMicroserviceUrl(SALES_URL, remainingPath)
      
      console.log('🔍 Sales Catch-All Redirect:', {
        pathname,
        fullPath,
        remainingPath,
        SALES_URL,
        targetUrl
      })

      // Redirect to Sales microservice
      window.location.href = targetUrl
    } catch (err) {
      console.error('Error redirecting to Sales:', err)
      const SHELL_URL = getShellUrl()
      window.location.href = `${SHELL_URL}/tenant-admin`
    }
  }, [pathname])

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-rose-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
        <p className="text-purple-600 font-medium">Redirecting to Sales...</p>
      </div>
    </div>
  )
}

