'use client'

import { useEffect, useState } from 'react'
import { appendShellAuthToCrossOriginUrl } from '@/lib/append-shell-auth-cross-origin'
import { buildMicroserviceUrl, getFinancialUrl } from '@/lib/microservice-urls'

type FinancialReportsIframeProps = {
  /** Path on the Financial MFE, e.g. `/reports/sales` */
  financialPath: string
  title?: string
}

export function FinancialReportsIframe({ financialPath, title = 'Reports' }: FinancialReportsIframeProps) {
  const [src, setSrc] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const base = getFinancialUrl()
    if (!base?.trim()) {
      setError('Financial app URL is not configured (NEXT_PUBLIC_FINANCIAL_URL).')
      setSrc(null)
      return
    }
    const path = financialPath.startsWith('/') ? financialPath : `/${financialPath}`
    const target = buildMicroserviceUrl(base, path)
    const withAuth = appendShellAuthToCrossOriginUrl(target, window.location.origin)
    setSrc(withAuth)
    setError(null)
  }, [financialPath])

  if (error) {
    return (
      <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-100">
        {error}
      </div>
    )
  }

  if (!src) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto mb-3 h-10 w-10 animate-spin rounded-full border-2 border-blue-600 border-t-transparent" />
          <p className="text-sm text-gray-600 dark:text-gray-400">Loading reports…</p>
        </div>
      </div>
    )
  }

  return (
    <iframe
      title={title}
      src={src}
      className="min-h-[calc(100vh-7rem)] w-full flex-1 rounded-lg border border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-900"
    />
  )
}
