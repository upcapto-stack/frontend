'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Users, Building2, DollarSign, Activity, Server, Shield,
  AlertTriangle, CheckCircle, Info, Zap, Bell, ExternalLink, RefreshCw,
} from 'lucide-react'
import type { OverviewResponse } from '@/lib/api/super-admin.types'

interface OverviewTabProps {
  overview: OverviewResponse | null
  loading: boolean
  error: string | null
  onRefresh: () => void
}

type SeverityColor = 'green' | 'amber' | 'red' | 'blue' | 'purple'

function severityClasses(color: SeverityColor): { bg: string; text: string } {
  switch (color) {
    case 'green':
      return { bg: 'bg-green-100 dark:bg-green-900/20', text: 'text-green-600' }
    case 'amber':
      return { bg: 'bg-amber-100 dark:bg-amber-900/20', text: 'text-amber-600' }
    case 'red':
      return { bg: 'bg-red-100 dark:bg-red-900/20', text: 'text-red-600' }
    case 'blue':
      return { bg: 'bg-blue-100 dark:bg-blue-900/20', text: 'text-blue-600' }
    case 'purple':
      return { bg: 'bg-purple-100 dark:bg-purple-900/20', text: 'text-purple-600' }
  }
}

function eventSeverityBadge(severity: string): 'default' | 'secondary' | 'destructive' {
  switch (severity) {
    case 'critical':
    case 'error':
      return 'destructive'
    case 'warning':
      return 'secondary'
    default:
      return 'default'
  }
}

