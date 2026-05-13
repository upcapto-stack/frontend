'use client'

export const dynamic = 'force-dynamic'

import { useCallback, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Plus,
  Store,
  MapPin,
  Phone,
  Eye,
  Edit,
  Loader2,
  AlertCircle,
  RefreshCw,
  Building2,
  ArrowLeft,
  CheckCircle,
  Clock,
  XCircle,
  PauseCircle,
} from 'lucide-react'
import { useHomePath } from '@/hooks/useHomePath'

type StoreType = 'store' | 'office' | 'warehouse' | 'lab'
type StoreStatus = 'pending_approval' | 'active' | 'rejected' | 'suspended' | 'inactive'

interface StoreItem {
  _id: string
  name: string
  code: string
  type: StoreType
  status: StoreStatus
  address: { line1: string; city: string; state: string; pincode: string }
  phone?: string
  manager_name?: string
  billing_active: boolean
  approved_at?: string
  rejection_reason?: string
  createdAt: string
}

interface StoresResponse {
  data: StoreItem[]
  total: number
  active_count: number
  pending_count: number
  max_allowed: number
}

interface CountResponse {
  active_store_count: number
  pending_count: number
  max_allowed: number
}

type FilterTab = 'all' | 'active' | 'pending_approval' | 'rejected'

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
    case 'active':
      return { label: 'Active', classes: 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400', icon: CheckCircle }
    case 'pending_approval':
      return { label: 'Pending Approval', classes: 'bg-amber-100 text-amber-800 dark:bg-amber-900/20 dark:text-amber-400', icon: Clock }
    case 'rejected':
      return { label: 'Rejected', classes: 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400', icon: XCircle }
    case 'suspended':
      return { label: 'Suspended', classes: 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400', icon: PauseCircle }
    case 'inactive':
      return { label: 'Inactive', classes: 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400', icon: PauseCircle }
  }
}

export default function StoresPage() {
  const router = useRouter()
  const homePath = useHomePath()
  const [items, setItems] = useState<StoreItem[]>([])
  const [count, setCount] = useState<CountResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [filter, setFilter] = useState<FilterTab>('all')

  const handleBack = () => {
    if (homePath.startsWith('http')) {
      window.location.href = homePath
    } else {
      router.push(homePath)
    }
  }

  const fetchStores = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const [storesRes, countRes] = await Promise.all([
        fetch('/api/tenant/stores', { credentials: 'include' }),
        fetch('/api/tenant/stores/count', { credentials: 'include' }),
      ])
      if (!storesRes.ok) {
        const body = await storesRes.json().catch(() => ({}))
        throw body?.error ?? body ?? { error: { message: `Request failed (${storesRes.status})` } }
      }
      const storesPayload = (await storesRes.json()) as { data?: unknown }
      const raw = storesPayload.data
      let list: StoreItem[] = []
      if (Array.isArray(raw)) {
        list = raw as StoreItem[]
      } else if (raw && typeof raw === 'object' && 'data' in raw && Array.isArray((raw as { data: unknown }).data)) {
        list = (raw as { data: StoreItem[] }).data
      }
      setItems(list)
      if (countRes.ok) {
        const countPayload = (await countRes.json()) as { data?: CountResponse } & CountResponse
        setCount(countPayload.data ?? (countPayload as CountResponse))
      }
    } catch (err: unknown) {
      const e = err as { error?: { message?: string } }
      setError(e?.error?.message ?? 'Failed to load stores')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchStores() }, [fetchStores])

  const filtered = filter === 'all' ? items : items.filter((s) => s.status === filter)

  const activeCount = count?.active_store_count ?? items.filter((s) => s.status === 'active').length
  const pendingCount = count?.pending_count ?? items.filter((s) => s.status === 'pending_approval').length
  const maxAllowed = count?.max_allowed ?? 1
  const atLimit = activeCount + pendingCount >= maxAllowed

  return (
    <AdminLayout>
      <div className="p-4 sm:p-6 lg:p-8 min-h-screen">
        <Button
          variant="ghost"
          size="sm"
          onClick={handleBack}
          className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-4"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>

        <div className="mb-6 flex items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">Store Management</h1>
            <p className="text-gray-600 dark:text-gray-400">Manage your store locations</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={fetchStores} disabled={loading}>
              <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
            <Button
              onClick={() => router.push('/tenant-admin/stores/new')}
              disabled={atLimit}
              title={atLimit ? `Store limit reached (${activeCount + pendingCount}/${maxAllowed})` : 'Add a new store'}
            >
              <Plus className="h-4 w-4 mr-2" />
              Add New Store
            </Button>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          <div className="rounded-lg border border-gray-200 dark:border-gray-700 p-4 bg-white dark:bg-gray-800">
            <p className="text-xs text-gray-500 dark:text-gray-400">Total Stores</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{items.length}</p>
          </div>
          <div className="rounded-lg border border-gray-200 dark:border-gray-700 p-4 bg-white dark:bg-gray-800">
            <p className="text-xs text-gray-500 dark:text-gray-400">Active</p>
            <p className="text-2xl font-bold text-green-600">{activeCount}</p>
          </div>
          <div className="rounded-lg border border-gray-200 dark:border-gray-700 p-4 bg-white dark:bg-gray-800">
            <p className="text-xs text-gray-500 dark:text-gray-400">Pending</p>
            <p className="text-2xl font-bold text-amber-600">{pendingCount}</p>
          </div>
          <div className="rounded-lg border border-gray-200 dark:border-gray-700 p-4 bg-white dark:bg-gray-800">
            <p className="text-xs text-gray-500 dark:text-gray-400">Store Limit</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{activeCount + pendingCount} of {maxAllowed}</p>
          </div>
        </div>

        {atLimit && (
          <div className="mb-4 rounded-md border border-amber-200 bg-amber-50 dark:bg-amber-900/20 dark:border-amber-800 p-3 text-sm text-amber-800 dark:text-amber-300">
            You have reached your store limit ({activeCount + pendingCount}/{maxAllowed}). Contact support to increase.
          </div>
        )}

        {/* Filter tabs */}
        <div className="mb-4 flex items-center gap-2 border-b border-gray-200 dark:border-gray-700">
          {([
            { id: 'all', label: 'All' },
            { id: 'active', label: 'Active' },
            { id: 'pending_approval', label: 'Pending' },
            { id: 'rejected', label: 'Rejected' },
          ] as { id: FilterTab; label: string }[]).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setFilter(t.id)}
              className={`px-3 py-2 text-sm font-medium border-b-2 transition-colors ${
                filter === t.id
                  ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                  : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-16">
            <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center py-16 text-center bg-white dark:bg-gray-800 rounded-lg shadow">
            <AlertCircle className="h-10 w-10 text-orange-500 mb-3" />
            <p className="font-semibold text-gray-900 dark:text-white mb-1">Failed to load stores</p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{error}</p>
            <Button variant="outline" size="sm" onClick={fetchStores}>
              <RefreshCw className="h-4 w-4 mr-2" />
              Retry
            </Button>
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center bg-white dark:bg-gray-800 rounded-lg shadow">
            <Store className="h-12 w-12 text-gray-400 mb-3" />
            <p className="font-semibold text-gray-900 dark:text-white mb-1">
              {items.length === 0 ? 'No stores yet' : 'No matches'}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              {items.length === 0 ? 'Create your first store to get started.' : 'Try a different filter.'}
            </p>
            {items.length === 0 && (
              <Button onClick={() => router.push('/tenant-admin/stores/new')} disabled={atLimit}>
                <Plus className="h-4 w-4 mr-2" />
                Create your first store
              </Button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filtered.map((s) => {
              const sb = statusBadge(s.status)
              const StatusIcon = sb.icon
              const canEdit = s.status === 'pending_approval' || s.status === 'rejected'
              return (
                <div
                  key={s._id}
                  className="rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-start gap-3 min-w-0">
                      <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex-shrink-0">
                        <Building2 className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-semibold text-gray-900 dark:text-white truncate">{s.name}</h3>
                        <div className="flex items-center gap-2 mt-1 flex-wrap">
                          <Badge variant="outline" className="text-xs">{s.code}</Badge>
                          <Badge variant="outline" className="text-xs">{typeLabel(s.type)}</Badge>
                        </div>
                      </div>
                    </div>
                    <Badge className={`${sb.classes} flex-shrink-0`}>
                      <StatusIcon className="h-3 w-3 mr-1" />
                      {sb.label}
                    </Badge>
                  </div>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-start text-sm text-gray-600 dark:text-gray-400">
                      <MapPin className="h-4 w-4 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="truncate">
                        {s.address.line1}, {s.address.city}, {s.address.state} {s.address.pincode}
                      </span>
                    </div>
                    {s.phone && (
                      <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                        <Phone className="h-4 w-4 mr-2 flex-shrink-0" />
                        <span>{s.phone}</span>
                      </div>
                    )}
                    {s.manager_name && (
                      <p className="text-sm text-gray-600 dark:text-gray-400">Manager: {s.manager_name}</p>
                    )}
                    {s.status === 'rejected' && s.rejection_reason && (
                      <p className="text-xs text-red-600 dark:text-red-400">Reason: {s.rejection_reason}</p>
                    )}
                  </div>

                  <div className="flex items-center gap-2 pt-3 border-t border-gray-200 dark:border-gray-700">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => router.push(`/tenant-admin/stores/${s._id}`)}
                      className="flex-1"
                    >
                      <Eye className="h-4 w-4 mr-2" />
                      View
                    </Button>
                    {canEdit && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => router.push(`/tenant-admin/stores/${s._id}/edit`)}
                        className="flex-1"
                      >
                        <Edit className="h-4 w-4 mr-2" />
                        Edit
                      </Button>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </AdminLayout>
  )
}
