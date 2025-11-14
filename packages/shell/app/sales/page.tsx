'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { getSalesUrl } from '@/lib/microservice-urls'

export default function SalesPage() {
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  useEffect(() => {
    try {
      const SALES_URL = getSalesUrl()

      if (!SALES_URL) {
        setError('Sales URL is not configured. Please set NEXT_PUBLIC_SALES_URL environment variable.')
        console.error('❌ Sales URL not configured properly:', SALES_URL)
        return
      }

      const currentUrl = new URL(window.location.href)
      let salesUrl: URL

      try {
        salesUrl = new URL(SALES_URL)
      } catch {
        // If SALES_URL is not a valid URL, treat it as a path
        salesUrl = new URL(SALES_URL, window.location.origin)
      }

      // If same origin, use Next.js router for navigation
      if (currentUrl.origin === salesUrl.origin) {
        // Same origin - use router.push for client-side navigation
        const targetPath = salesUrl.pathname || '/sales'
        
        // If already on the target path, do nothing
        if (currentUrl.pathname === targetPath || currentUrl.pathname.startsWith('/sales')) {
          // Already on sales path, let the sales-mfe handle it
          return
        }
        
        // Navigate using Next.js router (no page reload)
        console.log('✅ Same origin detected - Using router.push to:', targetPath)
        router.push(targetPath + salesUrl.search + salesUrl.hash)
        return
      }

      // Different origin - redirect to full URL
      console.log('✅ Different origin - Redirecting to Sales:', SALES_URL)
      window.location.href = SALES_URL
    } catch (err) {
      console.error('Error redirecting to Sales:', err)
      setError('Failed to redirect to Sales. Please check configuration.')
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
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-rose-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
        <p className="text-purple-600 font-medium">Redirecting to Sales...</p>
      </div>
    </div>
  )
}