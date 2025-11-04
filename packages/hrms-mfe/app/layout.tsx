import type { Metadata } from 'next'
import './globals.css'
import { ThemeProvider } from '@/components/ThemeProvider'
import { GlobalThemeProvider } from '@/components/GlobalThemeProvider'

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
        <GlobalThemeProvider>
          <ThemeProvider>
            {children}
          </ThemeProvider>
        </GlobalThemeProvider>
      </body>
    </html>
  )
}
