'use client'

import { NavigationContextHandler } from '@/components/NavigationContextHandler'
import { ClientOnlyProviders } from '../providers/ClientOnlyProviders'

export function HrmsProvidersContent({ children }: { children: React.ReactNode }) {
  return (
    <>
      <NavigationContextHandler />
      <ClientOnlyProviders>{children}</ClientOnlyProviders>
    </>
  )
}
