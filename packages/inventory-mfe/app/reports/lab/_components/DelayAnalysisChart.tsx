'use client'

import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { useLabDelay } from '../../_hooks/useLabReports'
import { ReportCsvExportButton } from '../../_components/ReportCsvExportButton'

export function DelayAnalysisChart({ storeId, dateFrom, dateTo }: { storeId: string; dateFrom: string; dateTo: string }) {
  const { data, loading, error, refetch } = useLabDelay(storeId, dateFrom, dateTo)

  if (!storeId || !dateFrom || !dateTo) {
    return <p className="py-8 text-center text-sm text-gray-400">Store and date range required.</p>
  }
  if (loading) {
    return (
      <div className="flex h-48 items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-blue-600 border-t-transparent" />
      </div>
    )
  }
  if (error) {
    return (
      <div className="rounded border border-red-200 bg-red-50 p-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950/30 dark:text-red-200">
        ⚠ {error}
        <button type="button" className="ml-2 underline" onClick={() => void refetch()}>
          Retry
        </button>
      </div>
    )
  }
  if (!data) return <p className="text-sm text-gray-400">No delay data.</p>

  const chartData = data.byStage.map((s) => ({
    stage: s.stage,
    breachRate: s.slaBreachRate,
    avgDelay: s.avgDelayHours,
  }))

  return (
    <div className="space-y-4">
      <ReportCsvExportButton
        endpoint="/api/analytics/lab/delay"
        params={{ storeId, dateFrom, dateTo }}
        filenameBase="lab-delay"
        disabled={!storeId || !dateFrom || !dateTo}
      />
      <p className="text-sm text-gray-600 dark:text-gray-300">
        Overall breach rate: <strong>{data.summary.overallBreachRate}%</strong> · Worst stage:{' '}
        <strong>{data.summary.worstStage}</strong>
      </p>
      <div className="h-72 w-full min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" className="opacity-40" />
            <XAxis dataKey="stage" tick={{ fontSize: 10 }} />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="breachRate" name="Breach %" fill="#f97316" />
            <Bar dataKey="avgDelay" name="Avg delay (h)" fill="#6366f1" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
