import type { Metadata } from 'next'
import { Suspense } from 'react'

import './globals.css'
import { GlobalThemeProvider } from '@/components/GlobalThemeProvider'
import { HiddenAdminAccess } from '@etelios/shared/components/HiddenAdminAccess'
import { NavigationContextHandler } from '@/components/NavigationContextHandler'
import { TenantProvider } from '@etelios/shared/contexts/TenantContext'
import { PermissionProvider } from '@etelios/shared'
import { QueryProvider } from '@/app/providers/QueryProvider'

export const metadata: Metadata = {
  title: 'Etelios ERP - CRM Module',
  description: 'Customer Relationship Management Module',
}

// Force dynamic rendering to avoid static generation errors
export const dynamic = 'force-dynamic'
export const dynamicParams = true

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <NavigationContextHandler />
        <TenantProvider allowSuperAdminWithoutTenant={false}>
          <PermissionProvider>
            <QueryProvider>
              <GlobalThemeProvider>
                <HiddenAdminAccess />
                {children}
              </GlobalThemeProvider>
            </QueryProvider>
          </PermissionProvider>
        </TenantProvider>
      </body>
    </html>
  )
}
