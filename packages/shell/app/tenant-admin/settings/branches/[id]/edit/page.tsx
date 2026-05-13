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
  Building2,
  Loader2,
  AlertCircle,
  CheckCircle,
} from 'lucide-react'

type Status = 'active' | 'inactive'

interface Branch {
  id: string
  _id?: string
  name: string
  address: string
  city: string
  state: string
  country: string
  phone?: string
  email?: string
  status: Status
  createdAt: string
}

interface FormState {
  name: string
  address: string
  city: string
  state: string
  country: string
  phone: string
  email: string
  status: Status
}

function toForm(b: Branch): FormState {
  return {
    name: b.name ?? '',
    address: b.address ?? '',
    city: b.city ?? '',
    state: b.state ?? '',
    country: b.country ?? 'India',
    phone: b.phone ?? '',
    email: b.email ?? '',
    status: b.status ?? 'active',
  }
}

function validate(f: FormState): string | null {
  if (!f.name.trim()) return 'Branch name is required'
  if (!f.address.trim()) return 'Address is required'
  if (!f.city.trim()) return 'City is required'
  if (!f.state.trim()) return 'State is required'
  if (!f.country.trim()) return 'Country is required'
  return null
}

export default function EditBranchPage() {
  const router = useRouter()
  const params = useParams()
  const id = String(params?.id ?? '')

  const [form, setForm] = useState<FormState | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState<string | null>(null)

  const fetchBranch = useCallback(async () => {
    if (!id) return
    try {
      setLoading(true)
      setError(null)
      const res = await fetch(`/api/tenant/branches/${id}`, { credentials: 'include' })
      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw body?.error ?? body ?? { error: { message: `Request failed (${res.status})` } }
      }
      const payload = await res.json()
      const data = (payload?.data ?? payload) as Branch
      setForm(toForm(data))
    } catch (err: unknown) {
      const e = err as { error?: { message?: string } }
      setError(e?.error?.message ?? 'Failed to load branch')
    } finally {
      setLoading(false)
    }
  }, [id])

  useEffect(() => { fetchBranch() }, [fetchBranch])

  const update = <K extends keyof FormState>(k: K, v: FormState[K]) => {
    setForm((f) => (f ? { ...f, [k]: v } : f))
  }

  const submit = async () => {
    if (!form) return
    const validationError = validate(form)
    if (validationError) {
      setError(validationError)
      return
    }
    setSubmitting(true)
    setError(null)
    setSuccess(null)
    try {
      const body = {
        name: form.name,
        address: form.address,
        city: form.city,
        state: form.state,
        country: form.country,
        phone: form.phone || undefined,
        email: form.email || undefined,
        status: form.status,
      }
      const res = await fetch(`/api/tenant/branches/${id}`, {
        method: 'PUT',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}))
        throw errBody?.error ?? errBody ?? { error: { message: `Request failed (${res.status})` } }
      }
      setSuccess('Changes saved.')
      setTimeout(() => router.push(`/tenant-admin/settings/branches/${id}`), 800)
    } catch (err: unknown) {
      const e = err as { error?: { message?: string } }
      setError(e?.error?.message ?? 'Failed to save changes')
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

  if (!form) {
    return (
      <AdminLayout>
        <div className="p-4 sm:p-6 lg:p-8 min-h-screen">
          <div className="max-w-2xl mx-auto rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-8 text-center">
            <AlertCircle className="h-10 w-10 text-orange-500 mx-auto mb-3" />
            <p className="font-semibold text-gray-900 dark:text-white mb-1">Branch unavailable</p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{error ?? 'Not found'}</p>
            <Button variant="outline" size="sm" onClick={() => router.push('/tenant-admin/settings/branches')}>
              Back to Branches
            </Button>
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
          onClick={() => router.push(`/tenant-admin/settings/branches/${id}`)}
          className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-4"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>

        <div className="max-w-2xl mx-auto">
          <div className="mb-6 flex items-center gap-3">
            <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
              <Building2 className="h-6 w-6 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">Edit Branch</h1>
              <p className="text-gray-600 dark:text-gray-400">{form.name}</p>
            </div>
          </div>

          <div className="space-y-6">
            <section className="rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6">
              <h2 className="text-lg font-semibold mb-4">Branch Information</h2>
              <div>
                <Label htmlFor="name">Branch Name *</Label>
                <Input id="name" value={form.name} onChange={(e) => update('name', e.target.value)} />
              </div>
            </section>

            <section className="rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6">
              <h2 className="text-lg font-semibold mb-4">Location</h2>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="address">Address *</Label>
                  <Input id="address" value={form.address} onChange={(e) => update('address', e.target.value)} />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="city">City *</Label>
                    <Input id="city" value={form.city} onChange={(e) => update('city', e.target.value)} />
                  </div>
                  <div>
                    <Label htmlFor="state">State *</Label>
                    <Input id="state" value={form.state} onChange={(e) => update('state', e.target.value)} />
                  </div>
                </div>
                <div>
                  <Label htmlFor="country">Country *</Label>
                  <Input id="country" value={form.country} onChange={(e) => update('country', e.target.value)} />
                </div>
              </div>
            </section>

            <section className="rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6">
              <h2 className="text-lg font-semibold mb-4">Contact (Optional)</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="phone">Phone</Label>
                  <Input id="phone" value={form.phone} onChange={(e) => update('phone', e.target.value)} />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" value={form.email} onChange={(e) => update('email', e.target.value)} />
                </div>
              </div>
            </section>

            <section className="rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6">
              <h2 className="text-lg font-semibold mb-4">Branch Status</h2>
              <div className="space-y-2">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="radio"
                    name="status"
                    checked={form.status === 'active'}
                    onChange={() => update('status', 'active')}
                    className="h-4 w-4"
                  />
                  <span>
                    <span className="block font-medium text-gray-900 dark:text-white">Active</span>
                    <span className="block text-xs text-gray-500 dark:text-gray-400">
                      Branch is operational and visible to users
                    </span>
                  </span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="radio"
                    name="status"
                    checked={form.status === 'inactive'}
                    onChange={() => update('status', 'inactive')}
                    className="h-4 w-4"
                  />
                  <span>
                    <span className="block font-medium text-gray-900 dark:text-white">Inactive</span>
                    <span className="block text-xs text-gray-500 dark:text-gray-400">
                      Branch is hidden from active operations
                    </span>
                  </span>
                </label>
              </div>
            </section>

            {error && (
              <div className="flex items-start gap-2 p-3 rounded-md border border-red-200 bg-red-50 dark:bg-red-900/20 dark:border-red-800">
                <AlertCircle className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-red-700 dark:text-red-300">{error}</p>
              </div>
            )}

            {success && (
              <div className="flex items-start gap-2 p-3 rounded-md border border-green-200 bg-green-50 dark:bg-green-900/20 dark:border-green-800">
                <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-green-700 dark:text-green-300">{success}</p>
              </div>
            )}

            <div className="flex gap-3">
              <Button
                variant="ghost"
                onClick={() => router.push(`/tenant-admin/settings/branches/${id}`)}
                disabled={submitting}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button onClick={submit} disabled={submitting} className="flex-1 bg-blue-600 hover:bg-blue-700">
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
