'use client'

export const dynamic = 'force-dynamic'

import { useCallback, useEffect, useMemo, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { useShellPermissionCatalog } from '@/hooks/useShellPermissionCatalog'
import { useAuth } from '@/hooks/useAuth'
import {
  ArrowLeft,
  Shield,
  Loader2,
  AlertCircle,
  Info,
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

interface RoleFormData {
  name: string
  description: string
  permissions: string[]
}

export default function EditRolePage() {
  const router = useRouter()
  const params = useParams()
  const id = String(params?.id ?? '')
  const { isReady: authReady } = useAuth()
  const catalogQuery = useShellPermissionCatalog(authReady)

  const [form, setForm] = useState<RoleFormData>({ name: '', description: '', permissions: [] })
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchRole = useCallback(async () => {
    if (!id) return
    setLoading(true)
    setLoadError(null)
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
      setForm({
        name: data.name ?? '',
        description: data.description ?? '',
        permissions: Array.isArray(data.permissions) ? data.permissions : [],
      })
    } catch (err: unknown) {
      const e = err as Error
      setLoadError(e?.message ?? 'Failed to load role')
    } finally {
      setLoading(false)
    }
  }, [id])

  useEffect(() => {
    fetchRole()
  }, [fetchRole])

  const groups = catalogQuery.data ?? []
  const catalogLoading = catalogQuery.isLoading

  const totalCatalogItems = useMemo(
    () => groups.reduce((acc, g) => acc + g.items.length, 0),
    [groups]
  )

  const togglePermission = (code: string) => {
    setForm((prev) => ({
      ...prev,
      permissions: prev.permissions.includes(code)
        ? prev.permissions.filter((p) => p !== code)
        : [...prev.permissions, code],
    }))
  }

  const update = <K extends keyof RoleFormData>(k: K, v: RoleFormData[K]) => {
    setForm((f) => ({ ...f, [k]: v }))
  }

  const submit = async () => {
    if (!form.name.trim()) {
      setError('Role name is required')
      return
    }
    setSubmitting(true)
    setError(null)
    try {
      const body = {
        name: form.name.trim(),
        description: form.description.trim(),
        permissions: form.permissions,
      }
      const res = await fetch(`/api/tenant/roles/${id}`, {
        method: 'PUT',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}))
        throw new Error(
          errBody?.error?.message ?? errBody?.message ?? `Request failed (${res.status})`
        )
      }
      router.push(`/tenant-admin/settings/roles/${id}`)
    } catch (err: unknown) {
      const e = err as Error
      setError(e?.message ?? 'Failed to save role')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
        </div>
      </AdminLayout>
    )
  }

  if (loadError) {
    return (
      <AdminLayout>
        <div className="p-4 sm:p-6 lg:p-8 min-h-screen">
          <div className="max-w-2xl mx-auto rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-8 text-center">
            <AlertCircle className="h-10 w-10 text-orange-500 mx-auto mb-3" />
            <p className="font-semibold text-gray-900 dark:text-white mb-1">Role unavailable</p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{loadError}</p>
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

  const selectedCount = form.permissions.length

  return (
    <AdminLayout>
      <div className="p-4 sm:p-6 lg:p-8 min-h-screen">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => router.push(`/tenant-admin/settings/roles/${id}`)}
          className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-4"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>

        <div className="max-w-3xl mx-auto">
          <div className="mb-6 flex items-center gap-3">
            <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
              <Shield className="h-6 w-6 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                Edit Role
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Update role details and permissions
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <section className="rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6">
              <h2 className="text-lg font-semibold mb-4">Role Details</h2>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="name">Role Name *</Label>
                  <Input
                    id="name"
                    value={form.name}
                    onChange={(e) => update('name', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={form.description}
                    onChange={(e) => update('description', e.target.value)}
                    rows={3}
                  />
                </div>
              </div>
            </section>

            <section className="rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h2 className="text-lg font-semibold">Permissions</h2>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Choose what people in this role can access and do
                  </p>
                </div>
                <div className="text-xs font-medium text-purple-700 dark:text-purple-300 bg-purple-50 dark:bg-purple-900/30 px-3 py-1 rounded-full">
                  {selectedCount} of {totalCatalogItems} selected
                </div>
              </div>

              <div className="mb-4 flex items-start gap-2 p-3 rounded-md border border-blue-200 bg-blue-50 dark:bg-blue-900/20 dark:border-blue-800">
                <Info className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-blue-700 dark:text-blue-200">
                  Permissions are grouped by area. Check the boxes for what this role needs.
                </p>
              </div>

              {catalogLoading && (
                <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 p-6">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Loading permissions...
                </div>
              )}

              {!catalogLoading && groups.length === 0 && (
                <div className="text-sm text-gray-500 dark:text-gray-400 p-6 text-center">
                  No permissions available. Contact your administrator.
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
                        const checked = form.permissions.includes(item.id)
                        return (
                          <label
                            key={item.id}
                            className="flex items-start gap-3 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer"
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
                            </div>
                          </label>
                        )
                      })}
                    </div>
                  </div>
                ))}
            </section>

            {error && (
              <div className="flex items-start gap-2 p-3 rounded-md border border-red-200 bg-red-50 dark:bg-red-900/20 dark:border-red-800">
                <AlertCircle className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-red-700 dark:text-red-300">{error}</p>
              </div>
            )}

            <div className="flex gap-3">
              <Button
                variant="ghost"
                onClick={() => router.push(`/tenant-admin/settings/roles/${id}`)}
                disabled={submitting}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                onClick={submit}
                disabled={submitting || catalogLoading}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
              >
                {submitting ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : null}
                Save Changes
              </Button>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}
