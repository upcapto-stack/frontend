'use client'

export const dynamic = 'force-dynamic'

import { useCallback, useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ArrowLeft, Loader2, AlertCircle, CheckCircle } from 'lucide-react'

type StoreType = 'store' | 'office' | 'warehouse' | 'lab'
type StoreStatus = 'pending_approval' | 'active' | 'rejected' | 'suspended' | 'inactive'

interface StoreItem {
  _id: string
  name: string
  code: string
  type: StoreType
  status: StoreStatus
  address: { line1: string; line2?: string; city: string; state: string; pincode: string; country?: string }
  phone?: string
  email?: string
  google_maps_url?: string
  settings?: {
    pos_enabled?: boolean
    inventory_enabled?: boolean
    appointments_enabled?: boolean
  }
  rejection_reason?: string
}

interface FormState {
  name: string
  code: string
  type: StoreType
  addressLine1: string
  addressLine2: string
  city: string
  state: string
  pincode: string
  country: string
  phone: string
  email: string
  google_maps_url: string
  posEnabled: boolean
  inventoryEnabled: boolean
  appointmentsEnabled: boolean
}

function toForm(s: StoreItem): FormState {
  return {
    name: s.name,
    code: s.code,
    type: s.type,
    addressLine1: s.address.line1 ?? '',
    addressLine2: s.address.line2 ?? '',
    city: s.address.city ?? '',
    state: s.address.state ?? '',
    pincode: s.address.pincode ?? '',
    country: s.address.country ?? 'India',
    phone: s.phone ?? '',
    email: s.email ?? '',
    google_maps_url: s.google_maps_url ?? '',
    posEnabled: s.settings?.pos_enabled ?? true,
    inventoryEnabled: s.settings?.inventory_enabled ?? true,
    appointmentsEnabled: s.settings?.appointments_enabled ?? false,
  }
}

function validate(f: FormState): string | null {
  if (!f.name.trim()) return 'Store name is required'
  if (f.name.length > 100) return 'Store name must be 100 characters or less'
  if (!f.code.trim()) return 'Store code is required'
  if (f.code.length > 10) return 'Store code must be 10 characters or less'
  if (!/^[A-Za-z0-9-]+$/.test(f.code)) return 'Store code must be alphanumeric (hyphens allowed)'
  if (!f.addressLine1.trim()) return 'Address line 1 is required'
  if (!f.city.trim()) return 'City is required'
  if (!f.state.trim()) return 'State is required'
  if (!f.pincode.trim()) return 'Pincode is required'
  return null
}

