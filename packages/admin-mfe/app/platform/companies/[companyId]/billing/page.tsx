'use client'

import { useState, useEffect, useCallback, use } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import AdminLayout from '@/components/layout/AdminLayout'
import {
  ArrowLeft, DollarSign, FileText, Eye, Palette, Loader2,
  AlertTriangle, RefreshCw, CheckCircle, Clock, Ban, ExternalLink, Receipt
} from 'lucide-react'
import { getTenantBilling } from '@/lib/api/super-admin-api'
import type { BillingRecord, TenantBillingSummary } from '@/lib/api/super-admin.types'

interface CompanyBillingPageProps {
  params: Promise<{ companyId: string }>
}

function formatINR(paise: number | null | undefined): string {
  const n = typeof paise === 'number' && Number.isFinite(paise) ? paise : 0
  return `₹${(n / 100).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

function formatDate(iso: string | null): string {
  if (!iso) return '—'
  return new Date(iso).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })
}

function statusBadge(status: BillingRecord['status'] | undefined) {
  switch (status) {
    case 'paid':
      return <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400"><CheckCircle className="h-3 w-3 mr-1" />Paid</Badge>
    case 'pending':
      return <Badge className="bg-amber-100 text-amber-800 dark:bg-amber-900/20 dark:text-amber-400"><Clock className="h-3 w-3 mr-1" />Pending</Badge>
    case 'overdue':
      return <Badge className="bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400"><AlertTriangle className="h-3 w-3 mr-1" />Overdue</Badge>
    case 'failed':
      return <Badge className="bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400"><Ban className="h-3 w-3 mr-1" />Failed</Badge>
    case 'refunded':
      return <Badge className="bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-gray-300">Refunded</Badge>
    default:
      return <Badge variant="outline">Unknown</Badge>
  }
}

export default function CompanyBillingPage({ params }: CompanyBillingPageProps) {
  const router = useRouter()
  const resolvedParams = use(params)
  const [summary, setSummary] = useState<TenantBillingSummary | null>(null)
  const [invoices, setInvoices] = useState<BillingRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchBilling = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const res = await getTenantBilling(resolvedParams.companyId)
      setSummary(res?.summary ?? null)
      setInvoices(Array.isArray(res?.invoices) ? res.invoices : [])
    } catch (err: unknown) {
      const e = err as { error?: { message?: string } }
      setError(e?.error?.message ?? 'Failed to load billing data')
    } finally {
      setLoading(false)
    }
  }, [resolvedParams.companyId])

  useEffect(() => { fetchBilling() }, [fetchBilling])

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <Loader2 className="h-8 w-8 animate-spin text-blue-500 mx-auto mb-3" />
            <p className="text-gray-700 dark:text-gray-300">Loading billing data...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  if (error) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <AlertTriangle className="mx-auto h-12 w-12 text-orange-500 mb-4" />
            <h3 className="text-sm font-medium text-gray-900 dark:text-gray-100 mb-1">Failed to load billing</h3>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400 mb-4">{error}</p>
            <div className="flex gap-2 justify-center">
              <Button variant="outline" onClick={() => router.back()}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Go Back
              </Button>
              <Button onClick={fetchBilling}>
                <RefreshCw className="h-4 w-4 mr-2" />
                Retry
              </Button>
            </div>
          </div>
        </div>
      </AdminLayout>
    )
  }

  const mrr = summary?.mrr ?? 0
  const overdueAmount = summary?.overdue_amount ?? 0
  const overdueCount = summary?.overdue_count ?? 0
  const totalInvoices = summary?.total_invoices ?? (invoices ?? []).length

  return (
    <AdminLayout>
      <div className="p-4 sm:p-6 lg:p-8">

        {/* Header */}
        <div className="mb-6 lg:mb-8">
          <div className="flex items-center space-x-4 mb-4">
            <Button
              variant="outline"
              onClick={() => router.push(`/platform/companies/${resolvedParams.companyId}/overview`)}
              className="flex items-center space-x-2"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Overview</span>
            </Button>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                Billing
              </h1>
              <Badge className="bg-yellow-500/20 text-yellow-700 border-yellow-500/50 dark:text-yellow-300">
                READ-ONLY
              </Badge>
            </div>
            <div className="flex items-center space-x-2">
              <Link href={`/platform/companies/${resolvedParams.companyId}/overview`}>
                <Button variant="outline" size="sm">
                  <Eye className="h-4 w-4 mr-2" />
                  Overview
                </Button>
              </Link>
              <Link href={`/platform/companies/${resolvedParams.companyId}/branding`}>
                <Button variant="outline" size="sm">
                  <Palette className="h-4 w-4 mr-2" />
                  Branding
                </Button>
              </Link>
            </div>
          </div>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Platform Admin — READ-ONLY billing history for this tenant. Billing management is tenant-operational.
          </p>
        </div>

        {/* Summary cards (from backend summary) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 lg:mb-8">

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-gray-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">MRR</CardTitle>
              <div className="bg-green-100 dark:bg-green-900/20 p-2 rounded-lg">
                <DollarSign className="h-4 w-4 text-green-600 dark:text-green-400" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">{formatINR(mrr)}</div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Monthly recurring revenue</p>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-gray-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">Overdue Amount</CardTitle>
              <div className="bg-red-100 dark:bg-red-900/20 p-2 rounded-lg">
                <AlertTriangle className="h-4 w-4 text-red-600 dark:text-red-400" />
              </div>
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${overdueAmount > 0 ? 'text-red-600' : 'text-gray-900 dark:text-white'}`}>
                {formatINR(overdueAmount)}
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Past due payments</p>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-gray-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">Overdue Invoices</CardTitle>
              <div className="bg-amber-100 dark:bg-amber-900/20 p-2 rounded-lg">
                <Clock className="h-4 w-4 text-amber-600 dark:text-amber-400" />
              </div>
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${overdueCount > 0 ? 'text-red-600' : 'text-gray-900 dark:text-white'}`}>
                {(overdueCount ?? 0).toLocaleString('en-IN')}
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Count past due</p>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-gray-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Invoices</CardTitle>
              <div className="bg-blue-100 dark:bg-blue-900/20 p-2 rounded-lg">
                <Receipt className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {(totalInvoices ?? 0).toLocaleString('en-IN')}
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">All-time billing records</p>
            </CardContent>
          </Card>

        </div>

        {/* Invoice list */}
        <Card className="bg-white dark:bg-white/10 backdrop-blur-sm border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="flex items-center text-gray-900 dark:text-white">
              <FileText className="h-5 w-5 mr-2 text-blue-500" />
              Billing History
            </CardTitle>
          </CardHeader>
          <CardContent>
            {(invoices ?? []).length === 0 ? (
              <div className="flex items-center justify-center py-12">
                <div className="text-center">
                  <Receipt className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-900 dark:text-white font-semibold mb-1">No billing records</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">This tenant has no invoices yet.</p>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                {(invoices ?? []).map((r) => (
                  <div
                    key={r?._id}
                    className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg border border-gray-200 dark:border-gray-700"
                  >
                    <div className="flex items-start space-x-4 min-w-0 flex-1">
                      <FileText className="h-5 w-5 text-gray-400 flex-shrink-0 mt-0.5" />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="font-medium text-gray-900 dark:text-white truncate">
                            {r?.gateway_payment_id || r?._id || '—'}
                          </p>
                          {r?.gateway && <Badge variant="outline" className="text-xs capitalize">{r.gateway}</Badge>}
                          {r?.plan_type && <Badge variant="outline" className="text-xs capitalize">{r.plan_type}</Badge>}
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {r?.billing_period_start && r?.billing_period_end
                            ? `${formatDate(r.billing_period_start)} → ${formatDate(r.billing_period_end)}`
                            : `Created ${formatDate(r?.createdAt ?? null)}`}
                        </p>
                        {r?.paid_at && (
                          <p className="text-xs text-gray-400 mt-0.5">
                            Paid on {formatDate(r.paid_at)}
                          </p>
                        )}
                        {r?.failure_reason && (
                          <p className="text-xs text-red-600 mt-0.5">
                            Failure: {r.failure_reason}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 flex-shrink-0 ml-3">
                      <div className="text-right">
                        <p className="text-lg font-semibold text-gray-900 dark:text-white">
                          {formatINR(r?.amount)}
                        </p>
                        <div className="mt-1">{statusBadge(r?.status)}</div>
                      </div>
                      {r?.invoice_url && (
                        <a
                          href={r.invoice_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:text-blue-700 dark:text-blue-400"
                          title="View invoice"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

      </div>
    </AdminLayout>
  )
}
