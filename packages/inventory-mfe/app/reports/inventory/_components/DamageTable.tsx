'use client'

import { useDamageReport } from '../../_hooks/useInventoryReports'
import { ReportCsvExportButton } from '../../_components/ReportCsvExportButton'

export function DamageTable({ storeId, dateFrom, dateTo }: { storeId: string; dateFrom: string; dateTo: string }) {
  const { data, loading, error, refetch } = useDamageReport(storeId, dateFrom, dateTo)

  if (!storeId || !dateFrom || !dateTo) {
    return <p className="py-8 text-center text-sm text-gray-400">Select store and date range.</p>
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
      <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800 dark:border-red-900 dark:bg-red-950/30 dark:text-red-200">
        ⚠ {error}
        <button type="button" className="ml-3 underline" onClick={() => void refetch()}>
          Retry
        </button>
      </div>
    )
  }
  if (!data) return <p className="py-16 text-center text-sm text-gray-400">No data</p>

  return (
    <div className="space-y-4">
      <ReportCsvExportButton
        endpoint="/api/analytics/inventory/damage"
        params={{ storeId, dateFrom, dateTo }}
        filenameBase="inventory-damage"
        disabled={!storeId || !dateFrom || !dateTo}
      />
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 text-sm">
        <div className="rounded border p-2 dark:border-gray-700">Entries: {data.summary.totalEntries}</div>
        <div className="rounded border p-2 dark:border-gray-700">Cost: ₹{data.summary.totalCost.toLocaleString('en-IN')}</div>
      </div>
      <div className="overflow-x-auto rounded border dark:border-gray-700">
        <table className="w-full min-w-[720px] text-sm">
          <thead className="bg-gray-50 dark:bg-gray-900">
            <tr className="text-left text-gray-600">
              <th className="p-2">Date</th>
              <th className="p-2">Type</th>
              <th className="p-2">Qty</th>
              <th className="p-2">Cost</th>
              <th className="p-2">Fine</th>
              <th className="p-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {data.entries.map((e) => (
              <tr key={e.damageId} className="border-t border-gray-100 dark:border-gray-800">
                <td className="p-2">{e.date}</td>
                <td className="p-2">{e.type}</td>
                <td className="p-2">{e.qty}</td>
                <td className="p-2">₹{e.totalCost.toLocaleString('en-IN')}</td>
                <td className="p-2">{e.fineDecision}</td>
                <td className="p-2">{e.reviewStatus}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
