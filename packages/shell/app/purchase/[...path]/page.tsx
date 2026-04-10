'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { getInventoryUrl, buildMicroserviceUrl, getShellUrl } from '@/lib/microservice-urls'
import { getShellReferrerForStoredSession } from '@/lib/shell-referrer-from-permissions'

export default function PurchaseCatchAll() {
  const pathname = usePathname()

  useEffect(() => {
    if (typeof window === 'undefined') return

    const redirectShellHomeForUser = (shellUrl: string) => {
      window.location.href = getShellReferrerForStoredSession(shellUrl)
    }

    try {
      const INVENTORY_URL = getInventoryUrl()
      const SHELL_URL = getShellUrl()

      if (!INVENTORY_URL || INVENTORY_URL.trim() === '') {
        console.error('❌ Inventory URL not configured properly:', INVENTORY_URL)
        redirectShellHomeForUser(SHELL_URL ?? window.location.origin)
        return
      }

      // Get the full path
      const fullPath = pathname || '/purchase'
      
      // Remove /purchase prefix and map to inventory routes
      const remainingPath = fullPath.startsWith('/purchase') 
        ? fullPath.replace('/purchase', '') || '/'
        : fullPath
      
      // Store referrer for Inventory back button - ALWAYS store shell dashboard URL
      // This ensures back navigation always goes to a valid shell dashboard, not another microservice
      let referrerUrl = sessionStorage.getItem('inventory_referrer')
      
      // Validate existing referrer - only use if it's from shell
      if (referrerUrl) {
        try {
          const referrerUrlObj = new URL(referrerUrl)
          const shellUrlObj = new URL(SHELL_URL ?? window.location.origin)
          // If referrer is NOT from shell (e.g., from another microservice), ignore it
          if (referrerUrlObj.origin !== shellUrlObj.origin && !referrerUrlObj.hostname.includes('shell')) {
            referrerUrl = null // Invalid referrer, will be replaced
          }
        } catch {
          referrerUrl = null // Invalid URL, will be replaced
        }
      }
      
      if (!referrerUrl) {
        referrerUrl = getShellReferrerForStoredSession(SHELL_URL ?? window.location.origin)
        sessionStorage.setItem('inventory_referrer', referrerUrl)
      }

      // Build the target URL (purchase routes go to inventory microservice)
      const targetUrl = buildMicroserviceUrl(INVENTORY_URL, remainingPath)
      
      console.log('🔍 Purchase Catch-All Redirect:', {
        pathname,
        fullPath,
        remainingPath,
        INVENTORY_URL,
        targetUrl
      })

      // Redirect to Inventory microservice
      window.location.href = targetUrl
    } catch (err) {
      console.error('Error redirecting to Inventory:', err)
      redirectShellHomeForUser(getShellUrl())
    }
  }, [pathname])

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600 mx-auto mb-4"></div>
        <p className="text-orange-600 font-medium">Redirecting to Inventory...</p>
      </div>
    </div>
  )
}

