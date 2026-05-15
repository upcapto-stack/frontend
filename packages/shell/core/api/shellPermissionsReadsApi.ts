import { getBrowserApiHeaders } from '@etelios/shared/lib/browser-api-headers'
import {
  extractPermissionUsersList,
  mapUnknownRowsToPickerUsers,
  parseCatalogGroupsFromPayload,
  parseJsonBody,
  parseUserState,
  readErrorMessage,
  logPermissionApi,
  type PermissionGroup,
  type PermissionUser,
  type UserPermissionState,
  type ApiErrorPayload,
} from '@/core/api/shellPermissionsModel'

export type PermissionPickerSource = 'permission' | 'tenant' | 'session' | null

export type PermissionPickerResult = {
  users: PermissionUser[]
  source: PermissionPickerSource
}

export type SessionUserFallback = {
  id?: unknown
  email?: unknown
  name?: unknown
  role?: unknown
} | null

const PERMISSION_USERS_TIMEOUT_MS = 22_000
const TENANT_USERS_TIMEOUT_MS = 22_000

export async function fetchPermissionPickerUsers(
  sessionFallback: SessionUserFallback
): Promise<PermissionPickerResult> {
  const headers = { ...getBrowserApiHeaders() }

  let fromPermission: PermissionUser[] = []
  {
    const permCtrl = new AbortController()
    const pt = window.setTimeout(() => permCtrl.abort(), PERMISSION_USERS_TIMEOUT_MS)
    try {
      const seen = new Set<string>()
      const merged: PermissionUser[] = []
      const pageSize = 100
      const maxPages = 30
      for (let page = 1; page <= maxPages; page += 1) {
        const res = await fetch(`/api/permission/users?page=${page}&limit=${pageSize}`, {
          credentials: 'include',
          headers,
          signal: permCtrl.signal,
        })
        if (!res.ok) break
        const text = await res.text()
        let payload: unknown = {}
        try {
          payload = text.trim() ? parseJsonBody(text) : {}
        } catch {
          payload = {}
        }
        const chunk = mapUnknownRowsToPickerUsers(extractPermissionUsersList(payload))
        if (chunk.length === 0) break
        for (const u of chunk) {
          if (!u.id || seen.has(u.id)) continue
          seen.add(u.id)
          merged.push(u)
        }
        if (chunk.length < pageSize) break
      }
      fromPermission = merged
    } catch {
      /* timeout or network */
    } finally {
      window.clearTimeout(pt)
    }
  }

  if (fromPermission.length > 0) {
    return { users: fromPermission, source: 'permission' }
  }

  {
    const ctrl = new AbortController()
    const t = window.setTimeout(() => ctrl.abort(), TENANT_USERS_TIMEOUT_MS)
    try {
      const r2 = await fetch('/api/tenant/users', {
        credentials: 'include',
        headers,
        signal: ctrl.signal,
      })
      if (r2.ok) {
        const t2 = await r2.text()
        let p2: unknown = {}
        try {
          p2 = t2.trim() ? parseJsonBody(t2) : {}
        } catch {
          p2 = {}
        }
        const fromTenant = mapUnknownRowsToPickerUsers(extractPermissionUsersList(p2))
        if (fromTenant.length > 0) {
          return { users: fromTenant, source: 'tenant' }
        }
      }
    } catch {
      /* timeout */
    } finally {
      window.clearTimeout(t)
    }
  }

  const selfId =
    sessionFallback?.id != null ? String(sessionFallback.id).trim() : ''
  if (selfId) {
    return {
      users: [
        {
          id: selfId,
          email: typeof sessionFallback?.email === 'string' ? sessionFallback.email : undefined,
          name: typeof sessionFallback?.name === 'string' ? sessionFallback.name : undefined,
          role: typeof sessionFallback?.role === 'string' ? sessionFallback.role : undefined,
        },
      ],
      source: 'session',
    }
  }

  return { users: [], source: null }
}

export async function fetchPermissionCatalog(): Promise<PermissionGroup[]> {
  const res = await fetch('/api/permission/catalog', {
    credentials: 'include',
    headers: { ...getBrowserApiHeaders() },
  })
  const text = await res.text()
  if (res.status === 204 || !text.trim()) {
    if (!res.ok) throw new Error(`Failed to load catalog (${res.status})`)
    return []
  }
  let payload: unknown
  try {
    payload = JSON.parse(text) as unknown
  } catch {
    throw new Error(`Catalog response was not JSON (${res.status}). Check /api/permission proxy → gateway.`)
  }
  if (!res.ok) {
    const p = payload as Record<string, unknown>
    const msg =
      typeof p?.message === 'string'
        ? p.message
        : typeof p?.error === 'string'
          ? p.error
          : `Failed to load catalog (${res.status})`
    throw new Error(msg)
  }
  const pl = payload as Record<string, unknown>
  if (pl?.success === false && typeof pl?.message === 'string') {
    throw new Error(pl.message)
  }
  return parseCatalogGroupsFromPayload(payload)
}

export type UserPermissionDetailResult = {
  state: UserPermissionState
  etag: string | null
}

export async function fetchUserPermissionDetail(userId: string): Promise<UserPermissionDetailResult> {
  const res = await fetch(`/api/permission/user/${encodeURIComponent(userId)}`, {
    credentials: 'include',
    headers: { ...getBrowserApiHeaders() },
  })
  const endpoint = `/api/permission/user/${encodeURIComponent(userId)}`
  if (!res.ok) {
    const payload = (await res.json().catch(() => ({}))) as ApiErrorPayload
    logPermissionApi('loadUserPermissions', endpoint, res.status, payload)
    if (res.status === 401) throw new Error('Session expired. Please login again.')
    if (res.status === 403 && payload?.code === 'TENANT_MISMATCH') {
      throw new Error('Tenant mismatch detected. Please re-login with correct tenant.')
    }
    throw new Error(readErrorMessage(payload, `Failed to load user permissions (${res.status})`))
  }
  const body = await res.json()
  return {
    state: parseUserState(body),
    etag: res.headers.get('ETag'),
  }
}
