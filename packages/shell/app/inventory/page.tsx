'use client'

import { useEffect } from 'react'

export default function InventoryPage() {
  useEffect(() => {
    // Get Inventory URL from environment variable
    const INVENTORY_URL = process.env.NEXT_PUBLIC_INVENTORY_URL || 'http://localhost:3003'
    window.location.href = INVENTORY_URL
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600 mx-auto mb-4"></div>
        <p className="text-orange-600 font-medium">Redirecting to Inventory...</p>
      </div>
    </div>
  )
}