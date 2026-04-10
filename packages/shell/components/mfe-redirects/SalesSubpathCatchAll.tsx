'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { getSalesUrl, buildMicroserviceUrl, getShellUrl } from '@/lib/microservice-urls'
import { getShellReferrerForStoredSession } from '@/lib/shell-referrer-from-permissions'

type Props = {
  /** e.g. "/pos" or "/orders" */
  defaultPath: string
  loadingLabel?: string
}

export function SalesSubpathCatchAll({ defaultPath, loadingLabel = 'Sales' }: Props) {
  const pathname = usePathname()
  const base = defaultPath.startsWith('/') ? defaultPath : `/${defaultPath}`

  useEffect(() => {
    if (typeof window === 'undefined') return

    const redirectShellHome = (shellUrl: string) => {
      window.location.href = getShellReferrerForStoredSession(shellUrl)
    }

    try {
      const SALES_URL = getSalesUrl()
      const SHELL_URL = getShellUrl()

      if (!SALES_URL || SALES_URL.trim() === '') {
        redirectShellHome(SHELL_URL ?? window.location.origin)
        return
      }

      const fullPath = pathname || base
      const remainingPath = fullPath.startsWith('/sales')
        ? fullPath.replace('/sales', '') || '/'
        : fullPath

      let referrerUrl = sessionStorage.getItem('sales_referrer')
      if (referrerUrl) {
        try {
          const referrerUrlObj = new URL(referrerUrl)
          const shellUrlObj = new URL(SHELL_URL ?? window.location.origin)
          if (referrerUrlObj.origin !== shellUrlObj.origin && !referrerUrlObj.hostname.includes('shell')) {
            referrerUrl = null
          }
        } catch {
          referrerUrl = null
        }
      }

      if (!referrerUrl) {
        referrerUrl = getShellReferrerForStoredSession(SHELL_URL ?? window.location.origin)
        sessionStorage.setItem('sales_referrer', referrerUrl)
      }

      const targetUrl = buildMicroserviceUrl(SALES_URL, remainingPath)
      window.location.href = targetUrl
    } catch (err) {
      console.error('SalesSubpathCatchAll:', err)
      redirectShellHome(getShellUrl() ?? window.location.origin)
    }
  }, [pathname, base])

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-rose-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4" />
        <p className="text-purple-600 font-medium">Redirecting to {loadingLabel}…</p>
      </div>
    </div>
  )
}
