import type { Metadata } from 'next'
import { Suspense } from 'react'

import React from 'react'
import './globals.css'
import { GlobalThemeProvider } from '@/components/GlobalThemeProvider'
import { HiddenAdminAccess } from '@etelios/shared/components/HiddenAdminAccess'
import { NavigationContextHandler } from '@/components/NavigationContextHandler'

export const metadata: Metadata = {
  title: 'Etelios ERP - SALES Module',
  description: 'SALES Module',
}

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
        <GlobalThemeProvider>
          <HiddenAdminAccess />
          {children}
        </GlobalThemeProvider>
      </body>
    </html>
  )
}
