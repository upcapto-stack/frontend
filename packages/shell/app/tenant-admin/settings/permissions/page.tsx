'use client'

export const dynamic = 'force-dynamic'

import { useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import AdminLayout from '@/components/layout/AdminLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import {
  ArrowLeft,
  ShieldCheck,
  Search,
  User as UserIcon,
  X,
  AlertCircle,
  AlertTriangle,
  Loader2,
  Info,
  Save,
  RotateCcw,
  RefreshCw,
} from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { useShellPermissionCatalog } from '@/hooks/useShellPermissionCatalog'
import { useShellPermissionPickerUsers } from '@/hooks/useShellPermissionPickerUsers'
import { useShellPermissionMutations } from '@/hooks/useShellPermissionMutations'
import { useShellPermissionUserState } from '@/hooks/useShellPermissionUserState'
import { normalizeId, uniqueSorted } from '@/core/api/shellPermissionsModel'
import { shellQueryKeys } from '@/core/api/queryKeys'

/** Plain-language hint for shell sidebar (mirrors /admin/permissions). */
function shellSidebarHintForCode(code: string): string | null {
  const c = code.trim()
  if (c.startsWith('route:/tenant-admin')) {
    return 'High impact: unlocks the full tenant-admin area in the sidebar. Use for org admins only.'
  }
  if (c === 'route:/admin' || c.startsWith('route:/admin/')) {
    return 'Shows admin-area menu entries. Pairing with tenant-admin routes widens the visible menu a lot.'
  }
  if (c.includes('super-admin') || c.includes('super_admin')) {
    return 'Platform / cross-tenant navigation — not for normal tenant staff.'
  }
  if (c === '*' || c.includes('*')) {
    return 'Wildcard-style permission — can unlock broad UI. Prefer explicit codes when possible.'
  }
  return null
}

