'use client'

import { useEffect, useState } from 'react'

/** True after mount — avoids SSR vs client mismatch when Zustand / TanStack hydrate only in the browser. */
export function useClientMounted(): boolean {
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    setMounted(true)
  }, [])
  return mounted
}
