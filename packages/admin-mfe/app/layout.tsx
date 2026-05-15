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
      <head suppressHydrationWarning>
        {/*
          Sync `access_token` cookie → localStorage BEFORE React hydration.
          TenantProvider reads localStorage on first render; middleware sets the
          token as a cookie (non-HttpOnly), so without this script TenantProvider
          sees empty localStorage and forces logout via redirectToShellLogin().

          suppressHydrationWarning here: some Chrome extensions inject src/integrity
          attributes into inline <script> tags, which would otherwise trip React's
          hydration mismatch detection on this element.
        */}
        <script
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var match = document.cookie.match(/(?:^|;\\s*)access_token=([^;]+)/)
                  if (match) {
                    var token = decodeURIComponent(match[1])
                    if (token && token.length > 20 && !token.startsWith('mock')) {
                      localStorage.setItem('access_token', token)
                      localStorage.setItem('auth-token', token)
                    }
                  }
                } catch(e) {}
              })()
            `,
          }}
        />
      </head>
      <body suppressHydrationWarning>
        <Suspense fallback={null}>
          <NavigationContextHandler />
        </Suspense>
        <TenantProvider allowSuperAdminWithoutTenant={true}>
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
