'use client'

import { useEffect, use } from 'react'
import { useRouter } from 'next/navigation'

// Redirect from old /tenants/[id] route to new /platform/companies/[id]/overview route
interface TenantRedirectPageProps {
  params: Promise<{ id: string }>
}

export default function TenantRedirectPage({ params }: TenantRedirectPageProps) {
  const router = useRouter()
  const resolvedParams = use(params)

  useEffect(() => {
    router.replace(`/platform/companies/${resolvedParams.id}/overview`)
  }, [router, resolvedParams.id])

  return null
}
