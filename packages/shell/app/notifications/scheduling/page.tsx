'use client'

export const dynamic = 'force-dynamic'

import { useCallback, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { useAuthStore } from '@etelios/shared'
import { getNavTierForUser, canSeeNavItem } from '@etelios/shared/lib/hrms-nav-access'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import {
  ArrowLeft,
  Calendar,
  Clock,
  Mail,
  MessageSquare,
  Bell,
  Megaphone,
  Loader2,
  AlertCircle,
  CheckCircle,
  RefreshCw,
  X,
} from 'lucide-react'

interface Schedule {
  id: string | number
  type?: string
  channel?: string
  subject?: string
  message?: string
  recipients?: string
  scheduleType?: string
  scheduleAt?: string
  status?: string
  priority?: string
}

interface SchedulesListResponse {
  data?: Schedule[]
  schedules?: Schedule[]
  items?: Schedule[]
}

const NOTIFICATION_TYPES = [
  { id: 'email', name: 'Email', icon: Mail },
  { id: 'sms', name: 'SMS', icon: MessageSquare },
  { id: 'push', name: 'Push', icon: Bell },
  { id: 'broadcast', name: 'Broadcast', icon: Megaphone },
]

const SCHEDULE_TYPES = [
  { id: 'once', name: 'Once' },
  { id: 'daily', name: 'Daily' },
  { id: 'weekly', name: 'Weekly' },
  { id: 'monthly', name: 'Monthly' },
]

const TIMEZONES = ['Asia/Kolkata', 'America/New_York', 'Europe/London', 'Asia/Tokyo', 'Australia/Sydney']

function statusBadge(status?: string) {
  switch (status) {
    case 'sent':
      return <Badge className="bg-green-100 text-green-800">Sent</Badge>
    case 'failed':
      return <Badge className="bg-red-100 text-red-800">Failed</Badge>
    case 'cancelled':
      return <Badge className="bg-gray-100 text-gray-800">Cancelled</Badge>
    case 'pending':
    default:
      return <Badge className="bg-amber-100 text-amber-800">Pending</Badge>
  }
}

function typeIcon(type?: string) {
  return NOTIFICATION_TYPES.find((t) => t.id === type)?.icon ?? Calendar
}

export default function NotificationScheduling() {
  const router = useRouter()
  const authUser = useAuthStore((s) => s.user)
  const tier = getNavTierForUser(authUser ?? null)
  const canAccess = canSeeNavItem(tier, 'manager')

  const [items, setItems] = useState<Schedule[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [draft, setDraft] = useState({
    type: 'email',
    recipientMode: 'all',
    subject: '',
    message: '',
    scheduleType: 'once',
    scheduleDate: '',
    scheduleTime: '',
    timeZone: 'Asia/Kolkata',
  })
  const [scheduling, setScheduling] = useState(false)
  const [scheduleError, setScheduleError] = useState<string | null>(null)
  const [scheduleSuccess, setScheduleSuccess] = useState(false)

  const [cancellingId, setCancellingId] = useState<string | number | null>(null)

  const fetchSchedules = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const res = await fetch('/api/v1/notifications/schedule', { credentials: 'include' })
      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw body?.error ?? body ?? { error: { message: `Request failed (${res.status})` } }
      }
      const payload = (await res.json()) as SchedulesListResponse | Schedule[]
      const list = Array.isArray(payload)
        ? payload
        : payload.data ?? payload.schedules ?? payload.items ?? []
      setItems(list)
    } catch (err: unknown) {
      const e = err as { error?: { message?: string } }
      setError(e?.error?.message ?? 'Failed to load schedules')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { if (canAccess) fetchSchedules() }, [canAccess, fetchSchedules])

  const canSubmit =
    draft.subject.trim().length > 0 &&
    draft.message.trim().length > 0 &&
    draft.scheduleDate.length > 0 &&
    draft.scheduleTime.length > 0

  const submit = async () => {
    if (!canSubmit) return
    setScheduling(true)
    setScheduleError(null)
    setScheduleSuccess(false)
    try {
      const res = await fetch('/api/v1/notifications/schedule', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(draft),
      })
      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw body?.error ?? body ?? { error: { message: `Request failed (${res.status})` } }
      }
      setScheduleSuccess(true)
      setDraft({
        type: 'email',
        recipientMode: 'all',
        subject: '',
        message: '',
        scheduleType: 'once',
        scheduleDate: '',
        scheduleTime: '',
        timeZone: 'Asia/Kolkata',
      })
      await fetchSchedules()
      setTimeout(() => setScheduleSuccess(false), 2500)
    } catch (err: unknown) {
      const e = err as { error?: { message?: string } }
      setScheduleError(e?.error?.message ?? 'Failed to schedule notification')
    } finally {
      setScheduling(false)
    }
  }

  const cancelSchedule = async (id: string | number) => {
    if (!confirm('Cancel this scheduled notification?')) return
    setCancellingId(id)
    try {
      const res = await fetch(`/api/v1/notifications/schedule/${id}`, {
        method: 'DELETE',
        credentials: 'include',
      })
      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw body?.error ?? body ?? { error: { message: `Request failed (${res.status})` } }
      }
      setItems((prev) => prev.filter((s) => s.id !== id))
    } catch (err: unknown) {
      const e = err as { error?: { message?: string } }
      alert(e?.error?.message ?? 'Failed to cancel schedule')
    } finally {
      setCancellingId(null)
    }
  }

  if (!canAccess) {
    return (
      <AdminLayout>
        <div className="max-w-3xl mx-auto py-10 px-6">
          <Card>
            <CardHeader>
              <CardTitle>Access Restricted</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Notification scheduling is available for manager tier and above.
            </CardContent>
          </Card>
        </div>
      </AdminLayout>
    )
  }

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
              <div className="w-12 h-12 bg-gradient-to-r from-orange-600 to-red-600 rounded-xl flex items-center justify-center shadow-lg">
                <Calendar className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Notification Scheduling</h1>
                <p className="text-gray-600 dark:text-gray-300">Schedule notifications for later delivery</p>
              </div>
            </div>
            <Button variant="outline" size="sm" onClick={fetchSchedules} disabled={loading}>
              <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Schedule New</CardTitle>
              <CardDescription>Configure a scheduled notification</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Channel</label>
                  <select
                    value={draft.type}
                    onChange={(e) => setDraft({ ...draft, type: e.target.value })}
                    className="w-full px-3 py-2 border rounded-md bg-white dark:bg-slate-800 border-gray-300 dark:border-gray-700"
                  >
                    {NOTIFICATION_TYPES.map((t) => (
                      <option key={t.id} value={t.id}>{t.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Recipients</label>
                  <select
                    value={draft.recipientMode}
                    onChange={(e) => setDraft({ ...draft, recipientMode: e.target.value })}
                    className="w-full px-3 py-2 border rounded-md bg-white dark:bg-slate-800 border-gray-300 dark:border-gray-700"
                  >
                    <option value="all">All Users</option>
                    <option value="department">Department</option>
                    <option value="role">Role</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Subject</label>
                <Input value={draft.subject} onChange={(e) => setDraft({ ...draft, subject: e.target.value })} />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Message</label>
                <textarea
                  value={draft.message}
                  onChange={(e) => setDraft({ ...draft, message: e.target.value })}
                  rows={4}
                  className="w-full px-3 py-2 border rounded-md bg-white dark:bg-slate-800 border-gray-300 dark:border-gray-700"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Cadence</label>
                  <select
                    value={draft.scheduleType}
                    onChange={(e) => setDraft({ ...draft, scheduleType: e.target.value })}
                    className="w-full px-3 py-2 border rounded-md bg-white dark:bg-slate-800 border-gray-300 dark:border-gray-700"
                  >
                    {SCHEDULE_TYPES.map((s) => (
                      <option key={s.id} value={s.id}>{s.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Time zone</label>
                  <select
                    value={draft.timeZone}
                    onChange={(e) => setDraft({ ...draft, timeZone: e.target.value })}
                    className="w-full px-3 py-2 border rounded-md bg-white dark:bg-slate-800 border-gray-300 dark:border-gray-700"
                  >
                    {TIMEZONES.map((z) => (
                      <option key={z} value={z}>{z}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Date</label>
                  <Input
                    type="date"
                    value={draft.scheduleDate}
                    onChange={(e) => setDraft({ ...draft, scheduleDate: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Time</label>
                  <Input
                    type="time"
                    value={draft.scheduleTime}
                    onChange={(e) => setDraft({ ...draft, scheduleTime: e.target.value })}
                  />
                </div>
              </div>

              {scheduleError && (
                <div className="flex items-start gap-2 p-3 rounded-md border border-red-200 bg-red-50 dark:bg-red-900/20 dark:border-red-800">
                  <AlertCircle className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-red-700 dark:text-red-300">{scheduleError}</p>
                </div>
              )}
              {scheduleSuccess && (
                <div className="flex items-start gap-2 p-3 rounded-md border border-green-200 bg-green-50 dark:bg-green-900/20 dark:border-green-800">
                  <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-green-700 dark:text-green-300">Notification scheduled.</p>
                </div>
              )}

              <div className="flex justify-end">
                <Button onClick={submit} disabled={!canSubmit || scheduling}>
                  {scheduling ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Calendar className="h-4 w-4 mr-2" />}
                  Schedule
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Scheduled</CardTitle>
              <CardDescription>
                {loading ? 'Loading…' : error ? 'Unable to load' : `${items.length} scheduled notification${items.length === 1 ? '' : 's'}`}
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
                  <p className="font-semibold text-gray-900 dark:text-white mb-1">Failed to load schedules</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{error}</p>
                  <Button variant="outline" size="sm" onClick={fetchSchedules}>
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Retry
                  </Button>
                </div>
              ) : items.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <Calendar className="h-12 w-12 text-gray-400 mb-3" />
                  <p className="font-semibold text-gray-900 dark:text-white mb-1">Nothing scheduled</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Schedule a notification above.</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {items.map((s) => {
                    const Icon = typeIcon(s.type ?? s.channel)
                    return (
                      <div key={s.id} className="flex items-start gap-3 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
                        <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                          <Icon className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <p className="font-medium text-gray-900 dark:text-white truncate">{s.subject || 'Scheduled notification'}</p>
                            {statusBadge(s.status)}
                          </div>
                          {s.message && (
                            <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 mb-2">{s.message}</p>
                          )}
                          <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                            <Clock className="h-3 w-3" />
                            <span>{s.scheduleAt || s.scheduleType || '—'}</span>
                            {s.recipients && <Badge variant="outline">{s.recipients}</Badge>}
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => cancelSchedule(s.id)}
                          disabled={cancellingId === s.id}
                          className="text-red-600 hover:text-red-700"
                        >
                          {cancellingId === s.id ? <Loader2 className="h-4 w-4 animate-spin" /> : <X className="h-4 w-4" />}
                        </Button>
                      </div>
                    )
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}
