'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { getHRMSUrl, buildMicroserviceUrl, getShellUrl } from '@/lib/microservice-urls'

export default function HRCatchAll() {
  const pathname = usePathname()

  useEffect(() => {
    if (typeof window === 'undefined') return

    try {
      const HRMS_URL = getHRMSUrl()
      const SHELL_URL = getShellUrl()

      if (!HRMS_URL || HRMS_URL.trim() === '') {
        console.error('❌ HRMS URL not configured properly:', HRMS_URL)
        window.location.href = `${SHELL_URL}/tenant-admin`
        return
      }

      // Get the full path including /hr prefix
      const fullPath = pathname || '/hr'
      
      // Store referrer for HRMS back button - ALWAYS store shell dashboard URL
      // This ensures back navigation always goes to a valid shell dashboard, not another microservice
      let referrerUrl = sessionStorage.getItem('hrms_referrer')
      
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
        
        sessionStorage.setItem('hrms_referrer', referrerUrl)
        // Don't log URLs to prevent exposing sensitive environment variables
      }

      // Build the target URL
      const targetUrl = buildMicroserviceUrl(HRMS_URL, fullPath)
      
      // LOOP GUARD: If already on same HRMS URL, ALB is sending /hr/* to Shell — don't redirect
      try {
        const current = new URL(window.location.href)
        const target = new URL(targetUrl)
        const currentOriginPath = current.origin + current.pathname.replace(/\/+$/, '')
        const targetOriginPath = target.origin + target.pathname.replace(/\/+$/, '')
        if (currentOriginPath === targetOriginPath || (target.pathname !== '/' && currentOriginPath.startsWith(targetOriginPath))) {
          window.location.href = `${SHELL_URL}/tenant-admin`
          return
        }
      } catch {
        // ignore
      }
      
      console.log('🔍 HR Catch-All Redirect:', {
        pathname,
        fullPath,
        HRMS_URL,
        targetUrl
      })

      // Redirect to HRMS microservice
      window.location.href = targetUrl
    } catch (err) {
      console.error('Error redirecting to HRMS:', err)
      const SHELL_URL = getShellUrl()
      window.location.href = `${SHELL_URL}/tenant-admin`
    }
  }, [pathname])

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
        <p className="text-green-600 font-medium">Redirecting to HRMS...</p>
      </div>
    </div>
  )
}

