'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { buildModuleUrl } from '@etelios/shared/lib/cross-module-navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { MonthPicker } from '@/app/reports/_components/MonthPicker'
import { ExportCSVButton } from '@/app/reports/_components/ExportCSVButton'
import { EmptyReportState, ErrorBanner, LoadingSpinner } from '@/app/reports/_components/ReportStates'
import { PlanGateMessage } from '@/app/reports/_components/PlanGateMessage'
import { useClientMounted } from '@/app/reports/_hooks/useClientMounted'
import { useSalesPlStatementQuery } from '@/hooks/useSalesPlStatementQuery'
import { canViewPLReports } from '@/lib/reports-entitlements'
import { useAuthStore } from '@etelios/shared/stores'
import { ArrowRight, LineChart, Store, TrendingUp } from 'lucide-react'

const CATEGORY_CHART_H = 240

function monthKey(d: Date) {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  return `${y}-${m}`
}

export default function SalesReportsPlPage() {
  const mounted = useClientMounted()
  const token = useAuthStore((s) => s.token)
  const canPl = canViewPLReports(token)
  const [month, setMonth] = useState(monthKey(new Date()))
  const [applied, setApplied] = useState(monthKey(new Date()))

  const plQ = useSalesPlStatementQuery(applied, canPl)

  const categoryBars = useMemo(() => {
    const rows = plQ.data?.revenue.byCategory ?? []
    return rows.map((r) => ({ category: r.category, amount: r.amount }))
  }, [plQ.data])

  const financePlUrl = buildModuleUrl('financial', '/reports/finance')
  const inventoryReportsUrl = buildModuleUrl('financial', '/reports/inventory')

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Sales reports</h2>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Month KPIs from P&amp;L revenue, category mix, and shortcuts to POS, inventory, and finance apps.
        </p>
      </div>

      {!mounted ? (
        <LoadingSpinner label="Loading session…" />
      ) : (
        <>
          <div className="flex flex-wrap items-end gap-3">
            <MonthPicker value={month} onChange={setMonth} label="Month" />
            <Button type="button" onClick={() => setApplied(month)}>
              Apply
            </Button>
            <ExportCSVButton
              path="/api/financial/reports/pl"
              params={{ month: applied }}
              filenameBase="sales-pl-export"
              disabled={!canPl}
            />
          </div>

          {!canPl ? (
            <PlanGateMessage feature="Sales KPIs (P&amp;L-backed)" requiredPlan="ENTERPRISE" />
          ) : plQ.isLoading ? (
            <LoadingSpinner />
          ) : plQ.error ? (
            <ErrorBanner message={plQ.error.message} onRetry={() => void plQ.refetch()} />
          ) : plQ.data ? (
            <>
              <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                {(
                  [
                    ['Gross sales', `₹${plQ.data.revenue.grossSales.toLocaleString('en-IN')}`],
                    ['Net sales', `₹${plQ.data.revenue.netSales.toLocaleString('en-IN')}`],
                    ['Gross margin', `${plQ.data.grossMarginPct}%`],
                    ['Operating profit', `₹${plQ.data.operatingProfit.toLocaleString('en-IN')}`],
                  ] as const
                ).map(([k, v]) => (
                  <div key={k} className="rounded-lg border p-4 dark:border-gray-700">
                    <p className="text-xs text-gray-500">{k}</p>
                    <p className="text-lg font-semibold text-gray-900 dark:text-white">{v}</p>
                    <p className="mt-1 text-[10px] text-gray-400">P&amp;L month {plQ.data.month}</p>
                  </div>
                ))}
              </div>

              <div className="min-w-0 rounded-lg border p-2 dark:border-gray-700">
                <p className="mb-2 text-xs text-gray-500">Revenue by category (from P&amp;L)</p>
                <div className="w-full min-w-0" style={{ height: CATEGORY_CHART_H }}>
                  <ResponsiveContainer width="100%" height={CATEGORY_CHART_H} minWidth={0}>
                    <BarChart data={categoryBars} margin={{ top: 4, right: 8, left: 0, bottom: 4 }}>
                      <CartesianGrid strokeDasharray="3 3" className="opacity-40" />
                      <XAxis dataKey="category" tick={{ fontSize: 10 }} interval={0} angle={-25} textAnchor="end" height={70} />
                      <YAxis width={48} />
                      <Tooltip formatter={(v) => [`₹${Number(v ?? 0).toLocaleString('en-IN')}`, 'Amount']} />
                      <Legend />
                      <Bar dataKey="amount" name="₹" fill="#6366f1" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="flex items-center gap-2 text-base">
                      <LineChart className="h-5 w-5 text-blue-600" />
                      Full P&amp;L &amp; GST
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
                    <p>Open finance reports for statement detail, GST, and PDF export.</p>
                    <Button asChild variant="secondary" className="w-full">
                      <a href={financePlUrl} target="_blank" rel="noopener noreferrer">
                        Open finance reports <ArrowRight className="ml-2 inline h-4 w-4" />
                      </a>
                    </Button>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="flex items-center gap-2 text-base">
                      <Store className="h-5 w-5 text-amber-600" />
                      Store &amp; inventory
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
                    <p>Lens power, CL stock, dead stock, and damage tie sales to stock health.</p>
                    <Button asChild variant="secondary" className="w-full">
                      <a href={inventoryReportsUrl} target="_blank" rel="noopener noreferrer">
                        Inventory reports (Finance) <ArrowRight className="ml-2 inline h-4 w-4" />
                      </a>
                    </Button>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="flex items-center gap-2 text-base">
                      <TrendingUp className="h-5 w-5 text-green-600" />
                      POS workspace
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
                    <p>Registers, billing, and optical flows in this app.</p>
                    <Button asChild variant="secondary" className="w-full">
                      <Link href="/pos/dashboard">
                        Open POS dashboard <ArrowRight className="ml-2 inline h-4 w-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </>
          ) : (
            <EmptyReportState />
          )}
        </>
      )}
    </div>
  )
}