export default function EditStorePage() {
  const router = useRouter()
  const params = useParams()
  const storeId = String(params?.id ?? '')

  const [store, setStore] = useState<StoreItem | null>(null)
  const [form, setForm] = useState<FormState | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [resubmitting, setResubmitting] = useState(false)
  const [success, setSuccess] = useState<string | null>(null)

  const fetchStore = useCallback(async () => {
    if (!storeId) return
    try {
      setLoading(true)
      setError(null)
      const res = await fetch(`/api/tenant/stores/${storeId}`, { credentials: 'include' })
      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw body?.error ?? body ?? { error: { message: `Request failed (${res.status})` } }
      }
      const payload = await res.json()
      const data = (payload?.data ?? payload) as StoreItem
      setStore(data)
      setForm(toForm(data))
    } catch (err: unknown) {
      const e = err as { error?: { message?: string } }
      setError(e?.error?.message ?? 'Failed to load store')
    } finally {
      setLoading(false)
    }
  }, [storeId])

  useEffect(() => { fetchStore() }, [fetchStore])

  const update = <K extends keyof FormState>(k: K, v: FormState[K]) => {
    setForm((f) => (f ? { ...f, [k]: v } : f))
  }

  const saveStore = async (): Promise<boolean> => {
    if (!form || !store) return false
    const validationError = validate(form)
    if (validationError) {
      setError(validationError)
      return false
    }
    setError(null)
    const body = {
      name: form.name,
      code: form.code,
      type: form.type,
      address: {
        line1: form.addressLine1,
        line2: form.addressLine2 || undefined,
        city: form.city,
        state: form.state,
        pincode: form.pincode,
        country: form.country,
      },
      phone: form.phone || undefined,
      email: form.email || undefined,
      google_maps_url: form.google_maps_url || undefined,
      settings: {
        pos_enabled: form.posEnabled,
        inventory_enabled: form.inventoryEnabled,
        appointments_enabled: form.appointmentsEnabled,
      },
    }
    const res = await fetch(`/api/tenant/stores/${store._id}`, {
      method: 'PUT',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
    if (!res.ok) {
      const errBody = await res.json().catch(() => ({}))
      throw errBody?.error ?? errBody ?? { error: { message: `Request failed (${res.status})` } }
    }
    return true
  }

  const handleSave = async () => {
    setSubmitting(true)
    try {
      const ok = await saveStore()
      if (ok && store) {
        setSuccess('Changes saved.')
        setTimeout(() => router.push(`/tenant-admin/stores/${store._id}`), 800)
      }
    } catch (err: unknown) {
      const e = err as { error?: { message?: string } }
      setError(e?.error?.message ?? 'Failed to save changes')
    } finally {
      setSubmitting(false)
    }
  }

  const handleSaveAndResubmit = async () => {
    if (!store) return
    setResubmitting(true)
    try {
      await saveStore()
      const res = await fetch(`/api/tenant/stores/${store._id}/resubmit`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
      })
      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}))
        throw errBody?.error ?? errBody ?? { error: { message: `Request failed (${res.status})` } }
      }
      setSuccess('Store resubmitted for approval.')
      setTimeout(() => router.push(`/tenant-admin/stores/${store._id}`), 1200)
    } catch (err: unknown) {
      const e = err as { error?: { message?: string } }
      setError(e?.error?.message ?? 'Failed to resubmit store')
    } finally {
      setResubmitting(false)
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

  if (!store || !form) {
    return (
      <AdminLayout>
        <div className="p-4 sm:p-6 lg:p-8 min-h-screen">
          <div className="max-w-2xl mx-auto rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-8 text-center">
            <AlertCircle className="h-10 w-10 text-orange-500 mx-auto mb-3" />
            <p className="font-semibold text-gray-900 dark:text-white mb-1">Store unavailable</p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{error ?? 'Not found'}</p>
            <Button variant="outline" size="sm" onClick={() => router.push('/tenant-admin/stores')}>
              Back to Stores
            </Button>
          </div>
        </div>
      </AdminLayout>
    )
  }

  const isEditable = store.status === 'pending_approval' || store.status === 'rejected'

  if (!isEditable) {
    return (
      <AdminLayout>
        <div className="p-4 sm:p-6 lg:p-8 min-h-screen">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => router.push(`/tenant-admin/stores/${store._id}`)}
            className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-4"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>
          <div className="max-w-2xl mx-auto rounded-lg border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-900/20 p-6">
            <p className="font-semibold text-amber-900 dark:text-amber-200 mb-2">Cannot edit</p>
            <p className="text-sm text-amber-700 dark:text-amber-300">
              This store cannot be edited while {store.status}. Contact support if you need to make changes.
            </p>
            <div className="mt-4">
              <Button variant="outline" size="sm" onClick={() => router.push(`/tenant-admin/stores/${store._id}`)}>
                View Store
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
          onClick={() => router.push(`/tenant-admin/stores/${store._id}`)}
          className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-4"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>

        <div className="max-w-2xl mx-auto">
          <div className="mb-6">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">Edit Store</h1>
            <p className="text-gray-600 dark:text-gray-400">{store.name} ({store.code})</p>
          </div>

          {store.status === 'rejected' && store.rejection_reason && (
            <div className="mb-6 rounded-lg border border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/20 p-4">
              <p className="font-semibold text-red-900 dark:text-red-200 mb-1">Rejected — fix and resubmit</p>
              <p className="text-sm text-red-700 dark:text-red-300">{store.rejection_reason}</p>
            </div>
          )}

          <div className="space-y-6">
            <section className="rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6">
              <h2 className="text-lg font-semibold mb-4">Store Information</h2>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="name">Store Name *</Label>
                  <Input id="name" value={form.name} onChange={(e) => update('name', e.target.value)} maxLength={100} />
                </div>
                <div>
                  <Label htmlFor="code">Store Code *</Label>
                  <Input id="code" value={form.code} onChange={(e) => update('code', e.target.value.toUpperCase())} maxLength={10} />
                </div>
                <div>
                  <Label htmlFor="type">Store Type *</Label>
                  <select
                    id="type"
                    value={form.type}
                    onChange={(e) => update('type', e.target.value as StoreType)}
                    className="w-full px-3 py-2 border rounded-md bg-white dark:bg-slate-800 border-gray-300 dark:border-gray-700"
                  >
                    <option value="store">Store</option>
                    <option value="office">Office</option>
                    <option value="warehouse">Warehouse</option>
                    <option value="lab">Lab</option>
                  </select>
                </div>
              </div>
            </section>

            <section className="rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6">
              <h2 className="text-lg font-semibold mb-4">Contact &amp; Location</h2>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="line1">Address Line 1 *</Label>
                  <Input id="line1" value={form.addressLine1} onChange={(e) => update('addressLine1', e.target.value)} />
                </div>
                <div>
                  <Label htmlFor="line2">Address Line 2</Label>
                  <Input id="line2" value={form.addressLine2} onChange={(e) => update('addressLine2', e.target.value)} />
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
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="pincode">Pincode *</Label>
                    <Input id="pincode" value={form.pincode} onChange={(e) => update('pincode', e.target.value)} />
                  </div>
                  <div>
                    <Label htmlFor="country">Country *</Label>
                    <Input id="country" value={form.country} onChange={(e) => update('country', e.target.value)} />
                  </div>
                </div>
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
                <div>
                  <Label htmlFor="google_maps_url">
                    Google Maps Business URL
                    <span className="ml-1 text-xs text-gray-400 font-normal">(optional)</span>
                  </Label>
                  <Input
                    id="google_maps_url"
                    type="url"
                    placeholder="https://maps.google.com/maps?cid=..."
                    value={form.google_maps_url}
                    onChange={(e) => update('google_maps_url', e.target.value)}
                  />
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    Paste your Google My Business URL. We automatically extract the store coordinates for employee attendance geofencing.
                  </p>
                </div>
              </div>
            </section>

            <section className="rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6">
              <h2 className="text-lg font-semibold mb-4">Store Settings</h2>
              <div className="space-y-3">
                <label className="flex items-center justify-between gap-3 cursor-pointer">
                  <span className="block font-medium text-gray-900 dark:text-white">POS Enabled</span>
                  <input
                    type="checkbox"
                    checked={form.posEnabled}
                    onChange={(e) => update('posEnabled', e.target.checked)}
                    className="h-4 w-4"
                  />
                </label>
                <label className="flex items-center justify-between gap-3 cursor-pointer">
                  <span className="block font-medium text-gray-900 dark:text-white">Inventory Enabled</span>
                  <input
                    type="checkbox"
                    checked={form.inventoryEnabled}
                    onChange={(e) => update('inventoryEnabled', e.target.checked)}
                    className="h-4 w-4"
                  />
                </label>
                <label className="flex items-center justify-between gap-3 cursor-pointer">
                  <span className="block font-medium text-gray-900 dark:text-white">Appointments Enabled</span>
                  <input
                    type="checkbox"
                    checked={form.appointmentsEnabled}
                    onChange={(e) => update('appointmentsEnabled', e.target.checked)}
                    className="h-4 w-4"
                  />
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

            <div className="flex flex-col sm:flex-row gap-3">
              <Button onClick={handleSave} disabled={submitting || resubmitting} className="flex-1">
                {submitting ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : null}
                Save Changes
              </Button>
              {store.status === 'rejected' && (
                <Button
                  onClick={handleSaveAndResubmit}
                  disabled={submitting || resubmitting}
                  variant="default"
                  className="flex-1 bg-blue-600 hover:bg-blue-700"
                >
                  {resubmitting ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : null}
                  Save &amp; Resubmit
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}
