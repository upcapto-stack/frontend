'use client'

import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { useLabBreakage } from '../../_hooks/useLabReports'
import { ReportCsvExportButton } from '../../_components/ReportCsvExportButton'

export function BreakageValueChart({ storeId, dateFrom, dateTo }: { storeId: string; dateFrom: string; dateTo: string }) {
  const { data, loading, error, refetch } = useLabBreakage(storeId, dateFrom, dateTo)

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
  if (!data) return <p className="text-sm text-gray-400">No breakage data.</p>

  return (
    <div className="space-y-4">
      <ReportCsvExportButton
        endpoint="/api/analytics/lab/breakage-value"
        params={{ storeId, dateFrom, dateTo }}
        filenameBase="lab-breakage-value"
        disabled={!storeId || !dateFrom || !dateTo}
      />
      <p className="text-sm text-gray-600 dark:text-gray-300">
        Total: <strong>{data.totalBreakages}</strong> · Value: ₹{data.totalValue.toLocaleString('en-IN')}
      </p>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data.byType}>
            <CartesianGrid strokeDasharray="3 3" className="opacity-40" />
            <XAxis dataKey="type" tick={{ fontSize: 10 }} />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="count" name="Count" fill="#6366f1" />
            <Bar dataKey="value" name="Value ₹" fill="#22c55e" />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="overflow-x-auto rounded border dark:border-gray-700">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 dark:bg-gray-900">
            <tr className="text-left text-gray-600">
              <th className="p-2">Staff</th>
              <th className="p-2">Breakages</th>
              <th className="p-2">Value</th>
            </tr>
          </thead>
          <tbody>
            {data.byStaff.map((s) => (
              <tr key={s.employeeId} className="border-t border-gray-100 dark:border-gray-800">
                <td className="p-2">{s.name}</td>
                <td className="p-2">{s.breakages}</td>
                <td className="p-2">₹{s.value.toLocaleString('en-IN')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
