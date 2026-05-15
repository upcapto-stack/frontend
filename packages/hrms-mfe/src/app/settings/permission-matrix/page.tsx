'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { legacyResourceActionPermissionAliases, usePermissions } from '@etelios/shared'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { AlertCircle, ArrowLeft, RefreshCw, Save, Shield } from 'lucide-react'
import { getErrorMessage } from '@/lib/api-utils'
import {
  buildIfMatch,
  flattenCatalog,
  getPermissionCatalog,
  getPermissionUser,
  getPermissionUsers,
  mapPermissionUsers,
  parseEscalationPreviewAllowed,
  patchUserOverrides,
  postEscalationPreview,
  postUserPermissionReset,
  type PermissionEntry,
  type UserPermissionState,
} from '@/core/api/permissionMatrixApi'
import type { AxiosError } from 'axios'

type Mode = 'default' | 'grant' | 'deny'

function modesFromState(state: UserPermissionState, catalogIds: string[]): Record<string, Mode> {
  const m: Record<string, Mode> = {}
  const grant = new Set(state.custom_permissions)
  const deny = new Set(state.permission_denials)
  for (const id of catalogIds) {
    if (grant.has(id)) m[id] = 'grant'
    else if (deny.has(id)) m[id] = 'deny'
    else m[id] = 'default'
  }
  return m
}

function bodyFromModes(modes: Record<string, Mode>): {
  custom_permissions: string[]
  permission_denials: string[]
} {
  const custom_permissions: string[] = []
  const permission_denials: string[] = []
  for (const [id, mode] of Object.entries(modes)) {
    if (mode === 'grant') custom_permissions.push(id)
    if (mode === 'deny') permission_denials.push(id)
  }
  return { custom_permissions, permission_denials }
}

function overlapIds(a: string[], b: string[]): string[] {
  const sb = new Set(b)
  return a.filter((x) => sb.has(x))
}

const MATRIX_GATE_ALIASES = legacyResourceActionPermissionAliases('settings', 'admin')

/** Radix Select must not use `undefined` for `value` then a real id — stays controlled. */
const USER_SELECT_NONE = '__permission_matrix_no_user__'

type PermissionApiErrorBody = {
  message?: string
  hint?: string
  code?: string
  currentRevision?: number
}

function logPermissionApi(context: string, endpoint: string, status?: number, code?: string): void {
  console.info('[permission-matrix-ui]', {
    context,
    endpoint,
    status: status ?? 0,
    code: code || undefined,
  })
}

