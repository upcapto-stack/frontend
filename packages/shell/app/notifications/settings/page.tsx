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
import {
  ArrowLeft,
  Settings,
  Mail,
  MessageSquare,
  Bell,
  Save,
  Loader2,
  AlertCircle,
  CheckCircle,
  RefreshCw,
} from 'lucide-react'

interface NotificationSettingsPayload {
  dailyLimit?: string | number
  hourlyLimit?: string | number
  perUserLimit?: string | number
  maxRetries?: string | number
  retryInterval?: string | number
  retryBackoff?: string | number
  deliveryTimeout?: string | number
  batchSize?: string | number
  queueSize?: string | number
  smtpServer?: string
  smtpPort?: string | number
  smtpUsername?: string
  fromAddress?: string
  smsProvider?: string
  smsSenderId?: string
  appId?: string
}

const DEFAULTS: NotificationSettingsPayload = {
  dailyLimit: '',
  hourlyLimit: '',
  perUserLimit: '',
  maxRetries: '',
  retryInterval: '',
  retryBackoff: '',
  deliveryTimeout: '',
  batchSize: '',
  queueSize: '',
  smtpServer: '',
  smtpPort: '',
  smtpUsername: '',
  fromAddress: '',
  smsProvider: 'twilio',
  smsSenderId: '',
  appId: '',
}

const SMS_PROVIDERS = [
  { id: 'twilio', name: 'Twilio' },
  { id: 'aws-sns', name: 'AWS SNS' },
  { id: 'sendgrid', name: 'SendGrid' },
  { id: 'messagebird', name: 'MessageBird' },
]

function fieldVal(v: unknown): string {
  if (v === null || v === undefined) return ''
  return String(v)
}

