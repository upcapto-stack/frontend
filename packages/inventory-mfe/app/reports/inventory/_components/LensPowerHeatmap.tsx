'use client'

import { useState } from 'react'
import { useLensPowerStock } from '../../_hooks/useInventoryReports'
import { ReportCsvExportButton } from '../../_components/ReportCsvExportButton'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

const cellClass = (qty: number, reorder: number) => {
  if (qty === 0) return 'bg-red-100 text-red-800 dark:bg-red-950/40 dark:text-red-200'
  if (qty <= reorder) return 'bg-amber-100 text-amber-900 dark:bg-amber-950/40 dark:text-amber-100'
  return 'bg-green-100 text-green-900 dark:bg-green-950/40 dark:text-green-100'
}

export function LensPowerHeatmap({ storeId }: { storeId: string }) {
  const [brand, setBrand] = useState('')
  const [index, setIndex] = useState('')
  const { data, loading, error, refetch } = useLensPowerStock({ storeId, brand, index })

  if (!storeId) {
    return <p className="py-8 text-center text-sm text-gray-400">Enter a store ID to load this report.</p>
  }
  if (loading) {
    return (
      <div className="flex h-48 items-center justify-center gap-3 text-gray-600">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-blue-600 border-t-transparent" />
        <span className="text-sm">Loading…</span>
      </div>
    )
  }
  if (error) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-4 dark:border-red-900 dark:bg-red-950/30">
        <p className="text-sm text-red-800 dark:text-red-200">⚠ {error}</p>
        <button type="button" className="mt-2 text-sm text-blue-600 underline" onClick={() => void refetch()}>
          Retry
        </button>
      </div>
    )
  }
  if (!data) {
    return <p className="py-16 text-center text-sm text-gray-400">No data available</p>
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-4">
        <div>
          <Label className="text-xs text-gray-500">Brand filter</Label>
          <Input value={brand} onChange={(e) => setBrand(e.target.value)} className="mt-1 w-40" placeholder="Optional" />
        </div>
        <div>
          <Label className="text-xs text-gray-500">Index filter</Label>
          <Input value={index} onChange={(e) => setIndex(e.target.value)} className="mt-1 w-40" placeholder="Optional" />
        </div>
        <div className="flex items-end">
          <ReportCsvExportButton
            endpoint="/api/analytics/inventory/lens-power-stock"
            params={{ storeId, brand, index }}
            filenameBase="lens-power-stock"
            disabled={!storeId}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {[
          { label: 'Total SKUs', value: data.summary.totalSKUs },
          { label: 'Total units', value: data.summary.totalUnits },
          { label: 'Below reorder', value: data.summary.belowReorderCount, warn: true },
          { label: 'Out of stock', value: data.summary.outOfStock, danger: true },
        ].map((c) => (
          <div key={c.label} className="rounded-lg border border-gray-200 p-4 dark:border-gray-700">
            <p className="text-xs text-gray-500">{c.label}</p>
            <p
              className={`mt-1 text-2xl font-semibold ${
                c.danger ? 'text-red-600' : c.warn ? 'text-amber-600' : 'text-gray-900 dark:text-white'
              }`}
            >
              {c.value}
            </p>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        {data.powerGroups.map((g) => (
          <div key={`${g.sphRange}-${g.cylRange}`} className="rounded-lg border border-gray-200 dark:border-gray-700">
            <div className="border-b bg-gray-50 px-3 py-2 text-sm font-medium dark:bg-gray-900">
              SPH {g.sphRange} · CYL {g.cylRange}
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm">
                <thead>
                  <tr className="text-left text-gray-500">
                    <th className="p-2">Brand</th>
                    <th className="p-2">Model</th>
                    <th className="p-2">Index</th>
                    <th className="p-2">SPH</th>
                    <th className="p-2">CYL</th>
                    <th className="p-2">Available</th>
                    <th className="p-2">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {g.items.map((it) => (
                    <tr key={it.lensMasterId} className="border-t border-gray-100 dark:border-gray-800">
                      <td className="p-2">{it.brand}</td>
                      <td className="p-2">{it.model}</td>
                      <td className="p-2">{it.index}</td>
                      <td className="p-2">{it.sph}</td>
                      <td className="p-2">{it.cyl}</td>
                      <td className="p-2">{it.availableQty}</td>
                      <td className={`p-2 text-xs font-medium ${cellClass(it.availableQty, it.reorderLevel)}`}>
                        {it.availableQty === 0 ? 'Out' : it.availableQty <= it.reorderLevel ? 'Low' : 'OK'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
