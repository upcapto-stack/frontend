'use client'

import { useEffect, useState } from 'react'

/**
 * False on SSR and the first client paint, then true after mount.
 * Use to gate UI that depends on persisted auth (token) so server HTML matches hydration.
 */
export function useClientMounted(): boolean {
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    setMounted(true)
  }, [])
  return mounted
}
