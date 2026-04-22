'use client'

import { useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'
import { getBrowserApiHeaders } from '@etelios/shared/lib/browser-api-headers'
import {
  PLATFORM_SUPER_ADMIN_PERMISSION_CODES,
  TENANT_ADMIN_AREA_PERMISSION_CODES,
} from '@etelios/shared'
import { useAuth } from '@/hooks/useAuth'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { AlertTriangle, ArrowLeft, BookOpen, Info, RefreshCw, RotateCcw, Save } from 'lucide-react'

type PermissionItem = { id: string; label?: string; description?: string }
type PermissionGroup = { key: string; label: string; items: PermissionItem[] }
type PermissionUser = {
  id: string
  email?: string
  name?: string
  role?: string
}

type UserPermissionState = {
  custom_permissions?: string[]
  permission_denials?: string[]
  effective_permissions?: string[]
  effectivePermissions?: string[]
  role_permissions?: string[]
  rolePermissions?: string[]
  permissionsRevision?: number
  permRev?: number
}

type ApiErrorPayload = {
  success?: boolean
  message?: string
  error?: string
  code?: string
  currentRevision?: number
}

function normalizeId(value: unknown): string {
  return typeof value === 'string' ? value.trim() : ''
}

function uniqueSorted(values: string[]): string[] {
  return [...new Set(values.map((v) => v.trim()).filter(Boolean))].sort()
}

function extractPermissionUsersList(payload: unknown): unknown[] {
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

function mapUnknownRowsToPickerUsers(rows: unknown[]): PermissionUser[] {
  return rows
    .map((u: any) => ({
      id: normalizeId(u?.userId || u?._id || u?.id),
      email: typeof u?.email === 'string' ? u.email : undefined,
      name: typeof u?.name === 'string' ? u.name : typeof u?.fullName === 'string' ? u.fullName : undefined,
      role: typeof u?.role === 'string' ? u.role : undefined,
    }))
    .filter((u: PermissionUser) => !!u.id)
}

function parseJsonBody(text: string): unknown {
  if (!text.trim()) return {}
  return JSON.parse(text) as unknown
}

function readErrorCode(payload: unknown): string {
  if (!payload || typeof payload !== 'object') return ''
  const p = payload as Record<string, unknown>
  return typeof p.code === 'string' ? p.code : ''
}

function readErrorMessage(payload: unknown, fallback: string): string {
  if (!payload || typeof payload !== 'object') return fallback
  const p = payload as Record<string, unknown>
  if (typeof p.message === 'string' && p.message.trim()) return p.message
  if (typeof p.error === 'string' && p.error.trim()) return p.error
  return fallback
}

function logPermissionApi(context: string, endpoint: string, status: number, payload?: unknown): void {
  const code = readErrorCode(payload)
  console.info('[permission-ui]', {
    context,
    endpoint,
    status,
    code: code || undefined,
    tenant: getBrowserApiHeaders()['X-Tenant-Id'] || '(missing)',
  })
}

/**
 * Same shapes as HRMS `flattenCatalog` / PERMISSION_API_BACKEND_CONTRACT:
 * `data.groups[]`, or `data.flat[]` when groups are omitted.
 * Also: `result`, nested `catalog`, `response.data`.
 */
function parseCatalogGroupsFromPayload(payload: any): PermissionGroup[] {
  if (payload == null || typeof payload !== 'object') return []
  const root =
    payload?.data ??
    payload?.result ??
    payload?.response?.data ??
    payload?.response ??
    payload
  const data = root && typeof root === 'object' && !Array.isArray(root) ? root : payload
  const rawGroups = Array.isArray(data?.groups)
    ? data.groups
    : Array.isArray(data?.catalog?.groups)
      ? data.catalog.groups
      : Array.isArray(payload?.groups)
        ? payload.groups
        : []

  const mapped: PermissionGroup[] = rawGroups
    .map((group: any) => {
      const sourceItems = Array.isArray(group?.items)
        ? group.items
        : Array.isArray(group?.permissions)
          ? group.permissions
          : []
      const items: PermissionItem[] = sourceItems
        .map((item: any) => {
          const id = normalizeId(item?.id ?? item?.code ?? item?.permissionId ?? item?.permission)
          if (!id) return null
          return {
            id,
            label: typeof item?.label === 'string' ? item.label : undefined,
            description: typeof item?.description === 'string' ? item.description : undefined,
          }
        })
        .filter(Boolean) as PermissionItem[]
      return {
        key: normalizeId(group?.key || group?.id || group?.name || group?.label) || 'misc',
        label:
          (typeof group?.label === 'string' && group.label) ||
          (typeof group?.name === 'string' && group.name) ||
          'Other',
        items: uniqueSorted(items.map((i) => i.id)).map((id) => items.find((i) => i.id === id) as PermissionItem),
      }
    })
    .filter((g: PermissionGroup) => g.items.length > 0)

  if (mapped.length > 0) return mapped

  const flat = Array.isArray(data?.flat)
    ? data.flat
    : Array.isArray(payload?.flat)
      ? payload.flat
      : Array.isArray(root?.flat)
        ? root.flat
        : []
  const ids = uniqueSorted(
    flat.filter((x: unknown) => typeof x === 'string').map((s: string) => (s as string).trim())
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

/** Plain-language hint for shell sidebar (`canAccessRouteForUser` in `utils/routeAccess.ts`). */
function shellSidebarHintForCode(code: string): string | null {
  const c = code.trim()
  if (c.startsWith('route:/tenant-admin')) {
    return 'High impact: counts toward “tenant admin area” in the shell. With other admin routes, this often unlocks a very large sidebar (many modules). Use for org admins only.'
  }
  if (c === 'route:/admin' || c.startsWith('route:/admin/')) {
    return 'Shows admin-area menu entries in the shell. Pairing this with tenant-admin routes widens the visible menu a lot.'
  }
  if (c.includes('super-admin') || c.includes('super_admin')) {
    return 'Platform / cross-tenant navigation — not for normal tenant staff.'
  }
  if (c.startsWith('route:/')) {
    return 'Shell uses `route:/…` codes to decide if a menu item is shown for this user (APIs still enforce real access).'
  }
  if (c === '*' || c.includes('*')) {
    return 'Wildcard-style permission — can unlock broad UI. Prefer explicit codes when possible.'
  }
  return null
}

function computeShellSidebarInsight(effective: string[]): {
  opensTenantWideNav: boolean
  hasPlatformSuperRoute: boolean
  routeCodeCount: number
  hasWildcardToken: boolean
} {
  const set = new Set(effective)
  const opensTenantWideNav = TENANT_ADMIN_AREA_PERMISSION_CODES.some((x) => set.has(x))
  const hasPlatformSuperRoute = PLATFORM_SUPER_ADMIN_PERMISSION_CODES.some((x) => set.has(x))
  const routeCodeCount = effective.filter((p) => p.startsWith('route:')).length
  const hasWildcardToken = effective.some((p) => p === '*' || p === '**' || String(p).startsWith('*:'))
  return { opensTenantWideNav, hasPlatformSuperRoute, routeCodeCount, hasWildcardToken }
}

export default function AdminPermissionManagement() {
  const router = useRouter()
  const { user: authUser, isReady: authReady } = useAuth()
  /** permission API filled the picker vs tenant/users fallback vs logged-in user only */
  const [userPickerSource, setUserPickerSource] = useState<'permission' | 'tenant' | 'session' | null>(null)
  const [loadingUsers, setLoadingUsers] = useState(false)
  const [loadingCatalog, setLoadingCatalog] = useState(false)
  const [loadingUserState, setLoadingUserState] = useState(false)
  const [saving, setSaving] = useState(false)
  const [previewing, setPreviewing] = useState(false)
  const [users, setUsers] = useState<PermissionUser[]>([])
  const [groups, setGroups] = useState<PermissionGroup[]>([])
  const [selectedUserId, setSelectedUserId] = useState('')
  const [search, setSearch] = useState('')
  const [customPermissions, setCustomPermissions] = useState<string[]>([])
  const [permissionDenials, setPermissionDenials] = useState<string[]>([])
  const [effectivePermissions, setEffectivePermissions] = useState<string[]>([])
  const [rolePermissions, setRolePermissions] = useState<string[]>([])
  const [permissionRevision, setPermissionRevision] = useState<number | null>(null)
  const [etag, setEtag] = useState<string | null>(null)
  const [previewSummary, setPreviewSummary] = useState<{
    allowed?: boolean
    blockingPermission?: string | null
    added?: string[]
    removed?: string[]
  } | null>(null)

  const selectedUser = useMemo(
    () => users.find((u) => normalizeId(u.id) === normalizeId(selectedUserId)) ?? null,
    [users, selectedUserId]
  )

  const visibleGroups = useMemo(() => {
    if (!search.trim()) return groups
    const q = search.trim().toLowerCase()
    return groups
      .map((g) => ({
        ...g,
        items: g.items.filter((item) => {
          const haystack = `${item.id} ${item.label ?? ''} ${item.description ?? ''}`.toLowerCase()
          return haystack.includes(q)
        }),
      }))
      .filter((g) => g.items.length > 0)
  }, [groups, search])

  const allCatalogIds = useMemo(() => uniqueSorted(groups.flatMap((g) => g.items.map((i) => i.id))), [groups])

  const shellInsight = useMemo(
    () => computeShellSidebarInsight(effectivePermissions),
    [effectivePermissions]
  )

  useEffect(() => {
    if (!authReady) return
    void loadUsers()
    void loadCatalog()
  }, [authReady])

  useEffect(() => {
    if (!selectedUserId) return
    void loadUserPermissions(selectedUserId)
  }, [selectedUserId])

  async function loadUsers(): Promise<void> {
    setLoadingUsers(true)
    setUserPickerSource(null)
    const headers = { ...getBrowserApiHeaders() }
    /** Shell proxy allows ~45s for GET /permission/users; keep client wait below that but long enough for slow gateways. */
    const PERMISSION_USERS_TIMEOUT_MS = 22_000
    const TENANT_USERS_TIMEOUT_MS = 22_000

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
        /* timeout or network — continue to /api/tenant/users */
      } finally {
        window.clearTimeout(pt)
      }
    }

    try {
      if (fromPermission.length > 0) {
        setUsers(fromPermission)
        setUserPickerSource('permission')
        return
      }

      let fromTenant: PermissionUser[] = []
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
            fromTenant = mapUnknownRowsToPickerUsers(extractPermissionUsersList(p2))
          }
        } catch (e: any) {
          if (e?.name === 'AbortError') {
            toast.error('Tenant user list request timed out — try again or check API')
          }
        } finally {
          window.clearTimeout(t)
        }
      }
      if (fromTenant.length > 0) {
        setUsers(fromTenant)
        setUserPickerSource('tenant')
        return
      }

      const selfId = authUser?.id ? normalizeId(authUser.id) : ''
      if (selfId) {
        setUsers([
          {
            id: selfId,
            email: authUser?.email,
            name: authUser?.name,
            role: authUser?.role,
          },
        ])
        setUserPickerSource('session')
        return
      }

      setUsers([])
      setUserPickerSource(null)
    } catch (error: any) {
      toast.error(error?.message || 'Unable to load users')
      setUsers([])
      setUserPickerSource(null)
    } finally {
      setLoadingUsers(false)
    }
  }

  async function loadCatalog(): Promise<void> {
    setLoadingCatalog(true)
    try {
      const res = await fetch('/api/permission/catalog', {
        credentials: 'include',
        headers: { ...getBrowserApiHeaders() },
      })
      const text = await res.text()
      if (res.status === 204 || !text.trim()) {
        if (!res.ok) throw new Error(`Failed to load catalog (${res.status})`)
        setGroups([])
        return
      }
      let payload: any
      try {
        payload = JSON.parse(text) as any
      } catch {
        throw new Error(`Catalog response was not JSON (${res.status}). Check /api/permission proxy → gateway.`)
      }
      if (!res.ok) {
        const msg =
          typeof payload?.message === 'string'
            ? payload.message
            : typeof payload?.error === 'string'
              ? payload.error
              : `Failed to load catalog (${res.status})`
        throw new Error(msg)
      }
      if (payload?.success === false && typeof payload?.message === 'string') {
        throw new Error(payload.message)
      }
      setGroups(parseCatalogGroupsFromPayload(payload))
    } catch (error: any) {
      toast.error(error?.message || 'Unable to load permission catalog')
      setGroups([])
    } finally {
      setLoadingCatalog(false)
    }
  }

  function parseUserState(payload: any): UserPermissionState {
    const root = payload?.data?.state ?? payload?.state ?? payload?.data ?? payload
    return {
      custom_permissions: Array.isArray(root?.custom_permissions)
        ? root.custom_permissions
        : Array.isArray(root?.customPermissions)
          ? root.customPermissions
          : [],
      permission_denials: Array.isArray(root?.permission_denials)
        ? root.permission_denials
        : Array.isArray(root?.permissionDenials)
          ? root.permissionDenials
          : [],
      effective_permissions: Array.isArray(root?.effective_permissions)
        ? root.effective_permissions
        : Array.isArray(root?.effectivePermissions)
          ? root.effectivePermissions
          : [],
      effectivePermissions: Array.isArray(root?.effectivePermissions) ? root.effectivePermissions : [],
      role_permissions: Array.isArray(root?.role_permissions)
        ? root.role_permissions
        : Array.isArray(root?.rolePermissions)
          ? root.rolePermissions
          : [],
      rolePermissions: Array.isArray(root?.rolePermissions) ? root.rolePermissions : [],
      permissionsRevision:
        typeof root?.permissionsRevision === 'number'
          ? root.permissionsRevision
          : typeof payload?.permissionsRevision === 'number'
            ? payload.permissionsRevision
            : undefined,
      permRev:
        typeof root?.permRev === 'number'
          ? root.permRev
          : typeof payload?.permRev === 'number'
            ? payload.permRev
            : undefined,
    }
  }

  async function loadUserPermissions(userId: string): Promise<void> {
    setLoadingUserState(true)
    try {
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
      const state = parseUserState(body)
      setCustomPermissions(uniqueSorted(state.custom_permissions ?? []))
      setPermissionDenials(uniqueSorted(state.permission_denials ?? []))
      setEffectivePermissions(uniqueSorted([...(state.effective_permissions ?? []), ...(state.effectivePermissions ?? [])]))
      setRolePermissions(uniqueSorted([...(state.role_permissions ?? []), ...(state.rolePermissions ?? [])]))
      setPermissionRevision(state.permissionsRevision ?? state.permRev ?? null)
      setEtag(res.headers.get('ETag'))
      setPreviewSummary(null)
    } catch (error: any) {
      toast.error(error?.message || 'Unable to load selected user state')
    } finally {
      setLoadingUserState(false)
    }
  }

  function setGrant(code: string, checked: boolean): void {
    const id = normalizeId(code)
    if (!id) return
    setCustomPermissions((prev) => (checked ? uniqueSorted([...prev, id]) : prev.filter((p) => p !== id)))
    if (checked) setPermissionDenials((prev) => prev.filter((p) => p !== id))
  }

  function setDeny(code: string, checked: boolean): void {
    const id = normalizeId(code)
    if (!id) return
    setPermissionDenials((prev) => (checked ? uniqueSorted([...prev, id]) : prev.filter((p) => p !== id)))
    if (checked) setCustomPermissions((prev) => prev.filter((p) => p !== id))
  }

  async function runEscalationPreview(): Promise<void> {
    if (!selectedUserId) return
    setPreviewing(true)
    try {
      const body = {
        custom_permissions: uniqueSorted(customPermissions),
        permission_denials: uniqueSorted(permissionDenials),
      }
      const res = await fetch(`/api/permission/user/${encodeURIComponent(selectedUserId)}/escalation-preview`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...getBrowserApiHeaders(),
        },
        credentials: 'include',
        body: JSON.stringify(body),
      })
      const payload = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(payload?.message || `Preview failed (${res.status})`)
      const root = payload?.data ?? payload
      setPreviewSummary({
        allowed: root?.allowed !== false,
        blockingPermission:
          typeof root?.blockingPermission === 'string' && root.blockingPermission ? root.blockingPermission : null,
        added: Array.isArray(root?.added) ? root.added : [],
        removed: Array.isArray(root?.removed) ? root.removed : [],
      })
      toast.success('Escalation preview generated')
    } catch (error: any) {
      toast.error(error?.message || 'Preview failed')
    } finally {
      setPreviewing(false)
    }
  }

  async function saveOverrides(): Promise<void> {
    if (!selectedUserId) {
      toast.error('Select a user first')
      return
    }
    setSaving(true)
    try {
      const custom = uniqueSorted(customPermissions.filter((id) => allCatalogIds.includes(id)))
      const denials = uniqueSorted(permissionDenials.filter((id) => allCatalogIds.includes(id) && !custom.includes(id)))
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
        ...getBrowserApiHeaders(),
      }
      if (etag) headers['If-Match'] = etag
      else if (permissionRevision != null) headers['If-Match'] = `W/"permrev-${permissionRevision}"`

      const endpoint = `/api/permission/user/${encodeURIComponent(selectedUserId)}/overrides`
      const res = await fetch(endpoint, {
        method: 'PATCH',
        headers,
        credentials: 'include',
        body: JSON.stringify({
          custom_permissions: custom,
          permission_denials: denials,
        }),
      })
      const payload = (await res.json().catch(() => ({}))) as ApiErrorPayload
      if (res.status === 412) {
        logPermissionApi('saveOverrides', endpoint, res.status, payload)
        toast.error('Permission revision conflict. Reloading latest state...')
        await loadUserPermissions(selectedUserId)
        if (window.confirm('Permissions were updated by someone else. Re-apply your changes and retry now?')) {
          const retryHeaders: Record<string, string> = {
            'Content-Type': 'application/json',
            ...getBrowserApiHeaders(),
          }
          if (etag) retryHeaders['If-Match'] = etag
          else if (permissionRevision != null) retryHeaders['If-Match'] = `W/"permrev-${permissionRevision}"`
          const retry = await fetch(endpoint, {
            method: 'PATCH',
            headers: retryHeaders,
            credentials: 'include',
            body: JSON.stringify({
              custom_permissions: custom,
              permission_denials: denials,
            }),
          })
          const retryPayload = (await retry.json().catch(() => ({}))) as ApiErrorPayload
          if (!retry.ok) {
            logPermissionApi('saveOverrides.retry', endpoint, retry.status, retryPayload)
            throw new Error(readErrorMessage(retryPayload, `Save retry failed (${retry.status})`))
          }
          toast.success('Permission overrides saved (after refresh)')
          await loadUserPermissions(selectedUserId)
        }
        return
      }
      if (!res.ok) {
        logPermissionApi('saveOverrides', endpoint, res.status, payload)
        if (res.status === 401) throw new Error('Session expired. Please login again.')
        if (res.status === 403 && payload?.code === 'TENANT_MISMATCH') {
          throw new Error('Tenant mismatch detected. Please re-login with correct tenant.')
        }
        throw new Error(readErrorMessage(payload, `Save failed (${res.status})`))
      }
      toast.success('Permission overrides saved')
      await loadUserPermissions(selectedUserId)
    } catch (error: any) {
      toast.error(error?.message || 'Save failed')
    } finally {
      setSaving(false)
    }
  }

  async function resetOverrides(): Promise<void> {
    if (!selectedUserId) return
    setSaving(true)
    try {
      const headers: Record<string, string> = { ...getBrowserApiHeaders() }
      if (etag) headers['If-Match'] = etag
      else if (permissionRevision != null) headers['If-Match'] = `W/"permrev-${permissionRevision}"`
      const endpoint = `/api/permission/user/${encodeURIComponent(selectedUserId)}/reset`
      const res = await fetch(endpoint, {
        method: 'POST',
        headers,
        credentials: 'include',
      })
      const payload = (await res.json().catch(() => ({}))) as ApiErrorPayload
      if (res.status === 412) {
        logPermissionApi('resetOverrides', endpoint, res.status, payload)
        toast.error('Permission revision conflict. Reloading latest state...')
        await loadUserPermissions(selectedUserId)
        return
      }
      if (!res.ok) {
        logPermissionApi('resetOverrides', endpoint, res.status, payload)
        if (res.status === 401) throw new Error('Session expired. Please login again.')
        if (res.status === 403 && payload?.code === 'TENANT_MISMATCH') {
          throw new Error('Tenant mismatch detected. Please re-login with correct tenant.')
        }
        throw new Error(readErrorMessage(payload, `Reset failed (${res.status})`))
      }
      toast.success('Overrides reset')
      await loadUserPermissions(selectedUserId)
    } catch (error: any) {
      toast.error(error?.message || 'Reset failed')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-6 p-6">
      <div>
        <Button variant="outline" onClick={() => router.back()}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Permission Management</CardTitle>
          <CardDescription>
            Choose a user, then grant or deny <strong>catalog</strong> codes. Changes are saved as user overrides; the
            permission service merges them with the user&apos;s role to produce <strong>effective</strong> permissions.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <details className="group rounded-lg border border-blue-200 bg-blue-50/80 p-4 text-sm text-blue-950 dark:border-blue-900 dark:bg-blue-950/30 dark:text-blue-50">
            <summary className="cursor-pointer list-none font-semibold outline-none [&::-webkit-details-marker]:hidden">
              <span className="inline-flex items-center gap-2">
                <BookOpen className="h-4 w-4 shrink-0" />
                Why does the sidebar look wrong? (read this first)
              </span>
            </summary>
            <div className="mt-3 space-y-3 border-t border-blue-200/80 pt-3 text-[13px] leading-relaxed dark:border-blue-800/80">
              <p>
                The <strong>left navigation</strong> is driven mainly by <strong>permission strings</strong>, especially
                those starting with <code className="rounded bg-blue-100/90 px-1 font-mono text-xs dark:bg-blue-900/60">route:/</code>.
                If someone has <strong>tenant-admin bundle</strong> codes (for example{' '}
                <code className="rounded bg-blue-100/90 px-1 font-mono text-xs dark:bg-blue-900/60">route:/tenant-admin</code> or{' '}
                <code className="rounded bg-blue-100/90 px-1 font-mono text-xs dark:bg-blue-900/60">route:/admin</code>), the shell may
                show <strong>many</strong> modules — even when their job title is &quot;Manager&quot;, because the backend merged role +
                overrides into a wide <strong>effective</strong> list.
              </p>
              <p className="text-muted-foreground dark:text-blue-100/85">
                <Info className="mr-1 inline h-3.5 w-3.5" />
                Tip: remove or deny broad <code className="rounded bg-muted px-1 font-mono text-[11px]">route:/tenant-admin</code> /
                <code className="rounded bg-muted px-1 font-mono text-[11px]">route:/admin</code> unless this person should see
                almost the full tenant shell. Use specific routes (e.g. <code className="font-mono text-[11px]">route:/employees</code>) for
                narrower menus.
              </p>
            </div>
          </details>

          {!selectedUserId && (
            <div className="rounded-lg border border-dashed border-muted-foreground/35 bg-muted/20 p-4 text-sm text-muted-foreground">
              <p className="font-medium text-foreground">Getting started</p>
              <ol className="mt-2 list-decimal space-y-1 pl-5">
                <li>Select a user from the list (loaded from the permission service or tenant directory).</li>
                <li>Use search to find codes — try <code className="rounded bg-muted px-1 font-mono text-xs">route:</code> or a module name.</li>
                <li>Toggle <strong>Allow</strong> / <strong>Deny</strong> for overrides, then <strong>Save Overrides</strong>. Ask the user to refresh or re-login to see sidebar changes.</li>
              </ol>
            </div>
          )}

          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2 md:col-span-2">
              <Label>Select User</Label>
              <Select value={selectedUserId} onValueChange={setSelectedUserId}>
                <SelectTrigger>
                  <SelectValue placeholder={loadingUsers ? 'Loading users...' : 'Choose a user'} />
                </SelectTrigger>
                <SelectContent>
                  {users.map((u) => (
                    <SelectItem key={u.id} value={u.id}>
                      {u.name || u.email || u.id} {u.role ? `(${u.role})` : ''}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Search catalog</Label>
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="e.g. route:tenant, payroll, read_hr"
                disabled={loadingCatalog}
              />
            </div>
          </div>

          {!loadingUsers && userPickerSource === 'tenant' && users.length > 0 && (
            <div className="rounded-md border border-sky-200 bg-sky-50 p-3 text-sm text-sky-950 dark:border-sky-800 dark:bg-sky-950/40 dark:text-sky-100">
              <strong>Source:</strong> tenant directory — <code className="rounded bg-sky-100/90 px-1 text-xs dark:bg-sky-900/60">GET /api/tenant/users</code> (permission service user index was empty). You can still edit overrides; saves call{' '}
              <code className="rounded bg-sky-100/90 px-1 text-xs dark:bg-sky-900/60">/api/permission/user/…</code>.
            </div>
          )}
          {!loadingUsers && userPickerSource === 'session' && users.length > 0 && (
            <div className="rounded-md border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900 dark:bg-amber-950/30 dark:text-amber-100">
              Only your account appears here — both <code className="rounded bg-amber-100/80 px-1 text-xs dark:bg-amber-900/50">/api/permission/users</code> and{' '}
              <code className="rounded bg-amber-100/80 px-1 text-xs dark:bg-amber-900/50">/api/tenant/users</code> returned no rows. Confirm backend user listing; overrides still use permission APIs for the selected id.
            </div>
          )}
          {!loadingUsers && users.length === 0 && (
            <div className="rounded-md border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900 dark:bg-amber-950/30 dark:text-amber-100">
              User list is empty — <code className="rounded bg-amber-100/80 px-1 text-xs dark:bg-amber-900/50">GET /api/permission/users</code> returned no rows and tenant user fallback failed (not logged in or{' '}
              <code className="rounded bg-amber-100/80 px-1 text-xs dark:bg-amber-900/50">/api/tenant/users</code> unavailable). Check <code className="rounded bg-amber-100/80 px-1 text-xs dark:bg-amber-900/50">X-Tenant-Id</code> and that the permission service indexes users for this tenant.
            </div>
          )}
          {!loadingCatalog && groups.length === 0 && (
            <div className="rounded-md border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900 dark:bg-amber-950/30 dark:text-amber-100">
              Catalog is empty — backend should return <code className="rounded bg-amber-100/80 px-1 text-xs dark:bg-amber-900/50">data.groups</code> or{' '}
              <code className="rounded bg-amber-100/80 px-1 text-xs dark:bg-amber-900/50">data.flat</code> from{' '}
              <code className="rounded bg-amber-100/80 px-1 text-xs dark:bg-amber-900/50">GET /api/permission/catalog</code>.
            </div>
          )}

          {selectedUser && (
            <div className="rounded-md border bg-muted/30 p-3 text-sm">
              <div>
                <strong>User:</strong> {selectedUser.name || selectedUser.email || selectedUser.id}
              </div>
              <div>
                <strong>Role:</strong> {selectedUser.role || 'n/a'}
              </div>
              <div>
                <strong>Revision:</strong> {permissionRevision ?? 'n/a'}
              </div>
            </div>
          )}

          {selectedUserId && (
            <div className="rounded-lg border border-violet-200 bg-violet-50/80 p-4 text-sm text-violet-950 dark:border-violet-900 dark:bg-violet-950/35 dark:text-violet-50">
              <div className="mb-2 flex items-center gap-2 font-semibold">
                <Info className="h-4 w-4 shrink-0" />
                Shell sidebar impact (effective permissions — after save &amp; re-login)
              </div>
              <ul className="list-inside list-disc space-y-1 text-[13px] leading-relaxed">
                <li>
                  <code className="rounded bg-violet-100/90 px-1 font-mono text-xs dark:bg-violet-900/70">route:*</code> codes
                  in the catalog / effective set ≈{' '}
                  <strong>{shellInsight.routeCodeCount}</strong> shell route strings for this user (after merge).
                </li>
                {shellInsight.hasWildcardToken && (
                  <li className="text-amber-900 dark:text-amber-100">
                    <strong>Wildcard</strong> detected in effective permissions — the shell may treat this as full access.
                    Prefer removing wildcards for least privilege.
                  </li>
                )}
                <li>
                  <strong>Tenant-wide sidebar:</strong>{' '}
                  {shellInsight.opensTenantWideNav ? (
                    <span className="text-amber-800 dark:text-amber-200">
                      Yes — includes at least one of:{' '}
                      {TENANT_ADMIN_AREA_PERMISSION_CODES.filter((c) => effectivePermissions.includes(c)).join(', ') ||
                        '(tenant admin bundle)'}
                      . The shell may show a <em>very large</em> menu. Remove these for normal managers if that&apos;s wrong.
                    </span>
                  ) : (
                    <span className="text-emerald-800 dark:text-emerald-200">
                      Not triggered by the tenant-admin bundle codes (good for narrower menus).
                    </span>
                  )}
                </li>
                <li>
                  <strong>Platform super-admin routes:</strong>{' '}
                  {shellInsight.hasPlatformSuperRoute ? (
                    <span className="text-amber-800 dark:text-amber-200">
                      Present — includes platform-level navigation hints. Verify this user should have them.
                    </span>
                  ) : (
                    <span>No matching platform super-admin route codes in effective list.</span>
                  )}
                </li>
              </ul>
            </div>
          )}
        </CardContent>
      </Card>

      {selectedUserId && (
        <Card>
          <CardHeader>
            <CardTitle>Overrides Editor</CardTitle>
            <CardDescription>
              <strong>Allow</strong> adds a catalog code to this user&apos;s custom grants; <strong>Deny</strong> blocks it.
              &quot;Role default&quot; means the role already includes the code — you can still add an explicit deny. After saving,
              the user should <strong>refresh or sign in again</strong> so the shell picks up new effective permissions.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {(loadingCatalog || loadingUserState) && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <RefreshCw className="h-4 w-4 animate-spin" />
                Loading catalog/user state...
              </div>
            )}

            {!loadingCatalog && groups.length > 0 && visibleGroups.length === 0 && search.trim() && (
              <div className="text-sm text-muted-foreground">No permissions match this search.</div>
            )}

            {!loadingCatalog &&
              visibleGroups.map((group) => (
                <div key={group.key} className="space-y-3">
                  <h3 className="text-base font-semibold">{group.label}</h3>
                  <div className="space-y-2 rounded-md border p-3">
                    {group.items.map((item) => {
                      const inRole = rolePermissions.includes(item.id)
                      const granted = customPermissions.includes(item.id)
                      const denied = permissionDenials.includes(item.id)
                      const hasEffective = effectivePermissions.includes(item.id)
                      const sidebarHint = shellSidebarHintForCode(item.id)
                      return (
                        <div key={item.id} className="grid grid-cols-1 gap-2 border-b pb-2 last:border-b-0 md:grid-cols-12">
                          <div className="md:col-span-7">
                            {item.label && item.label !== item.id && (
                              <div className="mb-0.5 text-sm font-medium text-foreground">{item.label}</div>
                            )}
                            <div className="font-mono text-xs">{item.id}</div>
                            {item.description && (
                              <div className="text-xs text-muted-foreground">{item.description}</div>
                            )}
                            {sidebarHint && (
                              <div className="mt-1.5 rounded border border-amber-200/80 bg-amber-50/90 px-2 py-1.5 text-[11px] leading-snug text-amber-950 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-100">
                                <strong className="font-medium">Sidebar:</strong> {sidebarHint}
                              </div>
                            )}
                            <div className="mt-1 flex flex-wrap gap-1">
                              {item.id.startsWith('route:') && (
                                <Badge variant="outline" className="text-[10px]">
                                  Shell route
                                </Badge>
                              )}
                              {inRole && <Badge variant="secondary">Role default</Badge>}
                              {hasEffective && <Badge variant="outline">Effective</Badge>}
                              {granted && <Badge>Custom allow</Badge>}
                              {denied && <Badge variant="destructive">Explicit deny</Badge>}
                            </div>
                          </div>
                          <div className="md:col-span-5 flex items-center gap-4">
                            <div className="flex items-center gap-2">
                              <Checkbox
                                id={`allow-${item.id}`}
                                checked={granted}
                                onCheckedChange={(v) => setGrant(item.id, Boolean(v))}
                              />
                              <Label htmlFor={`allow-${item.id}`}>Allow</Label>
                            </div>
                            <div className="flex items-center gap-2">
                              <Checkbox
                                id={`deny-${item.id}`}
                                checked={denied}
                                onCheckedChange={(v) => setDeny(item.id, Boolean(v))}
                              />
                              <Label htmlFor={`deny-${item.id}`}>Deny</Label>
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              ))}

            {previewSummary && (
              <div className="rounded-md border p-3 text-sm">
                <div className="font-medium">Escalation Preview</div>
                <div>Allowed: {String(previewSummary.allowed !== false)}</div>
                {previewSummary.blockingPermission && (
                  <div className="text-red-600">Blocking: {previewSummary.blockingPermission}</div>
                )}
                <div>Added: {(previewSummary.added ?? []).join(', ') || '-'}</div>
                <div>Removed: {(previewSummary.removed ?? []).join(', ') || '-'}</div>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2">
              <Button variant="outline" onClick={runEscalationPreview} disabled={previewing || saving}>
                {previewing ? <RefreshCw className="mr-2 h-4 w-4 animate-spin" /> : null}
                Preview Escalation
              </Button>
              <Button onClick={saveOverrides} disabled={saving || previewing}>
                {saving ? <RefreshCw className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                Save Overrides
              </Button>
              <Button variant="secondary" onClick={resetOverrides} disabled={saving || previewing}>
                <RotateCcw className="mr-2 h-4 w-4" />
                Reset Overrides
              </Button>
            </div>

            <div className="flex items-center gap-2 rounded-md border border-amber-300 bg-amber-50 p-3 text-xs text-amber-900">
              <AlertTriangle className="h-4 w-4" />
              `412 PERMISSION_REVISION_CONFLICT` is auto-handled by reloading latest state.
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}