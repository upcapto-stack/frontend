import type { Metadata, Viewport } from 'next'
import { Poppins } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/contexts/ThemeContext'
import { ErrorBoundary } from '@etelios/shared/components/ErrorBoundary'
import { ServiceWorkerRegistration } from './components/ServiceWorkerRegistration'
import { NotificationProvider } from '@/context/NotificationContext'
import { QueryProvider } from './providers/QueryProvider'
import { HiddenAdminAccess } from '@etelios/shared/components/HiddenAdminAccess'
import { TenantProvider } from '@etelios/shared/contexts/TenantContext'
import { ShellProviders } from '@/components/ShellProviders'

// Shell is an authenticated app; pages and API routes depend on request cookies/headers.
// Marking the root layout as dynamic prevents Next.js from attempting static generation
// during `next build`, which can trigger Dynamic Server Usage errors.
export const dynamic = 'force-dynamic'

// Preload disabled to avoid browser warning: "preloaded but not used within a few seconds"
const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-poppins',
  preload: false,
})

export const metadata: Metadata = {
  title: 'Etelios - Your Business Buddy',
  description: 'An AI-powered co-founder that works while you sleep. Never miss a business opportunity again!',
  manifest: '/manifest.json',
  icons: {
    icon: '/favicon.ico',
    apple: '/logo-default.png',
  },
  openGraph: {
    title: 'Etelios - Your Business Buddy',
    description: 'An AI-powered co-founder that works while you sleep.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Etelios - Your Business Buddy',
    description: 'An AI-powered co-founder that works while you sleep.',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#FF4F00',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning className={poppins.variable}>
      <body suppressHydrationWarning className={poppins.className}>
        <ServiceWorkerRegistration />
        <ErrorBoundary>
          <TenantProvider allowSuperAdminWithoutTenant={true}>
            <ShellProviders>
              <QueryProvider>
                <ThemeProvider>
                  <NotificationProvider>
                    <HiddenAdminAccess />
                    {children}
                  </NotificationProvider>
                </ThemeProvider>
              </QueryProvider>
            </ShellProviders>
          </TenantProvider>
        </ErrorBoundary>
      </body>
    </html>
  )
}
