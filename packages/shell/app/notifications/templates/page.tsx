'use client'

export const dynamic = 'force-dynamic'

import { useCallback, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import {
  ArrowLeft,
  Copy,
  Mail,
  MessageSquare,
  Bell,
  Megaphone,
  Plus,
  Trash2,
  Loader2,
  AlertCircle,
  CheckCircle,
  RefreshCw,
} from 'lucide-react'

interface Template {
  id: string | number
  name: string
  type: string
  subject?: string
  message?: string
  variables?: string[] | string
  status?: string
  usedCount?: number
  successRate?: number
}

interface TemplatesListResponse {
  data?: Template[]
  templates?: Template[]
  items?: Template[]
}

const TEMPLATE_TYPES = [
  { id: 'email', name: 'Email', icon: Mail, color: 'text-blue-600' },
  { id: 'sms', name: 'SMS', icon: MessageSquare, color: 'text-green-600' },
  { id: 'push', name: 'Push', icon: Bell, color: 'text-purple-600' },
  { id: 'broadcast', name: 'Broadcast', icon: Megaphone, color: 'text-orange-600' },
]

function getTypeIcon(type: string) {
  return TEMPLATE_TYPES.find((t) => t.id === type)?.icon ?? Copy
}

export default function NotificationTemplates() {
  const router = useRouter()
  const [templates, setTemplates] = useState<Template[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [creating, setCreating] = useState(false)
  const [createError, setCreateError] = useState<string | null>(null)
  const [createSuccess, setCreateSuccess] = useState(false)
  const [draft, setDraft] = useState({ name: '', type: 'email', subject: '', message: '', variables: '' })

  const [deletingId, setDeletingId] = useState<string | number | null>(null)

  const fetchTemplates = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const res = await fetch('/api/v1/notifications/templates', { credentials: 'include' })
      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw body?.error ?? body ?? { error: { message: `Request failed (${res.status})` } }
      }
      const payload = (await res.json()) as TemplatesListResponse | Template[]
      const list = Array.isArray(payload)
        ? payload
        : payload.data ?? payload.templates ?? payload.items ?? []
      setTemplates(list)
    } catch (err: unknown) {
      const e = err as { error?: { message?: string } }
      setError(e?.error?.message ?? 'Failed to load templates')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchTemplates() }, [fetchTemplates])

  const createTemplate = async () => {
    if (!draft.name.trim() || !draft.message.trim()) return
    setCreating(true)
    setCreateError(null)
    setCreateSuccess(false)
    try {
      const res = await fetch('/api/v1/notifications/templates', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...draft,
          variables: draft.variables.split(',').map((v) => v.trim()).filter(Boolean),
        }),
      })
      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw body?.error ?? body ?? { error: { message: `Request failed (${res.status})` } }
      }
      setCreateSuccess(true)
      setDraft({ name: '', type: 'email', subject: '', message: '', variables: '' })
      await fetchTemplates()
      setTimeout(() => setCreateSuccess(false), 2500)
    } catch (err: unknown) {
      const e = err as { error?: { message?: string } }
      setCreateError(e?.error?.message ?? 'Failed to create template')
    } finally {
      setCreating(false)
    }
  }

  const deleteTemplate = async (id: string | number) => {
    if (!confirm('Delete this template?')) return
    setDeletingId(id)
    try {
      const res = await fetch(`/api/v1/notifications/templates/${id}`, {
        method: 'DELETE',
        credentials: 'include',
      })
      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw body?.error ?? body ?? { error: { message: `Request failed (${res.status})` } }
      }
      setTemplates((prev) => prev.filter((t) => t.id !== id))
    } catch (err: unknown) {
      const e = err as { error?: { message?: string } }
      alert(e?.error?.message ?? 'Failed to delete template')
    } finally {
      setDeletingId(null)
    }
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
              <div className="w-12 h-12 bg-gradient-to-r from-green-600 to-teal-600 rounded-xl flex items-center justify-center shadow-lg">
                <Copy className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Notification Templates</h1>
                <p className="text-gray-600 dark:text-gray-300">Reusable templates with variables</p>
              </div>
            </div>
            <Button variant="outline" size="sm" onClick={fetchTemplates} disabled={loading}>
              <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Create Template</CardTitle>
              <CardDescription>Use {'{{variable}}'} syntax for dynamic content</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Name</label>
                  <Input value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Type</label>
                  <select
                    value={draft.type}
                    onChange={(e) => setDraft({ ...draft, type: e.target.value })}
                    className="w-full px-3 py-2 border rounded-md bg-white dark:bg-slate-800 border-gray-300 dark:border-gray-700"
                  >
                    {TEMPLATE_TYPES.map((t) => (
                      <option key={t.id} value={t.id}>{t.name}</option>
                    ))}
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
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Variables (comma-separated)</label>
                <Input
                  value={draft.variables}
                  onChange={(e) => setDraft({ ...draft, variables: e.target.value })}
                  placeholder="name, company, date"
                />
              </div>

              {createError && (
                <div className="flex items-start gap-2 p-3 rounded-md border border-red-200 bg-red-50 dark:bg-red-900/20 dark:border-red-800">
                  <AlertCircle className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-red-700 dark:text-red-300">{createError}</p>
                </div>
              )}
              {createSuccess && (
                <div className="flex items-start gap-2 p-3 rounded-md border border-green-200 bg-green-50 dark:bg-green-900/20 dark:border-green-800">
                  <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-green-700 dark:text-green-300">Template created.</p>
                </div>
              )}

              <div className="flex justify-end">
                <Button onClick={createTemplate} disabled={creating || !draft.name.trim() || !draft.message.trim()}>
                  {creating ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Plus className="h-4 w-4 mr-2" />}
                  Create
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Templates</CardTitle>
              <CardDescription>
                {loading ? 'Loading…' : error ? 'Unable to load' : `${templates.length} template${templates.length === 1 ? '' : 's'}`}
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
                  <p className="font-semibold text-gray-900 dark:text-white mb-1">Failed to load templates</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{error}</p>
                  <Button variant="outline" size="sm" onClick={fetchTemplates}>
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Retry
                  </Button>
                </div>
              ) : templates.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <Copy className="h-12 w-12 text-gray-400 mb-3" />
                  <p className="font-semibold text-gray-900 dark:text-white mb-1">No templates yet</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Create one above to get started.</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {templates.map((t) => {
                    const Icon = getTypeIcon(t.type)
                    const vars = Array.isArray(t.variables) ? t.variables.join(', ') : t.variables ?? ''
                    return (
                      <div
                        key={t.id}
                        className="flex items-start gap-3 p-4 rounded-lg border border-gray-200 dark:border-gray-700"
                      >
                        <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                          <Icon className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <p className="font-medium text-gray-900 dark:text-white truncate">{t.name}</p>
                            <Badge variant="outline" className="capitalize">{t.type}</Badge>
                          </div>
                          {t.subject && (
                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1 truncate">{t.subject}</p>
                          )}
                          {vars && (
                            <p className="text-xs text-gray-500 dark:text-gray-500">Variables: {vars}</p>
                          )}
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => deleteTemplate(t.id)}
                          disabled={deletingId === t.id}
                          className="text-red-600 hover:text-red-700"
                        >
                          {deletingId === t.id ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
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