export default function TenantSpecialPermissionsPage() {
  const router = useRouter()
  const queryClient = useQueryClient()
  const { user: authUser, isReady: authReady } = useAuth()

  const [search, setSearch] = useState('')
  const [selectedUserId, setSelectedUserId] = useState<string>('')
  const [grants, setGrants] = useState<string[]>([])
  const [permissionRevision, setPermissionRevision] = useState<number | null>(null)
  const [etag, setEtag] = useState<string | null>(null)
  const [rolePermissions, setRolePermissions] = useState<string[]>([])
  const [pendingDirty, setPendingDirty] = useState(false)

  const pickerQuery = useShellPermissionPickerUsers(authReady, authUser ?? null)
  const catalogQuery = useShellPermissionCatalog(authReady)
  const userDetailQuery = useShellPermissionUserState(selectedUserId, authReady)
  const { patchOverrides, resetOverrides: commitReset, previewEscalation } =
    useShellPermissionMutations()

  const saving = patchOverrides.isPending
  const resetting = commitReset.isPending
  const previewing = previewEscalation.isPending

  const users = pickerQuery.data?.users ?? []
  const userPickerSource = pickerQuery.data?.source ?? null
  const groups = catalogQuery.data ?? []

  const filteredUsers = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return users
    return users.filter((u) => {
      const name = (u.name ?? '').toLowerCase()
      const email = (u.email ?? '').toLowerCase()
      return name.includes(q) || email.includes(q)
    })
  }, [users, search])

  const selectedUser = useMemo(
    () => users.find((u) => normalizeId(u.id) === normalizeId(selectedUserId)) ?? null,
    [users, selectedUserId]
  )

  // Hydrate local state from fetched user detail
  useEffect(() => {
    if (!selectedUserId) {
      setGrants([])
      setRolePermissions([])
      setPermissionRevision(null)
      setEtag(null)
      setPendingDirty(false)
      return
    }
    if (!userDetailQuery.data) return
    const { state, etag: nextEtag } = userDetailQuery.data
    setGrants(uniqueSorted(state.custom_permissions ?? []))
    setRolePermissions(
      uniqueSorted([
        ...(state.role_permissions ?? []),
        ...(state.rolePermissions ?? []),
      ])
    )
    setPermissionRevision(state.permissionsRevision ?? state.permRev ?? null)
    setEtag(nextEtag)
    setPendingDirty(false)
  }, [userDetailQuery.data, selectedUserId])

  // Build the catalog item map for label lookup
  const itemLabelMap = useMemo(() => {
    const m = new Map<string, { label: string; description?: string }>()
    for (const g of groups) {
      for (const item of g.items) {
        m.set(item.id, { label: item.label || item.id, description: item.description })
      }
    }
    return m
  }, [groups])

  const labelForCode = (code: string): string => itemLabelMap.get(code)?.label ?? code

  const grantSet = new Set(grants)
  const roleSet = new Set(rolePermissions)

  const togglePermission = (code: string) => {
    setGrants((prev) => {
      const next = prev.includes(code) ? prev.filter((p) => p !== code) : uniqueSorted([...prev, code])
      return next
    })
    setPendingDirty(true)
  }

  const removeGrant = (code: string) => {
    setGrants((prev) => prev.filter((p) => p !== code))
    setPendingDirty(true)
  }

  const refetchUserPermissionState = async () => {
    const id = normalizeId(selectedUserId)
    if (!id) return
    await queryClient.invalidateQueries({ queryKey: shellQueryKeys.permissionUserState(id) })
    await queryClient.refetchQueries({ queryKey: shellQueryKeys.permissionUserState(id) })
  }

  const handlePreview = async () => {
    if (!selectedUserId) return
    try {
      const summary = await previewEscalation.mutateAsync({
        userId: selectedUserId,
        body: {
          custom_permissions: uniqueSorted(grants),
          permission_denials: [],
        },
      })
      if (summary.allowed === false && summary.blockingPermission) {
        toast.error(`Blocked: ${summary.blockingPermission}`)
      } else {
        const added = summary.added?.length ?? 0
        const removed = summary.removed?.length ?? 0
        toast.success(`Preview ok — ${added} added, ${removed} removed`)
      }
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Preview failed')
    }
  }

  const handleSave = async () => {
    if (!selectedUserId) return
    try {
      const out = await patchOverrides.mutateAsync({
        userId: selectedUserId,
        body: {
          custom_permissions: uniqueSorted(grants),
          permission_denials: [],
        },
        etag,
        permissionRevision,
      })
      if (out.kind === 'revision_conflict') {
        toast.error('Permissions changed elsewhere — reloading latest state')
        await refetchUserPermissionState()
        return
      }
      toast.success('Permissions saved')
      setPendingDirty(false)
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Save failed')
    }
  }

  const handleResetAll = async () => {
    if (!selectedUser) return
    if (
      !confirm(
        `This will remove all special permissions for ${selectedUser.name ?? selectedUser.email ?? selectedUser.id}.`
      )
    )
      return
    try {
      const out = await commitReset.mutateAsync({
        userId: selectedUserId,
        etag,
        permissionRevision,
      })
      if (out.kind === 'revision_conflict') {
        toast.error('Permissions changed elsewhere — reloading latest state')
        await refetchUserPermissionState()
        return
      }
      toast.success('All special permissions removed')
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Reset failed')
    }
  }

  const loadingUsers = pickerQuery.isLoading
  const loadingCatalog = catalogQuery.isLoading
  const loadingUserState = userDetailQuery.isLoading

  return (
    <AdminLayout>
      <div className="p-4 sm:p-6 lg:p-8 min-h-screen">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => router.push('/tenant-admin/settings')}
          className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-4"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>

        <div className="mb-6 flex items-center gap-3">
          <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg">
            <ShieldCheck className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
              Special Permissions
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Give individual users extra access beyond their role
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* LEFT PANEL — user search */}
          <div className="lg:col-span-1">
            <div className="rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 sticky top-4">
              <h2 className="text-lg font-semibold mb-3">Find a User</h2>

              <div className="relative mb-3">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Search by name or email"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-9"
                />
              </div>

              {loadingUsers && (
                <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 py-4">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Loading users...
                </div>
              )}

              {pickerQuery.isError && (
                <div className="flex items-start gap-2 p-3 rounded-md border border-red-200 bg-red-50 dark:bg-red-900/20 dark:border-red-800">
                  <AlertCircle className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-red-700 dark:text-red-300">
                    {pickerQuery.error instanceof Error
                      ? pickerQuery.error.message
                      : 'Failed to load users'}
                  </p>
                </div>
              )}

              {!loadingUsers && userPickerSource === 'session' && (
                <div className="mb-3 text-xs text-amber-800 dark:text-amber-200 bg-amber-50 dark:bg-amber-900/20 p-2 rounded border border-amber-200 dark:border-amber-800">
                  Only your account is visible — directory listing returned no rows.
                </div>
              )}

              {!loadingUsers && filteredUsers.length === 0 && users.length > 0 && (
                <p className="text-sm text-gray-500 dark:text-gray-400 py-4 text-center">
                  No users match "{search}"
                </p>
              )}

              {!loadingUsers && users.length === 0 && (
                <p className="text-sm text-gray-500 dark:text-gray-400 py-4 text-center">
                  No users found
                </p>
              )}

              <div className="space-y-1 max-h-[60vh] overflow-y-auto">
                {filteredUsers.map((u) => {
                  const isSelected = normalizeId(u.id) === normalizeId(selectedUserId)
                  return (
                    <button
                      key={u.id}
                      onClick={() => {
                        if (pendingDirty) {
                          if (!confirm('You have unsaved changes. Switch user anyway?')) return
                        }
                        setSelectedUserId(u.id)
                      }}
                      className={`w-full text-left p-3 rounded-lg flex items-start gap-2 transition-colors ${
                        isSelected
                          ? 'bg-emerald-50 dark:bg-emerald-900/30 border border-emerald-200 dark:border-emerald-800'
                          : 'hover:bg-gray-50 dark:hover:bg-gray-700 border border-transparent'
                      }`}
                    >
                      <UserIcon className="h-4 w-4 mt-0.5 text-gray-400 flex-shrink-0" />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                          {u.name || u.email || u.id}
                        </p>
                        {u.email && u.name && (
                          <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                            {u.email}
                          </p>
                        )}
                        {u.role && (
                          <Badge variant="outline" className="mt-1 text-[10px]">
                            {u.role}
                          </Badge>
                        )}
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          {/* RIGHT PANEL — permissions for selected user */}
          <div className="lg:col-span-2">
            {!selectedUserId ? (
              <div className="rounded-lg border border-dashed border-gray-300 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/30 p-12 text-center">
                <ShieldCheck className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                  Select a user to manage their special permissions
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Find a user by name or email using the search on the left
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Selected user header */}
                <div className="rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6">
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                    {selectedUser?.name || selectedUser?.email || selectedUserId}
                  </h2>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    Role: <span className="font-medium">{selectedUser?.role ?? 'n/a'}</span> — Extra
                    permissions below are <em>in addition</em> to their role
                  </p>
                </div>

                <div className="flex items-start gap-2 p-3 rounded-md border border-blue-200 bg-blue-50 dark:bg-blue-900/20 dark:border-blue-800">
                  <Info className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-blue-700 dark:text-blue-200">
                    These are special permissions for{' '}
                    <strong>{selectedUser?.name ?? 'this user'}</strong> only. Their role already
                    gives them standard access. Use this to grant extra access for specific needs.
                  </p>
                </div>

                {loadingUserState && (
                  <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 p-4">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Loading user permissions...
                  </div>
                )}

                {userDetailQuery.isError && (
                  <div className="flex items-start gap-2 p-3 rounded-md border border-red-200 bg-red-50 dark:bg-red-900/20 dark:border-red-800">
                    <AlertCircle className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-red-700 dark:text-red-300">
                      {userDetailQuery.error instanceof Error
                        ? userDetailQuery.error.message
                        : 'Failed to load user permissions'}
                    </p>
                  </div>
                )}

                {/* Current overrides */}
                <div className="rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6">
                  <h3 className="text-lg font-semibold mb-3">Current Extra Permissions</h3>
                  {grants.length === 0 ? (
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      None. This user only has the access from their role.
                    </p>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      {grants.map((code) => (
                        <Badge
                          key={code}
                          className="bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-200 flex items-center gap-1.5 py-1 pr-1"
                        >
                          <span>{labelForCode(code)}</span>
                          <button
                            onClick={() => removeGrant(code)}
                            className="rounded-full hover:bg-emerald-200 dark:hover:bg-emerald-800 p-0.5"
                            aria-label={`Remove ${labelForCode(code)}`}
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>

                {/* Add permissions */}
                <div className="rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6">
                  <h3 className="text-lg font-semibold mb-3">Add a Permission</h3>

                  {loadingCatalog && (
                    <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 p-4">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Loading permission catalog...
                    </div>
                  )}

                  {!loadingCatalog && groups.length === 0 && (
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      No permissions available.
                    </p>
                  )}

                  {!loadingCatalog &&
                    groups.map((group) => {
                      // Show items NOT already in the role (role grants are implicit)
                      const availableItems = group.items.filter((i) => !roleSet.has(i.id))
                      if (availableItems.length === 0) return null
                      return (
                        <div
                          key={group.key}
                          className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 mb-3"
                        >
                          <h4 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                            <ShieldCheck className="h-4 w-4 text-emerald-500" />
                            {group.label}
                          </h4>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {availableItems.map((item) => {
                              const checked = grantSet.has(item.id)
                              const hint = shellSidebarHintForCode(item.id)
                              return (
                                <label
                                  key={item.id}
                                  className="flex items-start gap-3 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer"
                                >
                                  <input
                                    type="checkbox"
                                    checked={checked}
                                    onChange={() => togglePermission(item.id)}
                                    className="mt-0.5 h-4 w-4 rounded border-gray-300 text-blue-600"
                                  />
                                  <div className="min-w-0 flex-1">
                                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                                      {item.label || item.id}
                                    </p>
                                    {item.description && (
                                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                                        {item.description}
                                      </p>
                                    )}
                                    {hint && (
                                      <p className="text-[11px] text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded px-1.5 py-0.5 mt-1 inline-flex items-start gap-1">
                                        <AlertTriangle className="h-3 w-3 mt-0.5 flex-shrink-0" />
                                        <span>{hint}</span>
                                      </p>
                                    )}
                                  </div>
                                </label>
                              )
                            })}
                          </div>
                        </div>
                      )
                    })}
                </div>

                {/* Action bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50/60 dark:bg-gray-800/60 sticky bottom-4 backdrop-blur">
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {pendingDirty ? (
                      <span className="text-amber-700 dark:text-amber-300 font-medium">
                        Unsaved changes
                      </span>
                    ) : (
                      <span>No pending changes</span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleResetAll}
                      disabled={resetting || saving}
                      className="text-red-600 border-red-300 hover:bg-red-50 dark:hover:bg-red-900/20"
                    >
                      {resetting ? (
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      ) : (
                        <RotateCcw className="h-4 w-4 mr-2" />
                      )}
                      Remove All Extra Permissions
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handlePreview}
                      disabled={previewing || saving || !pendingDirty}
                    >
                      {previewing ? (
                        <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                      ) : null}
                      Preview
                    </Button>
                    <Button
                      onClick={handleSave}
                      disabled={saving || previewing || !pendingDirty}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white"
                    >
                      {saving ? (
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      ) : (
                        <Save className="h-4 w-4 mr-2" />
                      )}
                      Save Changes
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}
