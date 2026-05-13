'use client'

export const dynamic = 'force-dynamic'

import { useCallback, useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  ArrowLeft,
  Edit,
  MapPin,
  Phone,
  Mail,
  Clock,
  AlertTriangle,
  CheckCircle,
  XCircle,
  PauseCircle,
  Loader2,
  AlertCircle,
  RefreshCw,
  Building2,
  Settings,
} from 'lucide-react'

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
  manager_name?: string
  approved_at?: string
  rejection_reason?: string
  createdAt: string
  settings?: {
    pos_enabled?: boolean
    inventory_enabled?: boolean
    appointments_enabled?: boolean
  }
  opening_hours?: Record<string, { open: string; close: string }>
}

function typeLabel(t: StoreType): string {
  switch (t) {
    case 'store': return 'Store'
    case 'office': return 'Office'
    case 'warehouse': return 'Warehouse'
    case 'lab': return 'Lab'
  }
}

function statusBadge(s: StoreStatus): { label: string; classes: string; icon: typeof CheckCircle } {
  switch (s) {
    case 'active': return { label: 'Active', classes: 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400', icon: CheckCircle }
    case 'pending_approval': return { label: 'Pending Approval', classes: 'bg-amber-100 text-amber-800 dark:bg-amber-900/20 dark:text-amber-400', icon: Clock }
    case 'rejected': return { label: 'Rejected', classes: 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400', icon: XCircle }
    case 'suspended': return { label: 'Suspended', classes: 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400', icon: PauseCircle }
    case 'inactive': return { label: 'Inactive', classes: 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400', icon: PauseCircle }
  }
}

export default function StoreDetailPage() {
  const router = useRouter()
  const params = useParams()
  const storeId = String(params?.id ?? '')

  const [store, setStore] = useState<StoreItem | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [deactivating, setDeactivating] = useState(false)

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
    } catch (err: unknown) {
      const e = err as { error?: { message?: string } }
      setError(e?.error?.message ?? 'Failed to load store')
    } finally {
      setLoading(false)
    }
  }, [storeId])

  useEffect(() => { fetchStore() }, [fetchStore])

  const handleDeactivate = async () => {
    if (!store) return
    if (!confirm(`Deactivate "${store.name}"? You can re-activate later by contacting support.`)) return
    setDeactivating(true)
    try {
      const res = await fetch(`/api/tenant/stores/${store._id}`, {
        method: 'DELETE',
        credentials: 'include',
      })
      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw body?.error ?? body ?? { error: { message: `Request failed (${res.status})` } }
      }
      router.push('/tenant-admin/stores')
    } catch (err: unknown) {
      const e = err as { error?: { message?: string } }
      alert(e?.error?.message ?? 'Failed to deactivate store')
    } finally {
      setDeactivating(false)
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

  if (error || !store) {
    return (
      <AdminLayout>
        <div className="p-4 sm:p-6 lg:p-8 min-h-screen">
          <div className="max-w-2xl mx-auto rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-8 text-center">
            <AlertCircle className="h-10 w-10 text-orange-500 mx-auto mb-3" />
            <p className="font-semibold text-gray-900 dark:text-white mb-1">Store unavailable</p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{error ?? 'Not found'}</p>
            <div className="flex justify-center gap-2">
              <Button variant="outline" size="sm" onClick={() => router.push('/tenant-admin/stores')}>
                Back to Stores
              </Button>
              <Button variant="outline" size="sm" onClick={fetchStore}>
                <RefreshCw className="h-4 w-4 mr-2" />
                Retry
              </Button>
            </div>
          </div>
        </div>
      </AdminLayout>
    )
  }

  const sb = statusBadge(store.status)
  const StatusIcon = sb.icon
  const canEdit = store.status === 'pending_approval' || store.status === 'rejected'
  const canDeactivate = store.status === 'active'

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
          Back to Stores
        </Button>

        <div className="max-w-4xl mx-auto space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex-shrink-0">
                <Building2 className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div className="min-w-0">
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white truncate">{store.name}</h1>
                <div className="flex items-center gap-2 mt-1 flex-wrap">
                  <Badge variant="outline">{store.code}</Badge>
                  <Badge variant="outline">{typeLabel(store.type)}</Badge>
                  <Badge className={sb.classes}>
                    <StatusIcon className="h-3 w-3 mr-1" />
                    {sb.label}
                  </Badge>
                </div>
              </div>
            </div>
            {canEdit && (
              <Button onClick={() => router.push(`/tenant-admin/stores/${store._id}/edit`)}>
                <Edit className="h-4 w-4 mr-2" />
                Edit
              </Button>
            )}
          </div>

          {/* Status callouts */}
          {store.status === 'rejected' && (
            <div className="rounded-lg border border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/20 p-4">
              <div className="flex items-start gap-3">
                <XCircle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="font-semibold text-red-900 dark:text-red-200">Rejected</p>
                  {store.rejection_reason && (
                    <p className="text-sm text-red-700 dark:text-red-300 mt-1">{store.rejection_reason}</p>
                  )}
                </div>
                <Button onClick={() => router.push(`/tenant-admin/stores/${store._id}/edit`)} size="sm">
                  Fix &amp; Resubmit
                </Button>
              </div>
            </div>
          )}

          {store.status === 'pending_approval' && (
            <div className="rounded-lg border border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-900/20 p-4">
              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-blue-900 dark:text-blue-200">
                  Awaiting approval from platform admin.
                </p>
              </div>
            </div>
          )}

          {store.status === 'active' && store.approved_at && (
            <div className="rounded-lg border border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-900/20 p-4">
              <div className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-green-900 dark:text-green-200">
                  Active since {new Date(store.approved_at).toLocaleDateString()}
                </p>
              </div>
            </div>
          )}

          {/* Store details */}
          <div className="rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6">
            <h2 className="text-lg font-semibold mb-4">Store Details</h2>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-gray-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Address</p>
                  <p className="text-gray-900 dark:text-white">
                    {store.address.line1}
                    {store.address.line2 ? `, ${store.address.line2}` : ''}
                  </p>
                  <p className="text-gray-700 dark:text-gray-300">
                    {store.address.city}, {store.address.state} {store.address.pincode}
                  </p>
                  {store.address.country && (
                    <p className="text-sm text-gray-500 dark:text-gray-400">{store.address.country}</p>
                  )}
                </div>
              </div>
              {store.phone && (
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-gray-400 flex-shrink-0" />
                  <span className="text-gray-900 dark:text-white">{store.phone}</span>
                </div>
              )}
              {store.email && (
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-gray-400 flex-shrink-0" />
                  <span className="text-gray-900 dark:text-white">{store.email}</span>
                </div>
              )}
              {store.google_maps_url && (
                <a
                  href={store.google_maps_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-blue-600 dark:text-blue-400 hover:underline mt-1"
                >
                  <MapPin className="h-4 w-4" />
                  View on Google Maps
                </a>
              )}
            </div>
          </div>

          {/* Settings */}
          {store.settings && (
            <div className="rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6">
              <h2 className="text-lg font-semibold mb-4 flex items-center">
                <Settings className="h-5 w-5 mr-2 text-gray-500" />
                Settings
              </h2>
              <div className="space-y-2">
                <SettingRow label="POS Enabled" value={!!store.settings.pos_enabled} />
                <SettingRow label="Inventory Enabled" value={!!store.settings.inventory_enabled} />
                <SettingRow label="Appointments Enabled" value={!!store.settings.appointments_enabled} />
              </div>
            </div>
          )}

          {/* Opening hours */}
          {store.opening_hours && Object.keys(store.opening_hours).length > 0 && (
            <div className="rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6">
              <h2 className="text-lg font-semibold mb-4 flex items-center">
                <Clock className="h-5 w-5 mr-2 text-gray-500" />
                Opening Hours
              </h2>
              <div className="space-y-2">
                {Object.entries(store.opening_hours).map(([day, hours]) => (
                  <div key={day} className="flex items-center justify-between text-sm">
                    <span className="capitalize text-gray-700 dark:text-gray-300">{day}</span>
                    <span className="text-gray-900 dark:text-white">{hours.open} – {hours.close}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Danger zone */}
          {canDeactivate && (
            <div className="rounded-lg border border-red-200 dark:border-red-800 bg-red-50/40 dark:bg-red-900/10 p-6">
              <h2 className="text-lg font-semibold text-red-900 dark:text-red-200 mb-3 flex items-center">
                <AlertTriangle className="h-5 w-5 mr-2" />
                Danger Zone
              </h2>
              <p className="text-sm text-red-700 dark:text-red-300 mb-4">
                Deactivating this store will stop billing and disable operations at this location.
              </p>
              <Button
                variant="outline"
                onClick={handleDeactivate}
                disabled={deactivating}
                className="text-red-600 border-red-300 hover:bg-red-50 dark:hover:bg-red-900/20"
              >
                {deactivating ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : null}
                Deactivate Store
              </Button>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  )
}

function SettingRow({ label, value }: { label: string; value: boolean }) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="text-gray-700 dark:text-gray-300">{label}</span>
      <span className={value ? 'text-green-600 font-medium' : 'text-gray-500'}>
        {value ? 'Enabled' : 'Disabled'}
      </span>
    </div>
  )
}
