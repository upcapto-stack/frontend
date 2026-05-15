/** Shell `/admin/permissions` — catalog / picker / user-state parsing (BFF → gateway). */

import { getBrowserApiHeaders } from '@etelios/shared/lib/browser-api-headers'

export type PermissionItem = { id: string; label?: string; description?: string }
export type PermissionGroup = { key: string; label: string; items: PermissionItem[] }
export type PermissionUser = {
  id: string
  email?: string
  name?: string
  role?: string
}

export type UserPermissionState = {
  custom_permissions?: string[]
  permission_denials?: string[]
  effective_permissions?: string[]
  effectivePermissions?: string[]
  role_permissions?: string[]
  rolePermissions?: string[]
  permissionsRevision?: number
  permRev?: number
}

export type ApiErrorPayload = {
  success?: boolean
  message?: string
  error?: string
  code?: string
  currentRevision?: number
}

export function normalizeId(value: unknown): string {
  return typeof value === 'string' ? value.trim() : ''
}

export function uniqueSorted(values: string[]): string[] {
  return [...new Set(values.map((v) => v.trim()).filter(Boolean))].sort()
}

export function extractPermissionUsersList(payload: unknown): unknown[] {
  if (Array.isArray(payload)) return payload
  if (!payload || typeof payload !== 'object') return []
  const p = payload as Record<string, unknown>
  if (Array.isArray(p.data)) return p.data
  if (Array.isArray(p.value)) return p.value
  const nested = p.data
  if (nested && typeof nested === 'object' && !Array.isArray(nested)) {
    const d = nested as Record<string, unknown>
    if (Array.isArray(d.users)) return d.users
    if (Array.isArray(d.items)) return d.items
    if (Array.isArray(d.rows)) return d.rows
    if (Array.isArray(d.results)) return d.results
    if (Array.isArray(d.records)) return d.records
    if (Array.isArray(d.payload)) return d.payload
    if (Array.isArray(d.data)) return d.data
    if (Array.isArray(d.docs)) return d.docs
    if (Array.isArray(d.list)) return d.list
  }
  if (Array.isArray(p.users)) return p.users
  if (Array.isArray(p.items)) return p.items
  if (Array.isArray(p.results)) return p.results
  if (Array.isArray(p.payload)) return p.payload
  if (Array.isArray(p.records)) return p.records
  return []
}

export function mapUnknownRowsToPickerUsers(rows: unknown[]): PermissionUser[] {
  const out: PermissionUser[] = []
  for (const u of rows) {
    const row = u as Record<string, unknown> | null
    if (!row) continue
    const id = normalizeId(row.userId ?? row._id ?? row.id)
    if (!id) continue
    out.push({
      id,
      email: typeof row.email === 'string' ? row.email : undefined,
      name:
        typeof row.name === 'string'
          ? row.name
          : typeof row.fullName === 'string'
            ? row.fullName
            : undefined,
      role: typeof row.role === 'string' ? row.role : undefined,
    })
  }
  return out
}

export function parseJsonBody(text: string): unknown {
  if (!text.trim()) return {}
  return JSON.parse(text) as unknown
}

export function readErrorCode(payload: unknown): string {
  if (!payload || typeof payload !== 'object') return ''
  const p = payload as Record<string, unknown>
  return typeof p.code === 'string' ? p.code : ''
}

export function readErrorMessage(payload: unknown, fallback: string): string {
  if (!payload || typeof payload !== 'object') return fallback
  const p = payload as Record<string, unknown>
  if (typeof p.message === 'string' && p.message.trim()) return p.message
  if (typeof p.error === 'string' && p.error.trim()) return p.error
  return fallback
}

export function logPermissionApi(context: string, endpoint: string, status: number, payload?: unknown): void {
  const code = readErrorCode(payload)
  console.info('[permission-ui]', {
    context,
    endpoint,
    status,
    code: code || undefined,
    tenant: getBrowserApiHeaders()['X-Tenant-Id'] || '(missing)',
  })
}

