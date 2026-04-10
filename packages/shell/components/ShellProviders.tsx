'use client'

import { PermissionProvider } from '@etelios/shared'
import type { ReactNode } from 'react'

/** Shell-only client wrappers (PermissionProvider lives in @etelios/shared). */
export function ShellProviders({ children }: { children: ReactNode }) {
  return <PermissionProvider>{children}</PermissionProvider>
}
