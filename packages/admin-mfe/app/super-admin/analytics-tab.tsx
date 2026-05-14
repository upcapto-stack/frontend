'use client'

import { useState, useEffect, useCallback } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend, Area, AreaChart
} from 'recharts'
import {
  TrendingUp, AlertTriangle, RefreshCw, Loader2,
  DollarSign, Building2, Activity, Users
} from 'lucide-react'
import { getAnalytics } from '@/lib/api/super-admin-api'
import type { AnalyticsResponse } from '@/lib/api/super-admin.types'

type Range = '7d' | '30d' | '90d' | '1y'

function formatINR(paise: number | null | undefined): string {
  const n = typeof paise === 'number' && Number.isFinite(paise) ? paise : 0
  return `₹${(n / 100).toLocaleString('en-IN')}`
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })
}

export default function AnalyticsTab() {
  const [data, setData] = useState<AnalyticsResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [range, setRange] = useState<Range>('30d')

  const fetchData = useCallback(async (r: Range) => {
    try {
      setLoading(true)
      setError(null)
      const result = await getAnalytics(r)
      setData(result)
    } catch (err: unknown) {
      const e = err as { error?: { message?: string } }
      setError(e?.error?.message ?? 'Failed to load analytics')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchData(range) }, [fetchData, range])

  const handleRangeChange = (r: Range) => {
    setRange(r)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-blue-500 mx-auto mb-3" />
          <p className="text-gray-600 dark:text-gray-400">Loading analytics...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <AlertTriangle className="h-12 w-12 text-orange-500 mx-auto mb-4" />
          <p className="text-gray-900 dark:text-white font-semibold mb-2">Failed to load analytics</p>
          <p className="text-gray-600 dark:text-gray-400 mb-4">{error}</p>
          <Button onClick={() => fetchData(range)} variant="outline">
            <RefreshCw className="h-4 w-4 mr-2" />
            Try again
          </Button>
        </div>
      </div>
    )
  }

  if (!data) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <Activity className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600 dark:text-gray-400">No analytics data available</p>
        </div>
      </div>
    )
  }

  // Incomplete-payload guard: backend may ship partial response. Re-show
  // the spinner instead of crashing on data.summary deep access below.
  if (!data.summary) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin h-8 w-8 border-4 border-blue-500 border-t-transparent rounded-full" />
      </div>
    )
  }

  // Defense-in-depth on each section: ?? [] for arrays before .map(), ?? 0 on
  // .toFixed targets, ?? '' on date strings.
  const revenueTrend = (data.revenue_trend ?? []).map(p => ({
    date: formatDate(p.date),
    mrr: Math.round((p.value ?? 0) / 100),
  }))

  const tenantTrend = (data.tenant_growth ?? []).map(p => ({
    date: formatDate(p.date),
    new: p.new_tenants ?? 0,
    churned: p.churned_tenants ?? 0,
    active: p.total_active ?? 0,
  }))

  const apiTrend = (data.api_health_trend ?? []).map(p => ({
    date: formatDate(p.date),
    requests: p.total_requests ?? 0,
    errorRate: typeof p.error_rate === 'number' ? Number(p.error_rate.toFixed(2)) : 0,
    latency: p.avg_latency_ms ?? 0,
  }))

  const netGrowth = data.summary.net_tenant_growth ?? 0
  const avgErrorRate = typeof data.summary.avg_error_rate === 'number' ? data.summary.avg_error_rate : 0

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Platform Analytics</h2>
        <div className="flex items-center space-x-2">
          {(['7d', '30d', '90d', '1y'] as Range[]).map((r) => (
            <Button
              key={r}
              variant={range === r ? 'default' : 'outline'}
              size="sm"
              onClick={() => handleRangeChange(r)}
            >
              {r}
            </Button>
          ))}
          <Button onClick={() => fetchData(range)} variant="outline" size="sm" disabled={loading}>
            <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">Revenue ({range})</CardTitle>
            <div className="bg-green-100 dark:bg-green-900/20 p-2 rounded-lg">
              <DollarSign className="h-4 w-4 text-green-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
              {formatINR(data.summary?.total_revenue_in_range)}
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400">Total collected in period</p>
          </CardContent>
        </Card>

        <Card className="bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">Tenant Growth ({range})</CardTitle>
            <div className="bg-blue-100 dark:bg-blue-900/20 p-2 rounded-lg">
              <Building2 className="h-4 w-4 text-blue-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold mb-1 ${netGrowth >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {netGrowth >= 0 ? '+' : ''}{netGrowth}
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400">Net new tenants in period</p>
          </CardContent>
        </Card>

        <Card className="bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">Avg Error Rate</CardTitle>
            <div className={`p-2 rounded-lg ${avgErrorRate < 1 ? 'bg-green-100 dark:bg-green-900/20' : 'bg-red-100 dark:bg-red-900/20'}`}>
              <Activity className={`h-4 w-4 ${avgErrorRate < 1 ? 'text-green-600' : 'text-red-600'}`} />
            </div>
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold mb-1 ${avgErrorRate < 1 ? 'text-green-600' : 'text-red-600'}`}>
              {avgErrorRate.toFixed(2)}%
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400">Average 5xx rate in period</p>
          </CardContent>
        </Card>

        <Card className="bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">Peak Traffic Day</CardTitle>
            <div className="bg-purple-100 dark:bg-purple-900/20 p-2 rounded-lg">
              <TrendingUp className="h-4 w-4 text-purple-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
              {data.summary?.peak_requests_day
                ? formatDate(data.summary.peak_requests_day)
                : '—'}
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400">Highest request volume</p>
          </CardContent>
        </Card>
      </div>

      {/* Revenue trend chart */}
      <Card className="bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700">
        <CardHeader>
          <CardTitle className="flex items-center">
            <DollarSign className="h-5 w-5 mr-2 text-green-500" />
            Revenue Trend
          </CardTitle>
          <CardDescription>MRR collected per day in ₹</CardDescription>
        </CardHeader>
        <CardContent>
          {revenueTrend.length === 0 ? (
            <div className="flex items-center justify-center h-48 text-gray-500 dark:text-gray-400 text-sm">
              No revenue data for this period
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={240}>
              <AreaChart data={revenueTrend} margin={{ top: 4, right: 16, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `₹${v.toLocaleString('en-IN')}`} />
                <Tooltip formatter={(v) => [`₹${Number(v).toLocaleString('en-IN')}`, 'MRR']} />
                <Area type="monotone" dataKey="mrr" stroke="#22c55e" fill="url(#revenueGrad)" strokeWidth={2} dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </CardContent>
      </Card>

      {/* Tenant growth chart */}
      <Card className="bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Building2 className="h-5 w-5 mr-2 text-blue-500" />
            Tenant Growth
          </CardTitle>
          <CardDescription>New vs churned tenants per day</CardDescription>
        </CardHeader>
        <CardContent>
          {tenantTrend.length === 0 ? (
            <div className="flex items-center justify-center h-48 text-gray-500 dark:text-gray-400 text-sm">
              No tenant growth data for this period
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={tenantTrend} margin={{ top: 4, right: 16, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Legend />
                <Bar dataKey="new" name="New" fill="#3b82f6" radius={[2, 2, 0, 0]} />
                <Bar dataKey="churned" name="Churned" fill="#ef4444" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </CardContent>
      </Card>

      {/* API health trend */}
      <Card className="bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Activity className="h-5 w-5 mr-2 text-purple-500" />
            API Health Trend
          </CardTitle>
          <CardDescription>Request volume and error rate over time</CardDescription>
        </CardHeader>
        <CardContent>
          {apiTrend.length === 0 ? (
            <div className="flex items-center justify-center h-48 text-gray-500 dark:text-gray-400 text-sm">
              No API health data for this period
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={240}>
              <LineChart data={apiTrend} margin={{ top: 4, right: 16, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                <YAxis yAxisId="left" tick={{ fontSize: 11 }} />
                <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11 }} tickFormatter={(v) => `${v}%`} />
                <Tooltip />
                <Legend />
                <Line yAxisId="left" type="monotone" dataKey="requests" name="Requests" stroke="#8b5cf6" strokeWidth={2} dot={false} />
                <Line yAxisId="right" type="monotone" dataKey="errorRate" name="Error rate %" stroke="#ef4444" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          )}
        </CardContent>
      </Card>

      {/* Top tenants */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="flex items-center">
              <DollarSign className="h-5 w-5 mr-2 text-green-500" />
              Top Tenants by Revenue
            </CardTitle>
          </CardHeader>
          <CardContent>
            {(data.top_tenants_by_revenue ?? []).length === 0 ? (
              <p className="text-sm text-gray-500 dark:text-gray-400 text-center py-4">No data</p>
            ) : (
              <div className="space-y-3">
                {(data.top_tenants_by_revenue ?? []).map((t, i) => (
                  <div key={t.tenant_id} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="text-sm font-bold text-gray-400 w-5 flex-shrink-0">#{i + 1}</span>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{t.tenant_name}</p>
                        <p className="text-xs text-gray-500">{t.user_count} users</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0 ml-3">
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">{formatINR(t.mrr)}</span>
                      <Badge variant={t.status === 'active' ? 'default' : 'secondary'}>{t.status}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Users className="h-5 w-5 mr-2 text-blue-500" />
              Top Tenants by Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            {(data.top_tenants_by_activity ?? []).length === 0 ? (
              <p className="text-sm text-gray-500 dark:text-gray-400 text-center py-4">No data</p>
            ) : (
              <div className="space-y-3">
                {(data.top_tenants_by_activity ?? []).map((t, i) => (
                  <div key={t.tenant_id} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="text-sm font-bold text-gray-400 w-5 flex-shrink-0">#{i + 1}</span>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{t.tenant_name}</p>
                        <p className="text-xs text-gray-500">{t.mrr > 0 ? formatINR(t.mrr) + ' MRR' : 'Trial'}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0 ml-3">
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">
                        {(t.request_count_24h ?? 0).toLocaleString()} req/24h
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

    </div>
  )
}
