import type { Metadata } from 'next'
import { Suspense } from 'react'

import './globals.css'
import { GlobalThemeProvider } from '@/components/GlobalThemeProvider'
import { HiddenAdminAccess } from '@etelios/shared/components/HiddenAdminAccess'
import { NavigationContextHandler } from '@/components/NavigationContextHandler'
import { TenantProvider } from '@etelios/shared/contexts/TenantContext'

export const metadata: Metadata = {
  title: 'Etelios ERP - ADMIN Module',
  description: 'ADMIN Module',
}

// Avoid Next.js 15 workUnitAsyncStorage prerender bug (InvariantError during static generation)
export const dynamic = 'force-dynamic'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <Suspense fallback={null}>
          <NavigationContextHandler />
        </Suspense>
        <TenantProvider allowSuperAdminWithoutTenant={true}>
          <GlobalThemeProvider>
            <HiddenAdminAccess />
            {children}
          </GlobalThemeProvider>
        </TenantProvider>
      </body>
    </html>
  )
}
