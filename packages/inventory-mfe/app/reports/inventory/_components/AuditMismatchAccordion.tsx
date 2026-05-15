'use client'

import { useAuditMismatches } from '../../_hooks/useInventoryReports'
import { ReportCsvExportButton } from '../../_components/ReportCsvExportButton'

export function AuditMismatchAccordion({ storeId, month }: { storeId: string; month: string }) {
  const { data, loading, error, refetch } = useAuditMismatches(storeId, month)

  if (!storeId || !month) {
    return <p className="py-8 text-center text-sm text-gray-400">Select store and month (YYYY-MM).</p>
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
        endpoint="/api/analytics/inventory/audit-mismatches"
        params={{ storeId, month }}
        filenameBase="audit-mismatches"
        disabled={!storeId || !month}
      />
      <div className="grid grid-cols-2 gap-3 text-sm md:grid-cols-4">
        <div className="rounded border p-2 dark:border-gray-700">Sessions: {data.summary.totalSessions}</div>
        <div className="rounded border p-2 dark:border-gray-700">Mismatches: {data.summary.totalMismatches}</div>
        <div className="rounded border p-2 dark:border-gray-700">Open: {data.summary.openMismatches}</div>
        <div className="rounded border p-2 dark:border-gray-700">
          Value: ₹{data.summary.totalMismatchValue.toLocaleString('en-IN')}
        </div>
      </div>
      {data.auditSessions.map((s) => (
        <details key={s.sessionId} className="rounded-lg border border-gray-200 dark:border-gray-700">
          <summary className="cursor-pointer bg-gray-50 px-3 py-2 text-sm font-medium dark:bg-gray-900">
            {s.auditDate} · {s.conductedBy} · {s.mismatchCount} mismatches
          </summary>
          <div className="overflow-x-auto p-2">
            <table className="w-full min-w-[600px] text-xs">
              <thead>
                <tr className="text-left text-gray-500">
                  <th className="p-1">SKU</th>
                  <th className="p-1">Expected</th>
                  <th className="p-1">Scanned</th>
                  <th className="p-1">Δ</th>
                  <th className="p-1">JTS</th>
                </tr>
              </thead>
              <tbody>
                {s.mismatches.map((m, i) => (
                  <tr key={i} className="border-t border-gray-100 dark:border-gray-800">
                    <td className="p-1">
                      {m.brand} {m.model} {m.sph}
                    </td>
                    <td className="p-1">{m.expectedQty}</td>
                    <td className="p-1">{m.scannedQty}</td>
                    <td className="p-1">{m.difference}</td>
                    <td className="p-1">{m.jtsStatus ?? '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      ))}
    </div>
  )
}
