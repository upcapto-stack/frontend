'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Store,
  Building2,
  MapPin,
  Clock,
  CheckCircle,
  XCircle,
  Loader2,
  AlertTriangle,
  RefreshCw,
  Eye,
  Copy,
  Info,
} from 'lucide-react'

type StoreType = 'store' | 'office' | 'warehouse' | 'lab'

interface StoreCredentials {
  email: string
  temporary_password: string
  role: string
  store_name: string
  login_url: string
}

interface PendingStore {
  _id: string
  name: string
  code: string
  type: StoreType
  status: string
  tenant: { _id: string; name: string; active_store_count: number; max_stores_allowed: number }
  address: { city: string; state: string }
  phone?: string
  createdAt: string
  waiting_since_hours: number
}

interface ListResponse {
  data?: PendingStore[]
  items?: PendingStore[]
}

function typeLabel(t: StoreType): string {
  switch (t) {
    case 'store': return 'Store'
    case 'office': return 'Office'
    case 'warehouse': return 'Warehouse'
    case 'lab': return 'Lab'
  }
}

function waitingColor(h: number): string {
  if (h > 48) return 'text-red-600 dark:text-red-400'
  if (h > 24) return 'text-amber-600 dark:text-amber-400'
  return 'text-gray-600 dark:text-gray-400'
}