export default function OverviewTab({
  overview,
  loading,
  error,
  onRefresh,
}: OverviewTabProps) {
  const router = useRouter()
  const [timeRange, setTimeRange] = useState('7d')

  // Loading state — well-implemented existing pattern, kept as-is
  if (!overview && loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading platform metrics...</p>
        </div>
      </div>
    )
  }

  // Error state — well-implemented existing pattern, kept as-is
  if (!overview && error) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <AlertTriangle className="h-12 w-12 text-orange-500 mx-auto mb-4" />
          <p className="text-gray-900 dark:text-white font-semibold mb-2">Failed to load platform metrics</p>
          <p className="text-gray-600 dark:text-gray-400 mb-4">{error}</p>
          <Button onClick={onRefresh} variant="outline">
            <RefreshCw className="h-4 w-4 mr-2" />
            Try again
          </Button>
        </div>
      </div>
    )
  }

  // Empty state — well-implemented existing pattern, kept as-is
  if (!overview) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <Info className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-900 dark:text-white font-semibold mb-2">No data available</p>
          <p className="text-gray-600 dark:text-gray-400">Platform metrics will appear here once data is available.</p>
        </div>
      </div>
    )
  }

  // Incomplete-payload guard: backend may respond with partial shape during deploy/migration.
  // Re-show the loading spinner rather than crash on undefined property access below.
  if (!overview.billing || !overview.health || !overview.security || !overview.integrations || !overview.tenants) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin h-8 w-8 border-4 border-blue-500 border-t-transparent rounded-full" />
      </div>
    )
  }

  // Build the 7 metric cards from real OverviewResponse data.
  // Optional chains + ?? defaults below are defense-in-depth — the guards above
  // make these mostly redundant, but keep them so a single missing sub-key
  // (e.g. backend ships `billing` but drops `overdue_count`) still renders 0
  // instead of NaN.
  const overdueCount = overview?.billing?.overdue_count ?? 0
  const errorRate = overview?.health?.error_rate_1h ?? 0
  const openAlerts = overview?.security?.open_alerts ?? 0
  const integrationErrors = overview?.integrations?.error_count ?? 0
  const healthStatus = overview?.health?.status ?? 'unknown'

  const errorRateColor: SeverityColor = errorRate < 1 ? 'green' : errorRate <= 5 ? 'amber' : 'red'
  const healthColor: SeverityColor =
    healthStatus === 'healthy' ? 'green' : healthStatus === 'degraded' ? 'amber' : 'red'

  const cards: Array<{
    label: string
    value: string | number
    sub: string
    color: SeverityColor
    icon: React.ComponentType<{ className?: string }>
  }> = [
    {
      label: 'Monthly Revenue',
      value: (overview?.billing?.mrr ?? 0) > 0 ? `₹${((overview?.billing?.mrr ?? 0) / 100).toLocaleString('en-IN')}` : '—',
      sub: overdueCount ? `${overdueCount} overdue` : 'All payments current',
      color: overdueCount === 0 ? 'green' : 'amber',
      icon: DollarSign,
    },
    {
      label: 'Active Tenants',
      value: overview?.tenants?.active ?? '—',
      sub: `${overview?.tenants?.suspended ?? 0} suspended · ${overview?.tenants?.trial ?? 0} trial`,
      color: 'blue',
      icon: Building2,
    },
    {
      label: 'Total Tenants',
      value: overview?.tenants?.total ?? '—',
      sub: `${overview?.tenants?.trial ?? 0} on trial`,
      color: 'purple',
      icon: Users,
    },
    {
      label: 'Platform Health',
      value: overview?.health?.status ?? '—',
      sub: `P95 latency: ${overview?.health?.p95_latency_ms ?? '—'}ms`,
      color: healthColor,
      icon: Activity,
    },
    {
      label: 'Error Rate (1h)',
      value: typeof overview?.health?.error_rate_1h === 'number' ? `${overview.health.error_rate_1h.toFixed(2)}%` : '—',
      sub: 'Requests returning 5xx',
      color: errorRateColor,
      icon: Zap,
    },
    {
      label: 'Active Sessions',
      value: overview?.security?.active_sessions ?? '—',
      sub: `${overview?.security?.failed_logins_1h ?? 0} failed logins (1h)`,
      color: 'blue',
      icon: Server,
    },
    {
      label: 'Security Alerts',
      value: overview?.security?.open_alerts ?? '—',
      sub: integrationErrors
        ? `${integrationErrors} integration errors`
        : 'All integrations healthy',
      color: openAlerts === 0 ? 'green' : 'red',
      icon: Shield,
    },
  ]

  return (
    <div className="space-y-6">
      {/* Header with timeRange selector + refresh */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Platform Overview</h2>
        <div className="flex items-center space-x-2">
          {/* TODO: pass timeRange to API when backend supports ?range= param */}
          {['24h', '7d', '30d', '90d'].map((range) => (
            <Button
              key={range}
              variant={timeRange === range ? 'default' : 'outline'}
              size="sm"
              onClick={() => setTimeRange(range)}
              className="text-xs"
            >
              {range}
            </Button>
          ))}
          <Button onClick={onRefresh} variant="outline" size="sm" disabled={loading}>
            <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </div>
      </div>

      {/* 7 real metric cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {cards.map((c, idx) => {
          const IconComponent = c.icon
          const { bg, text } = severityClasses(c.color)
          return (
            <Card
              key={idx}
              className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all duration-300"
            >
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  {c.label}
                </CardTitle>
                <div className={`${bg} p-2 rounded-lg`}>
                  <IconComponent className={`h-4 w-4 ${text}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                  {c.value}
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400">{c.sub}</p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Integration health + Recent events */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Integration health (replaces System Alerts list) */}
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Bell className="h-5 w-5 mr-2 text-orange-500" />
              Integration Health
            </CardTitle>
            <CardDescription>Status of third-party connectors</CardDescription>
          </CardHeader>
          <CardContent>
            {integrationErrors > 0 ? (
              <div className="flex items-start space-x-3 p-4 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
                <AlertTriangle className="h-5 w-5 text-red-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-red-900 dark:text-red-100">
                    {integrationErrors} integration error{integrationErrors === 1 ? '' : 's'}
                  </p>
                  <p className="text-sm text-red-700 dark:text-red-300 mt-1">
                    One or more tenant integrations are currently in an error state.
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex items-start space-x-3 p-4 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
                <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-green-900 dark:text-green-100">
                    All integrations healthy
                  </p>
                  <p className="text-sm text-green-700 dark:text-green-300 mt-1">
                    {overview?.integrations?.total_connections ?? 0} connections active across the platform.
                  </p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent events from API (replaces Recent Activities) */}
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Activity className="h-5 w-5 mr-2 text-blue-500" />
              Recent Events
            </CardTitle>
            <CardDescription>Latest tenant-level activity across the platform</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {(overview?.recent_events?.length ?? 0) === 0 && (
              <p className="text-sm text-gray-600 dark:text-gray-400 text-center py-4">
                No recent events
              </p>
            )}
            {(overview?.recent_events ?? []).slice(0, 5).map((evt, idx) => (
              <div
                key={`${evt.tenant_name}-${evt.createdAt}-${idx}`}
                className="flex items-start space-x-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                      {evt.tenant_name}
                    </p>
                    <Badge variant={eventSeverityBadge(evt.severity)} className="text-xs">
                      {evt.severity}
                    </Badge>
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">{evt.event_type}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    {new Date(evt.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>
            ))}
            <Button variant="outline" className="w-full mt-4">
              <ExternalLink className="h-4 w-4 mr-2" />
              View Activity Log
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Frequently used administrative actions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button
              className="h-20 flex-col space-y-2 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
              onClick={() => router.push('/platform/companies/new')}
            >
              <Building2 className="h-6 w-6" />
              <span className="text-xs">Add Tenant</span>
            </Button>
            <Button
              className="h-20 flex-col space-y-2 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700"
              onClick={() => router.push('/security')}
            >
              <Shield className="h-6 w-6" />
              <span className="text-xs">Security Scan</span>
            </Button>
            <Button
              className="h-20 flex-col space-y-2 bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700"
              onClick={() => router.push('/system')}
            >
              <Server className="h-6 w-6" />
              <span className="text-xs">System Status</span>
            </Button>
            <Button
              className="h-20 flex-col space-y-2 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700"
              onClick={() => router.push('/super-admin?tab=billing')}
            >
              <DollarSign className="h-6 w-6" />
              <span className="text-xs">Billing</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
