'use client'

import { Suspense, type ReactNode } from 'react'
import { ThemeProvider } from '@/components/ThemeProvider'
import { GlobalThemeProvider } from '@/components/GlobalThemeProvider'
import { QueryProvider } from '@/app/providers/QueryProvider'
import { HiddenAdminAccess } from '@etelios/shared/components/HiddenAdminAccess'
import { NavigationContextHandler } from '@/components/NavigationContextHandler'
import { TenantProvider } from '@etelios/shared/contexts/TenantContext'
import { PermissionProvider } from '@etelios/shared'

/**
 * HRMS client provider stack — exact order (do not reorder):
 * Suspense → NavigationContextHandler → TenantProvider → PermissionProvider →
 * QueryProvider → GlobalThemeProvider → ThemeProvider → HiddenAdminAccess → children
 */
export function HrmsAppProviders({ children }: { children: ReactNode }) {
  return (
    <>
      <Suspense fallback={null}>
        <NavigationContextHandler />
      </Suspense>
      <TenantProvider allowSuperAdminWithoutTenant={false}>
        <PermissionProvider>
          <QueryProvider>
            <GlobalThemeProvider>
              <ThemeProvider>
                <HiddenAdminAccess />
                {children}
              </ThemeProvider>
            </GlobalThemeProvider>
          </QueryProvider>
        </PermissionProvider>
      </TenantProvider>
    </>
  )
}
