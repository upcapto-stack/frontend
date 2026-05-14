'use client'

export const dynamic = 'force-dynamic'

import { useCallback, useEffect, useMemo, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useShellPermissionCatalog } from '@/hooks/useShellPermissionCatalog'
import { useAuth } from '@/hooks/useAuth'
import {
  ArrowLeft,
  Shield,
  Edit2,
  Loader2,
  AlertCircle,
  Trash2,
  Users,
  Lock,
  AlertTriangle,
} from 'lucide-react'

interface Role {
  id: string
  _id?: string
  name: string
  description: string
  permissions: string[]
  userCount: number
  createdAt: string
}

export default function RoleDetailPage() {
  const router = useRouter()
  const params = useParams()
  const id = String(params?.id ?? '')
  const { isReady: authReady } = useAuth()
  const catalogQuery = useShellPermissionCatalog(authReady)

  const [role, setRole] = useState<Role | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [deleting, setDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState<string | null>(null)

  const fetchRole = useCallback(async () => {
    if (!id) return
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(`/api/tenant/roles/${id}`, { credentials: 'include' })
      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw new Error(
          body?.error?.message ?? body?.message ?? `Request failed (${res.status})`
        )
      }
      const payload = await res.json()
      const data = (payload?.data ?? payload) as Role
      setRole(data)
    } catch (err: unknown) {
      const e = err as Error
      setError(e?.message ?? 'Failed to load role')
    } finally {
      setLoading(false)
    }
  }, [id])

  useEffect(() => {
    fetchRole()
  }, [fetchRole])

  const handleDelete = async () => {
    if (!role) return
    if (!confirm(`Are you sure you want to delete "${role.name}"? This cannot be undone.`)) return
    setDeleting(true)
    setDeleteError(null)
    try {
      const res = await fetch(`/api/tenant/roles/${id}`, {
        method: 'DELETE',
        credentials: 'include',
      })
      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw new Error(
          body?.error?.message ?? body?.message ?? `Request failed (${res.status})`
        )
      }
      router.push('/tenant-admin/settings/roles')
    } catch (err: unknown) {
      const e = err as Error
      setDeleteError(e?.message ?? 'Failed to delete role')
    } finally {
      setDeleting(false)
    }
  }

  const groups = catalogQuery.data ?? []
  const catalogLoading = catalogQuery.isLoading

  const rolePermSet = useMemo(
    () => new Set(role?.permissions ?? []),
    [role?.permissions]
  )

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
        </div>
      </AdminLayout>
    )
  }

  if (error || !role) {
    return (
      <AdminLayout>
        <div className="p-4 sm:p-6 lg:p-8 min-h-screen">
          <div className="max-w-2xl mx-auto rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-8 text-center">
            <AlertCircle className="h-10 w-10 text-orange-500 mx-auto mb-3" />
            <p className="font-semibold text-gray-900 dark:text-white mb-1">Role unavailable</p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{error ?? 'Not found'}</p>
            <div className="flex justify-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => router.push('/tenant-admin/settings/roles')}
              >
                Back to Roles
              </Button>
              <Button variant="outline" size="sm" onClick={fetchRole}>
                Retry
              </Button>
            </div>
          </div>
        </div>
      </AdminLayout>
    )
  }

  const userCount = role.userCount ?? 0
  const canDelete = userCount === 0

  return (
    <AdminLayout>
      <div className="p-4 sm:p-6 lg:p-8 min-h-screen">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => router.push('/tenant-admin/settings/roles')}
          className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-4"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Roles
        </Button>

        <div className="max-w-3xl mx-auto space-y-6">
          {/* Header */}
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex-shrink-0">
                <Shield className="h-6 w-6 text-purple-600 dark:text-purple-400" />
              </div>
              <div className="min-w-0">
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white truncate">
                  {role.name}
                </h1>
                <div className="mt-1 flex flex-wrap items-center gap-2">
                  <Badge variant="secondary" className="flex items-center gap-1">
                    <Lock className="h-3 w-3" />
                    {(role.permissions ?? []).length} permissions
                  </Badge>
                  <Badge variant="outline" className="flex items-center gap-1">
                    <Users className="h-3 w-3" />
                    {userCount} {userCount === 1 ? 'user' : 'users'}
                  </Badge>
                </div>
              </div>
            </div>
            <Button
              onClick={() => router.push(`/tenant-admin/settings/roles/${id}/edit`)}
              className="flex-shrink-0"
            >
              <Edit2 className="h-4 w-4 mr-2" />
              Edit
            </Button>
          </div>

          {/* Description */}
          {role.description && (
            <div className="rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6">
              <h2 className="text-lg font-semibold mb-2">Description</h2>
              <p className="text-gray-700 dark:text-gray-300">{role.description}</p>
            </div>
          )}

          {/* Permissions display (read-only) */}
          <div className="rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6">
            <h2 className="text-lg font-semibold mb-4">Permissions</h2>

            {catalogLoading && (
              <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 p-4">
                <Loader2 className="h-4 w-4 animate-spin" />
                Loading permission catalog...
              </div>
            )}

            {!catalogLoading && groups.length === 0 && (
              <div className="space-y-2">
                {(role.permissions ?? []).length === 0 ? (
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    No permissions assigned.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {(role.permissions ?? []).map((code) => (
                      <div
                        key={code}
                        className="p-2 rounded-lg bg-gray-50 dark:bg-gray-700 text-sm font-mono text-gray-700 dark:text-gray-300"
                      >
                        {code}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {!catalogLoading &&
              groups.map((group) => (
                <div
                  key={group.key}
                  className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 mb-3"
                >
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                    <Shield className="h-4 w-4 text-purple-500" />
                    {group.label}
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {group.items.map((item) => {
                      const checked = rolePermSet.has(item.id)
                      return (
                        <div
                          key={item.id}
                          className={`flex items-start gap-3 p-2 rounded-lg ${
                            checked ? '' : 'opacity-40'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            disabled
                            readOnly
                            className="mt-0.5 h-4 w-4 rounded border-gray-300 text-blue-600 pointer-events-none"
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
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              ))}
          </div>

          {/* Danger zone */}
          <div className="rounded-lg border border-red-200 dark:border-red-800 bg-red-50/40 dark:bg-red-900/10 p-6">
            <h2 className="text-lg font-semibold flex items-center mb-3 text-red-900 dark:text-red-200">
              <AlertTriangle className="h-5 w-5 mr-2" />
              Danger Zone
            </h2>
            {canDelete ? (
              <>
                <p className="text-sm text-red-700 dark:text-red-300 mb-4">
                  Deleting this role is permanent. It is not assigned to any users.
                </p>
                {deleteError && (
                  <div className="mb-3 flex items-start gap-2 p-3 rounded-md border border-red-200 bg-red-50 dark:bg-red-900/20 dark:border-red-800">
                    <AlertCircle className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-red-700 dark:text-red-300">{deleteError}</p>
                  </div>
                )}
                <Button
                  variant="outline"
                  onClick={handleDelete}
                  disabled={deleting}
                  className="text-red-600 border-red-300 hover:bg-red-50 dark:hover:bg-red-900/20"
                >
                  {deleting ? (
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  ) : (
                    <Trash2 className="h-4 w-4 mr-2" />
                  )}
                  Delete Role
                </Button>
              </>
            ) : (
              <>
                <p className="text-sm text-red-700 dark:text-red-300 mb-4">
                  Cannot delete — {userCount} {userCount === 1 ? 'user has' : 'users have'} this
                  role. Reassign them first.
                </p>
                <Button
                  variant="outline"
                  disabled
                  className="text-red-600 border-red-300 opacity-50 cursor-not-allowed"
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete Role
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}
