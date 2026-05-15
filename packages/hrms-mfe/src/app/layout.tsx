import type { Metadata } from 'next'
import './globals.css'
import { HrmsAppProviders } from '@/components/app-providers'

// Note: Layout is dynamic by default when it contains client components
// Removing force-dynamic to prevent RSC payload fetch errors

export const metadata: Metadata = {
  title: 'HRMS - Human Resource Management System',
  description: 'Complete Human Resource Management System with Day/Night Mode',
}

export const dynamic = 'force-dynamic'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <HrmsAppProviders>{children}</HrmsAppProviders>
      </body>
    </html>
  )
}