export default function PermissionMatrixPage() {
  const { hasPermission, hasAny } = usePermissions()
  const allowed = hasAny(MATRIX_GATE_ALIASES) || hasPermission('manage_permission_matrix')

  const [catalog, setCatalog] = useState<PermissionEntry[]>([])
  const [users, setUsers] = useState<Array<{ id: string; label: string; email?: string }>>([])
  const [selectedUserId, setSelectedUserId] = useState<string>('')
  const [permModes, setPermModes] = useState<Record<string, Mode>>({})
  const [lastState, setLastState] = useState<UserPermissionState | null>(null)
  const [lastEtag, setLastEtag] = useState<string | undefined>()
  const [filter, setFilter] = useState('')
  const [loading, setLoading] = useState(true)
  const [loadingUser, setLoadingUser] = useState(false)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState<{ type: 'ok' | 'err' | 'warn'; text: string } | null>(null)

  const catalogIds = useMemo(() => catalog.map((p) => p.id), [catalog])

  const loadBase = useCallback(async () => {
    setLoading(true)
    setMessage(null)
    try {
      const [catRaw, usersRaw] = await Promise.all([getPermissionCatalog(), getPermissionUsers({ page: 1, limit: 20 })])
      const flat = flattenCatalog(catRaw)
      setCatalog(flat)
      setUsers(mapPermissionUsers(usersRaw))
      if (flat.length === 0) {
        setMessage({
          type: 'warn',
          text: 'Catalog empty or unknown shape. Confirm backend exposes GET /api/permission/catalog and response matches expected groups/permissions.',
        })
      }
    } catch (e) {
      setMessage({ type: 'err', text: getErrorMessage(e) || 'Failed to load permission catalog or users.' })
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (allowed) void loadBase()
  }, [allowed, loadBase])

  const loadUser = useCallback(
    async (
      userId: string,
      idsForCatalog: string[]
    ): Promise<{ state: UserPermissionState; etag?: string } | null> => {
      if (!userId) return null
      setLoadingUser(true)
      setMessage(null)
      try {
        const { state, etag } = await getPermissionUser(userId)
        setLastState(state)
        setLastEtag(etag)
        const fallbackIds = [...new Set([...state.custom_permissions, ...state.permission_denials])]
        const idList = idsForCatalog.length > 0 ? idsForCatalog : fallbackIds
        setPermModes(modesFromState(state, idList))
        return { state, etag }
      } catch (e) {
        setMessage({ type: 'err', text: getErrorMessage(e) || 'Failed to load user permissions.' })
        return null
      } finally {
        setLoadingUser(false)
      }
    },
    []
  )

  useEffect(() => {
    if (!selectedUserId) return
    void loadUser(selectedUserId, catalogIds)
  }, [selectedUserId, catalogIds, loadUser])

  const filteredCatalog = useMemo(() => {
    const q = filter.trim().toLowerCase()
    if (!q) return catalog
    return catalog.filter(
      (p) => p.id.toLowerCase().includes(q) || (p.label && p.label.toLowerCase().includes(q))
    )
  }, [catalog, filter])

  const mapSaveError = (e: unknown): { type: 'ok' | 'err' | 'warn'; text: string } => {
    const ax = e as AxiosError<PermissionApiErrorBody>
    const status = ax.response?.status
    const body = ax.response?.data as PermissionApiErrorBody | undefined
    const code = body?.code
    logPermissionApi('mapSaveError', 'permission-matrix', status, code)
    if (status === 401) {
      return {
        type: 'err',
        text: 'Session expired. Please login again.',
      }
    }
    if (status === 403) {
      if (code === 'TENANT_MISMATCH') {
        return {
          type: 'err',
          text: body?.message || 'Tenant mismatch detected. Re-login with the correct tenant and retry.',
        }
      }
      return {
        type: 'err',
        text:
          body?.message ||
          'Escalation denied (403). You are not allowed to apply these permission changes.',
      }
    }
    if (status === 412) {
      return {
        type: 'warn',
        text:
          body?.message ||
          'Permission revision conflict (412). Reload latest state, review differences, then retry once.',
      }
    }
    return { type: 'err', text: getErrorMessage(e) || 'Save failed.' }
  }

  const handleSave = async () => {
    if (!selectedUserId || !lastState) {
      setMessage({ type: 'warn', text: 'Select a user and wait for permissions to load.' })
      return
    }
    const ifMatch = buildIfMatch(lastState, lastEtag)
    if (!ifMatch) {
      setMessage({
        type: 'warn',
        text: 'No permissions revision or ETag — cannot send If-Match. Reload user or confirm backend returns permissionsRevision / ETag.',
      })
      return
    }
    const body = bodyFromModes(permModes)
    const overlap = overlapIds(body.custom_permissions, body.permission_denials)
    if (overlap.length > 0) {
      setMessage({
        type: 'err',
        text: `The same permission cannot be both granted and denied: ${overlap.slice(0, 5).join(', ')}${overlap.length > 5 ? '…' : ''}`,
      })
      return
    }

    setSaving(true)
    setMessage(null)
    try {
      const previewRaw = await postEscalationPreview(selectedUserId, body)
      const preview = parseEscalationPreviewAllowed(previewRaw)
      if (!preview.allowed) {
        setMessage({
          type: 'err',
          text:
            preview.message ||
            'Escalation preview rejected these changes. Adjust grants/denials or request approval.',
        })
        return
      }

      const patchOnce = async (match: string) => {
        await patchUserOverrides(selectedUserId, body, match)
      }

      try {
        await patchOnce(ifMatch)
      } catch (firstErr) {
        const ax = firstErr as AxiosError<PermissionApiErrorBody>
        if (ax.response?.status === 412) {
          logPermissionApi(
            'saveOverrides.initialConflict',
            `/api/permission/user/${selectedUserId}/overrides`,
            ax.response?.status,
            ax.response?.data?.code
          )
          const refreshed = await loadUser(selectedUserId, catalogIds)
          if (!refreshed) throw firstErr
          const ifMatch2 = buildIfMatch(refreshed.state, refreshed.etag)
          if (!ifMatch2) throw firstErr
          const wantsRetry = window.confirm(
            'Permissions changed on server (revision conflict). Reloaded latest state. Retry save once with your current selections?'
          )
          if (!wantsRetry) {
            setMessage({
              type: 'warn',
              text: 'Latest state loaded. Review selections and click Save again when ready.',
            })
            return
          }
          await patchOnce(ifMatch2)
        } else {
          throw firstErr
        }
      }

      setMessage({
        type: 'ok',
        text: 'Saved. Ask the user to sign out and sign in again so JWT permRev / permissions match the matrix.',
      })
      await loadUser(selectedUserId, catalogIds)
    } catch (e) {
      const ax = e as AxiosError<PermissionApiErrorBody>
      const status = ax.response?.status
      const mapped = mapSaveError(e)
      setMessage(mapped)
      if (status === 412) {
        await loadUser(selectedUserId, catalogIds)
      }
    } finally {
      setSaving(false)
    }
  }

  const handleReset = async () => {
    if (!selectedUserId || !lastState) {
      setMessage({ type: 'warn', text: 'Select a user and wait for permissions to load.' })
      return
    }
    const ifMatch = buildIfMatch(lastState, lastEtag)
    if (!ifMatch) {
      setMessage({
        type: 'warn',
        text: 'No permissions revision or ETag — cannot reset with If-Match. Reload user first.',
      })
      return
    }
    setSaving(true)
    setMessage(null)
    try {
      await postUserPermissionReset(selectedUserId, ifMatch)
      setMessage({ type: 'ok', text: 'Overrides reset. User should re-login to refresh JWT.' })
      await loadUser(selectedUserId, catalogIds)
    } catch (e) {
      const ax = e as AxiosError<PermissionApiErrorBody>
      if (ax.response?.status === 412) {
        logPermissionApi(
          'resetOverrides.initialConflict',
          `/api/permission/user/${selectedUserId}/reset`,
          ax.response?.status,
          ax.response?.data?.code
        )
        const refreshed = await loadUser(selectedUserId, catalogIds)
        if (refreshed) {
          const ifMatch2 = buildIfMatch(refreshed.state, refreshed.etag)
          if (ifMatch2) {
            try {
              const wantsRetry = window.confirm(
                'Permissions changed on server (revision conflict). Retry reset once with latest revision?'
              )
              if (!wantsRetry) {
                setMessage({
                  type: 'warn',
                  text: 'Latest state loaded. Reset was not retried.',
                })
                return
              }
              await postUserPermissionReset(selectedUserId, ifMatch2)
              setMessage({ type: 'ok', text: 'Overrides reset. User should re-login to refresh JWT.' })
              await loadUser(selectedUserId, catalogIds)
            } catch (e2) {
              setMessage(mapSaveError(e2))
            }
          } else setMessage(mapSaveError(e))
        } else setMessage(mapSaveError(e))
      } else {
        setMessage({ type: 'err', text: getErrorMessage(e) || 'Reset failed.' })
      }
    } finally {
      setSaving(false)
    }
  }

  if (!allowed) {
    return (
      <AppLayout>
        <div className="max-w-lg mx-auto mt-12 p-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Permission matrix
              </CardTitle>
              <CardDescription>
                You need effective permission codes from the backend (e.g. settings admin aliases) to use this page.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild variant="outline">
                <Link href="/settings">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to settings
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </AppLayout>
    )
  }

  return (
    <AppLayout>
      <div className="container max-w-5xl py-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <Button asChild variant="ghost" size="sm" className="mb-2 -ml-2">
              <Link href="/settings">
                <ArrowLeft className="h-4 w-4 mr-1" />
                Settings
              </Link>
            </Button>
            <h1 className="text-2xl font-semibold flex items-center gap-2">
              <Shield className="h-7 w-7" />
              Permission matrix
            </h1>
            <p className="text-muted-foreground text-sm mt-1">
              Save runs escalation preview, then PATCH overrides with <code className="text-xs">If-Match</code>. After
              changes, affected users should re-login.
            </p>
          </div>
          <Button variant="outline" size="sm" onClick={() => void loadBase()} disabled={loading}>
            <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
            Reload catalog
          </Button>
        </div>

        {message && (
          <div
            className={`rounded-lg border p-3 text-sm flex gap-2 items-start ${
              message.type === 'ok'
                ? 'border-green-200 bg-green-50 text-green-900'
                : message.type === 'warn'
                  ? 'border-amber-200 bg-amber-50 text-amber-950'
                  : 'border-red-200 bg-red-50 text-red-900'
            }`}
          >
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
            <span>{message.text}</span>
          </div>
        )}

        <Card>
          <CardHeader>
            <CardTitle>User</CardTitle>
            <CardDescription>Select a tenant user to load overrides (GET /api/permission/user/:id).</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="max-w-md space-y-2">
              <Label>User</Label>
              <Select
                value={selectedUserId.trim() ? selectedUserId : USER_SELECT_NONE}
                onValueChange={(v) => setSelectedUserId(v === USER_SELECT_NONE ? '' : v)}
                disabled={loading || users.length === 0}
              >
                <SelectTrigger>
                  <SelectValue placeholder={users.length ? 'Choose user…' : 'No users loaded'} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={USER_SELECT_NONE}>
                    {users.length ? 'Choose user…' : 'No users loaded'}
                  </SelectItem>
                  {users.map((u) => (
                    <SelectItem key={u.id} value={u.id}>
                      {u.label}
                      {u.email ? ` (${u.email})` : ''}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            {lastState && (
              <p className="text-xs text-muted-foreground">
                Revision:{' '}
                <code>
                  {lastState.permissionsRevision ?? '—'} — If-Match: {buildIfMatch(lastState, lastEtag) ?? '—'}
                </code>
              </p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Permissions</CardTitle>
            <CardDescription>
              Default = inherit; Grant = custom allow; Deny = explicit denial. Save validates no id in both arrays.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input
              placeholder="Filter by id or label…"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            />
            <div className="max-h-[480px] overflow-y-auto border rounded-md divide-y">
              {loading || loadingUser ? (
                <div className="p-8 text-center text-muted-foreground text-sm">Loading…</div>
              ) : filteredCatalog.length === 0 ? (
                <div className="p-8 text-center text-muted-foreground text-sm">
                  No permissions in catalog. Check API response shape.
                </div>
              ) : (
                filteredCatalog.map((p) => (
                  <div
                    key={p.id}
                    className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 text-sm"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="font-medium truncate">{p.label || p.id}</div>
                      <div className="text-xs text-muted-foreground truncate">{p.id}</div>
                    </div>
                    <select
                      className="border rounded px-2 py-1 text-sm bg-background"
                      value={permModes[p.id] ?? 'default'}
                      onChange={(e) =>
                        setPermModes((prev) => ({
                          ...prev,
                          [p.id]: e.target.value as Mode,
                        }))
                      }
                      disabled={!selectedUserId}
                    >
                      <option value="default">Default</option>
                      <option value="grant">Grant</option>
                      <option value="deny">Deny</option>
                    </select>
                  </div>
                ))
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              <Button onClick={() => void handleSave()} disabled={saving || !selectedUserId || loadingUser}>
                <Save className="h-4 w-4 mr-2" />
                {saving ? 'Saving…' : 'Save overrides'}
              </Button>
              <Button
                variant="destructive"
                type="button"
                onClick={() => void handleReset()}
                disabled={saving || !selectedUserId || loadingUser}
              >
                Reset overrides
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}
