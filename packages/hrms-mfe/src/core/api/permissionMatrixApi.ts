/**
 * Permission matrix — same-origin /api/permission/* proxy (Bearer + X-Tenant-Id via apiClient).
 * Backend paths: catalog, users, user/:userId, user/:userId/overrides, escalation-preview.
 */
import { apiClient } from '@etelios/shared'

export type PermissionEntry = { id: string; label?: string; description?: string; groupId?: string }

function unwrap<T>(raw: unknown): T {
  if (raw && typeof raw === 'object' && 'data' in (raw as object)) {
    return (raw as { data: T }).data
  }
  return raw as T
}

/** Flatten common catalog shapes: { groups: [{ permissions: [] }] } | { permissions: [] } | array */
export function flattenCatalog(raw: unknown): PermissionEntry[] {
  const body = unwrap<unknown>(raw)
  const out: PermissionEntry[] = []
  const pushPerm = (p: unknown, groupId?: string) => {
    if (!p || typeof p !== 'object') return
    const o = p as Record<string, unknown>
    const id = o.id ?? o.permissionId ?? o.code
    if (typeof id !== 'string' || !id.trim()) return
    out.push({
      id: id.trim(),
      label: typeof o.label === 'string' ? o.label : typeof o.name === 'string' ? o.name : id,
      description: typeof o.description === 'string' ? o.description : undefined,
      groupId,
    })
  }

  if (Array.isArray(body)) {
    body.forEach((g) => {
      if (g && typeof g === 'object' && Array.isArray((g as { permissions?: unknown[] }).permissions)) {
        const gid = typeof (g as { id?: string }).id === 'string' ? (g as { id: string }).id : undefined
        ;(g as { permissions: unknown[] }).permissions.forEach((p) => pushPerm(p, gid))
      } else {
        pushPerm(g)
      }
    })
    return out
  }

  if (!body || typeof body !== 'object') return out
  const b = body as Record<string, unknown>

  if (Array.isArray(b.permissions)) {
    b.permissions.forEach((p) => pushPerm(p))
    return out
  }

  if (Array.isArray(b.groups)) {
    for (const g of b.groups) {
      if (!g || typeof g !== 'object') continue
      const gid = typeof (g as { id?: string }).id === 'string' ? (g as { id: string }).id : undefined
      const go = g as { permissions?: unknown[]; items?: unknown[] }
      const perms = Array.isArray(go.permissions) ? go.permissions : go.items
      if (Array.isArray(perms)) perms.forEach((p) => pushPerm(p, gid))
    }
    return out
  }

  /** Backend catalog may expose top-level `flat` only */
  if (Array.isArray(b.flat)) {
    b.flat.forEach((code) => {
      if (typeof code === 'string' && code.trim()) pushPerm({ id: code.trim() })
    })
    return out
  }

  return out
}

export async function getPermissionCatalog(): Promise<unknown> {
  const res = await apiClient.get('/api/permission/catalog')
  return res.data
}

export type PermissionUsersQuery = {
  page?: number
  limit?: number
  department?: string
  band_level?: string
}

export async function getPermissionUsers(params?: PermissionUsersQuery): Promise<unknown> {
  const res = await apiClient.get('/api/permission/users', { params })
  return res.data
}

export type UserPermissionState = {
  custom_permissions: string[]
  permission_denials: string[]
  permissionsRevision?: number
  raw?: unknown
}

export function parseUserPermissionState(raw: unknown): UserPermissionState {
  const body = unwrap<Record<string, unknown>>(raw)
  const custom = body.custom_permissions ?? body.customPermissions ?? []
  const denials = body.permission_denials ?? body.permissionDenials ?? []
  const rev =
    body.permissionsRevision ??
    body.permissions_revision ??
    body.permRev ??
    body.permission_revision
  return {
    custom_permissions: Array.isArray(custom) ? custom.map(String) : [],
    permission_denials: Array.isArray(denials) ? denials.map(String) : [],
    permissionsRevision: typeof rev === 'number' ? rev : rev != null ? Number(rev) : undefined,
    raw: body,
  }
}

