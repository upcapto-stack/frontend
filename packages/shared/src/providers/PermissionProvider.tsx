'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import { useAuthStore, syncAuthFromBrowserStorageIfNeeded } from '../stores/authStore'
import { ensureEffectivePermissionsLoaded } from '../lib/permission-sync'

/**
 * 1) Re-hydrates auth from `user_data` + token if the store bootstrapped too early.
 * 2) Loads effective permissions: JWT merge + optional GET /api/permission/user/:id.
 *
 * Wrap the root of **shell**, **HRMS**, and every MFE that uses `@etelios/shared` auth or `ProtectedByPermissions`.
 */
export function PermissionProvider({ children }: { children: ReactNode }) {
  const userId = useAuthStore((s) => s.user?.id)
  const token = useAuthStore((s) => s.token)
  const isReady = useAuthStore((s) => s.isReady)
  const lastLoadedFor = useRef<string | null>(null)

  useEffect(() => {
    syncAuthFromBrowserStorageIfNeeded()
    const raf = requestAnimationFrame(() => syncAuthFromBrowserStorageIfNeeded())
    const t = window.setTimeout(() => syncAuthFromBrowserStorageIfNeeded(), 400)
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(t)
    }
  }, [])

  useEffect(() => {
    if (!isReady || !userId || !token) {
      if (!userId) lastLoadedFor.current = null
      return
    }
    if (lastLoadedFor.current === userId) return
    lastLoadedFor.current = userId
    void ensureEffectivePermissionsLoaded()
  }, [isReady, userId, token])

  return <>{children}</>
}