export default function StoreApprovalsTab() {
  const [items, setItems] = useState<PendingStore[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [busyId, setBusyId] = useState<string | null>(null)
  const [actionMsg, setActionMsg] = useState<{ kind: 'success' | 'error'; text: string } | null>(null)

  const [rejectingId, setRejectingId] = useState<string | null>(null)
  const [rejectReason, setRejectReason] = useState('')

  const [approvedCredentials, setApprovedCredentials] = useState<StoreCredentials | null>(null)
  const [showCredentialsModal, setShowCredentialsModal] = useState(false)
  const [copiedField, setCopiedField] = useState<string | null>(null)

  const copyToClipboard = async (text: string, field: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedField(field)
      setTimeout(() => setCopiedField(null), 2000)
    } catch {
      // fallback: do nothing
    }
  }

  const fetchApprovals = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const res = await fetch('/api/super-admin/store-approvals', { credentials: 'include' })
      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw body?.error ?? body ?? { error: { message: `Request failed (${res.status})` } }
      }
      const payload = (await res.json()) as { data?: ListResponse | PendingStore[] }
      const raw = payload?.data
      let list: PendingStore[] = []
      if (Array.isArray(raw)) {
        list = raw
      } else if (raw && typeof raw === 'object') {
        list = raw.data ?? raw.items ?? []
      }
      setItems(list)
    } catch (err: unknown) {
      const e = err as { error?: { message?: string } }
      setError(e?.error?.message ?? 'Failed to load approvals')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchApprovals() }, [fetchApprovals])

  const approve = async (s: PendingStore) => {
    if (!confirm(`Approve "${s.name}"? This will activate the store and increment ${s.tenant.name}'s billing count.`)) return
    setBusyId(s._id)
    setActionMsg(null)
    try {
      const res = await fetch(`/api/super-admin/store-approvals/${s._id}/approve`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
      })
      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw body?.error ?? body ?? { error: { message: `Request failed (${res.status})` } }
      }
      const data = (await res.json().catch(() => ({}))) as {
        credentials?: StoreCredentials
        store_credentials?: StoreCredentials
        data?: { credentials?: StoreCredentials; store_credentials?: StoreCredentials }
      }
      // Remove from pending list
      setItems((prev) => prev.filter((x) => x._id !== s._id))
      // Show credentials if backend returned them (check both top-level and envelope.data shapes)
      const creds =
        data?.credentials ??
        data?.store_credentials ??
        data?.data?.credentials ??
        data?.data?.store_credentials ??
        null
      if (creds) {
        setApprovedCredentials(creds)
        setShowCredentialsModal(true)
      } else {
        setActionMsg({ kind: 'success', text: `Store "${s.name}" approved.` })
      }
    } catch (err: unknown) {
      const e = err as { error?: { message?: string } }
      setActionMsg({ kind: 'error', text: e?.error?.message ?? 'Failed to approve store' })
    } finally {
      setBusyId(null)
    }
  }

  const reject = async (s: PendingStore) => {
    if (!rejectReason.trim()) {
      setActionMsg({ kind: 'error', text: 'Rejection reason is required.' })
      return
    }
    setBusyId(s._id)
    setActionMsg(null)
    try {
      const res = await fetch(`/api/super-admin/store-approvals/${s._id}/reject`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reason: rejectReason.trim() }),
      })
      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw body?.error ?? body ?? { error: { message: `Request failed (${res.status})` } }
      }
      setItems((prev) => prev.filter((x) => x._id !== s._id))
      setActionMsg({ kind: 'success', text: `Store "${s.name}" rejected.` })
      setRejectingId(null)
      setRejectReason('')
    } catch (err: unknown) {
      const e = err as { error?: { message?: string } }
      setActionMsg({ kind: 'error', text: e?.error?.message ?? 'Failed to reject store' })
    } finally {
      setBusyId(null)
    }
  }

  const pendingCount = items.length

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Store Approvals</h2>
          {pendingCount > 0 && (
            <Badge className="bg-amber-100 text-amber-800 dark:bg-amber-900/20 dark:text-amber-400">
              {pendingCount} pending
            </Badge>
          )}
        </div>
        <Button variant="outline" size="sm" onClick={fetchApprovals} disabled={loading}>
          <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </Button>
      </div>

      {actionMsg && (
        <div
          className={`flex items-start gap-2 p-3 rounded-md border ${
            actionMsg.kind === 'success'
              ? 'border-green-200 bg-green-50 dark:bg-green-900/20 dark:border-green-800'
              : 'border-red-200 bg-red-50 dark:bg-red-900/20 dark:border-red-800'
          }`}
        >
          {actionMsg.kind === 'success' ? (
            <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
          ) : (
            <AlertTriangle className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
          )}
          <p
            className={`text-sm ${
              actionMsg.kind === 'success'
                ? 'text-green-700 dark:text-green-300'
                : 'text-red-700 dark:text-red-300'
            }`}
          >
            {actionMsg.text}
          </p>
        </div>
      )}

      {loading ? (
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
            <Button variant="outline" size="sm" onClick={fetchApprovals}>
              <RefreshCw className="h-4 w-4 mr-2" />
              Retry
            </Button>
          </CardContent>
        </Card>
      ) : items.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <CheckCircle className="h-12 w-12 text-green-500 mb-3" />
            <p className="font-semibold text-gray-900 dark:text-white mb-1">All caught up</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">No stores pending approval.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {items.map((s) => (
            <Card key={s._id}>
              <CardContent className="p-4">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex-shrink-0">
                      <Store className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-semibold text-gray-900 dark:text-white truncate">{s.name}</h3>
                        <Badge variant="outline" className="text-xs">{s.code}</Badge>
                        <Badge variant="outline" className="text-xs">{typeLabel(s.type)}</Badge>
                      </div>
                      <div className="flex items-center gap-1 mt-1 text-sm text-gray-600 dark:text-gray-400">
                        <Building2 className="h-3 w-3" />
                        <span className="truncate">{s.tenant.name}</span>
                      </div>
                      <div className="flex items-center gap-3 mt-1 text-xs">
                        <span className={waitingColor(s.waiting_since_hours)}>
                          <Clock className="h-3 w-3 inline mr-1" />
                          Waiting {s.waiting_since_hours}h
                        </span>
                        <span className="text-gray-500 dark:text-gray-400">
                          {s.tenant.active_store_count} of {s.tenant.max_stores_allowed} stores active
                        </span>
                        {(s.address?.city || s.address?.state) && (
                          <span className="text-gray-500 dark:text-gray-400">
                            <MapPin className="h-3 w-3 inline mr-1" />
                            {[s.address.city, s.address.state].filter(Boolean).join(', ')}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <Button
                      size="sm"
                      onClick={() => approve(s)}
                      disabled={busyId === s._id}
                      className="bg-green-600 hover:bg-green-700"
                    >
                      {busyId === s._id ? <Loader2 className="h-4 w-4 animate-spin" /> : <CheckCircle className="h-4 w-4" />}
                      <span className="ml-2">Approve</span>
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setRejectingId(rejectingId === s._id ? null : s._id)
                        setRejectReason('')
                      }}
                      disabled={busyId === s._id}
                      className="text-red-600 border-red-300 hover:bg-red-50 dark:hover:bg-red-900/20"
                    >
                      <XCircle className="h-4 w-4" />
                      <span className="ml-2">Reject</span>
                    </Button>
                    <Button size="sm" variant="ghost" disabled title="View tenant detail (coming soon)">
                      <Eye className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                {rejectingId === s._id && (
                  <div className="mt-4 p-3 rounded-md border border-red-200 dark:border-red-800 bg-red-50/50 dark:bg-red-900/10">
                    <label className="block text-sm font-medium text-red-900 dark:text-red-200 mb-2">
                      Rejection reason (required)
                    </label>
                    <textarea
                      value={rejectReason}
                      onChange={(e) => setRejectReason(e.target.value)}
                      rows={2}
                      className="w-full px-3 py-2 border rounded-md bg-white dark:bg-slate-800 border-gray-300 dark:border-gray-700 text-sm"
                      placeholder="Explain why this store is being rejected…"
                    />
                    <div className="flex justify-end gap-2 mt-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => { setRejectingId(null); setRejectReason('') }}
                      >
                        Cancel
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => reject(s)}
                        disabled={busyId === s._id || !rejectReason.trim()}
                        className="bg-red-600 hover:bg-red-700"
                      >
                        {busyId === s._id ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : null}
                        Confirm Reject
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {showCredentialsModal && approvedCredentials && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-md border border-gray-200 dark:border-gray-700">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-t-2xl">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-green-100 dark:bg-green-900/40 flex items-center justify-center">
                  <CheckCircle className="h-6 w-6 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Store Approved</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{approvedCredentials.store_name}</p>
                </div>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div className="flex gap-2 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                <Info className="h-4 w-4 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-blue-700 dark:text-blue-300">
                  Share these credentials with the store manager. They must change their password on first login.
                </p>
              </div>

              <div className="space-y-3 bg-gray-50 dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-xs text-gray-500 dark:text-gray-400">Email</p>
                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                      {approvedCredentials.email}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => copyToClipboard(approvedCredentials.email, 'email')}
                    className="flex-shrink-0"
                  >
                    {copiedField === 'email' ? (
                      <CheckCircle className="h-4 w-4 text-green-500" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </Button>
                </div>

                <div className="border-t border-gray-200 dark:border-gray-700" />

                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-xs text-gray-500 dark:text-gray-400">Temporary Password</p>
                    <p className="text-sm font-mono font-medium text-gray-900 dark:text-white">
                      {approvedCredentials.temporary_password}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => copyToClipboard(approvedCredentials.temporary_password, 'password')}
                    className="flex-shrink-0"
                  >
                    {copiedField === 'password' ? (
                      <CheckCircle className="h-4 w-4 text-green-500" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </Button>
                </div>

                <div className="border-t border-gray-200 dark:border-gray-700" />

                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Role</p>
                  <p className="text-sm font-medium text-gray-900 dark:text-white capitalize">
                    {approvedCredentials.role}
                  </p>
                </div>

                <div className="border-t border-gray-200 dark:border-gray-700" />

                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-xs text-gray-500 dark:text-gray-400">Login URL</p>
                    <p className="text-sm text-blue-600 dark:text-blue-400 truncate">
                      {approvedCredentials.login_url}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => copyToClipboard(approvedCredentials.login_url, 'url')}
                    className="flex-shrink-0"
                  >
                    {copiedField === 'url' ? (
                      <CheckCircle className="h-4 w-4 text-green-500" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </div>

              <Button
                variant="outline"
                className="w-full"
                onClick={() =>
                  copyToClipboard(
                    `Store: ${approvedCredentials.store_name}\nEmail: ${approvedCredentials.email}\nPassword: ${approvedCredentials.temporary_password}\nRole: ${approvedCredentials.role}\nLogin URL: ${approvedCredentials.login_url}`,
                    'all',
                  )
                }
              >
                {copiedField === 'all' ? (
                  <>
                    <CheckCircle className="h-4 w-4 mr-2 text-green-500" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 mr-2" />
                    Copy All
                  </>
                )}
              </Button>

              <div className="flex gap-2 p-3 bg-amber-50 dark:bg-amber-900/20 rounded-lg border border-amber-200 dark:border-amber-800">
                <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-amber-700 dark:text-amber-300">
                  These credentials will not be shown again. Copy and share them with the store manager now.
                </p>
              </div>
            </div>

            <div className="p-4 border-t border-gray-200 dark:border-gray-700">
              <Button
                className="w-full"
                onClick={() => {
                  setShowCredentialsModal(false)
                  setApprovedCredentials(null)
                }}
              >
                Done — I have copied the credentials
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
