import type { Metadata } from 'next'
import './globals.css'
import { GlobalThemeProvider } from '@/components/GlobalThemeProvider'

export const metadata: Metadata = {
  title: 'Etelios ERP - CRM Module',
  description: 'Customer Relationship Management Module',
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
          {children}
        </GlobalThemeProvider>
      </body>
    </html>
  )
}
