'use client'

export const dynamic = 'force-dynamic'

import { useCallback, useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  ArrowLeft,
  User as UserIcon,
  Loader2,
  AlertCircle,
  AlertTriangle,
} from 'lucide-react'

interface User {
  id: string
  _id?: string
  name: string
  email: string
  role: string
  status: 'active' | 'suspended' | 'inactive'
  createdAt: string
  lastLogin?: string
  department?: string
  phone?: string
}

interface RoleOption {
  id: string
  name: string
}

interface UserFormData {
  name: string
  role: string
  department: string
  phone: string
  status: 'active' | 'suspended'
}

export default function EditUserPage() {
  const router = useRouter()
  const params = useParams()
  const id = String(params?.id ?? '')

  const [email, setEmail] = useState<string>('')
  const [form, setForm] = useState<UserFormData>({
    name: '',
    role: '',
    department: '',
    phone: '',
    status: 'active',
  })
  const [roles, setRoles] = useState<RoleOption[]>([])
  const [rolesLoading, setRolesLoading] = useState(true)
  const [rolesError, setRolesError] = useState<string | null>(null)

  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchUser = useCallback(async () => {
    if (!id) return
    setLoading(true)
    setLoadError(null)
    try {
      const res = await fetch(`/api/tenant/users/${id}`, { credentials: 'include' })
      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw new Error(
          body?.error?.message ?? body?.message ?? `Request failed (${res.status})`
        )
      }
      const payload = await res.json()
      const data = (payload?.data ?? payload) as User
      setEmail(data.email ?? '')
      setForm({
        name: data.name ?? '',
        role: data.role ?? '',
        department: data.department ?? '',
        phone: data.phone ?? '',
        status: data.status === 'suspended' ? 'suspended' : 'active',
      })
    } catch (err: unknown) {
      const e = err as Error
      setLoadError(e?.message ?? 'Failed to load user')
    } finally {
      setLoading(false)
    }
  }, [id])

  const fetchRoles = useCallback(async () => {
    setRolesLoading(true)
    setRolesError(null)
    try {
      const res = await fetch('/api/tenant/roles', { credentials: 'include' })
      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw new Error(
          body?.error?.message ?? body?.message ?? `Request failed (${res.status})`
        )
      }
      const data = await res.json()
      const list = Array.isArray(data) ? data : data.data ?? data.roles ?? []
      setRoles(
        (list as Array<{ id?: string; _id?: string; name?: string }>)
          .filter((r) => r && (r.id || r._id) && r.name)
          .map((r) => ({ id: String(r.id ?? r._id), name: String(r.name) }))
      )
    } catch (err: unknown) {
      const e = err as Error
      setRolesError(e?.message ?? 'Failed to load roles')
    } finally {
      setRolesLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchUser()
    fetchRoles()
  }, [fetchUser, fetchRoles])

  const update = <K extends keyof UserFormData>(k: K, v: UserFormData[K]) => {
    setForm((f) => ({ ...f, [k]: v }))
  }

  const submit = async () => {
    if (!form.name.trim()) {
      setError('Name is required')
      return
    }
    if (!form.role.trim()) {
      setError('Role is required')
      return
    }
    setSubmitting(true)
    setError(null)
    try {
      const body = {
        name: form.name.trim(),
        role: form.role,
        department: form.department.trim() || undefined,
        phone: form.phone.trim() || undefined,
        status: form.status,
      }
      const res = await fetch(`/api/tenant/users/${id}`, {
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
      router.push(`/tenant-admin/settings/users/${id}`)
    } catch (err: unknown) {
      const e = err as Error
      setError(e?.message ?? 'Failed to save user')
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
            <p className="font-semibold text-gray-900 dark:text-white mb-1">User unavailable</p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{loadError}</p>
            <div className="flex justify-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => router.push('/tenant-admin/settings/users')}
              >
                Back to Users
              </Button>
              <Button variant="outline" size="sm" onClick={fetchUser}>
                Retry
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
          onClick={() => router.push(`/tenant-admin/settings/users/${id}`)}
          className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-4"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>

        <div className="max-w-2xl mx-auto">
          <div className="mb-6 flex items-center gap-3">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
              <UserIcon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                Edit User
              </h1>
              <p className="text-gray-600 dark:text-gray-400">Update system access for this user</p>
            </div>
          </div>

          <div className="mb-4 flex items-start gap-2 p-3 rounded-md border border-amber-200 bg-amber-50 dark:bg-amber-900/20 dark:border-amber-800">
            <AlertTriangle className="h-4 w-4 text-amber-600 mt-0.5 flex-shrink-0" />
            <p className="text-sm text-amber-700 dark:text-amber-200">
              You are editing system access only. To update employment details, use HR Employee
              Management.
            </p>
          </div>

          <div className="space-y-6">
            <section className="rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6">
              <h2 className="text-lg font-semibold mb-4">Account Details</h2>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" value={email} disabled className="opacity-60" />
                </div>
                <div>
                  <Label htmlFor="name">Name *</Label>
                  <Input
                    id="name"
                    value={form.name}
                    onChange={(e) => update('name', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="role">Role *</Label>
                  {rolesError ? (
                    <div className="flex items-start gap-2 p-3 rounded-md border border-red-200 bg-red-50 dark:bg-red-900/20 dark:border-red-800">
                      <AlertCircle className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
                      <div className="flex-1">
                        <p className="text-sm text-red-700 dark:text-red-300">{rolesError}</p>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={fetchRoles}
                          className="mt-2"
                        >
                          Retry
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <select
                      id="role"
                      value={form.role}
                      onChange={(e) => update('role', e.target.value)}
                      disabled={rolesLoading}
                      className="flex h-10 w-full rounded-md border border-gray-300 dark:border-gray-600 bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
                    >
                      <option value="">
                        {rolesLoading ? 'Loading roles...' : 'Select a role'}
                      </option>
                      {form.role &&
                        !roles.some((r) => r.name === form.role || r.id === form.role) && (
                          <option value={form.role}>{form.role} (current)</option>
                        )}
                      {roles.map((r) => (
                        <option key={r.id} value={r.name}>
                          {r.name}
                        </option>
                      ))}
                    </select>
                  )}
                  {!rolesLoading && !rolesError && roles.length === 0 && (
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      No roles configured.{' '}
                      <button
                        type="button"
                        onClick={() => router.push('/tenant-admin/settings/roles')}
                        className="text-blue-600 dark:text-blue-400 underline"
                      >
                        Create one
                      </button>
                      .
                    </p>
                  )}
                </div>
                <div>
                  <Label htmlFor="department">Department (Optional)</Label>
                  <Input
                    id="department"
                    value={form.department}
                    onChange={(e) => update('department', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Phone (Optional)</Label>
                  <Input
                    id="phone"
                    value={form.phone}
                    onChange={(e) => update('phone', e.target.value)}
                  />
                </div>
              </div>
            </section>

            <section className="rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6">
              <h2 className="text-lg font-semibold mb-4">Account Status</h2>
              <div className="space-y-2">
                <label className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer">
                  <input
                    type="radio"
                    name="status"
                    value="active"
                    checked={form.status === 'active'}
                    onChange={() => update('status', 'active')}
                    className="h-4 w-4 text-blue-600"
                  />
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">Active</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      User can log in normally
                    </p>
                  </div>
                </label>
                <label className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer">
                  <input
                    type="radio"
                    name="status"
                    value="suspended"
                    checked={form.status === 'suspended'}
                    onChange={() => update('status', 'suspended')}
                    className="h-4 w-4 text-red-600"
                  />
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">Suspended</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      User cannot log in
                    </p>
                  </div>
                </label>
              </div>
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
                onClick={() => router.push(`/tenant-admin/settings/users/${id}`)}
                disabled={submitting}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                onClick={submit}
                disabled={submitting || rolesLoading}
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
