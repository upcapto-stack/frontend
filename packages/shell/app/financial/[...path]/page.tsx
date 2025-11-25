'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { getFinancialUrl, buildMicroserviceUrl, getShellUrl } from '@/lib/microservice-urls'

export default function FinancialCatchAll() {
  const pathname = usePathname()

  useEffect(() => {
    if (typeof window === 'undefined') return

    try {
      const FINANCIAL_URL = getFinancialUrl()
      const SHELL_URL = getShellUrl()

      if (!FINANCIAL_URL || FINANCIAL_URL.trim() === '') {
        console.error('❌ Financial URL not configured properly:', FINANCIAL_URL)
        window.location.href = `${SHELL_URL}/tenant-admin`
        return
      }

      // Get the full path
      const fullPath = pathname || '/financial'
      
      // Remove /financial prefix if present (since Financial MFE expects paths without prefix)
      const remainingPath = fullPath.startsWith('/financial') 
        ? fullPath.replace('/financial', '') || '/'
        : fullPath
      
      // Store referrer for Financial back button - ALWAYS store shell dashboard URL
      // This ensures back navigation always goes to a valid shell dashboard, not another microservice
      let referrerUrl = sessionStorage.getItem('financial_referrer')
      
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
        
        sessionStorage.setItem('financial_referrer', referrerUrl)
        console.log('✅ Stored shell dashboard URL as Financial referrer:', referrerUrl, 'for role:', role)
      }

      // Build the target URL
      const targetUrl = buildMicroserviceUrl(FINANCIAL_URL, remainingPath)
      
      console.log('🔍 Financial Catch-All Redirect:', {
        pathname,
        fullPath,
        remainingPath,
        FINANCIAL_URL,
        targetUrl
      })

      // Redirect to Financial microservice
      window.location.href = targetUrl
    } catch (err) {
      console.error('Error redirecting to Financial:', err)
      const SHELL_URL = getShellUrl()
      window.location.href = `${SHELL_URL}/tenant-admin`
    }
  }, [pathname])

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mx-auto mb-4"></div>
        <p className="text-emerald-600 font-medium">Redirecting to Financial...</p>
      </div>
    </div>
  )
}

