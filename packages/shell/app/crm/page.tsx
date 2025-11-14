'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { getCRMUrl } from '@/lib/microservice-urls'

export default function CRMPage() {
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  useEffect(() => {
    try {
      const CRM_URL = getCRMUrl()

      if (!CRM_URL) {
        setError('CRM URL is not configured. Please set NEXT_PUBLIC_CRM_URL environment variable.')
        console.error('❌ CRM URL not configured properly:', CRM_URL)
        return
      }

      const currentUrl = new URL(window.location.href)
      let crmUrl: URL

      try {
        crmUrl = new URL(CRM_URL)
      } catch {
        // If CRM_URL is not a valid URL, treat it as a path
        crmUrl = new URL(CRM_URL, window.location.origin)
      }

      // If same origin, use Next.js router for navigation
      if (currentUrl.origin === crmUrl.origin) {
        // Same origin - use router.push for client-side navigation
        const targetPath = crmUrl.pathname || '/crm'
        
        // If already on the target path, do nothing
        if (currentUrl.pathname === targetPath || currentUrl.pathname.startsWith('/crm')) {
          // Already on CRM path, let the crm-mfe handle it
          return
        }
        
        // Navigate using Next.js router (no page reload)
        console.log('✅ Same origin detected - Using router.push to:', targetPath)
        router.push(targetPath + crmUrl.search + crmUrl.hash)
        return
      }

      // Different origin - redirect to full URL
      console.log('✅ Different origin - Redirecting to CRM:', CRM_URL)
      window.location.href = CRM_URL
    } catch (err) {
      console.error('Error redirecting to CRM:', err)
      setError('Failed to redirect to CRM. Please check configuration.')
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
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="text-blue-600 font-medium">Redirecting to CRM...</p>
      </div>
    </div>
  )
}