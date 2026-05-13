'use client'

export const dynamic = 'force-dynamic'

import { useCallback, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '../../components/layout/AdminLayout'
import { Button } from '@/components/ui/button'
import { useHomePath } from '@/hooks/useHomePath'
import {
  Activity,
  ArrowLeft,
  Clock,
  User,
  Building2,
  DollarSign,
  Package,
  ShoppingCart,
  Bell,
  Shield,
  Loader2,
  AlertCircle,
  RefreshCw,
} from 'lucide-react'

interface ActivityRow {
  id: string | number
  type?: string
  action?: string
  title?: string
  message?: string
  user?: string
  userName?: string
  timestamp?: string
  createdAt?: string
}

interface ActivitiesListResponse {
  data?: ActivityRow[]
  activities?: ActivityRow[]
  items?: ActivityRow[]
}

function typeIcon(type?: string) {
  switch (type) {
    case 'user': return User
    case 'system': return Building2
    case 'financial': case 'finance': case 'payment': return DollarSign
    case 'inventory': case 'stock': return Package
    case 'sales': case 'order': return ShoppingCart
    case 'notification': return Bell
    case 'security': case 'auth': return Shield
    default: return Activity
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

export default function ActivityPage() {
  const router = useRouter()
  const homePath = useHomePath()
  const [items, setItems] = useState<ActivityRow[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const handleBack = () => {
    if (homePath.startsWith('http')) {
      window.location.href = homePath
    } else {
      router.push(homePath)
    }
  }

  const fetchActivities = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const res = await fetch('/api/dashboard/recent-activities', { credentials: 'include' })
      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw body?.error ?? body ?? { error: { message: `Request failed (${res.status})` } }
      }
      const payload = (await res.json()) as ActivitiesListResponse | ActivityRow[]
      const list = Array.isArray(payload)
        ? payload
        : payload.data ?? payload.activities ?? payload.items ?? []
      setItems(list)
    } catch (err: unknown) {
      const e = err as { error?: { message?: string } }
      setError(e?.error?.message ?? 'Failed to load activity feed')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchActivities() }, [fetchActivities])

  return (
    <AdminLayout>
      <div className="p-4 sm:p-6">
        <Button
          variant="ghost"
          size="sm"
          onClick={handleBack}
          className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-4"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>
        <div className="mb-6 flex items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Activity Feed</h1>
            <p className="text-gray-600 dark:text-gray-400">All system activities and logs</p>
          </div>
          <Button variant="outline" size="sm" onClick={fetchActivities} disabled={loading}>
            <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-16">
            <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center py-16 text-center bg-white dark:bg-gray-800 rounded-lg shadow">
            <AlertCircle className="h-10 w-10 text-orange-500 mb-3" />
            <p className="font-semibold text-gray-900 dark:text-white mb-1">Failed to load activity feed</p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{error}</p>
            <Button variant="outline" size="sm" onClick={fetchActivities}>
              <RefreshCw className="h-4 w-4 mr-2" />
              Retry
            </Button>
          </div>
        ) : items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center bg-white dark:bg-gray-800 rounded-lg shadow">
            <Activity className="h-12 w-12 text-gray-400 mb-3" />
            <p className="font-semibold text-gray-900 dark:text-white mb-1">No activity yet</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              System activities will appear here as they happen.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {items.map((a) => {
              const Icon = typeIcon(a.type)
              const label = a.action ?? a.title ?? a.message ?? 'Activity'
              const who = a.user ?? a.userName ?? null
              const when = a.timestamp ?? a.createdAt
              return (
                <div
                  key={a.id}
                  className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 flex items-center space-x-4"
                >
                  <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
                    <Icon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 dark:text-white truncate">{label}</p>
                    {(who || when) && (
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {who && <span>{who}</span>}
                        {who && when && <span> • </span>}
                        {when && <span>{formatTimeAgo(when)}</span>}
                      </p>
                    )}
                  </div>
                  <Clock className="h-4 w-4 text-gray-400 flex-shrink-0" />
                </div>
              )
            })}
          </div>
        )}
      </div>
    </AdminLayout>
  )
}
