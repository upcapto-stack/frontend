'use client'

export const dynamic = 'force-dynamic'

import { useCallback, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import {
  ArrowLeft,
  History,
  Bell,
  Mail,
  MessageSquare,
  Megaphone,
  Loader2,
  AlertCircle,
  RefreshCw,
  CheckCircle,
  XCircle,
  Clock,
  Search,
} from 'lucide-react'

interface HistoryRow {
  id: string
  title?: string
  message?: string
  type?: string
  channel?: string
  status?: 'delivered' | 'failed' | 'pending' | string
  recipient?: string
  createdAt?: string
}

interface HistoryListResponse {
  data?: HistoryRow[]
  notifications?: HistoryRow[]
  items?: HistoryRow[]
}

function channelIcon(channel?: string) {
  switch (channel) {
    case 'email': return <Mail className="h-4 w-4" />
    case 'sms': return <MessageSquare className="h-4 w-4" />
    case 'broadcast': return <Megaphone className="h-4 w-4" />
    default: return <Bell className="h-4 w-4" />
  }
}

function statusBadge(status?: string) {
  switch (status) {
    case 'delivered':
      return <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400"><CheckCircle className="h-3 w-3 mr-1" />Delivered</Badge>
    case 'failed':
      return <Badge className="bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400"><XCircle className="h-3 w-3 mr-1" />Failed</Badge>
    case 'pending':
      return <Badge className="bg-amber-100 text-amber-800 dark:bg-amber-900/20 dark:text-amber-400"><Clock className="h-3 w-3 mr-1" />Pending</Badge>
    default:
      return <Badge variant="outline" className="capitalize">{status || 'unknown'}</Badge>
  }
}

function formatTimeAgo(iso?: string): string {
  if (!iso) return ''
  try {
    const d = new Date(iso).getTime()
    const diff = Date.now() - d
    const minutes = Math.floor(diff / 60_000)
    const hours = Math.floor(diff / 3_600_000)
    const days = Math.floor(diff / 86_400_000)
    if (minutes < 1) return 'Just now'
    if (minutes < 60) return `${minutes}m ago`
    if (hours < 24) return `${hours}h ago`
    return `${days}d ago`
  } catch {
    return ''
  }
}

export default function NotificationHistory() {
  const router = useRouter()
  const [items, setItems] = useState<HistoryRow[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [search, setSearch] = useState('')

  const fetchHistory = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const res = await fetch('/api/v1/notifications?view=history', { credentials: 'include' })
      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw body?.error ?? body ?? { error: { message: `Request failed (${res.status})` } }
      }
      const payload = (await res.json()) as HistoryListResponse | HistoryRow[]
      const list = Array.isArray(payload)
        ? payload
        : payload.data ?? payload.notifications ?? payload.items ?? []
      setItems(list)
    } catch (err: unknown) {
      const e = err as { error?: { message?: string } }
      setError(e?.error?.message ?? 'Failed to load notification history')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchHistory() }, [fetchHistory])

  const filtered = search.trim()
    ? items.filter((n) =>
        [n.title, n.message, n.recipient].filter(Boolean).some((v) =>
          String(v).toLowerCase().includes(search.toLowerCase()),
        ),
      )
    : items

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-purple-900 p-6">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Button variant="outline" onClick={() => router.push('/notifications')} className="flex items-center gap-2">
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </Button>
              <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                <History className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Notification History</h1>
                <p className="text-gray-600 dark:text-gray-300">All sent notifications</p>
              </div>
            </div>
            <Button variant="outline" size="sm" onClick={fetchHistory} disabled={loading}>
              <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <History className="h-5 w-5 text-blue-500" />
                History
              </CardTitle>
              <CardDescription>
                {loading ? 'Loading…' : error ? 'Unable to load' : `${filtered.length} of ${items.length} notification${items.length === 1 ? '' : 's'}`}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="mb-4 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  className="pl-9"
                  placeholder="Search by title, message, or recipient"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  disabled={loading || !!error}
                />
              </div>

              {loading ? (
                <div className="flex items-center justify-center py-16">
                  <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
                </div>
              ) : error ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <AlertCircle className="h-10 w-10 text-orange-500 mb-3" />
                  <p className="font-semibold text-gray-900 dark:text-white mb-1">Failed to load history</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{error}</p>
                  <Button variant="outline" size="sm" onClick={fetchHistory}>
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Retry
                  </Button>
                </div>
              ) : filtered.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <History className="h-12 w-12 text-gray-400 mb-3" />
                  <p className="font-semibold text-gray-900 dark:text-white mb-1">
                    {items.length === 0 ? 'No history yet' : 'No matches'}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {items.length === 0 ? 'Sent notifications will appear here.' : 'Try a different search term.'}
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  {filtered.map((n) => (
                    <button
                      key={n.id}
                      type="button"
                      onClick={() => router.push(`/notifications/history/${n.id}`)}
                      className="w-full text-left flex items-start gap-3 p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-700 transition-colors"
                    >
                      <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
                        {channelIcon(n.channel ?? n.type)}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <p className="font-medium text-gray-900 dark:text-white truncate">
                            {n.title || n.type || 'Notification'}
                          </p>
                          <span className="text-xs text-gray-500 dark:text-gray-400 flex-shrink-0">
                            {formatTimeAgo(n.createdAt)}
                          </span>
                        </div>
                        {n.message && (
                          <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 mb-2">{n.message}</p>
                        )}
                        <div className="flex items-center gap-2 text-xs">
                          {statusBadge(n.status)}
                          {n.recipient && <Badge variant="outline">{n.recipient}</Badge>}
                          {n.channel && <Badge variant="outline" className="capitalize">{n.channel}</Badge>}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}
