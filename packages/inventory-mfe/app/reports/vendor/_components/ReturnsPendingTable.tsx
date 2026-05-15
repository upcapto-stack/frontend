'use client'

import { useVendorReturnsPending } from '../../_hooks/useVendorReports'
import { ReportCsvExportButton } from '../../_components/ReportCsvExportButton'

export function ReturnsPendingTable() {
  const { data, loading, error, refetch } = useVendorReturnsPending('7')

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
  if (!data) return <p className="text-sm text-gray-400">No returns pending.</p>

  return (
    <div className="space-y-2">
      <ReportCsvExportButton
        endpoint="/api/analytics/vendor/return-pending"
        params={{ minDays: '7' }}
        filenameBase="vendor-returns-pending"
      />
      <p className="text-sm text-gray-600 dark:text-gray-300">
        Pending: <strong>{data.totalPending}</strong> · Value: ₹{data.totalValuePending.toLocaleString('en-IN')}
      </p>
      <div className="overflow-x-auto rounded border dark:border-gray-700">
        <table className="w-full min-w-[640px] text-sm">
          <thead className="bg-gray-50 dark:bg-gray-900">
            <tr className="text-left text-gray-600">
              <th className="p-2">Vendor</th>
              <th className="p-2">Reason</th>
              <th className="p-2">Days</th>
              <th className="p-2">Value</th>
              <th className="p-2">Urgency</th>
            </tr>
          </thead>
          <tbody>
            {data.returns.map((r) => (
              <tr key={r.returnId} className="border-t border-gray-100 dark:border-gray-800">
                <td className="p-2">{r.vendorName}</td>
                <td className="p-2">{r.returnReason}</td>
                <td className="p-2">{r.daysPending}</td>
                <td className="p-2">₹{r.estimatedValue.toLocaleString('en-IN')}</td>
                <td className="p-2 capitalize">{r.urgency}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
