'use client'

import { useState, useEffect, useCallback } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Activity, AlertTriangle, CheckCircle, RefreshCw,
  Loader2, Zap, Clock, Server, TrendingUp
} from 'lucide-react'
import { getHealth, getHealthErrors, getHealthQueues, getHealthTenants } from '@/lib/api/super-admin-api'
import type { HealthOverview, HealthError } from '@/lib/api/super-admin.types'

type QueueData = Record<string, { waiting: number; active: number; failed: number }>
type TenantHealth = { tenant_id: string; tenant_name: string; error_rate: number; p95_latency_ms: number; status: string }

function statusColor(status: string): string {
  switch (status) {
    case 'healthy': return 'text-green-600'
    case 'degraded': return 'text-amber-600'
    case 'critical': return 'text-red-600'
    default: return 'text-gray-600'
  }
}

function statusBg(status: string): string {
  switch (status) {
    case 'healthy': return 'bg-green-100 dark:bg-green-900/20'
    case 'degraded': return 'bg-amber-100 dark:bg-amber-900/20'
    case 'critical': return 'bg-red-100 dark:bg-red-900/20'
    default: return 'bg-gray-100 dark:bg-gray-700'
  }
}

function statusBadge(status: string): 'default' | 'secondary' | 'destructive' {
  switch (status) {
    case 'healthy': return 'default'
    case 'degraded': return 'secondary'
    case 'critical': return 'destructive'
    default: return 'secondary'
  }
}

