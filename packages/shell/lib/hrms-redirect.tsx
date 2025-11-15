/**
 * Generic HRMS Redirect Component
 * Use this for all HRMS routes that need to redirect to HRMS microservice
 */
'use client'

import { useEffect, useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { getHRMSUrl, buildMicroserviceUrl, getShellUrl } from '@/lib/microservice-urls'

interface HRMSRedirectProps {
  route?: string // Optional specific route, otherwise uses current pathname
}

export default function HRMSRedirect({ route }: HRMSRedirectProps) {
  const [error, setError] = useState<string | null>(null)
  const [hasRedirected, setHasRedirected] = useState(false)
  const router = useRouter()
  const pathname = usePathname()
  
  // Use provided route or current pathname
  const targetRoute = route || pathname || '/'

  useEffect(() => {
    // Prevent infinite loops - don't redirect if already redirected
    if (hasRedirected) {
      return
    }

    // Prevent infinite loops - check if we're already on HRMS path
    if (typeof window !== 'undefined') {
      const currentPath = window.location.pathname
      // If already on /hrms path, don't redirect again
      if (currentPath.startsWith('/hrms') || currentPath.startsWith('/hr/')) {
        console.log('⚠️ Already on HRMS path, skipping redirect:', currentPath)
        return
      }
      
      // Check if we're already on the target route (prevent redirect loop)
      if (currentPath === targetRoute && targetRoute !== '/hr' && targetRoute !== '/hr/dashboard') {
        console.log('⚠️ Already on target route, skipping redirect:', currentPath)
        return
      }
    }

    try {
      const HRMS_URL = getHRMSUrl()
      const SHELL_URL = getShellUrl()
      
      // Debug logging
      console.log('🔍 HRMS Redirect Debug:', {
        targetRoute,
        HRMS_URL,
        currentOrigin: typeof window !== 'undefined' ? window.location.origin : 'N/A',
        envVar: process.env.NEXT_PUBLIC_HRMS_URL,
      })
      
      // Validate and fix URL if needed
      if (!HRMS_URL || HRMS_URL.trim() === '') {
        setError('HRMS URL is not configured. Please set NEXT_PUBLIC_HRMS_URL environment variable.')
        console.error('❌ HRMS URL not configured properly:', HRMS_URL)
        return
      }
      
      // Build the target URL using the helper function
      const targetUrl = buildMicroserviceUrl(HRMS_URL, targetRoute)
      
      if (typeof window === 'undefined') return
      
      const currentUrl = new URL(window.location.href)
      let hrmsUrl: URL
      let finalTargetPath = targetRoute

      try {
        hrmsUrl = new URL(targetUrl)
        finalTargetPath = hrmsUrl.pathname || targetRoute
      } catch {
        // If targetUrl is a relative path (e.g., /hrms/attendance or /attendance)
        if (targetUrl.startsWith('/')) {
          finalTargetPath = targetUrl
          hrmsUrl = new URL(targetUrl, window.location.origin)
        } else {
          hrmsUrl = new URL(targetUrl, window.location.origin)
          finalTargetPath = hrmsUrl.pathname || targetRoute
        }
      }

      // Check if same origin (same app service, different paths)
      const isSameOrigin = currentUrl.origin === hrmsUrl.origin

      // buildMicroserviceUrl should have already constructed the correct path
      // For same origin, finalTargetPath should be like /hrms/attendance (not just /attendance)

      // Store the referrer URL (where user came from) for HRMS back button
      const referrerUrl = document.referrer || `${SHELL_URL}/tenant-admin`
      sessionStorage.setItem('hrms_referrer', referrerUrl)

      // Mark as redirected to prevent infinite loops
      setHasRedirected(true)

      // If same origin, use Next.js router for navigation (no page reload)
      if (isSameOrigin) {
        // Same origin - use router.push for client-side navigation
        // Ensure we're pushing to the correct HRMS path (e.g., /hrms/attendance, not /attendance)
        console.log('✅ Same origin detected - Using router.push to:', finalTargetPath)
        router.push(finalTargetPath + (hrmsUrl.search || '') + (hrmsUrl.hash || ''))
        return
      }

      // Different origin - redirect to full URL
      console.log('HRMS Redirect - Redirecting to:', targetUrl)
      console.log('HRMS Redirect - Setting hrms_referrer to:', referrerUrl)
      window.location.href = targetUrl
    } catch (err) {
      console.error('Error redirecting to HRMS:', err)
      setError(`Failed to redirect to HRMS route: ${targetRoute}. Please check configuration.`)
    }
  }, [router, pathname, targetRoute])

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
        <p className="text-sm text-gray-500 mt-2">{targetRoute}</p>
      </div>
    </div>
  )
}

