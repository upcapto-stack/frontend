'use client'

export const dynamic = 'force-dynamic'

import { useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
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
  CheckCircle,
  AlertCircle,
  Info,
} from 'lucide-react'

interface RoleFormData {
  name: string
  description: string
  permissions: string[]
}

const INITIAL_FORM: RoleFormData = {
  name: '',
  description: '',
  permissions: [],
}

export default function NewRolePage() {
  const router = useRouter()
  const { isReady: authReady } = useAuth()
  const catalogQuery = useShellPermissionCatalog(authReady)

  const [form, setForm] = useState<RoleFormData>(INITIAL_FORM)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const groups = catalogQuery.data ?? []
  const catalogLoading = catalogQuery.isLoading
  const catalogError = catalogQuery.isError
    ? catalogQuery.error instanceof Error
      ? catalogQuery.error.message
      : 'Failed to load permissions'
    : null

  const selectedCount = form.permissions.length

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

  const totalCatalogItems = useMemo(
    () => groups.reduce((acc, g) => acc + g.items.length, 0),
    [groups]
  )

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
      const res = await fetch('/api/tenant/roles', {
        method: 'POST',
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
      setSuccess(true)
    } catch (err: unknown) {
      const e = err as Error
      setError(e?.message ?? 'Failed to create role')
    } finally {
      setSubmitting(false)
    }
  }

  if (success) {
    return (
      <AdminLayout>
        <div className="p-4 sm:p-6 lg:p-8 min-h-screen">
          <div className="max-w-2xl mx-auto">
            <div className="rounded-lg border border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-900/20 p-8 text-center">
              <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                Role created!
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                "{form.name}" is now available to assign to users.
              </p>
              <Button onClick={() => router.push('/tenant-admin/settings/roles')}>
                View All Roles
              </Button>
            </div>
          </div>
        </div>
      </AdminLayout>
    )
  }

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
          Back
        </Button>

        <div className="max-w-3xl mx-auto">
          <div className="mb-6 flex items-center gap-3">
            <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
              <Shield className="h-6 w-6 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                Create New Role
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Define a role and choose what people in this role can do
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
                    placeholder="e.g. Store Supervisor, Finance Executive"
                  />
                </div>
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={form.description}
                    onChange={(e) => update('description', e.target.value)}
                    placeholder="Describe what this role does in your organisation"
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

              {catalogError && (
                <div className="flex items-start gap-2 p-3 rounded-md border border-red-200 bg-red-50 dark:bg-red-900/20 dark:border-red-800">
                  <AlertCircle className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-red-700 dark:text-red-300">{catalogError}</p>
                </div>
              )}

              {!catalogLoading && !catalogError && groups.length === 0 && (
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
                onClick={() => router.push('/tenant-admin/settings/roles')}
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
                Create Role
              </Button>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}
