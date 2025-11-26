import type { Metadata } from 'next'
import React from 'react'
import './globals.css'
import { GlobalThemeProvider } from '@/components/GlobalThemeProvider'
import { HiddenAdminAccess } from '@etelios/shared/components/HiddenAdminAccess'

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
        <GlobalThemeProvider>
          <HiddenAdminAccess />
          {children}
        </GlobalThemeProvider>
      </body>
    </html>
  )
}
