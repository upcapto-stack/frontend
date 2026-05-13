'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { useAuthStore } from '@etelios/shared'
import { getNavTierForUser, canSeeNavItem } from '@etelios/shared/lib/hrms-nav-access'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  ArrowLeft,
  Send,
  Mail,
  MessageSquare,
  Bell,
  Megaphone,
  Loader2,
  AlertCircle,
  CheckCircle,
} from 'lucide-react'

const NOTIFICATION_TYPES = [
  { id: 'email', name: 'Email', icon: Mail, color: 'text-blue-600' },
  { id: 'sms', name: 'SMS', icon: MessageSquare, color: 'text-green-600' },
  { id: 'push', name: 'Push', icon: Bell, color: 'text-purple-600' },
  { id: 'broadcast', name: 'Broadcast', icon: Megaphone, color: 'text-orange-600' },
] as const

const RECIPIENT_MODES = [
  { id: 'all', name: 'All Users' },
  { id: 'department', name: 'Department' },
  { id: 'role', name: 'Role' },
  { id: 'custom', name: 'Custom (comma-separated)' },
] as const

const PRIORITIES = [
  { id: 'low', name: 'Low' },
  { id: 'normal', name: 'Normal' },
  { id: 'high', name: 'High' },
  { id: 'urgent', name: 'Urgent' },
] as const

export default function SendNotification() {
  const router = useRouter()
  const authUser = useAuthStore((s) => s.user)
  const tier = getNavTierForUser(authUser ?? null)
  const canAccess = canSeeNavItem(tier, 'manager')

  const [type, setType] = useState<string>('email')
  const [recipientMode, setRecipientMode] = useState<string>('all')
  const [customRecipients, setCustomRecipients] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [priority, setPriority] = useState<string>('normal')

  const [sending, setSending] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const canSubmit = subject.trim().length > 0 && message.trim().length > 0 && !sending

  const submit = async () => {
    if (!canSubmit) return
    setSending(true)
    setError(null)
    setSuccess(false)
    try {
      const recipients = recipientMode === 'custom'
        ? customRecipients.split(',').map((s) => s.trim()).filter(Boolean)
        : []
      const res = await fetch('/api/v1/notifications', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          channel: type,
          recipientMode,
          recipients,
          subject,
          message,
          priority,
        }),
      })
      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw body?.error ?? body ?? { error: { message: `Request failed (${res.status})` } }
      }
      setSuccess(true)
      setSubject('')
      setMessage('')
      setCustomRecipients('')
      setTimeout(() => router.push('/notifications'), 1200)
    } catch (err: unknown) {
      const e = err as { error?: { message?: string } }
      setError(e?.error?.message ?? 'Failed to send notification')
    } finally {
      setSending(false)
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
              Notification dispatch is available for manager tier and above.
            </CardContent>
          </Card>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-purple-900 p-6">
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="flex items-center gap-3">
            <Button variant="outline" onClick={() => router.push('/notifications')} className="flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </Button>
            <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
              <Send className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Send Notification</h1>
              <p className="text-gray-600 dark:text-gray-300">Compose and dispatch a notification</p>
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Compose</CardTitle>
              <CardDescription>Choose channel, recipients, and content</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Channel</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {NOTIFICATION_TYPES.map((t) => {
                    const Icon = t.icon
                    const active = type === t.id
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setType(t.id)}
                        className={`flex items-center gap-2 p-3 rounded-lg border transition-colors ${
                          active
                            ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                            : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                        }`}
                      >
                        <Icon className={`h-4 w-4 ${t.color}`} />
                        <span className="text-sm">{t.name}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Recipients</label>
                <select
                  value={recipientMode}
                  onChange={(e) => setRecipientMode(e.target.value)}
                  className="w-full px-3 py-2 border rounded-md bg-white dark:bg-slate-800 border-gray-300 dark:border-gray-700"
                >
                  {RECIPIENT_MODES.map((r) => (
                    <option key={r.id} value={r.id}>{r.name}</option>
                  ))}
                </select>
                {recipientMode === 'custom' && (
                  <Input
                    className="mt-2"
                    placeholder="user1@example.com, user2@example.com"
                    value={customRecipients}
                    onChange={(e) => setCustomRecipients(e.target.value)}
                  />
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Subject</label>
                <Input value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Subject" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Message</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={6}
                  className="w-full px-3 py-2 border rounded-md bg-white dark:bg-slate-800 border-gray-300 dark:border-gray-700"
                  placeholder="Write your message here…"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Priority</label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  className="w-full px-3 py-2 border rounded-md bg-white dark:bg-slate-800 border-gray-300 dark:border-gray-700"
                >
                  {PRIORITIES.map((p) => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </select>
              </div>

              {error && (
                <div className="flex items-start gap-2 p-3 rounded-md border border-red-200 bg-red-50 dark:bg-red-900/20 dark:border-red-800">
                  <AlertCircle className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-red-700 dark:text-red-300">{error}</p>
                </div>
              )}
              {success && (
                <div className="flex items-start gap-2 p-3 rounded-md border border-green-200 bg-green-50 dark:bg-green-900/20 dark:border-green-800">
                  <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-green-700 dark:text-green-300">Notification sent. Redirecting…</p>
                </div>
              )}

              <div className="flex justify-end gap-2 pt-2">
                <Button variant="outline" onClick={() => router.push('/notifications')} disabled={sending}>
                  Cancel
                </Button>
                <Button onClick={submit} disabled={!canSubmit}>
                  {sending ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Send className="h-4 w-4 mr-2" />}
                  Send
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}
