'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { getInventoryUrl } from '@/lib/microservice-urls'

export default function InventoryPage() {
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  useEffect(() => {
    try {
      const INVENTORY_URL = getInventoryUrl()

      if (!INVENTORY_URL) {
        setError('Inventory URL is not configured. Please set NEXT_PUBLIC_INVENTORY_URL environment variable.')
        console.error('❌ Inventory URL not configured properly:', INVENTORY_URL)
        return
      }

      const currentUrl = new URL(window.location.href)
      let inventoryUrl: URL

      try {
        inventoryUrl = new URL(INVENTORY_URL)
      } catch {
        // If INVENTORY_URL is not a valid URL, treat it as a path
        inventoryUrl = new URL(INVENTORY_URL, window.location.origin)
      }

      // If same origin, use Next.js router for navigation
      if (currentUrl.origin === inventoryUrl.origin) {
        // Same origin - use router.push for client-side navigation
        const targetPath = inventoryUrl.pathname || '/inventory'
        
        // If already on the target path, do nothing
        if (currentUrl.pathname === targetPath || currentUrl.pathname.startsWith('/inventory')) {
          // Already on inventory path, let the inventory-mfe handle it
          return
        }
        
        // Navigate using Next.js router (no page reload)
        console.log('✅ Same origin detected - Using router.push to:', targetPath)
        router.push(targetPath + inventoryUrl.search + inventoryUrl.hash)
        return
      }

      // Different origin - redirect to full URL
      console.log('✅ Different origin - Redirecting to Inventory:', INVENTORY_URL)
      window.location.href = INVENTORY_URL
    } catch (err) {
      console.error('Error redirecting to Inventory:', err)
      setError('Failed to redirect to Inventory. Please check configuration.')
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
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600 mx-auto mb-4"></div>
        <p className="text-orange-600 font-medium">Redirecting to Inventory...</p>
      </div>
    </div>
  )
}