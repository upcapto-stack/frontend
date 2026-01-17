'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

// Redirect from old /tenants route to new /platform/companies route
export default function TenantsRedirectPage() {
  const router = useRouter()

  useEffect(() => {
    router.replace('/platform/companies')
  }, [router])

  return null
}
