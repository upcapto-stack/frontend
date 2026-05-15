'use client'

import { useMemo } from 'react'
import { useQueries } from '@tanstack/react-query'
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { EmptyReportState, ErrorBanner, LoadingSpinner } from '@/app/reports/_components/ReportStates'
import { PlanGateMessage } from '@/app/reports/_components/PlanGateMessage'
import { usePLStatementQuery } from '../_hooks/useFinanceReports'
import { lastNMonthKeys } from '../_utils/monthKeys'
import { reportsQueryKeys } from '@/core/api/queryKeys'
import { fetchPLStatement } from '@/core/api/reportsReadsApi'

function fmtCompare(n: number | undefined | null, loading: boolean): string {
  if (loading) return '…'
  if (n === undefined || n === null) return '—'
  return `₹${n.toLocaleString('en-IN')}`
}

function pctCompare(n: number | undefined | null, loading: boolean): string {
  if (loading) return '…'
  if (n === undefined || n === null) return '—'
  return `${n}%`
}

function formatInr(value: number | undefined | null): string {
  const v = typeof value === 'number' && !Number.isNaN(value) ? value : 0
  return v.toLocaleString('en-IN')
}

function formatPct(value: number | undefined | null): string {
  const v = typeof value === 'number' && !Number.isNaN(value) ? value : 0
  return `${v}%`
}