export default function NotificationSettingsPage() {
  const router = useRouter()
  const authUser = useAuthStore((s) => s.user)
  const tier = getNavTierForUser(authUser ?? null)
  const canAccess = canSeeNavItem(tier, 'admin')

  const [settings, setSettings] = useState<NotificationSettingsPayload>(DEFAULTS)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState<string | null>(null)
  const [saved, setSaved] = useState(false)

  const fetchSettings = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const res = await fetch('/api/v1/notifications/settings', { credentials: 'include' })
      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw body?.error ?? body ?? { error: { message: `Request failed (${res.status})` } }
      }
      const payload = (await res.json()) as { data?: NotificationSettingsPayload } | NotificationSettingsPayload
      const data = (payload as { data?: NotificationSettingsPayload })?.data ?? (payload as NotificationSettingsPayload)
      setSettings({ ...DEFAULTS, ...(data || {}) })
    } catch (err: unknown) {
      const e = err as { error?: { message?: string } }
      setError(e?.error?.message ?? 'Failed to load settings')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { if (canAccess) fetchSettings() }, [canAccess, fetchSettings])

  const saveSettings = async () => {
    setSaving(true)
    setSaveError(null)
    setSaved(false)
    try {
      const res = await fetch('/api/v1/notifications/settings', {
        method: 'PATCH',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      })
      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw body?.error ?? body ?? { error: { message: `Request failed (${res.status})` } }
      }
      setSaved(true)
      setTimeout(() => setSaved(false), 2500)
    } catch (err: unknown) {
      const e = err as { error?: { message?: string } }
      setSaveError(e?.error?.message ?? 'Failed to save settings')
    } finally {
      setSaving(false)
    }
  }

  const update = <K extends keyof NotificationSettingsPayload>(k: K, v: NotificationSettingsPayload[K]) => {
    setSettings((s) => ({ ...s, [k]: v }))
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
              Notification system settings are available for admin tier only.
            </CardContent>
          </Card>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-purple-900 p-6">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Button variant="outline" onClick={() => router.push('/notifications')} className="flex items-center gap-2">
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </Button>
              <div className="w-12 h-12 bg-gradient-to-r from-gray-600 to-slate-600 rounded-xl flex items-center justify-center shadow-lg">
                <Settings className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Notification Settings</h1>
                <p className="text-gray-600 dark:text-gray-300">Configure delivery limits and providers</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={fetchSettings} disabled={loading}>
                <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
                Reload
              </Button>
              <Button size="sm" onClick={saveSettings} disabled={loading || saving || !!error}>
                {saving ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Save className="h-4 w-4 mr-2" />}
                Save
              </Button>
            </div>
          </div>

          {loading ? (
            <Card>
              <CardContent className="flex items-center justify-center py-16">
                <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
              </CardContent>
            </Card>
          ) : error ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-16 text-center">
                <AlertCircle className="h-10 w-10 text-orange-500 mb-3" />
                <p className="font-semibold text-gray-900 dark:text-white mb-1">Failed to load settings</p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{error}</p>
                <Button variant="outline" size="sm" onClick={fetchSettings}>
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Retry
                </Button>
              </CardContent>
            </Card>
          ) : (
            <>
              {saveError && (
                <div className="flex items-start gap-2 p-3 rounded-md border border-red-200 bg-red-50 dark:bg-red-900/20 dark:border-red-800">
                  <AlertCircle className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-red-700 dark:text-red-300">{saveError}</p>
                </div>
              )}
              {saved && (
                <div className="flex items-start gap-2 p-3 rounded-md border border-green-200 bg-green-50 dark:bg-green-900/20 dark:border-green-800">
                  <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-green-700 dark:text-green-300">Settings saved.</p>
                </div>
              )}

              <Card>
                <CardHeader>
                  <CardTitle>Limits & Retries</CardTitle>
                  <CardDescription>Throughput and retry policy</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Field label="Daily limit" value={fieldVal(settings.dailyLimit)} onChange={(v) => update('dailyLimit', v)} type="number" />
                    <Field label="Hourly limit" value={fieldVal(settings.hourlyLimit)} onChange={(v) => update('hourlyLimit', v)} type="number" />
                    <Field label="Per-user limit" value={fieldVal(settings.perUserLimit)} onChange={(v) => update('perUserLimit', v)} type="number" />
                    <Field label="Max retries" value={fieldVal(settings.maxRetries)} onChange={(v) => update('maxRetries', v)} type="number" />
                    <Field label="Retry interval (min)" value={fieldVal(settings.retryInterval)} onChange={(v) => update('retryInterval', v)} type="number" />
                    <Field label="Retry backoff (min)" value={fieldVal(settings.retryBackoff)} onChange={(v) => update('retryBackoff', v)} type="number" />
                    <Field label="Delivery timeout (s)" value={fieldVal(settings.deliveryTimeout)} onChange={(v) => update('deliveryTimeout', v)} type="number" />
                    <Field label="Batch size" value={fieldVal(settings.batchSize)} onChange={(v) => update('batchSize', v)} type="number" />
                    <Field label="Queue size" value={fieldVal(settings.queueSize)} onChange={(v) => update('queueSize', v)} type="number" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Mail className="h-5 w-5 text-green-600" />
                    Email (SMTP)
                  </CardTitle>
                  <CardDescription>Outbound email configuration</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Field label="SMTP server" value={fieldVal(settings.smtpServer)} onChange={(v) => update('smtpServer', v)} />
                    <Field label="SMTP port" value={fieldVal(settings.smtpPort)} onChange={(v) => update('smtpPort', v)} type="number" />
                    <Field label="Username" value={fieldVal(settings.smtpUsername)} onChange={(v) => update('smtpUsername', v)} />
                    <Field label="From address" value={fieldVal(settings.fromAddress)} onChange={(v) => update('fromAddress', v)} type="email" />
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Passwords and secrets are managed server-side and are not editable from this form.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="h-5 w-5 text-purple-600" />
                    SMS
                  </CardTitle>
                  <CardDescription>SMS provider configuration</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Provider</label>
                    <select
                      value={fieldVal(settings.smsProvider)}
                      onChange={(e) => update('smsProvider', e.target.value)}
                      className="w-full px-3 py-2 border rounded-md bg-white dark:bg-slate-800 border-gray-300 dark:border-gray-700"
                    >
                      {SMS_PROVIDERS.map((p) => (
                        <option key={p.id} value={p.id}>{p.name}</option>
                      ))}
                    </select>
                  </div>
                  <Field label="Sender ID" value={fieldVal(settings.smsSenderId)} onChange={(v) => update('smsSenderId', v)} />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Bell className="h-5 w-5 text-orange-600" />
                    Push
                  </CardTitle>
                  <CardDescription>Push notification configuration</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Field label="App ID" value={fieldVal(settings.appId)} onChange={(v) => update('appId', v)} />
                </CardContent>
              </Card>
            </>
          )}
        </div>
      </div>
    </AdminLayout>
  )
}

function Field({
  label,
  value,
  onChange,
  type = 'text',
}: {
  label: string
  value: string
  onChange: (v: string) => void
  type?: string
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">{label}</label>
      <Input type={type} value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  )
}
