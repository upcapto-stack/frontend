'use client'

import { useCallback, useEffect, useMemo, useRef } from 'react'
import { useAuthStore } from '../stores/authStore'
import {
  effectivePermissionSet,
  hasAnyPermission,
  hasPermission as hasPermissionCode,
} from '../lib/permissions'
import { refreshEffectivePermissionsFromBackend } from '../lib/permission-sync'

export function usePermissions(options?: { fetchIfEmpty?: boolean }) {
  const user = useAuthStore((s) => s.user)
  const fetchIfEmpty = options?.fetchIfEmpty !== false
  const fetchedForUserId = useRef<string | null>(null)

  useEffect(() => {
    if (!user?.id) {
      fetchedForUserId.current = null
      return
    }
    if (!fetchIfEmpty) return
    const perms = user.permissions
    if (Array.isArray(perms) && perms.length > 0) return
    if (fetchedForUserId.current === user.id) return
    fetchedForUserId.current = user.id
    void refreshEffectivePermissionsFromBackend()
  }, [fetchIfEmpty, user?.id, user?.permissions?.length])

  const permissions = useMemo(() => effectivePermissionSet(user), [user])

  const hasPermission = useCallback((code: string) => hasPermissionCode(user, code), [user])

  const hasAny = useCallback(
    (codes: readonly string[]) => hasAnyPermission(user, codes),
    [user]
  )

  return { hasPermission, hasAny, permissions, user }
}