export function PLStatement({
  appliedMonth,
  compareMonth,
  canPl,
}: {
  appliedMonth: string
  compareMonth: string
  canPl: boolean
}) {
  const plQ = usePLStatementQuery(appliedMonth, canPl)
  const plCompareQ = usePLStatementQuery(compareMonth, canPl)

  const sixMonthKeys = useMemo(() => lastNMonthKeys(appliedMonth, 6), [appliedMonth])
  const plHistoryQueries = useQueries({
    queries: sixMonthKeys.map((m) => ({
      queryKey: reportsQueryKeys.pl(m),
      queryFn: () => fetchPLStatement({ month: m }),
      enabled: canPl && Boolean(appliedMonth),
      staleTime: 60_000,
    })),
  })

  const trend6 = useMemo(
    () =>
      sixMonthKeys.map((m, i) => {
        const d = plHistoryQueries[i]?.data
        return {
          month: m,
          netSales: d?.revenue?.netSales ?? 0,
          operatingProfit: d?.operatingProfit ?? 0,
          opex: d?.operatingExpenses?.total ?? 0,
        }
      }),
    [sixMonthKeys, plHistoryQueries]
  )

  const cmp = plCompareQ.data
  const cmpLoading = plCompareQ.isFetching && !cmp

  if (!canPl) {
    return <PlanGateMessage feature="P&amp;L statement" requiredPlan="ENTERPRISE" />
  }
  if (plQ.isLoading) {
    return <LoadingSpinner />
  }
  if (plQ.error) {
    return <ErrorBanner message={plQ.error.message} onRetry={() => void plQ.refetch()} />
  }
  if (!plQ.data) {
    return <EmptyReportState />
  }

  const plQData = plQ.data

  return (
    <>
      <div className="overflow-x-auto rounded-lg border text-sm dark:border-gray-700">
        <table className="min-w-full">
          <thead>
            <tr className="bg-gray-50 dark:bg-gray-800">
              <th className="px-2 py-2 text-left">Line</th>
              <th className="px-2 py-2 text-right">{plQData.month ?? appliedMonth}</th>
              <th className="px-2 py-2 text-right">{compareMonth}</th>
            </tr>
          </thead>
          <tbody>
            <tr className="bg-gray-100 dark:bg-gray-800/80">
              <td
                colSpan={3}
                className="px-2 py-1.5 text-xs font-semibold uppercase tracking-wide text-gray-700 dark:text-gray-200"
              >
                Revenue
              </td>
            </tr>
            <tr className="border-t">
              <td className="px-2 py-2">Gross sales</td>
              <td className="px-2 py-2 text-right">₹{formatInr(plQData.revenue?.grossSales)}</td>
              <td className="px-2 py-2 text-right text-gray-600 dark:text-gray-400">
                {fmtCompare(cmp?.revenue?.grossSales, cmpLoading)}
              </td>
            </tr>
            <tr className="border-t">
              <td className="px-2 py-2">(−) Returns</td>
              <td className="px-2 py-2 text-right">₹{formatInr(plQData.revenue?.returns)}</td>
              <td className="px-2 py-2 text-right text-gray-600 dark:text-gray-400">
                {fmtCompare(cmp?.revenue?.returns, cmpLoading)}
              </td>
            </tr>
            <tr className="border-t font-medium">
              <td className="px-2 py-2">Net sales</td>
              <td className="px-2 py-2 text-right">₹{formatInr(plQData.revenue?.netSales)}</td>
              <td className="px-2 py-2 text-right text-gray-600 dark:text-gray-400">
                {fmtCompare(cmp?.revenue?.netSales, cmpLoading)}
              </td>
            </tr>
            <tr className="bg-gray-100 dark:bg-gray-800/80">
              <td
                colSpan={3}
                className="px-2 py-1.5 text-xs font-semibold uppercase tracking-wide text-gray-700 dark:text-gray-200"
              >
                Cost of sales
              </td>
            </tr>
            <tr className="border-t">
              <td className="px-2 py-2">Cost of goods sold</td>
              <td className="px-2 py-2 text-right">₹{formatInr(plQData.directCosts?.costOfGoods)}</td>
              <td className="px-2 py-2 text-right text-gray-600 dark:text-gray-400">
                {fmtCompare(cmp?.directCosts?.costOfGoods, cmpLoading)}
              </td>
            </tr>
            <tr className="border-t">
              <td className="px-2 py-2">Lab charges</td>
              <td className="px-2 py-2 text-right">₹{formatInr(plQData.directCosts?.labCharges)}</td>
              <td className="px-2 py-2 text-right text-gray-600 dark:text-gray-400">
                {fmtCompare(cmp?.directCosts?.labCharges, cmpLoading)}
              </td>
            </tr>
            <tr className="border-t font-medium">
              <td className="px-2 py-2">Total direct costs</td>
              <td className="px-2 py-2 text-right">₹{formatInr(plQData.directCosts?.total)}</td>
              <td className="px-2 py-2 text-right text-gray-600 dark:text-gray-400">
                {fmtCompare(cmp?.directCosts?.total, cmpLoading)}
              </td>
            </tr>
            <tr className="border-t font-medium">
              <td className="px-2 py-2">Gross profit</td>
              <td className="px-2 py-2 text-right">₹{formatInr(plQData.grossProfit)}</td>
              <td className="px-2 py-2 text-right text-gray-600 dark:text-gray-400">
                {fmtCompare(cmp?.grossProfit, cmpLoading)}
              </td>
            </tr>
            <tr className="border-t">
              <td className="px-2 py-2">Gross margin</td>
              <td className="px-2 py-2 text-right">{formatPct(plQData.grossMarginPct)}</td>
              <td className="px-2 py-2 text-right text-gray-600 dark:text-gray-400">
                {pctCompare(cmp?.grossMarginPct ?? null, cmpLoading)}
              </td>
            </tr>
            <tr className="bg-gray-100 dark:bg-gray-800/80">
              <td
                colSpan={3}
                className="px-2 py-1.5 text-xs font-semibold uppercase tracking-wide text-gray-700 dark:text-gray-200"
              >
                Operating expenses
              </td>
            </tr>
            <tr className="border-t">
              <td className="px-2 py-2">Salaries</td>
              <td className="px-2 py-2 text-right">₹{formatInr(plQData.operatingExpenses?.salaries)}</td>
              <td className="px-2 py-2 text-right text-gray-600 dark:text-gray-400">
                {fmtCompare(cmp?.operatingExpenses?.salaries, cmpLoading)}
              </td>
            </tr>
            <tr className="border-t">
              <td className="px-2 py-2">Rent</td>
              <td className="px-2 py-2 text-right">₹{formatInr(plQData.operatingExpenses?.rent)}</td>
              <td className="px-2 py-2 text-right text-gray-600 dark:text-gray-400">
                {fmtCompare(cmp?.operatingExpenses?.rent, cmpLoading)}
              </td>
            </tr>
            <tr className="border-t">
              <td className="px-2 py-2">Utilities</td>
              <td className="px-2 py-2 text-right">₹{formatInr(plQData.operatingExpenses?.utilities)}</td>
              <td className="px-2 py-2 text-right text-gray-600 dark:text-gray-400">
                {fmtCompare(cmp?.operatingExpenses?.utilities, cmpLoading)}
              </td>
            </tr>
            <tr className="border-t">
              <td className="px-2 py-2">Damages</td>
              <td className="px-2 py-2 text-right">₹{formatInr(plQData.operatingExpenses?.damages)}</td>
              <td className="px-2 py-2 text-right text-gray-600 dark:text-gray-400">
                {fmtCompare(cmp?.operatingExpenses?.damages, cmpLoading)}
              </td>
            </tr>
            <tr className="border-t">
              <td className="px-2 py-2">Complaint expenses</td>
              <td className="px-2 py-2 text-right">₹{formatInr(plQData.operatingExpenses?.complaintExpenses)}</td>
              <td className="px-2 py-2 text-right text-gray-600 dark:text-gray-400">
                {fmtCompare(cmp?.operatingExpenses?.complaintExpenses, cmpLoading)}
              </td>
            </tr>
            <tr className="border-t">
              <td className="px-2 py-2">Other</td>
              <td className="px-2 py-2 text-right">₹{formatInr(plQData.operatingExpenses?.other)}</td>
              <td className="px-2 py-2 text-right text-gray-600 dark:text-gray-400">
                {fmtCompare(cmp?.operatingExpenses?.other, cmpLoading)}
              </td>
            </tr>
            <tr className="border-t font-medium">
              <td className="px-2 py-2">Total OPEX</td>
              <td className="px-2 py-2 text-right">₹{formatInr(plQData.operatingExpenses?.total)}</td>
              <td className="px-2 py-2 text-right text-gray-600 dark:text-gray-400">
                {fmtCompare(cmp?.operatingExpenses?.total, cmpLoading)}
              </td>
            </tr>
            <tr className="border-t font-semibold">
              <td className="px-2 py-2">Operating profit</td>
              <td className="px-2 py-2 text-right">₹{formatInr(plQData.operatingProfit)}</td>
              <td className="px-2 py-2 text-right text-gray-600 dark:text-gray-400">
                {fmtCompare(cmp?.operatingProfit, cmpLoading)}
              </td>
            </tr>
            <tr className="border-t">
              <td className="px-2 py-2">Operating margin</td>
              <td className="px-2 py-2 text-right">{formatPct(plQData.operatingMarginPct)}</td>
              <td className="px-2 py-2 text-right text-gray-600 dark:text-gray-400">
                {pctCompare(cmp?.operatingMarginPct ?? null, cmpLoading)}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="h-64 rounded-lg border p-2 dark:border-gray-700">
        <p className="mb-1 text-xs text-gray-500">Six-month trend: revenue (net sales), OPEX, profit</p>
        <ResponsiveContainer width="100%" height="92%">
          <LineChart data={trend6}>
            <CartesianGrid strokeDasharray="3 3" className="opacity-40" />
            <XAxis dataKey="month" tick={{ fontSize: 10 }} />
            <YAxis />
            <Tooltip formatter={(v) => [`₹${Number(v ?? 0).toLocaleString('en-IN')}`, '']} />
            <Legend />
            <Line type="monotone" dataKey="netSales" name="Revenue" stroke="#3b82f6" strokeWidth={2} dot />
            <Line type="monotone" dataKey="opex" name="OPEX" stroke="#f97316" strokeWidth={2} dot />
            <Line type="monotone" dataKey="operatingProfit" name="Profit" stroke="#22c55e" strokeWidth={2} dot />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </>
  )
}
