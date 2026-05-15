'use client'

import { useLabPending, SLA_HOURS } from '../../_hooks/useLabReports'
import { ReportCsvExportButton } from '../../_components/ReportCsvExportButton'

export function LabKanbanSummary({ storeId }: { storeId: string }) {
  const { data, loading, error, refetch } = useLabPending(storeId)

  if (!storeId) return <p className="py-8 text-center text-sm text-gray-400">Enter store ID.</p>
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
  if (!data) return <p className="text-sm text-gray-400">No lab pending data.</p>

  return (
    <div className="space-y-4">
      <ReportCsvExportButton
        endpoint="/api/analytics/lab/pending"
        params={{ storeId }}
        filenameBase="lab-pending"
        disabled={!storeId}
      />
      <p className="text-sm text-gray-600 dark:text-gray-300">
        Total pending: <strong>{data.totalPending}</strong> · SLA breached: <strong>{data.totalSlaBreached}</strong>
      </p>
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {Object.entries(data.byStage).map(([stage, s]) => (
          <div key={stage} className="rounded-lg border border-gray-200 p-4 dark:border-gray-700">
            <p className="text-xs font-semibold uppercase text-gray-500">{stage.replace(/_/g, ' ')}</p>
            <p className="mt-1 text-lg font-bold">{s.count}</p>
            <p className="text-xs text-gray-500">Avg age {s.avgAgeHours.toFixed(1)}h</p>
            <p className="text-xs text-amber-600">SLA target: {SLA_HOURS[stage] ?? '—'}h · Breached: {s.slaBreached}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
