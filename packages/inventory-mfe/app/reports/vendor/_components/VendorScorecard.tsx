'use client'

import { useVendorScorecard } from '../../_hooks/useVendorReports'
import { ReportCsvExportButton } from '../../_components/ReportCsvExportButton'

export function VendorScorecard({ dateFrom, dateTo }: { dateFrom: string; dateTo: string }) {
  const { data, loading, error, refetch } = useVendorScorecard(dateFrom, dateTo)

  if (!dateFrom || !dateTo) {
    return <p className="py-8 text-center text-sm text-gray-400">Pick a date range.</p>
  }
  if (loading) {
    return (
      <div className="flex h-40 items-center justify-center">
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
  if (!data) return <p className="text-sm text-gray-400">No vendor scorecard data.</p>

  return (
    <div className="space-y-3">
      <ReportCsvExportButton
        endpoint="/api/analytics/vendor/scorecard"
        params={{ dateFrom, dateTo }}
        filenameBase="vendor-scorecard"
        disabled={!dateFrom || !dateTo}
      />
      <div className="overflow-x-auto rounded border dark:border-gray-700">
        <table className="w-full min-w-[720px] text-sm">
          <thead className="bg-gray-50 dark:bg-gray-900">
            <tr className="text-left text-gray-600">
              <th className="p-2">Vendor</th>
              <th className="p-2">Orders</th>
              <th className="p-2">On-time %</th>
              <th className="p-2">Score</th>
              <th className="p-2">Grade</th>
            </tr>
          </thead>
          <tbody>
            {data.vendors.map((v) => (
              <tr key={v.vendorId} className="border-t border-gray-100 dark:border-gray-800">
                <td className="p-2 font-medium">{v.vendorName}</td>
                <td className="p-2">{v.totalOrders}</td>
                <td className="p-2">{v.onTimeRate}%</td>
                <td className="p-2">{v.score}</td>
                <td className="p-2">{v.grade}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