export function parseCatalogGroupsFromPayload(payload: unknown): PermissionGroup[] {
  if (payload == null || typeof payload !== 'object') return []
  const p = payload as Record<string, unknown>
  const root =
    (p.data as Record<string, unknown> | undefined) ??
    (p.result as Record<string, unknown> | undefined) ??
    ((p.response as Record<string, unknown> | undefined)?.data as Record<string, unknown> | undefined) ??
    (p.response as Record<string, unknown> | undefined) ??
    p
  const data = root && typeof root === 'object' && !Array.isArray(root) ? root : p
  const d = data as Record<string, unknown>
  const rawGroups = Array.isArray(d.groups)
    ? d.groups
    : Array.isArray((d.catalog as Record<string, unknown> | undefined)?.groups)
      ? ((d.catalog as Record<string, unknown>).groups as unknown[])
      : Array.isArray(p.groups)
        ? p.groups
        : []

  const mapped: PermissionGroup[] = (rawGroups as Record<string, unknown>[])
    .map((group) => {
      const sourceItems = Array.isArray(group?.items)
        ? (group.items as unknown[])
        : Array.isArray(group?.permissions)
          ? (group.permissions as unknown[])
          : []
      const items: PermissionItem[] = []
      for (const item of sourceItems) {
        const it = item as Record<string, unknown>
        const id = normalizeId(it?.id ?? it?.code ?? it?.permissionId ?? it?.permission)
        if (!id) continue
        items.push({
          id,
          label: typeof it?.label === 'string' ? it.label : undefined,
          description: typeof it?.description === 'string' ? it.description : undefined,
        })
      }
      return {
        key: normalizeId(group?.key || group?.id || group?.name || group?.label) || 'misc',
        label:
          (typeof group?.label === 'string' && group.label) ||
          (typeof group?.name === 'string' && group.name) ||
          'Other',
        items: uniqueSorted(items.map((i) => i.id)).map((id) => items.find((i) => i.id === id) as PermissionItem),
      }
    })
    .filter((g) => g.items.length > 0)

  if (mapped.length > 0) return mapped

  const r = root as Record<string, unknown> | undefined
  const flat = Array.isArray(d.flat)
    ? d.flat
    : Array.isArray(p.flat)
      ? p.flat
      : Array.isArray(r?.flat)
        ? (r.flat as unknown[])
        : []
  const ids = uniqueSorted(
    flat.filter((x): x is string => typeof x === 'string').map((s) => (s as string).trim())
  )
  if (ids.length === 0) return []
  return [
    {
      key: 'catalog-flat',
      label: 'Permissions',
      items: ids.map((id) => ({ id, label: id })),
    },
  ]
}

export function parseUserState(payload: unknown): UserPermissionState {
  const p = payload as Record<string, unknown>
  const rootRaw = p?.data
  const root =
    (rootRaw as Record<string, unknown> | undefined)?.state ??
    (p?.state as Record<string, unknown> | undefined) ??
    (rootRaw as Record<string, unknown> | undefined) ??
    p
  const rootObj = (root && typeof root === 'object' ? root : {}) as Record<string, unknown>
  return {
    custom_permissions: Array.isArray(rootObj.custom_permissions)
      ? (rootObj.custom_permissions as string[])
      : Array.isArray(rootObj.customPermissions)
        ? (rootObj.customPermissions as string[])
        : [],
    permission_denials: Array.isArray(rootObj.permission_denials)
      ? (rootObj.permission_denials as string[])
      : Array.isArray(rootObj.permissionDenials)
        ? (rootObj.permissionDenials as string[])
        : [],
    effective_permissions: Array.isArray(rootObj.effective_permissions)
      ? (rootObj.effective_permissions as string[])
      : Array.isArray(rootObj.effectivePermissions)
        ? (rootObj.effectivePermissions as string[])
        : [],
    effectivePermissions: Array.isArray(rootObj.effectivePermissions)
      ? (rootObj.effectivePermissions as string[])
      : [],
    role_permissions: Array.isArray(rootObj.role_permissions)
      ? (rootObj.role_permissions as string[])
      : Array.isArray(rootObj.rolePermissions)
        ? (rootObj.rolePermissions as string[])
        : [],
    rolePermissions: Array.isArray(rootObj.rolePermissions) ? (rootObj.rolePermissions as string[]) : [],
    permissionsRevision:
      typeof rootObj.permissionsRevision === 'number'
        ? rootObj.permissionsRevision
        : typeof p.permissionsRevision === 'number'
          ? (p.permissionsRevision as number)
          : undefined,
    permRev:
      typeof rootObj.permRev === 'number'
        ? rootObj.permRev
        : typeof p.permRev === 'number'
          ? (p.permRev as number)
          : undefined,
  }
}
