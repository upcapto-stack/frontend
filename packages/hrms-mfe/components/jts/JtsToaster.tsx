'use client'

import { useEffect, useState } from 'react'
import type { ComponentType } from 'react'

type SonnerToasterType = ComponentType<{
  position?: 'top-center'
  richColors?: boolean
  closeButton?: boolean
  duration?: number
}>

export function JtsToaster() {
  const [Toaster, setToaster] = useState<SonnerToasterType | null>(null)

  useEffect(() => {
    let mounted = true

    import('sonner')
      .then((mod) => {
        if (mounted && mod?.Toaster) {
          setToaster(() => mod.Toaster as SonnerToasterType)
        }
      })
      .catch(() => {
        // Keep UI stable even if toast library fails to load.
        setToaster(null)
      })

    return () => {
      mounted = false
    }
  }, [])

  if (!Toaster) return null

  return <Toaster position="top-center" richColors closeButton duration={4000} />
}
