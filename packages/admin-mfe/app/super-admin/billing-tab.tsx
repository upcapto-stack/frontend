'use client'

import { useState, useEffect, useCallback } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  DollarSign, TrendingUp, AlertTriangle, CheckCircle,
  RefreshCw, Loader2, Users, CreditCard
} from 'lucide-react'
import { getBillingOverview, getBillingTransactions } from '@/lib/api/super-admin-api'
import type { BillingOverview, BillingRecord } from '@/lib/api/super-admin.types'

function formatINR(paise: number | null | undefined): string {
  const n = typeof paise === 'number' && Number.isFinite(paise) ? paise : 0
  return `₹${(n / 100).toLocaleString('en-IN')}`
}

function statusBadge(status: BillingRecord['status']): 'default' | 'secondary' | 'destructive' | 'outline' {
  switch (status) {
    case 'paid': return 'default'
    case 'pending': return 'secondary'
    case 'failed':
    case 'overdue': return 'destructive'
    case 'refunded': return 'outline'
  }
}

export default function BillingTab() {
  const [overview, setOverview] = useState<BillingOverview | null>(null)
  const [transactions, setTransactions] = useState<BillingRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [timeRange, setTimeRange] = useState('30d')

  const fetchData = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const [ov, tx] = await Promise.all([
        getBillingOverview(),
        getBillingTransactions({ per_page: 10 }),
      ])
      setOverview(ov)
      setTransactions(Array.isArray(tx?.data) ? tx.data : [])
    } catch (err: unknown) {
      const e = err as { error?: { message?: string } }
      setError(e?.error?.message ?? 'Failed to load billing data')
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
          <p className="text-gray-600 dark:text-gray-400">Loading billing data...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <AlertTriangle className="h-12 w-12 text-orange-500 mx-auto mb-4" />
          <p className="text-gray-900 dark:text-white font-semibold mb-2">Failed to load billing data</p>
          <p className="text-gray-600 dark:text-gray-400 mb-4">{error}</p>
          <Button onClick={fetchData} variant="outline">
            <RefreshCw className="h-4 w-4 mr-2" />
            Try again
          </Button>
        </div>
      </div>
    )
  }

  if (!overview) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <DollarSign className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600 dark:text-gray-400">No billing data available</p>
        </div>
      </div>
    )
  }

  // Incomplete-payload guard: backend may ship a partial response during
  // deploy/migration. The only field we treat as critical is `mrr` (the
  // primary card). All other numeric fields have ?? 0 fallbacks below.
  if (overview.mrr === undefined || overview.mrr === null) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin h-8 w-8 border-4 border-blue-500 border-t-transparent rounded-full" />
      </div>
    )
  }

  // Defense-in-depth: every numeric field uses `?? 0` so a single missing
  // leaf key (BillingOverview is flat — no nested sub-objects) still
  // renders 0 / '0.0%' instead of NaN / a crash.
  const overdueCount = overview?.overdue_count ?? 0
  const churn = overview?.churn_rate_30d ?? 0

  const cards = [
    {
      label: 'Monthly Recurring Revenue',
      value: formatINR(overview?.mrr),
      sub: `ARR: ${formatINR(overview?.arr)}`,
      icon: DollarSign,
      color: 'text-green-600',
      bg: 'bg-green-100 dark:bg-green-900/20',
    },
    {
      label: 'Active Subscriptions',
      value: overview?.active_subscriptions ?? 0,
      sub: `${overview?.new_subscriptions_30d ?? 0} new this month`,
      icon: Users,
      color: 'text-blue-600',
      bg: 'bg-blue-100 dark:bg-blue-900/20',
    },
    {
      label: 'Overdue Payments',
      value: formatINR(overview?.overdue_amount),
      sub: `${overdueCount} accounts overdue`,
      icon: AlertTriangle,
      color: overdueCount > 0 ? 'text-red-600' : 'text-green-600',
      bg: overdueCount > 0 ? 'bg-red-100 dark:bg-red-900/20' : 'bg-green-100 dark:bg-green-900/20',
    },
    {
      label: 'Churn Rate (30d)',
      value: `${churn.toFixed(1)}%`,
      sub: 'Subscriptions cancelled',
      icon: TrendingUp,
      color: churn < 5 ? 'text-green-600' : 'text-red-600',
      bg: churn < 5 ? 'bg-green-100 dark:bg-green-900/20' : 'bg-red-100 dark:bg-red-900/20',
    },
  ]

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Billing Overview</h2>
        <div className="flex items-center space-x-2">
          {/* TODO: pass timeRange to API when backend supports ?range= param */}
          {['7d', '30d', '90d', '1y'].map((range) => (
            <Button
              key={range}
              variant={timeRange === range ? 'default' : 'outline'}
              size="sm"
              onClick={() => setTimeRange(range)}
            >
              {range}
            </Button>
          ))}
          <Button onClick={fetchData} variant="outline" size="sm" disabled={loading}>
            <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </div>
      </div>

      {/* 4 metric cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((c, i) => {
          const Icon = c.icon
          return (
            <Card key={i} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">{c.label}</CardTitle>
                <div className={`${c.bg} p-2 rounded-lg`}>
                  <Icon className={`h-4 w-4 ${c.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{c.value}</div>
                <p className="text-xs text-gray-500 dark:text-gray-400">{c.sub}</p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Total revenue callout */}
      <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
        <CardHeader>
          <CardTitle className="flex items-center">
            <CreditCard className="h-5 w-5 mr-2 text-purple-500" />
            All-Time Revenue
          </CardTitle>
          <CardDescription>Total platform revenue since launch</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-4xl font-bold text-gray-900 dark:text-white">
            {formatINR(overview?.total_revenue_all_time)}
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Currency: {overview?.currency ?? 'INR'}</p>
        </CardContent>
      </Card>

      {/* Recent transactions */}
      <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span className="flex items-center">
              <CreditCard className="h-5 w-5 mr-2 text-blue-500" />
              Recent Transactions
            </span>
            <Badge variant="outline">{transactions.length}</Badge>
          </CardTitle>
          <CardDescription>Latest payment records across all tenants</CardDescription>
        </CardHeader>
        <CardContent>
          {transactions.length === 0 ? (
            <div className="text-center py-8">
              <CheckCircle className="h-8 w-8 text-gray-400 mx-auto mb-2" />
              <p className="text-gray-600 dark:text-gray-400 text-sm">No transactions yet</p>
            </div>
          ) : (
            <div className="space-y-3">
              {transactions.map((tx) => (
                <div
                  key={tx._id}
                  className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50"
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                      {tx.gateway_payment_id}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                      {tx.gateway} · {tx.plan_type} ·{' '}
                      {tx.paid_at
                        ? new Date(tx.paid_at).toLocaleDateString('en-IN')
                        : new Date(tx.createdAt).toLocaleDateString('en-IN')}
                    </p>
                    {tx.failure_reason && (
                      <p className="text-xs text-red-500 mt-0.5">{tx.failure_reason}</p>
                    )}
                  </div>
                  <div className="flex items-center gap-3 ml-4 flex-shrink-0">
                    <span className="text-sm font-semibold text-gray-900 dark:text-white">
                      {formatINR(tx.amount)}
                    </span>
                    <Badge variant={statusBadge(tx.status)}>{tx.status}</Badge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

    </div>
  )
}
