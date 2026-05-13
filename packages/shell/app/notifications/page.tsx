'use client'

// Prevent static generation to avoid prerendering errors
export const dynamic = 'force-dynamic'

import { useCallback, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Bell,
  ArrowLeft,
  CheckCircle,
  XCircle,
  AlertCircle,
  Clock,
  Loader2,
  RefreshCw,
  Send,
  Settings,
  FileText,
} from 'lucide-react'
import AdminLayout from '@/components/layout/AdminLayout'
import { legacyResourceActionPermissionAliases } from '@etelios/shared'
import { PermissionWrapper } from '@etelios/shared/components/auth/PermissionWrapper'

const REPORTS_READ_PAGE_CODES = [
  ...legacyResourceActionPermissionAliases('reports', 'read'),
  'view_reports',
]

interface NotificationRow {
  id: string
  title?: string
  message?: string
  type?: string
  status?: 'delivered' | 'failed' | 'pending' | string
  channel?: string
  createdAt?: string
  read?: boolean
}

interface NotificationsListResponse {
  data?: NotificationRow[]
  notifications?: NotificationRow[]
  items?: NotificationRow[]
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

export default function NotificationsPage() {
  const router = useRouter()
  const [items, setItems] = useState<NotificationRow[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchNotifications = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const res = await fetch('/api/v1/notifications', { credentials: 'include' })
      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw body?.error ?? body ?? { error: { message: `Request failed (${res.status})` } }
      }
      const payload = (await res.json()) as NotificationsListResponse | NotificationRow[]
      const list = Array.isArray(payload)
        ? payload
        : payload.data ?? payload.notifications ?? payload.items ?? []
      setItems(list)
    } catch (err: unknown) {
      const e = err as { error?: { message?: string } }
      setError(e?.error?.message ?? 'Failed to load notifications')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchNotifications() }, [fetchNotifications])

  return (
    <PermissionWrapper codes={REPORTS_READ_PAGE_CODES}>
      <AdminLayout>
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-purple-900 p-6">
          <div className="max-w-7xl mx-auto space-y-6">

            {/* Header */}
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  onClick={() => router.push('/')}
                  className="flex items-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Dashboard</span>
                </Button>
                <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Bell className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Notifications</h1>
                  <p className="text-gray-600 dark:text-gray-300">All notifications across channels</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" onClick={fetchNotifications} disabled={loading}>
                  <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
                  Refresh
                </Button>
                <Button size="sm" onClick={() => router.push('/notifications/send')}>
                  <Send className="h-4 w-4 mr-2" />
                  Send
                </Button>
              </div>
            </div>

            {/* Quick links */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <Button variant="outline" className="justify-start" onClick={() => router.push('/notifications/history')}>
                <FileText className="h-4 w-4 mr-2" />
                History
              </Button>
              <Button variant="outline" className="justify-start" onClick={() => router.push('/notifications/templates')}>
                <FileText className="h-4 w-4 mr-2" />
                Templates
              </Button>
              <Button variant="outline" className="justify-start" onClick={() => router.push('/notifications/scheduling')}>
                <Clock className="h-4 w-4 mr-2" />
                Scheduling
              </Button>
              <Button variant="outline" className="justify-start" onClick={() => router.push('/notifications/settings')}>
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </Button>
            </div>

            {/* List */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Bell className="h-5 w-5 mr-2 text-blue-500" />
                  Recent Notifications
                </CardTitle>
                <CardDescription>
                  {loading ? 'Loading…' : error ? 'Unable to load' : `${items.length} notification${items.length === 1 ? '' : 's'}`}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {loading ? (
                  <div className="flex items-center justify-center py-16">
                    <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
                  </div>
                ) : error ? (
                  <div className="flex flex-col items-center justify-center py-16 text-center">
                    <AlertCircle className="h-10 w-10 text-orange-500 mb-3" />
                    <p className="font-semibold text-gray-900 dark:text-white mb-1">Failed to load notifications</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{error}</p>
                    <Button variant="outline" size="sm" onClick={fetchNotifications}>
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Retry
                    </Button>
                  </div>
                ) : items.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-16 text-center">
                    <Bell className="h-12 w-12 text-gray-400 mb-3" />
                    <p className="font-semibold text-gray-900 dark:text-white mb-1">No notifications</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">You're all caught up.</p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {items.map((n) => (
                      <div
                        key={n.id}
                        className={`flex items-start gap-3 p-4 rounded-lg border ${
                          n.read === false ? 'border-blue-200 bg-blue-50/40 dark:bg-blue-900/10 dark:border-blue-800' : 'border-gray-200 dark:border-gray-700'
                        }`}
                      >
                        <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                          <Bell className="h-4 w-4 text-blue-600 dark:text-blue-400" />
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
                            {n.channel && <Badge variant="outline" className="capitalize">{n.channel}</Badge>}
                            <button
                              type="button"
                              onClick={() => router.push(`/notifications/history/${n.id}`)}
                              className="text-blue-600 dark:text-blue-400 hover:underline ml-auto"
                            >
                              View details →
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

          </div>
        </div>
      </AdminLayout>
    </PermissionWrapper>
  )
}
