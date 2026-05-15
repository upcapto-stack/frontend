/**
 * Generic HRMS Redirect Component
 * Use this for all HRMS routes that need to redirect to HRMS microservice
 */
'use client'

import { useEffect, useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { getHRMSUrl, buildMicroserviceUrl, getShellUrl } from '@/lib/microservice-urls'
import { appendHrmsShellReturnQueryParam } from '@/lib/hrms-external-return-url'
import { appendShellAuthToCrossOriginUrl } from '@/lib/append-shell-auth-cross-origin'
import { resolveShellReferrerUrl } from '@etelios/shared/lib/shell-referrer-from-permissions'

interface HRMSRedirectProps {
  route?: string // Optional specific route, otherwise uses current pathname
}

export default function HRMSRedirect({ route }: HRMSRedirectProps) {
  const [error, setError] = useState<string | null>(null)
  const [hasRedirected, setHasRedirected] = useState(false)
  const router = useRouter()
  const pathname = usePathname()
  
  // Use provided route or current pathname; avoid passing /hrms when baseUrl already has it (prevents .../hrms/hrms)
  const rawRoute = route || pathname || '/'
  let targetRoute = rawRoute === '/hrms' || rawRoute === '/hrms/' ? '/' : rawRoute
  // Strip leading /hrms so we never append it again (e.g. /hrms/employees → /employees)
  if (targetRoute.startsWith('/hrms/')) targetRoute = targetRoute.slice(5) || '/'
  if (targetRoute.startsWith('/hrms')) targetRoute = '/'

  useEffect(() => {
    // Prevent infinite loops - don't redirect if already redirected
    if (hasRedirected) {
      return
    }

    if (typeof window === 'undefined') return

    try {
      const HRMS_URL = getHRMSUrl()
      const SHELL_URL = getShellUrl()
      
      // Debug logging
      // Validate and fix URL if needed
      if (!HRMS_URL || HRMS_URL.trim() === '') {
        setError('HRMS URL is not configured. Please set NEXT_PUBLIC_HRMS_URL environment variable.')
        console.error('❌ HRMS URL not configured properly:', HRMS_URL)
        return
      }
      
      // Build the target URL using the helper function
      const targetUrl = buildMicroserviceUrl(HRMS_URL, targetRoute)
      
      // LOOP GUARD: If we're already on the HRMS URL (same origin+path), we're being served by Shell
      // because ALB sent /hrms to Shell. Redirecting again would loop. Show error instead.
      try {
        const current = new URL(window.location.href)
        const target = new URL(targetUrl)
        const currentOriginPath = current.origin + current.pathname.replace(/\/+$/, '')
        const targetOriginPath = target.origin + target.pathname.replace(/\/+$/, '')
        if (currentOriginPath === targetOriginPath || (target.pathname !== '/' && currentOriginPath.startsWith(targetOriginPath))) {
          setError(
            'HRMS route is not loading. ALB may be sending /hrms to Shell instead of HRMS. ' +
            'Fix: Add listener rule /hrms* → HRMS target group, or use subdomain (e.g. hrms.etelios.com).'
          )
          setHasRedirected(true)
          return
        }
      } catch {
        // ignore URL parse errors, proceed with redirect
      }
      
      // Store referrer for HRMS back button - only if not already set
      // Priority: 1. Already stored referrer (from sidebar), 2. document.referrer if from shell, 3. current location
      let referrerUrl = sessionStorage.getItem('hrms_referrer')
      if (!referrerUrl) {
        if (document.referrer) {
          try {
            const referrerUrlObj = new URL(document.referrer)
            const shellUrlObj = new URL(SHELL_URL)
            if (referrerUrlObj.origin === shellUrlObj.origin || referrerUrlObj.hostname.includes('shell')) {
              referrerUrl = document.referrer
            }
          } catch {
            /* invalid */
          }
        }
        if (!referrerUrl) {
          let userLike = null
          try {
            const userStr = localStorage.getItem('user') || sessionStorage.getItem('user')
            if (userStr) userLike = JSON.parse(userStr)
          } catch {
            /* ignore */
          }
          referrerUrl = resolveShellReferrerUrl(SHELL_URL, userLike)
        }
        sessionStorage.setItem('hrms_referrer', referrerUrl)
      }

      // Mark as redirected to prevent infinite loops
      setHasRedirected(true)

      // Cross-origin HRMS cannot read Shell sessionStorage — pass return URL once (HRMS strips into hrms_referrer).
      const targetWithReturn = appendShellAuthToCrossOriginUrl(
        appendHrmsShellReturnQueryParam(targetUrl, referrerUrl),
        window.location.origin
      )
      window.location.href = targetWithReturn
    } catch (err) {
      console.error('Error redirecting to HRMS:', err)
      setError(`Failed to redirect to HRMS route: ${targetRoute}. Please check configuration.`)
    }
  }, [router, pathname, targetRoute, hasRedirected])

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

