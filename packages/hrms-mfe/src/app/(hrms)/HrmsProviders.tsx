'use client'

import { useEffect, useState } from 'react'

const LoadingFallback = () => (
  <div
    style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'system-ui, sans-serif',
    }}
  >
    Loading…
  </div>
)

export function HrmsProviders({ children }: { children: React.ReactNode }) {
  const [Content, setContent] = useState<React.ComponentType<{ children: React.ReactNode }> | null>(null)

  useEffect(() => {
    import('./HrmsProvidersContent').then((m) => setContent(() => m.HrmsProvidersContent))
  }, [])

  if (!Content) return <LoadingFallback />

  return <Content>{children}</Content>
}
