'use client'

import { useCallback, useEffect, useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Store,
  CheckCircle,
  XCircle,
  Loader2,
  RefreshCw,
  AlertTriangle,
} from 'lucide-react'

interface StoreRow {
  _id: string
  name: string
  code?: string
  status?: string
  storeType?: string
  store_type?: string
  address?: { city?: string; state?: string }
  tenantId?: string
  tenantName?: string
  createdAt?: string
}

const REFRESH_INTERVAL_MS = 30_000

function timeAgo(dateStr: string | undefined): string {
  if (!dateStr) return '—'
  const t = new Date(dateStr).getTime()
  if (!Number.isFinite(t)) return '—'
  const diff = Date.now() - t
  const mins = Math.floor(diff / 60_000)
  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins}m ago`
  const hours = Math.floor(mins / 60)
  if (hours < 24) return `${hours}h ago`
  return `${Math.floor(hours / 24)}d ago`
}

export default function StoreApprovalsTab() {
  const [stores, setStores] = useState<StoreRow[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [busyId, setBusyId] = useState<string | null>(null)
  const [lastRefresh, setLastRefresh] = useState<Date>(new Date())

  const fetchApprovals = useCallback(async (silent = false) => {
    try {
      if (!silent) setLoading(true)
      setError(null)
      const res = await fetch('/api/store-approvals', { credentials: 'include' })
      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw new Error(body?.error?.message ?? body?.error ?? `Request failed (${res.status})`)
      }
      const data = await res.json()
      setStores(Array.isArray(data?.stores) ? data.stores : [])
      setLastRefresh(new Date())
    } catch (err: unknown) {
      const e = err as Error
      setError(e?.message ?? 'Failed to load store approvals')
    } finally {
      if (!silent) setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchApprovals()
    const id = setInterval(() => { fetchApprovals(true) }, REFRESH_INTERVAL_MS)
    return () => clearInterval(id)
  }, [fetchApprovals])

  const handleApprove = async (store: StoreRow) => {
    setBusyId(store._id)
    try {
      const res = await fetch(`/api/store-approvals/${store._id}/approve`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
      })
      if (res.ok) {
        setStores(prev => prev.filter(s => s._id !== store._id))
      }
    } finally {
      setBusyId(null)
    }
  }

  const handleReject = async (store: StoreRow) => {
    setBusyId(store._id)
    try {
      const res = await fetch(`/api/store-approvals/${store._id}/reject`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
      })
      if (res.ok) {
        setStores(prev => prev.filter(s => s._id !== store._id))
      }
    } finally {
      setBusyId(null)
    }
  }

  const pendingCount = stores.length

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Store Approval Queue</h2>
          <Badge className="bg-amber-100 text-amber-800 dark:bg-amber-900/20 dark:text-amber-300">
            {pendingCount} pending
          </Badge>
        </div>
        <div className="flex items-center gap-3 flex-shrink-0">
          <span className="text-xs text-gray-500 dark:text-gray-400 hidden sm:inline">
            Auto-refresh · last update {timeAgo(lastRefresh.toISOString())}
          </span>
          <Button variant="outline" size="sm" onClick={() => fetchApprovals()} disabled={loading}>
            <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </div>
      </div>

      {loading && stores.length === 0 ? (
        <Card>
          <CardContent className="flex items-center justify-center py-16">
            <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
          </CardContent>
        </Card>
      ) : error ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <AlertTriangle className="h-10 w-10 text-orange-500 mb-3" />
            <p className="font-semibold text-gray-900 dark:text-white mb-1">Failed to load approvals</p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{error}</p>
            <Button variant="outline" size="sm" onClick={() => fetchApprovals()}>
              <RefreshCw className="h-4 w-4 mr-2" />
              Retry
            </Button>
          </CardContent>
        </Card>
      ) : pendingCount === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <CheckCircle className="h-12 w-12 text-green-500 mb-3" />
            <p className="font-semibold text-gray-900 dark:text-white mb-1">No pending store approvals</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">All caught up.</p>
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
                    <th className="text-left px-4 py-3 font-medium text-gray-700 dark:text-gray-300">Tenant</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-700 dark:text-gray-300">Type</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-700 dark:text-gray-300">City</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-700 dark:text-gray-300">Requested</th>
                    <th className="text-right px-4 py-3 font-medium text-gray-700 dark:text-gray-300">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {stores.map((s) => {
                    const isBusy = busyId === s._id
                    return (
                      <tr key={s._id} className="border-b border-gray-100 dark:border-gray-800 last:border-0">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <Store className="h-4 w-4 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                            <div className="min-w-0">
                              <p className="font-medium text-gray-900 dark:text-white truncate">{s.name}</p>
                              {s.code && (
                                <p className="text-xs text-gray-500 dark:text-gray-400">{s.code}</p>
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-gray-600 dark:text-gray-400 truncate">
                          {s.tenantName ?? s.tenantId ?? '—'}
                        </td>
                        <td className="px-4 py-3 text-gray-600 dark:text-gray-400 capitalize">
                          {s.storeType ?? s.store_type ?? 'optical'}
                        </td>
                        <td className="px-4 py-3 text-gray-600 dark:text-gray-400">
                          {s?.address?.city ?? '—'}
                        </td>
                        <td className="px-4 py-3 text-gray-600 dark:text-gray-400">
                          {timeAgo(s.createdAt)}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <div className="flex justify-end gap-2">
                            <Button
                              size="sm"
                              disabled={isBusy}
                              onClick={() => handleApprove(s)}
                              className="bg-green-600 hover:bg-green-700"
                            >
                              {isBusy ? <Loader2 className="h-3 w-3 animate-spin" /> : <CheckCircle className="h-3 w-3" />}
                              <span className="ml-1">Approve</span>
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              disabled={isBusy}
                              onClick={() => handleReject(s)}
                              className="text-red-600 border-red-300 hover:bg-red-50 dark:hover:bg-red-900/20"
                            >
                              <XCircle className="h-3 w-3" />
                              <span className="ml-1">Reject</span>
                            </Button>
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
