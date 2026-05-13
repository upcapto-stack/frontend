'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Store,
  Search,
  RefreshCw,
  Loader2,
  AlertTriangle,
  CheckCircle,
  Clock,
  XCircle,
  PauseCircle,
  Pause,
  Play,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'

type StoreType = 'store' | 'office' | 'warehouse' | 'lab'
type StoreStatus = 'pending_approval' | 'active' | 'rejected' | 'suspended' | 'inactive'

interface StoreRow {
  _id: string
  name: string
  code: string
  type: StoreType
  status: StoreStatus
  tenant?: { _id: string; name: string }
  address?: { city?: string; state?: string }
  createdAt: string
}

interface StatsResponse {
  total: number
  active: number
  pending: number
  rejected: number
  suspended: number
}

const PER_PAGE = 20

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
    case 'pending_approval': return { label: 'Pending', classes: 'bg-amber-100 text-amber-800 dark:bg-amber-900/20 dark:text-amber-400', icon: Clock }
    case 'rejected': return { label: 'Rejected', classes: 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400', icon: XCircle }
    case 'suspended': return { label: 'Suspended', classes: 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400', icon: PauseCircle }
    case 'inactive': return { label: 'Inactive', classes: 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400', icon: PauseCircle }
  }
}

export default function StoresTab() {
  const [items, setItems] = useState<StoreRow[]>([])
  const [stats, setStats] = useState<StatsResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<StoreStatus | 'all'>('all')
  const [typeFilter, setTypeFilter] = useState<StoreType | 'all'>('all')
  const [page, setPage] = useState(1)

  const [busyId, setBusyId] = useState<string | null>(null)

  const fetchAll = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const [storesRes, statsRes] = await Promise.all([
        fetch('/api/super-admin/stores', { credentials: 'include' }),
        fetch('/api/super-admin/stores/stats', { credentials: 'include' }),
      ])
      if (!storesRes.ok) {
        const body = await storesRes.json().catch(() => ({}))
        throw body?.error ?? body ?? { error: { message: `Request failed (${storesRes.status})` } }
      }
      const payload = (await storesRes.json()) as { data?: unknown }
      const raw = payload?.data
      let list: StoreRow[] = []
      if (Array.isArray(raw)) {
        list = raw as StoreRow[]
      } else if (raw && typeof raw === 'object' && 'data' in raw && Array.isArray((raw as { data: unknown }).data)) {
        list = (raw as { data: StoreRow[] }).data
      }
      setItems(list)

      if (statsRes.ok) {
        const sp = (await statsRes.json()) as { data?: StatsResponse } & StatsResponse
        setStats(sp.data ?? (sp as StatsResponse))
      }
    } catch (err: unknown) {
      const e = err as { error?: { message?: string } }
      setError(e?.error?.message ?? 'Failed to load stores')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchAll() }, [fetchAll])
  useEffect(() => { setPage(1) }, [search, statusFilter, typeFilter])

  const filtered = useMemo(() => {
    let out = items
    if (statusFilter !== 'all') out = out.filter((s) => s.status === statusFilter)
    if (typeFilter !== 'all') out = out.filter((s) => s.type === typeFilter)
    if (search.trim()) {
      const q = search.toLowerCase()
      out = out.filter((s) =>
        s.name.toLowerCase().includes(q) ||
        s.code.toLowerCase().includes(q) ||
        (s.tenant?.name ?? '').toLowerCase().includes(q),
      )
    }
    return out
  }, [items, search, statusFilter, typeFilter])

  const pageCount = Math.max(1, Math.ceil(filtered.length / PER_PAGE))
  const pageItems = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE)

  const handleAction = async (s: StoreRow, action: 'suspend' | 'reinstate') => {
    setBusyId(s._id)
    try {
      const res = await fetch(`/api/super-admin/store-approvals/${s._id}/${action}`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
      })
      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw body?.error ?? body ?? { error: { message: `Request failed (${res.status})` } }
      }
      await fetchAll()
    } catch (err: unknown) {
      const e = err as { error?: { message?: string } }
      alert(e?.error?.message ?? `Failed to ${action} store`)
    } finally {
      setBusyId(null)
    }
  }

  const statCards = [
    { label: 'Total', value: stats?.total ?? items.length, color: 'text-gray-600', bg: 'bg-gray-100 dark:bg-gray-900/20' },
    { label: 'Active', value: stats?.active ?? items.filter((s) => s.status === 'active').length, color: 'text-green-600', bg: 'bg-green-100 dark:bg-green-900/20' },
    { label: 'Pending', value: stats?.pending ?? items.filter((s) => s.status === 'pending_approval').length, color: 'text-amber-600', bg: 'bg-amber-100 dark:bg-amber-900/20' },
    { label: 'Rejected', value: stats?.rejected ?? items.filter((s) => s.status === 'rejected').length, color: 'text-red-600', bg: 'bg-red-100 dark:bg-red-900/20' },
    { label: 'Suspended', value: stats?.suspended ?? items.filter((s) => s.status === 'suspended').length, color: 'text-orange-600', bg: 'bg-orange-100 dark:bg-orange-900/20' },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">All Stores</h2>
        <Button variant="outline" size="sm" onClick={fetchAll} disabled={loading}>
          <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </Button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {statCards.map((c) => (
          <Card key={c.label}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">{c.label}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${c.color}`}>{c.value.toLocaleString('en-IN')}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col lg:flex-row gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search name, code, or tenant…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as StoreStatus | 'all')}
              className="border border-gray-300 dark:border-gray-600 rounded-md px-3 py-2 bg-white dark:bg-gray-700 text-sm"
            >
              <option value="all">All status</option>
              <option value="active">Active</option>
              <option value="pending_approval">Pending</option>
              <option value="rejected">Rejected</option>
              <option value="suspended">Suspended</option>
              <option value="inactive">Inactive</option>
            </select>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value as StoreType | 'all')}
              className="border border-gray-300 dark:border-gray-600 rounded-md px-3 py-2 bg-white dark:bg-gray-700 text-sm"
            >
              <option value="all">All types</option>
              <option value="store">Store</option>
              <option value="office">Office</option>
              <option value="warehouse">Warehouse</option>
              <option value="lab">Lab</option>
            </select>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Store className="h-5 w-5 mr-2 text-blue-500" />
            Stores
          </CardTitle>
          <CardDescription>
            {loading ? 'Loading…' : `Showing ${pageItems.length} of ${filtered.length}`}
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          {loading && items.length === 0 ? (
            <div className="flex items-center justify-center py-16">
              <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
            </div>
          ) : error ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <AlertTriangle className="h-10 w-10 text-orange-500 mb-3" />
              <p className="font-semibold text-gray-900 dark:text-white mb-1">Failed to load stores</p>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{error}</p>
              <Button variant="outline" size="sm" onClick={fetchAll}>
                <RefreshCw className="h-4 w-4 mr-2" />
                Retry
              </Button>
            </div>
          ) : filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <Store className="h-12 w-12 text-gray-400 mb-3" />
              <p className="font-semibold text-gray-900 dark:text-white mb-1">No stores</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {search || statusFilter !== 'all' || typeFilter !== 'all' ? 'Try adjusting filters.' : 'No stores in the platform yet.'}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 dark:bg-gray-700/50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Store</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Code</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Type</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Tenant</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Location</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Status</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Created</th>
                    <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  {pageItems.map((s) => {
                    const sb = statusBadge(s.status)
                    const StatusIcon = sb.icon
                    const isBusy = busyId === s._id
                    const canSuspend = s.status === 'active'
                    const canReinstate = s.status === 'suspended'
                    return (
                      <tr key={s._id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                        <td className="px-4 py-3 text-gray-900 dark:text-white font-medium">{s.name}</td>
                        <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{s.code}</td>
                        <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{typeLabel(s.type)}</td>
                        <td className="px-4 py-3 text-gray-700 dark:text-gray-300 truncate max-w-[180px]">{s.tenant?.name ?? '—'}</td>
                        <td className="px-4 py-3 text-gray-500 dark:text-gray-400">
                          {[s.address?.city, s.address?.state].filter(Boolean).join(', ') || '—'}
                        </td>
                        <td className="px-4 py-3">
                          <Badge className={sb.classes}>
                            <StatusIcon className="h-3 w-3 mr-1" />
                            {sb.label}
                          </Badge>
                        </td>
                        <td className="px-4 py-3 text-gray-500 dark:text-gray-400">
                          {new Date(s.createdAt).toLocaleDateString('en-IN')}
                        </td>
                        <td className="px-4 py-3 text-right">
                          {canSuspend && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleAction(s, 'suspend')}
                              disabled={isBusy}
                              className="text-amber-600 hover:text-amber-700"
                              title="Suspend"
                            >
                              {isBusy ? <Loader2 className="h-3 w-3 animate-spin" /> : <Pause className="h-3 w-3" />}
                            </Button>
                          )}
                          {canReinstate && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleAction(s, 'reinstate')}
                              disabled={isBusy}
                              className="text-green-600 hover:text-green-700"
                              title="Reinstate"
                            >
                              {isBusy ? <Loader2 className="h-3 w-3 animate-spin" /> : <Play className="h-3 w-3" />}
                            </Button>
                          )}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      {pageCount > 1 && (
        <Card>
          <CardContent className="p-4 flex items-center justify-between">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Page {page} of {pageCount} · {filtered.length} total
            </p>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page <= 1}
              >
                <ChevronLeft className="h-4 w-4 mr-1" />
                Previous
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
                disabled={page >= pageCount}
              >
                Next
                <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
