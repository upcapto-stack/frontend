import type { Metadata } from 'next'
import './globals.css'
import { Suspense } from 'react'
import { ThemeProvider } from '@/components/ThemeProvider'
import { GlobalThemeProvider } from '@/components/GlobalThemeProvider'
import { QueryProvider } from './providers/QueryProvider'
import { HiddenAdminAccess } from '@etelios/shared/components/HiddenAdminAccess'
import { NavigationContextHandler } from '@/components/NavigationContextHandler'

// Note: Layout is dynamic by default when it contains client components
// Removing force-dynamic to prevent RSC payload fetch errors

export const metadata: Metadata = {
  title: 'HRMS - Human Resource Management System',
  description: 'Complete Human Resource Management System with Day/Night Mode',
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
        <QueryProvider>
          <GlobalThemeProvider>
            <ThemeProvider>
              <HiddenAdminAccess />
              {children}
            </ThemeProvider>
          </GlobalThemeProvider>
        </QueryProvider>
      </body>
    </html>
  )
}
