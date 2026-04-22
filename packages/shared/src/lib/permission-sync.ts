/**
 * Hydrate user.permissions from JWT and/or GET /api/permission/user/:id (backend source of truth).
 */
import { apiClient } from './api-client'
import { setUserDataJson } from './auth/tokenManager'
import {
  mergePermissionsFromJwtPayload,
  parseEffectiveCodesFromJwtToken,
  parseEffectiveCodesFromPermissionPayload,
  parsePermRevFromPermissionPayload,
} from './permissions'
import { useAuthStore } from '../stores/authStore'
import type { User } from '../stores/authStore'

function collectDenialCodesFromState(root: Record<string, unknown>): Set<string> {
  const out = new Set<string>()
  const add = (arr: unknown) => {
    if (!Array.isArray(arr)) return
    for (const x of arr) {
      if (typeof x === 'string' && x.trim()) out.add(x.trim())
    }
  }
  add(root.permission_denials)
  add(root.permissionDenials)
  return out
}

function stripDeniedPermissions(codes: string[], deny: Set<string>): string[] {
  if (deny.size === 0) return codes
  return codes.filter((c) => typeof c === 'string' && c.trim() && !deny.has(c.trim()))
}

export async function refreshEffectivePermissionsFromBackend(): Promise<boolean> {
  const { user, token } = useAuthStore.getState()
  if (!user?.id || !token) return false
  try {
    const id = encodeURIComponent(user.id.trim())
    const res = await apiClient.get(`/api/permission/user/${id}`)
    const pack = res.data as Record<string, unknown> | undefined
    const inner = (pack?.data as Record<string, unknown> | undefined) ?? pack ?? {}
    const st = (inner.state as Record<string, unknown> | undefined) ?? inner
    const deny = collectDenialCodesFromState(st && typeof st === 'object' ? st : {})
    let codes = parseEffectiveCodesFromPermissionPayload(res.data)
    if (codes !== null) {
      codes = stripDeniedPermissions(codes, deny)
    }
    const permRev = parsePermRevFromPermissionPayload(res.data)
    if (codes === null) {
      const nextPartial: User = {
        ...user,
        ...(permRev != null ? { permRev } : {}),
      }
      useAuthStore.setState({ user: nextPartial })
      if (typeof window !== 'undefined') {
        try {
          setUserDataJson(JSON.stringify(nextPartial))
        } catch {
          /* ignore */
        }
      }
      return true
    }
    const next: User = {
      ...user,
      permissions: codes,
      ...(permRev != null ? { permRev } : {}),
    }
    useAuthStore.setState({ user: next })
    if (typeof window !== 'undefined') {
      try {
        setUserDataJson(JSON.stringify(next))
      } catch {
        /* ignore */
      }
    }
    return true
  } catch {
    return false
  }
}

/**
 * Merge JWT permissions into the user, then if still no effective list, fetch from backend.
 * Safe to call on app mount after login.
 */
export async function ensureEffectivePermissionsLoaded(): Promise<boolean> {
  const { user, token } = useAuthStore.getState()
  if (!user?.id || !token) return false

  const merged = mergePermissionsFromJwtPayload(user, token) as User
  if (merged !== user) {
    useAuthStore.setState({ user: merged })
    if (typeof window !== 'undefined') {
      try {
        setUserDataJson(JSON.stringify(merged))
      } catch {
        /* ignore */
      }
    }
  }

  let u = useAuthStore.getState().user
  if (!u) return false

  const denyOnUser = collectDenialCodesFromState(u as unknown as Record<string, unknown>)
  if (denyOnUser.size > 0 && Array.isArray(u.permissions) && u.permissions.length > 0) {
    const filtered = stripDeniedPermissions(u.permissions, denyOnUser)
    if (filtered.length !== u.permissions.length) {
      const next: User = { ...u, permissions: filtered }
      useAuthStore.setState({ user: next })
      if (typeof window !== 'undefined') {
        try {
          setUserDataJson(JSON.stringify(next))
        } catch {
          /* ignore */
        }
      }
      u = next
    }
  }

  const jwtExplicitList = parseEffectiveCodesFromJwtToken(token)
  // Only skip GET /api/permission/user when JWT already has a non-empty effective list.
  // If JWT has `permissions: []` or no list key, load from backend (source of truth).
  if (jwtExplicitList !== null && jwtExplicitList.length > 0) {
    return true
  }

  if (Array.isArray(u.permissions) && u.permissions.length > 0) {
    return true
  }

  return refreshEffectivePermissionsFromBackend()
}
