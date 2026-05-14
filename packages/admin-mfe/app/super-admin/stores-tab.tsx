'use client'

import { useCallback, useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Building2,
  Store,
  ChevronRight,
  ArrowLeft,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Loader2,
  RefreshCw,
  MapPin,
} from 'lucide-react'

interface StoreRow {
  _id: string
  name: string
  code: string
  status: string
  storeType?: string
  store_type?: string
  address?: { city?: string; state?: string }
  tenantId: string
}

interface TenantGroup {
  tenantId: string
  tenantName: string
  total: number
  stores: StoreRow[]
}

type StoreAction = 'activate' | 'deactivate' | 'approve' | 'reject'

function statusVariant(status: string): { bg: string; text: string; label: string } {
  switch (String(status).toLowerCase()) {
    case 'active':
      return { bg: 'bg-green-100 dark:bg-green-900/20', text: 'text-green-700 dark:text-green-300', label: 'Active' }
    case 'pending_approval':
      return { bg: 'bg-amber-100 dark:bg-amber-900/20', text: 'text-amber-700 dark:text-amber-300', label: 'Pending' }
    case 'inactive':
      return { bg: 'bg-gray-100 dark:bg-gray-700', text: 'text-gray-700 dark:text-gray-300', label: 'Inactive' }
    case 'rejected':
      return { bg: 'bg-red-100 dark:bg-red-900/20', text: 'text-red-700 dark:text-red-300', label: 'Rejected' }
    default:
      return { bg: 'bg-gray-100 dark:bg-gray-700', text: 'text-gray-700 dark:text-gray-300', label: status || 'Unknown' }
  }
}

function countByStatus(stores: StoreRow[], status: string): number {
  return stores.filter(s => String(s?.status ?? '').toLowerCase() === status).length
}

