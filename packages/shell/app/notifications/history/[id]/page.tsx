'use client'

export const dynamic = 'force-dynamic'

import { useCallback, useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  ArrowLeft,
  Eye,
  Mail,
  MessageSquare,
  Bell,
  Megaphone,
  RefreshCw,
  Trash2,
  Copy,
  CheckCircle,
  XCircle,
  Clock,
  AlertCircle,
  Loader2,
  User,
} from 'lucide-react'

interface RecipientInfo {
  name?: string
  email?: string
  phone?: string
  department?: string
  role?: string
  location?: string
}

interface NotificationDetail {
  id: string | number
  type?: string
  channel?: string
  status?: string
  priority?: string
  subject?: string
  title?: string
  message?: string
  template?: string
  createdAt?: string
  sentAt?: string
  deliveredAt?: string
  openedAt?: string
  clickedAt?: string
  bounceReason?: string | null
  deliveryAttempts?: number
  lastAttemptAt?: string
  recipient?: RecipientInfo | string
}

function typeIcon(type?: string) {
  switch (type) {
    case 'email': return Mail
    case 'sms': return MessageSquare
    case 'push': return Bell
    case 'broadcast': return Megaphone
    default: return Eye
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

function recipientName(r: NotificationDetail['recipient']): string {
  if (!r) return '—'
  if (typeof r === 'string') return r
  return r.name || r.email || '—'
}

function recipientInitials(r: NotificationDetail['recipient']): string {
  const name = recipientName(r)
  if (!name || name === '—') return '?'
  return name.split(/\s+/).map((n) => n[0]).slice(0, 2).join('').toUpperCase()
}

export default function NotificationDetailPage() {
  const router = useRouter()
  const params = useParams()
  const notificationId = String(params?.id ?? '')

  const [notification, setNotification] = useState<NotificationDetail | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [resending, setResending] = useState(false)
  const [actionMsg, setActionMsg] = useState<{ kind: 'info' | 'error'; text: string } | null>(null)

  const fetchDetail = useCallback(async () => {
    if (!notificationId) return
    try {
      setLoading(true)
      setError(null)
      const res = await fetch(`/api/v1/notifications/${notificationId}`, { credentials: 'include' })
      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw body?.error ?? body ?? { error: { message: `Request failed (${res.status})` } }
      }
      const payload = await res.json()
      const data = (payload?.data ?? payload) as NotificationDetail
      setNotification(data)
    } catch (err: unknown) {
      const e = err as { error?: { message?: string } }
      setError(e?.error?.message ?? 'Failed to load notification')
    } finally {
      setLoading(false)
    }
  }, [notificationId])

  useEffect(() => { fetchDetail() }, [fetchDetail])

  const resend = async () => {
    if (!notification) return
    setResending(true)
    setActionMsg(null)
    try {
      const res = await fetch(`/api/v1/notifications/${notification.id}/resend`, {
        method: 'POST',
        credentials: 'include',
      })
      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw body?.error ?? body ?? { error: { message: `Request failed (${res.status})` } }
      }
      setActionMsg({ kind: 'info', text: 'Resend queued.' })
    } catch (err: unknown) {
      const e = err as { error?: { message?: string } }
      setActionMsg({ kind: 'error', text: e?.error?.message ?? 'Failed to resend' })
    } finally {
      setResending(false)
    }
  }

  const remove = async () => {
    if (!notification) return
    if (!confirm('Delete this notification?')) return
    try {
      const res = await fetch(`/api/v1/notifications/${notification.id}`, {
        method: 'DELETE',
        credentials: 'include',
      })
      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw body?.error ?? body ?? { error: { message: `Request failed (${res.status})` } }
      }
      router.push('/notifications/history')
    } catch (err: unknown) {
      const e = err as { error?: { message?: string } }
      setActionMsg({ kind: 'error', text: e?.error?.message ?? 'Failed to delete' })
    }
  }

  const copyMessage = async () => {
    if (!notification?.message) return
    try {
      await navigator.clipboard.writeText(notification.message)
      setActionMsg({ kind: 'info', text: 'Copied to clipboard.' })
    } catch {
      setActionMsg({ kind: 'error', text: 'Clipboard unavailable' })
    }
  }

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[400px]">
          <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
        </div>
      </AdminLayout>
    )
  }

  if (error || !notification) {
    return (
      <AdminLayout>
        <div className="max-w-3xl mx-auto py-10 px-6">
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-16 text-center">
              <AlertCircle className="h-10 w-10 text-orange-500 mb-3" />
              <p className="font-semibold text-gray-900 dark:text-white mb-1">Notification unavailable</p>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{error ?? 'Not found'}</p>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => router.push('/notifications/history')}>
                  Back to history
                </Button>
                <Button variant="outline" size="sm" onClick={fetchDetail}>
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Retry
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </AdminLayout>
    )
  }

  const Icon = typeIcon(notification.type ?? notification.channel)
  const recipient = typeof notification.recipient === 'object' && notification.recipient !== null
    ? notification.recipient
    : null

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-purple-900 p-6">
        <div className="max-w-5xl mx-auto space-y-6">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Button variant="outline" onClick={() => router.push('/notifications/history')} className="flex items-center gap-2">
                <ArrowLeft className="w-4 h-4" />
                <span>Back to History</span>
              </Button>
              <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                <Eye className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Notification Detail</h1>
                <p className="text-gray-600 dark:text-gray-300">ID: {String(notification.id)}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={remove} className="text-red-600 border-red-300 hover:bg-red-50">
                <Trash2 className="h-4 w-4 mr-2" />
                Delete
              </Button>
              <Button size="sm" onClick={resend} disabled={resending}>
                {resending ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <RefreshCw className="h-4 w-4 mr-2" />}
                Resend
              </Button>
            </div>
          </div>

          {actionMsg && (
            <div
              className={`flex items-start gap-2 p-3 rounded-md border ${
                actionMsg.kind === 'info'
                  ? 'border-green-200 bg-green-50 dark:bg-green-900/20 dark:border-green-800'
                  : 'border-red-200 bg-red-50 dark:bg-red-900/20 dark:border-red-800'
              }`}
            >
              {actionMsg.kind === 'info' ? (
                <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
              ) : (
                <AlertCircle className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
              )}
              <p className={`text-sm ${actionMsg.kind === 'info' ? 'text-green-700 dark:text-green-300' : 'text-red-700 dark:text-red-300'}`}>
                {actionMsg.text}
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Icon className="h-5 w-5 text-blue-600" />
                    {notification.subject || notification.title || 'Notification'}
                  </CardTitle>
                  <CardDescription className="flex items-center gap-2 pt-2">
                    {statusBadge(notification.status)}
                    {notification.channel && <Badge variant="outline" className="capitalize">{notification.channel}</Badge>}
                    {notification.priority && <Badge variant="outline" className="capitalize">{notification.priority}</Badge>}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <Pair label="Created" value={notification.createdAt} />
                    <Pair label="Sent" value={notification.sentAt} />
                    <Pair label="Template" value={notification.template} />
                    <Pair label="Delivery attempts" value={notification.deliveryAttempts != null ? String(notification.deliveryAttempts) : undefined} />
                  </div>
                  {notification.message && (
                    <div>
                      <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Message</p>
                      <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
                        <pre className="whitespace-pre-wrap text-gray-700 dark:text-gray-300 font-mono text-sm">{notification.message}</pre>
                      </div>
                      <Button variant="ghost" size="sm" className="mt-2" onClick={copyMessage}>
                        <Copy className="h-4 w-4 mr-2" />
                        Copy
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>

              {recipient && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <User className="h-5 w-5 text-green-600" />
                      Recipient
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                        {recipientInitials(notification.recipient)}
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{recipient.name ?? '—'}</h3>
                        {recipient.email && (
                          <p className="text-sm text-gray-600 dark:text-gray-300">{recipient.email}</p>
                        )}
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <Pair label="Phone" value={recipient.phone} />
                      <Pair label="Department" value={recipient.department} />
                      <Pair label="Role" value={recipient.role} />
                      <Pair label="Location" value={recipient.location} />
                    </div>
                  </CardContent>
                </Card>
              )}

              {typeof notification.recipient === 'string' && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <User className="h-5 w-5 text-green-600" />
                      Recipient
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-700 dark:text-gray-300">{notification.recipient}</p>
                  </CardContent>
                </Card>
              )}
            </div>

            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Delivery</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <Row label="Status">{statusBadge(notification.status)}</Row>
                  <Row label="Delivered">{notification.deliveredAt ?? '—'}</Row>
                  <Row label="Opened">{notification.openedAt ?? '—'}</Row>
                  <Row label="Clicked">{notification.clickedAt ?? '—'}</Row>
                  <Row label="Bounce reason">{notification.bounceReason ?? '—'}</Row>
                  <Row label="Last attempt">{notification.lastAttemptAt ?? '—'}</Row>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}

function Pair({ label, value }: { label: string; value?: string | null }) {
  return (
    <div>
      <p className="text-gray-600 dark:text-gray-300">{label}</p>
      <p className="font-semibold text-gray-900 dark:text-white">{value || '—'}</p>
    </div>
  )
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-gray-600 dark:text-gray-300">{label}</span>
      <span className="font-semibold text-gray-900 dark:text-white">{children}</span>
    </div>
  )
}
