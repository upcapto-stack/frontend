'use client'

/**
 * Client-only wrapper for HRMS lazy-loaded provider tree.
 * Root layout already provides QueryProvider; this keeps a stable client boundary for dynamic import.
 */
export function ClientOnlyProviders({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