export async function getPermissionUser(userId: string): Promise<{ state: UserPermissionState; etag?: string }> {
  const id = encodeURIComponent(userId.trim())
  const res = await apiClient.get(`/api/permission/user/${id}`)
  const etag = res.headers?.etag || res.headers?.ETag
  return {
    state: parseUserPermissionState(res.data),
    etag: typeof etag === 'string' ? etag : undefined,
  }
}

export function buildIfMatch(state: UserPermissionState, etag?: string): string | undefined {
  if (state.permissionsRevision != null && Number.isFinite(state.permissionsRevision)) {
    return `W/"permrev-${state.permissionsRevision}"`
  }
  if (etag?.trim()) return etag.trim()
  return undefined
}

/** POST /api/permission/user/:userId/escalation-preview — body: custom_permissions + permission_denials only */
export async function postEscalationPreview(
  userId: string,
  body: { custom_permissions: string[]; permission_denials: string[] }
): Promise<unknown> {
  const id = encodeURIComponent(userId.trim())
  const res = await apiClient.post(`/api/permission/user/${id}/escalation-preview`, body)
  return res.data
}

export function parseEscalationPreviewAllowed(raw: unknown): { allowed: boolean; message?: string } {
  const body = unwrap<Record<string, unknown>>(raw)
  const readMsg = (): string | undefined => {
    if (typeof body.message === 'string') return body.message
    if (typeof body.error === 'string') return body.error
    const d = body.details
    if (Array.isArray(d) && d.length && typeof d[0] === 'string') return d[0]
    return undefined
  }
  if (
    body.allowed === false ||
    body.permitted === false ||
    body.escalationAllowed === false ||
    body.escalationDenied === true ||
    body.blocked === true ||
    body.success === false
  ) {
    return { allowed: false, message: readMsg() }
  }
  if (
    body.allowed === true ||
    body.permitted === true ||
    body.escalationAllowed === true ||
    body.success === true
  ) {
    return { allowed: true }
  }
  const data = body.data
  if (data && typeof data === 'object') {
    const d = data as Record<string, unknown>
    if (d.allowed === false) return { allowed: false, message: readMsg() }
    if (d.allowed === true) return { allowed: true }
  }
  return {
    allowed: false,
    message:
      readMsg() ||
      'Escalation preview response was unclear; save is blocked until the API returns an explicit allowed flag.',
  }
}

export async function patchUserOverrides(
  userId: string,
  body: { custom_permissions: string[]; permission_denials: string[] },
  ifMatch: string
): Promise<unknown> {
  const id = encodeURIComponent(userId.trim())
  const res = await apiClient.patch(`/api/permission/user/${id}/overrides`, body, {
    headers: { 'If-Match': ifMatch },
  })
  return res.data
}

/** POST /api/permission/user/:id/reset — clears overrides; send If-Match when backend requires it. */
export async function postUserPermissionReset(userId: string, ifMatch?: string): Promise<unknown> {
  const id = encodeURIComponent(userId.trim())
  const headers: Record<string, string> = {}
  if (ifMatch?.trim()) headers['If-Match'] = ifMatch.trim()
  const res = await apiClient.post(`/api/permission/user/${id}/reset`, {}, { headers })
  return res.data
}

/** Map API user list rows to { id, label } */
export function mapPermissionUsers(raw: unknown): Array<{ id: string; label: string; email?: string }> {
  const body = unwrap<unknown>(raw)
  const b = body as { users?: unknown[]; items?: unknown[] } | unknown[] | null
  const list = Array.isArray(b)
    ? b
    : Array.isArray((b as { users?: unknown[] })?.users)
      ? (b as { users: unknown[] }).users
      : Array.isArray((b as { items?: unknown[] })?.items)
        ? (b as { items: unknown[] }).items
        : []
  if (!Array.isArray(list)) return []
  return list
    .map((row) => {
      if (!row || typeof row !== 'object') return null
      const r = row as Record<string, unknown>
      const id = r.id ?? r.userId ?? r._id
      if (id == null) return null
      const label =
        (typeof r.name === 'string' && r.name) ||
        (typeof r.email === 'string' && r.email) ||
        String(id)
      return {
        id: String(id),
        label,
        email: typeof r.email === 'string' ? r.email : undefined,
      }
    })
    .filter(Boolean) as Array<{ id: string; label: string; email?: string }>
}
