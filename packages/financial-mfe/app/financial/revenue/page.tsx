'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useRevenue, useRevenueSummary } from '@/hooks/useRevenue'
import { Loader2 } from 'lucide-react'

function formatINR(val: number) {
  return `₹${val.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`
}

export default function FinancialRevenueDashboardPage() {
  const today = new Date().toISOString().slice(0, 10)
  const firstOfMonth = `${today.slice(0, 7)}-01`
  const [dateFrom, setDateFrom] = useState(firstOfMonth)
  const [dateTo, setDateTo] = useState(today)
  const [storeId, setStoreId] = useState('')

  const filterBase = useMemo(
    () => ({
      ...(storeId.trim() ? { storeId: storeId.trim() } : {}),
      dateFrom,
      dateTo,
    }),
    [storeId, dateFrom, dateTo]
  )

  const revQ = useRevenue({ ...filterBase, page: 1, limit: 50 })
  const sumQ = useRevenueSummary(filterBase)

  const summary = revQ.data?.summary ?? {
    totalRevenue: 0,
    totalPaid: 0,
    totalDue: 0,
  }
  const gstTotal = useMemo(() => {
    const records = revQ.data?.records ?? []
    return records.reduce((s, r) => s + (r.gstAmt || 0), 0)
  }, [revQ.data])

  const chartData = useMemo(
    () =>
      (sumQ.data ?? []).map((d) => ({
        date: d.id.length >= 10 ? d.id.slice(5) : d.id,
        revenue: d.revenue,
        collected: d.collected,
        due: d.due,
      })),
    [sumQ.data]
  )

  const records = revQ.data?.records ?? []

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-4 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Revenue dashboard</h1>
          <p className="text-sm text-gray-500">GST billing & optical revenue (financial-service)</p>
        </div>
        <Button variant="outline" size="sm" asChild>
          <Link href="/financial">← Financial hub</Link>
        </Button>
      </div>

      <Card>
        <CardContent className="grid gap-4 p-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Label className="text-xs text-gray-500">Store ID</Label>
            <Input value={storeId} onChange={(e) => setStoreId(e.target.value)} placeholder="Optional" />
          </div>
          <div>
            <Label className="text-xs text-gray-500">From</Label>
            <Input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} />
          </div>
          <div>
            <Label className="text-xs text-gray-500">To</Label>
            <Input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} />
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Total revenue', value: summary.totalRevenue, color: 'text-blue-700 dark:text-blue-300' },
          { label: 'Collected', value: summary.totalPaid, color: 'text-green-700 dark:text-green-300' },
          { label: 'Outstanding due', value: summary.totalDue, color: 'text-orange-600' },
          { label: 'GST (page sum)', value: gstTotal, color: 'text-purple-700 dark:text-purple-300' },
        ].map((c) => (
          <Card key={c.label}>
            <CardContent className="p-4">
              <p className="text-sm text-gray-500">{c.label}</p>
              <p className={`mt-1 text-2xl font-bold ${c.color}`}>{formatINR(c.value)}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {sumQ.isLoading || revQ.isLoading ? (
        <div className="flex items-center gap-2 text-gray-600">
          <Loader2 className="h-5 w-5 animate-spin" /> Loading…
        </div>
      ) : null}
      {(sumQ.error || revQ.error) && (
        <div className="rounded border border-red-200 bg-red-50 p-3 text-sm text-red-800">
          {sumQ.error?.message || revQ.error?.message}
        </div>
      )}

      {chartData.length > 0 ? (
        <Card>
          <CardHeader>
            <CardTitle>Daily revenue</CardTitle>
          </CardHeader>
          <CardContent className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 8, right: 16, bottom: 8, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-700" />
                <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                <YAxis tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} tick={{ fontSize: 11 }} width={48} />
                <Tooltip
                  formatter={(v) => (typeof v === 'number' ? formatINR(v) : String(v ?? ''))}
                />
                <Bar dataKey="revenue" name="Revenue" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="collected" name="Collected" fill="#22c55e" radius={[4, 4, 0, 0]} />
                <Bar dataKey="due" name="Due" fill="#f97316" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      ) : null}

      <Card>
        <CardHeader>
          <CardTitle>Recent transactions</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto p-0">
          <table className="w-full min-w-[800px] text-sm">
            <thead className="border-b bg-gray-50 dark:border-gray-800 dark:bg-gray-900">
              <tr>
                <th className="p-3 text-left">Source</th>
                <th className="p-3 text-left">Invoice</th>
                <th className="p-3 text-left">Order</th>
                <th className="p-3 text-right">Total</th>
                <th className="p-3 text-right">Paid</th>
                <th className="p-3 text-right">Due</th>
                <th className="p-3 text-center">GST</th>
                <th className="p-3 text-left">Date</th>
              </tr>
            </thead>
            <tbody>
              {records.map((r) => (
                <tr key={r.id} className="border-t hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-900/60">
                  <td className="p-3">
                    <span className="rounded bg-blue-50 px-2 py-0.5 text-xs text-blue-700 dark:bg-blue-950 dark:text-blue-200">
                      {r.source}
                    </span>
                  </td>
                  <td className="p-3 font-mono text-xs">{r.invoiceNo ?? '—'}</td>
                  <td className="p-3">{r.orderNo ?? '—'}</td>
                  <td className="p-3 text-right">{formatINR(r.totalAmt)}</td>
                  <td className="p-3 text-right text-green-700 dark:text-green-400">{formatINR(r.paidAmt)}</td>
                  <td className="p-3 text-right text-orange-600">
                    {r.dueAmt > 0 ? formatINR(r.dueAmt) : '—'}
                  </td>
                  <td className="p-3 text-center">{r.gstInvoice ? '✓' : '—'}</td>
                  <td className="p-3 text-xs text-gray-500">
                    {r.createdAt ? new Date(r.createdAt).toLocaleDateString('en-IN') : '—'}
                  </td>
                </tr>
              ))}
              {!revQ.isLoading && records.length === 0 ? (
                <tr>
                  <td colSpan={8} className="p-8 text-center text-gray-500">
                    No revenue records in this range.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  )
}
