'use client'

import type { StatusHistoryEntry } from '@/types/opticalOrder'

export function OrderStatusTimeline({ history }: { history: StatusHistoryEntry[] }) {
  if (!history?.length) {
    return <p className="text-sm text-gray-500">No status history yet.</p>
  }
  return (
    <div className="relative">
      {history.map((entry, idx) => (
        <div key={`${entry.status}-${entry.changedAt}-${idx}`} className="mb-3 flex gap-3">
          <div className="flex flex-col items-center">
            <div className="mt-1 h-3 w-3 rounded-full bg-blue-500" />
            {idx < history.length - 1 ? <div className="mt-1 min-h-[1rem] w-px flex-1 bg-gray-200 dark:bg-gray-700" /> : null}
          </div>
          <div>
            <div className="text-sm font-medium capitalize text-gray-900 dark:text-gray-100">
              {entry.status.replace(/-/g, ' ')}
            </div>
            <div className="text-xs text-gray-500">
              {new Date(entry.changedAt).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}
              {entry.note ? ` · "${entry.note}"` : ''}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
