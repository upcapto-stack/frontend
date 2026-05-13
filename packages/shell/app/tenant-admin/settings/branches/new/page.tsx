'use client'

export const dynamic = 'force-dynamic'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  ArrowLeft,
  Building2,
  Loader2,
  CheckCircle,
  AlertCircle,
} from 'lucide-react'

interface BranchFormData {
  name: string
  address: string
  city: string
  state: string
  country: string
  phone: string
  email: string
}

const INITIAL_FORM: BranchFormData = {
  name: '',
  address: '',
  city: '',
  state: '',
  country: 'India',
  phone: '',
  email: '',
}

function validate(f: BranchFormData): string | null {
  if (!f.name.trim()) return 'Branch name is required'
  if (!f.address.trim()) return 'Address is required'
  if (!f.city.trim()) return 'City is required'
  if (!f.state.trim()) return 'State is required'
  if (!f.country.trim()) return 'Country is required'
  return null
}

export default function NewBranchPage() {
  const router = useRouter()
  const [form, setForm] = useState<BranchFormData>(INITIAL_FORM)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const update = <K extends keyof BranchFormData>(k: K, v: BranchFormData[K]) => {
    setForm((f) => ({ ...f, [k]: v }))
  }

  const submit = async () => {
    const validationError = validate(form)
    if (validationError) {
      setError(validationError)
      return
    }
    setSubmitting(true)
    setError(null)
    try {
      const body = {
        name: form.name,
        address: form.address,
        city: form.city,
        state: form.state,
        country: form.country,
        phone: form.phone || undefined,
        email: form.email || undefined,
      }
      const res = await fetch('/api/tenant/branches', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}))
        throw errBody?.error ?? errBody ?? { error: { message: `Request failed (${res.status})` } }
      }
      setSuccess(true)
    } catch (err: unknown) {
      const e = err as { error?: { message?: string } }
      setError(e?.error?.message ?? 'Failed to create branch')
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
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Branch added successfully!</h2>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Your branch is now active and ready to use.
              </p>
              <Button onClick={() => router.push('/tenant-admin/settings/branches')}>View All Branches</Button>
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
          onClick={() => router.push('/tenant-admin/settings/branches')}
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
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">Add New Branch</h1>
              <p className="text-gray-600 dark:text-gray-400">Add a new branch location to your organization</p>
            </div>
          </div>

          <div className="space-y-6">
            <section className="rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6">
              <h2 className="text-lg font-semibold mb-4">Branch Information</h2>
              <div>
                <Label htmlFor="name">Branch Name *</Label>
                <Input
                  id="name"
                  value={form.name}
                  onChange={(e) => update('name', e.target.value)}
                  placeholder="e.g. Mumbai HQ"
                />
              </div>
            </section>

            <section className="rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6">
              <h2 className="text-lg font-semibold mb-4">Location</h2>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="address">Address *</Label>
                  <Input
                    id="address"
                    value={form.address}
                    onChange={(e) => update('address', e.target.value)}
                    placeholder="Full street address"
                  />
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

            {error && (
              <div className="flex items-start gap-2 p-3 rounded-md border border-red-200 bg-red-50 dark:bg-red-900/20 dark:border-red-800">
                <AlertCircle className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-red-700 dark:text-red-300">{error}</p>
              </div>
            )}

            <div className="flex gap-3">
              <Button
                variant="ghost"
                onClick={() => router.push('/tenant-admin/settings/branches')}
                disabled={submitting}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button onClick={submit} disabled={submitting} className="flex-1 bg-blue-600 hover:bg-blue-700">
                {submitting ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : null}
                Add Branch
              </Button>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}
