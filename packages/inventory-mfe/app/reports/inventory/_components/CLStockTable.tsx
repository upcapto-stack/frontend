'use client'

import { useCLStock } from '../../_hooks/useInventoryReports'
import { ReportCsvExportButton } from '../../_components/ReportCsvExportButton'

export function CLStockTable({ storeId }: { storeId: string }) {
  const { data, loading, error, refetch } = useCLStock({ storeId })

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
    <div className="space-y-6">
      <ReportCsvExportButton
        endpoint="/api/analytics/inventory/cl-stock"
        params={{ storeId }}
        filenameBase="cl-stock"
        disabled={!storeId}
      />
      <div className="grid grid-cols-3 gap-3">
        <div className="rounded border p-3 dark:border-gray-700">
          <p className="text-xs text-gray-500">Variants</p>
          <p className="text-xl font-semibold">{data.summary.totalVariants}</p>
        </div>
        <div className="rounded border p-3 dark:border-gray-700">
          <p className="text-xs text-gray-500">Units</p>
          <p className="text-xl font-semibold">{data.summary.totalUnits}</p>
        </div>
        <div className="rounded border p-3 dark:border-gray-700">
          <p className="text-xs text-gray-500">Below reorder</p>
          <p className="text-xl font-semibold text-amber-600">{data.summary.belowReorderCount}</p>
        </div>
      </div>
      {Object.entries(data.byModality).map(([mod, rows]) => (
        <div key={mod}>
          <h3 className="mb-2 text-sm font-semibold capitalize text-gray-800 dark:text-gray-200">{mod}</h3>
          <div className="overflow-x-auto rounded border dark:border-gray-700">
            <table className="w-full min-w-[600px] text-sm">
              <thead className="bg-gray-50 dark:bg-gray-900">
                <tr className="text-left text-gray-600">
                  <th className="p-2">Brand</th>
                  <th className="p-2">Model</th>
                  <th className="p-2">Power</th>
                  <th className="p-2">Boxes</th>
                  <th className="p-2">Available</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.clMasterId} className="border-t border-gray-100 dark:border-gray-800">
                    <td className="p-2">{r.brand}</td>
                    <td className="p-2">{r.model}</td>
                    <td className="p-2">{r.power}</td>
                    <td className="p-2">{r.boxQty}</td>
                    <td className="p-2">{r.availableBoxes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  )
}
