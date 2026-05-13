'use client'

export const dynamic = 'force-dynamic'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ArrowLeft, Store, Loader2, CheckCircle, AlertCircle } from 'lucide-react'

type StoreType = 'store' | 'office' | 'warehouse' | 'lab'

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

const INITIAL_FORM: FormState = {
  name: '',
  code: '',
  type: 'store',
  addressLine1: '',
  addressLine2: '',
  city: '',
  state: '',
  pincode: '',
  country: 'India',
  phone: '',
  email: '',
  google_maps_url: '',
  posEnabled: true,
  inventoryEnabled: true,
  appointmentsEnabled: false,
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

export default function NewStorePage() {
  const router = useRouter()
  const [form, setForm] = useState<FormState>(INITIAL_FORM)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const update = <K extends keyof FormState>(k: K, v: FormState[K]) => {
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
      const res = await fetch('/api/tenant/stores', {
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
      setError(e?.error?.message ?? 'Failed to create store')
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
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Store submitted for approval!</h2>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Your store will be reviewed by the platform admin. You will be notified once approved
                (typically 1–2 business days).
              </p>
              <Button onClick={() => router.push('/tenant-admin/stores')}>View My Stores</Button>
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
          onClick={() => router.push('/tenant-admin/stores')}
          className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-4"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>

        <div className="max-w-2xl mx-auto">
          <div className="mb-6 flex items-center gap-3">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
              <Store className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">Add New Store</h1>
              <p className="text-gray-600 dark:text-gray-400">Submit a new location for approval</p>
            </div>
          </div>

          <div className="space-y-6">
            <section className="rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6">
              <h2 className="text-lg font-semibold mb-4">Store Information</h2>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="name">Store Name *</Label>
                  <Input
                    id="name"
                    value={form.name}
                    onChange={(e) => update('name', e.target.value)}
                    maxLength={100}
                    placeholder="e.g. Anna Nagar Main Store"
                  />
                </div>
                <div>
                  <Label htmlFor="code">Store Code *</Label>
                  <Input
                    id="code"
                    value={form.code}
                    onChange={(e) => update('code', e.target.value.toUpperCase())}
                    maxLength={10}
                    placeholder="e.g. ANW01"
                  />
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    Short unique identifier (alphanumeric, hyphens allowed)
                  </p>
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
                  <span>
                    <span className="block font-medium text-gray-900 dark:text-white">POS Enabled</span>
                    <span className="block text-xs text-gray-500 dark:text-gray-400">Point of sale at this location</span>
                  </span>
                  <input
                    type="checkbox"
                    checked={form.posEnabled}
                    onChange={(e) => update('posEnabled', e.target.checked)}
                    className="h-4 w-4"
                  />
                </label>
                <label className="flex items-center justify-between gap-3 cursor-pointer">
                  <span>
                    <span className="block font-medium text-gray-900 dark:text-white">Inventory Enabled</span>
                    <span className="block text-xs text-gray-500 dark:text-gray-400">Track stock at this location</span>
                  </span>
                  <input
                    type="checkbox"
                    checked={form.inventoryEnabled}
                    onChange={(e) => update('inventoryEnabled', e.target.checked)}
                    className="h-4 w-4"
                  />
                </label>
                <label className="flex items-center justify-between gap-3 cursor-pointer">
                  <span>
                    <span className="block font-medium text-gray-900 dark:text-white">Appointments Enabled</span>
                    <span className="block text-xs text-gray-500 dark:text-gray-400">Customer bookings at this location</span>
                  </span>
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

            <Button onClick={submit} disabled={submitting} className="w-full" size="lg">
              {submitting ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : null}
              Submit for Approval
            </Button>

            <p className="text-sm text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-md p-3">
              Your store will be reviewed by the platform admin. You will be notified once approved
              (typically 1–2 business days).
            </p>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}
