'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

// Redirect from old /tenants/new route to new /platform/companies/new route
export default function NewTenantRedirectPage() {
  const router = useRouter()

  useEffect(() => {
    router.replace('/platform/companies/new')
  }, [router])

  return null
}
