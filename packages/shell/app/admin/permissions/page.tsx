'use client'

import { useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'
import { useQueryClient } from '@tanstack/react-query'
import {
  PLATFORM_SUPER_ADMIN_PERMISSION_CODES,
  TENANT_ADMIN_AREA_PERMISSION_CODES,
} from '@etelios/shared'
import { shellQueryKeys } from '@/core/api/queryKeys'
import { normalizeId, uniqueSorted } from '@/core/api/shellPermissionsModel'
import {
  interpretOverridesPatchResponse,
  patchPermissionUserOverrides,
  permissionOverridesIfMatch,
} from '@/core/api/shellPermissionsWritesApi'
import { useAuth } from '@/hooks/useAuth'
import { useShellPermissionCatalog } from '@/hooks/useShellPermissionCatalog'
import { useShellPermissionMutations } from '@/hooks/useShellPermissionMutations'
import { useShellPermissionPickerUsers } from '@/hooks/useShellPermissionPickerUsers'
import { useShellPermissionUserState } from '@/hooks/useShellPermissionUserState'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { AlertTriangle, ArrowLeft, BookOpen, Info, RefreshCw, RotateCcw, Save } from 'lucide-react'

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
  const queryClient = useQueryClient()
  const { user: authUser, isReady: authReady } = useAuth()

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

  const pickerQuery = useShellPermissionPickerUsers(authReady, authUser ?? null)
  const catalogQuery = useShellPermissionCatalog(authReady)
  const userDetailQuery = useShellPermissionUserState(selectedUserId, authReady)
  const { previewEscalation, patchOverrides, resetOverrides: commitResetOverrides } =
    useShellPermissionMutations()

  const saving = patchOverrides.isPending || commitResetOverrides.isPending
  const previewing = previewEscalation.isPending

  const users = pickerQuery.data?.users ?? []
  const userPickerSource = pickerQuery.data?.source ?? null
  const groups = catalogQuery.data ?? []
  const loadingUsers = pickerQuery.isLoading
  const loadingCatalog = catalogQuery.isLoading
  const loadingUserState = userDetailQuery.isLoading

  const refetchUserPermissionState = async () => {
    const id = normalizeId(selectedUserId)
    if (!id) return
    await queryClient.invalidateQueries({ queryKey: shellQueryKeys.permissionUserState(id) })
    await queryClient.refetchQueries({ queryKey: shellQueryKeys.permissionUserState(id) })
  }

  useEffect(() => {
    if (!selectedUserId) {
      setCustomPermissions([])
      setPermissionDenials([])
      setEffectivePermissions([])
      setRolePermissions([])
      setPermissionRevision(null)
      setEtag(null)
      setPreviewSummary(null)
    }
  }, [selectedUserId])

  useEffect(() => {
    if (!userDetailQuery.data) return
    const { state, etag: nextEtag } = userDetailQuery.data
    setCustomPermissions(uniqueSorted(state.custom_permissions ?? []))
    setPermissionDenials(uniqueSorted(state.permission_denials ?? []))
    setEffectivePermissions(
      uniqueSorted([...(state.effective_permissions ?? []), ...(state.effectivePermissions ?? [])])
    )
    setRolePermissions(uniqueSorted([...(state.role_permissions ?? []), ...(state.rolePermissions ?? [])]))
    setPermissionRevision(state.permissionsRevision ?? state.permRev ?? null)
    setEtag(nextEtag)
    setPreviewSummary(null)
  }, [userDetailQuery.data])

  useEffect(() => {
    if (pickerQuery.isError) {
      toast.error(pickerQuery.error instanceof Error ? pickerQuery.error.message : 'Unable to load users')
    }
  }, [pickerQuery.isError, pickerQuery.error])

  useEffect(() => {
    if (catalogQuery.isError) {
      toast.error(
        catalogQuery.error instanceof Error ? catalogQuery.error.message : 'Unable to load permission catalog'
      )
    }
  }, [catalogQuery.isError, catalogQuery.error])

  useEffect(() => {
    if (userDetailQuery.isError) {
      toast.error(
        userDetailQuery.error instanceof Error ? userDetailQuery.error.message : 'Unable to load selected user state'
      )
    }
  }, [userDetailQuery.isError, userDetailQuery.error])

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
    try {
      const summary = await previewEscalation.mutateAsync({
        userId: selectedUserId,
        body: {
          custom_permissions: uniqueSorted(customPermissions),
          permission_denials: uniqueSorted(permissionDenials),
        },
      })
      setPreviewSummary({
        allowed: summary.allowed,
        blockingPermission: summary.blockingPermission,
        added: summary.added,
        removed: summary.removed,
      })
      toast.success('Escalation preview generated')
    } catch (error: unknown) {
      toast.error(error instanceof Error ? error.message : 'Preview failed')
    }
  }

  async function saveOverrides(): Promise<void> {
    if (!selectedUserId) {
      toast.error('Select a user first')
      return
    }
    const custom = uniqueSorted(customPermissions.filter((id) => allCatalogIds.includes(id)))
    const denials = uniqueSorted(permissionDenials.filter((id) => allCatalogIds.includes(id) && !custom.includes(id)))
    const body = { custom_permissions: custom, permission_denials: denials }
    const ifMatchHdr = permissionOverridesIfMatch(etag, permissionRevision)
    const overridesEndpoint = `/api/permission/user/${encodeURIComponent(selectedUserId)}/overrides`
    try {
      const out = await patchOverrides.mutateAsync({
        userId: selectedUserId,
        body,
        etag,
        permissionRevision,
      })
      if (out.kind === 'revision_conflict') {
        toast.error('Permission revision conflict. Reloading latest state...')
        await refetchUserPermissionState()
        if (window.confirm('Permissions were updated by someone else. Re-apply your changes and retry now?')) {
          const retry = await patchPermissionUserOverrides(selectedUserId, body, ifMatchHdr)
          const retryInterpret = interpretOverridesPatchResponse(
            'saveOverrides.retry',
            overridesEndpoint,
            retry.status,
            retry.payload
          )
          if (retryInterpret.kind === 'revision_conflict') {
            throw new Error('Save retry failed: revision still in conflict.')
          }
          toast.success('Permission overrides saved (after refresh)')
          await refetchUserPermissionState()
        }
        return
      }
      toast.success('Permission overrides saved')
    } catch (error: unknown) {
      toast.error(error instanceof Error ? error.message : 'Save failed')
    }
  }

  async function resetOverrides(): Promise<void> {
    if (!selectedUserId) return
    try {
      const out = await commitResetOverrides.mutateAsync({
        userId: selectedUserId,
        etag,
        permissionRevision,
      })
      if (out.kind === 'revision_conflict') {
        toast.error('Permission revision conflict. Reloading latest state...')
        await refetchUserPermissionState()
        return
      }
      toast.success('Overrides reset')
    } catch (error: unknown) {
      toast.error(error instanceof Error ? error.message : 'Reset failed')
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