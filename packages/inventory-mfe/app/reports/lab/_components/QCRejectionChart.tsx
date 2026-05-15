'use client'

import { Pie, PieChart, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts'
import { useQCRejections } from '../../_hooks/useLabReports'
import { ReportCsvExportButton } from '../../_components/ReportCsvExportButton'

const COLORS = ['#6366f1', '#22c55e', '#f97316', '#ec4899', '#14b8a6']

export function QCRejectionChart({ storeId, dateFrom, dateTo }: { storeId: string; dateFrom: string; dateTo: string }) {
  const { data, loading, error, refetch } = useQCRejections(storeId, dateFrom, dateTo)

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
  if (!data) return <p className="text-sm text-gray-400">No QC data.</p>

  const pieData = data.byReason.map((r) => ({ name: r.reason, value: r.count }))

  return (
    <div className="space-y-4">
      <ReportCsvExportButton
        endpoint="/api/analytics/lab/qc-rejections"
        params={{ storeId, dateFrom, dateTo }}
        filenameBase="lab-qc-rejections"
        disabled={!storeId || !dateFrom || !dateTo}
      />
      <p className="text-sm text-gray-600 dark:text-gray-300">
        Total rejections: <strong>{data.totalRejections}</strong> · Rate: <strong>{data.rejectionRate}%</strong>
      </p>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
              {pieData.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="overflow-x-auto rounded border dark:border-gray-700">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 dark:bg-gray-900">
            <tr className="text-left text-gray-600">
              <th className="p-2">Lab</th>
              <th className="p-2">Rejections</th>
              <th className="p-2">Rate</th>
            </tr>
          </thead>
          <tbody>
            {data.byVendorLab.map((l) => (
              <tr key={l.labName} className="border-t border-gray-100 dark:border-gray-800">
                <td className="p-2">{l.labName}</td>
                <td className="p-2">{l.rejections}</td>
                <td className="p-2">{l.rate}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
