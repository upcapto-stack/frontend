'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { getHRMSUrl, getShellUrl } from '@/lib/microservice-urls'

export default function HRPage() {
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  useEffect(() => {
    try {
      // Get HRMS URL from helper function (handles env vars properly)
      const HRMS_URL = getHRMSUrl()
      const SHELL_URL = getShellUrl()
      
      // Debug logging
      console.log('🔍 HR Page Debug:', {
        HRMS_URL,
        currentOrigin: window.location.origin,
        envVar: process.env.NEXT_PUBLIC_HRMS_URL,
        HRMS_URL_hasPath: HRMS_URL && HRMS_URL !== window.location.origin && (HRMS_URL.includes('/hrms') || HRMS_URL.includes('/hr'))
      })
      
      // Validate and fix URL if needed
      if (!HRMS_URL || HRMS_URL.trim() === '') {
        setError('HRMS URL is not configured. Please set NEXT_PUBLIC_HRMS_URL environment variable.')
        console.error('❌ HRMS URL not configured properly:', HRMS_URL)
        return
      }
      
      let finalHRMS_URL = HRMS_URL.trim()
      
      // If URL is same as current origin (no path), add /hrms path
      if (finalHRMS_URL === window.location.origin) {
        finalHRMS_URL = `${window.location.origin}/hrms`
        console.log('⚠️  HRMS URL missing path, auto-adding /hrms:', finalHRMS_URL)
      }
      
      // If URL ends with / but no path segment, add hrms
      if (finalHRMS_URL.endsWith('/') && !finalHRMS_URL.includes('/hrms') && !finalHRMS_URL.includes('/hr')) {
        finalHRMS_URL = `${finalHRMS_URL}hrms`
        console.log('⚠️  HRMS URL ends with /, adding hrms:', finalHRMS_URL)
      }
      
      // Final validation - should have /hrms or /hr in path
      if (!finalHRMS_URL.includes('/hrms') && !finalHRMS_URL.includes('/hr')) {
        // If it's a full URL without path, add /hrms
        if (finalHRMS_URL.startsWith('http://') || finalHRMS_URL.startsWith('https://')) {
          finalHRMS_URL = `${finalHRMS_URL}/hrms`
          console.log('⚠️  HRMS URL missing /hrms path, auto-adding:', finalHRMS_URL)
        } else {
          setError('HRMS URL is not configured. Please set NEXT_PUBLIC_HRMS_URL environment variable.')
          console.error('❌ HRMS URL not configured properly:', HRMS_URL)
          console.error('   Expected format: https://your-app-service.azurewebsites.net/hrms')
          console.error('   Or relative path: /hrms')
          return
        }
      }
      
      const currentUrl = new URL(window.location.href)
      let hrmsUrl: URL

      try {
        hrmsUrl = new URL(finalHRMS_URL)
      } catch {
        hrmsUrl = new URL(finalHRMS_URL, window.location.origin)
      }

      // If same origin, use Next.js router for navigation
      if (currentUrl.origin === hrmsUrl.origin) {
        // Same origin - use router.push for client-side navigation
        // HRMS microservice dashboard is at root, so use /hrms/ (or just /hrms which redirects to /hrms/)
        let targetPath = hrmsUrl.pathname || '/hrms'
        
        // Ensure target path ends with / for root dashboard, or keep as is for specific pages
        // If path is just /hrms, it should go to /hrms/ (root of HRMS microservice)
        if (targetPath === '/hrms' || targetPath === '/hr') {
          targetPath = '/hrms/'
        }
        
        // If already on HRMS path, do nothing (let HRMS microservice handle it)
        if (currentUrl.pathname.startsWith('/hrms') || currentUrl.pathname.startsWith('/hr')) {
          // Already on HRMS path, let the hrms-mfe handle it
          return
        }
        
        // Store the referrer URL (where user came from) for HRMS back button
        const referrerUrl = document.referrer || `${SHELL_URL}/tenant-admin`
        sessionStorage.setItem('hrms_referrer', referrerUrl)
        
        // Navigate using Next.js router (no page reload)
        console.log('✅ Same origin detected - Using router.push to:', targetPath)
        router.push(targetPath + hrmsUrl.search + hrmsUrl.hash)
        return
      }

      // Different origin - redirect to full URL
      const referrerUrl = document.referrer || `${SHELL_URL}/tenant-admin`
      console.log('HR Page - Redirecting to HRMS:', finalHRMS_URL)
      console.log('HR Page - Setting hrms_referrer to:', referrerUrl)
      sessionStorage.setItem('hrms_referrer', referrerUrl)
      window.location.href = finalHRMS_URL
    } catch (err) {
      console.error('Error redirecting to HRMS:', err)
      setError('Failed to redirect to HRMS. Please check configuration.')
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
            onClick={() => window.location.href = '/tenant-admin'}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
          >
            Go to Dashboard
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
        <p className="text-green-600 font-medium">Redirecting to HRMS...</p>
      </div>
    </div>
  )
}