export default function SystemTab() {
  const [health, setHealth] = useState<HealthOverview | null>(null)
  const [errors, setErrors] = useState<HealthError[]>([])
  const [queues, setQueues] = useState<QueueData>({})
  const [tenants, setTenants] = useState<TenantHealth[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchData = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const [healthRes, errorsRes, queuesRes, tenantsRes] = await Promise.all([
        getHealth(),
        getHealthErrors({ per_page: 10 }),
        getHealthQueues(),
        getHealthTenants(),
      ])
      setHealth(healthRes)
      setErrors(Array.isArray(errorsRes?.data) ? errorsRes.data : [])
      setQueues((queuesRes?.queues && typeof queuesRes.queues === 'object') ? queuesRes.queues : {})
      setTenants(Array.isArray(tenantsRes?.data) ? tenantsRes.data : [])
    } catch (err: unknown) {
      const e = err as { error?: { message?: string } }
      setError(e?.error?.message ?? 'Failed to load system health data')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchData() }, [fetchData])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-blue-500 mx-auto mb-3" />
          <p className="text-gray-600 dark:text-gray-400">Loading system health...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <AlertTriangle className="h-12 w-12 text-orange-500 mx-auto mb-4" />
          <p className="text-gray-900 dark:text-white font-semibold mb-2">Failed to load system health</p>
          <p className="text-gray-600 dark:text-gray-400 mb-4">{error}</p>
          <Button onClick={fetchData} variant="outline">
            <RefreshCw className="h-4 w-4 mr-2" />
            Try again
          </Button>
        </div>
      </div>
    )
  }

  if (!health) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <Server className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600 dark:text-gray-400">No system health data available</p>
        </div>
      </div>
    )
  }

  // Defense-in-depth on HealthOverview fields. Backend may ship partial response.
  const status = typeof health.status === 'string' ? health.status : 'unknown'
  const errorRate1h = typeof health.error_rate_1h === 'number' ? health.error_rate_1h : 0
  const errorRate24h = typeof health.error_rate_24h === 'number' ? health.error_rate_24h : 0
  const p95 = typeof health.p95_latency_ms === 'number' ? health.p95_latency_ms : 0
  const avgLat = typeof health.avg_latency_ms === 'number' ? health.avg_latency_ms : 0
  const activeTenants24h = health.active_tenants_24h ?? 0
  const totalRequests24h = health.total_requests_24h ?? 0

  const cards = [
    {
      label: 'Platform Status',
      value: status.charAt(0).toUpperCase() + status.slice(1),
      sub: `${activeTenants24h} active tenants (24h)`,
      icon: Activity,
      color: statusColor(status),
      bg: statusBg(status),
    },
    {
      label: 'Error Rate (1h)',
      value: `${errorRate1h.toFixed(2)}%`,
      sub: `24h avg: ${errorRate24h.toFixed(2)}%`,
      icon: AlertTriangle,
      color: errorRate1h < 1 ? 'text-green-600' : errorRate1h < 5 ? 'text-amber-600' : 'text-red-600',
      bg: errorRate1h < 1 ? 'bg-green-100 dark:bg-green-900/20' : errorRate1h < 5 ? 'bg-amber-100 dark:bg-amber-900/20' : 'bg-red-100 dark:bg-red-900/20',
    },
    {
      label: 'P95 Latency',
      value: `${p95}ms`,
      sub: `Avg: ${avgLat}ms`,
      icon: Clock,
      color: p95 < 500 ? 'text-green-600' : p95 < 2000 ? 'text-amber-600' : 'text-red-600',
      bg: p95 < 500 ? 'bg-green-100 dark:bg-green-900/20' : p95 < 2000 ? 'bg-amber-100 dark:bg-amber-900/20' : 'bg-red-100 dark:bg-red-900/20',
    },
    {
      label: 'Total Requests (24h)',
      value: totalRequests24h.toLocaleString(),
      sub: `Across ${activeTenants24h} tenants`,
      icon: Zap,
      color: 'text-blue-600',
      bg: 'bg-blue-100 dark:bg-blue-900/20',
    },
  ]

  const queueEntries = Object.entries(queues)
  const totalQueueFailed = queueEntries.reduce((sum, [, q]) => sum + (q?.failed ?? 0), 0)

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">System Health</h2>
        <Button onClick={fetchData} variant="outline" size="sm" disabled={loading}>
          <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </Button>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((c, i) => {
          const Icon = c.icon
          return (
            <Card key={i} className="bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">{c.label}</CardTitle>
                <div className={`${c.bg} p-2 rounded-lg`}>
                  <Icon className={`h-4 w-4 ${c.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold mb-1 ${c.color}`}>{c.value}</div>
                <p className="text-xs text-gray-500 dark:text-gray-400">{c.sub}</p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Queue status */}
        <Card className="bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span className="flex items-center">
                <Server className="h-5 w-5 mr-2 text-blue-500" />
                Job Queues
              </span>
              <Badge variant={totalQueueFailed > 0 ? 'destructive' : 'default'}>
                {totalQueueFailed} failed
              </Badge>
            </CardTitle>
            <CardDescription>Background job queue depths and failure counts</CardDescription>
          </CardHeader>
          <CardContent>
            {queueEntries.length === 0 ? (
              <div className="flex items-center justify-center py-8">
                <div className="text-center">
                  <CheckCircle className="h-8 w-8 text-green-500 mx-auto mb-2" />
                  <p className="text-sm text-gray-600 dark:text-gray-400">No queue data available</p>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                {queueEntries.map(([name, q]) => (
                  <div key={name} className="p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-900 dark:text-white capitalize">{name}</span>
                      {(q?.failed ?? 0) > 0 && (
                        <Badge variant="destructive" className="text-xs">{q.failed} failed</Badge>
                      )}
                    </div>
                    <div className="flex gap-4 text-xs text-gray-500">
                      <span>Waiting: <strong className="text-gray-900 dark:text-white">{q?.waiting ?? 0}</strong></span>
                      <span>Active: <strong className="text-gray-900 dark:text-white">{q?.active ?? 0}</strong></span>
                      <span>Failed: <strong className={(q?.failed ?? 0) > 0 ? 'text-red-600' : 'text-gray-900 dark:text-white'}>{q?.failed ?? 0}</strong></span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Top failing tenants */}
        <Card className="bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="flex items-center">
              <TrendingUp className="h-5 w-5 mr-2 text-orange-500" />
              Tenant Health
            </CardTitle>
            <CardDescription>Tenants with elevated error rates or latency</CardDescription>
          </CardHeader>
          <CardContent>
            {tenants.length === 0 ? (
              <div className="flex items-center justify-center py-8">
                <div className="text-center">
                  <CheckCircle className="h-8 w-8 text-green-500 mx-auto mb-2" />
                  <p className="text-sm text-gray-600 dark:text-gray-400">All tenants healthy</p>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                {tenants.slice(0, 6).map((t) => (
                  <div key={t.tenant_id} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50">
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{t.tenant_name}</p>
                      <p className="text-xs text-gray-500 mt-0.5">
                        Error rate: {(typeof t.error_rate === 'number' ? t.error_rate : 0).toFixed(2)}% · P95: {t.p95_latency_ms ?? 0}ms
                      </p>
                    </div>
                    <Badge variant={statusBadge(t.status)} className="ml-3 flex-shrink-0">
                      {t.status}
                    </Badge>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

      </div>

      {/* Top error routes */}
      <Card className="bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700">
        <CardHeader>
          <CardTitle className="flex items-center">
            <AlertTriangle className="h-5 w-5 mr-2 text-red-500" />
            Top Error Routes
          </CardTitle>
          <CardDescription>API routes with the highest 5xx error counts</CardDescription>
        </CardHeader>
        <CardContent>
          {errors.length === 0 ? (
            <div className="flex items-center justify-center py-8">
              <div className="text-center">
                <CheckCircle className="h-8 w-8 text-green-500 mx-auto mb-2" />
                <p className="text-sm text-gray-600 dark:text-gray-400">No 5xx errors in recent period</p>
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              {errors.map((e, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 mb-0.5">
                      <Badge variant="outline" className="text-xs font-mono">{e.method}</Badge>
                      <span className="text-sm font-mono text-gray-900 dark:text-white truncate">{e.route}</span>
                    </div>
                    <p className="text-xs text-gray-500">{e.tenant_name}</p>
                  </div>
                  <span className="text-sm font-bold text-red-600 ml-3 flex-shrink-0">
                    {e.count_5xx} errors
                  </span>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

    </div>
  )
}