export default function StoresTab() {
  const [view, setView] = useState<'tenants' | 'stores'>('tenants')
  const [selectedTenant, setSelectedTenant] = useState<TenantGroup | null>(null)
  const [tenants, setTenants] = useState<TenantGroup[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [busyId, setBusyId] = useState<string | null>(null)

  const fetchTenants = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const res = await fetch('/api/stores', { credentials: 'include' })
      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw new Error(body?.error?.message ?? body?.error ?? `Request failed (${res.status})`)
      }
      const data = await res.json()
      setTenants(Array.isArray(data?.tenants) ? data.tenants : [])
    } catch (err: unknown) {
      const e = err as Error
      setError(e?.message ?? 'Failed to load stores')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchTenants() }, [fetchTenants])

  const handleAction = async (store: StoreRow, action: StoreAction) => {
    setBusyId(store._id)
    try {
      const res = await fetch(`/api/store-approvals/${store._id}/${action}`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
      })
      if (!res.ok) return
      const nextStatus =
        action === 'activate' || action === 'approve'
          ? 'active'
          : action === 'deactivate'
            ? 'inactive'
            : 'rejected'
      // Update both the selected tenant and the top-level tenants list
      setSelectedTenant(prev => prev
        ? { ...prev, stores: prev.stores.map(s => s._id === store._id ? { ...s, status: nextStatus } : s) }
        : prev
      )
      setTenants(prev => prev.map(t =>
        t.tenantId === store.tenantId
          ? { ...t, stores: t.stores.map(s => s._id === store._id ? { ...s, status: nextStatus } : s) }
          : t
      ))
    } finally {
      setBusyId(null)
    }
  }

  if (loading) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center py-16">
          <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
        </CardContent>
      </Card>
    )
  }

  if (error) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-16 text-center">
          <AlertTriangle className="h-10 w-10 text-orange-500 mb-3" />
          <p className="font-semibold text-gray-900 dark:text-white mb-1">Failed to load stores</p>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{error}</p>
          <Button variant="outline" size="sm" onClick={fetchTenants}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Retry
          </Button>
        </CardContent>
      </Card>
    )
  }

  // ─── Tenant List ────────────────────────────────────────────
  if (view === 'tenants') {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Stores by Tenant</h2>
          <Button variant="outline" size="sm" onClick={fetchTenants}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
        </div>

        {tenants.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-16 text-center">
              <Building2 className="h-12 w-12 text-gray-400 mb-3" />
              <p className="font-semibold text-gray-900 dark:text-white mb-1">No tenants with stores</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Nothing to manage here yet.</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {tenants.map((t) => {
              const stores = t?.stores ?? []
              const active = countByStatus(stores, 'active')
              const pending = countByStatus(stores, 'pending_approval')
              const inactive = countByStatus(stores, 'inactive')
              return (
                <Card key={t.tenantId} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                        <Building2 className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div className="min-w-0">
                        <CardTitle className="truncate">{t.tenantName}</CardTitle>
                        <CardDescription>{t.total ?? stores.length} stores total</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2 mb-4">
                      <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300">
                        {active} active
                      </Badge>
                      <Badge className="bg-amber-100 text-amber-800 dark:bg-amber-900/20 dark:text-amber-300">
                        {pending} pending
                      </Badge>
                      <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300">
                        {inactive} inactive
                      </Badge>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      className="w-full"
                      onClick={() => { setSelectedTenant(t); setView('stores') }}
                    >
                      View Stores
                      <ChevronRight className="h-4 w-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        )}
      </div>
    )
  }

  // ─── Store List for Selected Tenant ─────────────────────────
  const tenant = selectedTenant
  if (!tenant) {
    // Defensive: should never happen because view='stores' is set together with tenant
    return null
  }
  const stores = tenant.stores ?? []

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <Button variant="ghost" size="sm" onClick={() => { setView('tenants'); setSelectedTenant(null) }}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div className="min-w-0">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white truncate">
              {tenant.tenantName}
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">{stores.length} stores</p>
          </div>
        </div>
        <Button variant="outline" size="sm" onClick={fetchTenants}>
          <RefreshCw className="h-4 w-4 mr-2" />
          Refresh
        </Button>
      </div>

      {stores.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <Store className="h-12 w-12 text-gray-400 mb-3" />
            <p className="font-semibold text-gray-900 dark:text-white mb-1">No stores</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">This tenant has no stores yet.</p>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 dark:bg-gray-800/50 border-b border-gray-200 dark:border-gray-700">
                  <tr>
                    <th className="text-left px-4 py-3 font-medium text-gray-700 dark:text-gray-300">Store Name</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-700 dark:text-gray-300">Code</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-700 dark:text-gray-300">Type</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-700 dark:text-gray-300">City</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-700 dark:text-gray-300">Status</th>
                    <th className="text-right px-4 py-3 font-medium text-gray-700 dark:text-gray-300">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {stores.map((s) => {
                    const sv = statusVariant(s?.status ?? '')
                    const status = String(s?.status ?? '').toLowerCase()
                    const isBusy = busyId === s._id
                    return (
                      <tr key={s._id} className="border-b border-gray-100 dark:border-gray-800 last:border-0">
                        <td className="px-4 py-3 font-medium text-gray-900 dark:text-white">{s.name}</td>
                        <td className="px-4 py-3 text-gray-600 dark:text-gray-400">{s.code ?? '—'}</td>
                        <td className="px-4 py-3 text-gray-600 dark:text-gray-400 capitalize">
                          {s.storeType ?? s.store_type ?? '—'}
                        </td>
                        <td className="px-4 py-3 text-gray-600 dark:text-gray-400">
                          {s?.address?.city ?? '—'}
                        </td>
                        <td className="px-4 py-3">
                          <Badge className={`${sv.bg} ${sv.text}`}>{sv.label}</Badge>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <div className="flex justify-end gap-2">
                            {status === 'active' && (
                              <Button
                                size="sm"
                                variant="outline"
                                disabled={isBusy}
                                onClick={() => handleAction(s, 'deactivate')}
                                className="text-red-600 border-red-300 hover:bg-red-50 dark:hover:bg-red-900/20"
                              >
                                {isBusy ? <Loader2 className="h-3 w-3 animate-spin" /> : 'Deactivate'}
                              </Button>
                            )}
                            {status === 'inactive' && (
                              <Button
                                size="sm"
                                disabled={isBusy}
                                onClick={() => handleAction(s, 'activate')}
                                className="bg-green-600 hover:bg-green-700"
                              >
                                {isBusy ? <Loader2 className="h-3 w-3 animate-spin" /> : 'Activate'}
                              </Button>
                            )}
                            {status === 'pending_approval' && (
                              <>
                                <Button
                                  size="sm"
                                  disabled={isBusy}
                                  onClick={() => handleAction(s, 'approve')}
                                  className="bg-green-600 hover:bg-green-700"
                                >
                                  {isBusy ? <Loader2 className="h-3 w-3 animate-spin" /> : <CheckCircle className="h-3 w-3" />}
                                  <span className="ml-1">Approve</span>
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  disabled={isBusy}
                                  onClick={() => handleAction(s, 'reject')}
                                  className="text-red-600 border-red-300 hover:bg-red-50 dark:hover:bg-red-900/20"
                                >
                                  <XCircle className="h-3 w-3" />
                                  <span className="ml-1">Reject</span>
                                </Button>
                              </>
                            )}
                            {status === 'rejected' && (
                              <span className="text-xs text-gray-400">—</span>
                            )}
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
