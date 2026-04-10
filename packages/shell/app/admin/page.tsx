'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { getAdminUrl, getShellUrl } from '@/lib/microservice-urls'
import { getShellDashboardUrlForStoredUser } from '@/lib/permission-redirect'

export default function AdminPage() {
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  useEffect(() => {
    try {
      const ADMIN_URL = getAdminUrl()

      if (!ADMIN_URL) {
        setError('Admin URL is not configured. Please set NEXT_PUBLIC_ADMIN_URL environment variable.')
        console.error('❌ Admin URL not configured properly:', ADMIN_URL)
        return
      }

      const currentUrl = new URL(window.location.href)
      let adminUrl: URL

      try {
        adminUrl = new URL(ADMIN_URL)
      } catch {
        // If ADMIN_URL is not a valid URL, treat it as a path
        adminUrl = new URL(ADMIN_URL, window.location.origin)
      }

      // If same origin, use Next.js router for navigation
      if (currentUrl.origin === adminUrl.origin) {
        // Same origin - use router.push for client-side navigation
        const targetPath = adminUrl.pathname || '/admin'
        
        // If already on the target path, do nothing
        if (currentUrl.pathname === targetPath || currentUrl.pathname.startsWith('/admin')) {
          // Already on admin path, let the admin-mfe handle it
          return
        }
        
        // Navigate using Next.js router (no page reload)
        router.push(targetPath + adminUrl.search + adminUrl.hash)
        return
      }

      // Store referrer for Admin back button - only if not already set
      // Priority: 1. Already stored referrer (from sidebar), 2. document.referrer if from shell, 3. current location
      const SHELL_URL = getShellUrl()
      let referrerUrl = sessionStorage.getItem('admin_referrer')
      if (!referrerUrl) {
        if (document.referrer) {
          try {
            const referrerUrlObj = new URL(document.referrer)
            const shellUrlObj = new URL(SHELL_URL)
            // If referrer is from shell, use it
            if (referrerUrlObj.origin === shellUrlObj.origin || referrerUrlObj.hostname.includes('shell')) {
              referrerUrl = document.referrer
            }
          } catch {
            // Invalid referrer URL, continue to fallback
          }
        }
        // Fallback to current location if no valid referrer found
        if (!referrerUrl) {
          referrerUrl = window.location.href
        }
        sessionStorage.setItem('admin_referrer', referrerUrl)
      }

      // Different origin - redirect to full URL
      window.location.href = ADMIN_URL
    } catch (err) {
      console.error('Error redirecting to Admin:', err)
      setError('Failed to redirect to Admin. Please check configuration.')
    }
  }, [router])

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 via-rose-50 to-pink-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-6">
          <div className="text-red-600 text-4xl mb-4">⚠️</div>
          <h2 className="text-xl font-bold text-red-800 mb-2">Configuration Error</h2>
          <p className="text-red-600 mb-4">{error}</p>
          <button
            onClick={() => {
              const SHELL_URL = getShellUrl()
              window.location.href = getShellDashboardUrlForStoredUser(SHELL_URL)
            }}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
          >
            Go to Dashboard
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-slate-50 to-zinc-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-600 mx-auto mb-4"></div>
        <p className="text-gray-600 font-medium">Redirecting to Admin...</p>
      </div>
    </div>
  )
}