'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function POSPage() {
  const router = useRouter()

  useEffect(() => {
    router.replace('/pos/dashboard')
  }, [router])

  return (
    <div className="flex items-center justify-center h-screen">
      <p>Redirecting to POS Dashboard...</p>
    </div>
  )
}

