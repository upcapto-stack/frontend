'use client'

import { useDeadStock } from '../../_hooks/useInventoryReports'
import { ReportCsvExportButton } from '../../_components/ReportCsvExportButton'

export function DeadStockTable({ storeId }: { storeId: string }) {
  const { data, loading, error, refetch } = useDeadStock(storeId)

  if (!storeId) {
    return <p className="py-8 text-center text-sm text-gray-400">Enter a store ID to load this report.</p>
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
        endpoint="/api/analytics/inventory/dead-stock"
        params={{ storeId }}
        filenameBase="dead-stock"
        disabled={!storeId}
      />
      <p className="text-sm text-gray-600 dark:text-gray-300">
        Total value: <strong>{data.currency}</strong> {data.totalDeadStockValue.toLocaleString('en-IN')} · Generated{' '}
        {new Date(data.generatedAt).toLocaleString('en-IN')}
      </p>
      <div className="overflow-x-auto rounded border dark:border-gray-700">
        <table className="w-full min-w-[720px] text-sm">
          <thead className="bg-gray-50 dark:bg-gray-900">
            <tr className="text-left text-gray-600">
              <th className="p-2">Brand</th>
              <th className="p-2">Model</th>
              <th className="p-2">Qty</th>
              <th className="p-2">Days idle</th>
              <th className="p-2">Value</th>
              <th className="p-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {data.items.map((it) => (
              <tr key={it.lensMasterId} className="border-t border-gray-100 dark:border-gray-800">
                <td className="p-2">{it.brand}</td>
                <td className="p-2">{it.model}</td>
                <td className="p-2">{it.physicalQty}</td>
                <td className="p-2">{it.daysSinceLastSold}</td>
                <td className="p-2">₹{it.totalEstimatedValue.toLocaleString('en-IN')}</td>
                <td className="p-2 text-xs">{it.suggestedAction}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
