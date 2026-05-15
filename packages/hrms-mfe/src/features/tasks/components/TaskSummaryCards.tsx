'use client'

import { Card, CardContent } from '@/components/ui/card'
import type { TaskSummaryKpi } from '../types/tasks.types'

export function TaskSummaryCards({ summary }: { summary?: TaskSummaryKpi }) {
  if (!summary) return null
  const items = [
    { label: 'Total', value: summary.total },
    { label: 'Completed', value: summary.completed },
    { label: 'In progress', value: summary.inProgress },
    { label: 'Pending', value: summary.pending },
    { label: 'SLA breached', value: summary.slaBreached },
  ]
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 mb-6">
      {items.map((row) => (
        <Card key={row.label}>
          <CardContent className="p-4">
            <p className="text-xs font-medium text-gray-500 dark:text-gray-400">{row.label}</p>
            <p className="text-2xl font-semibold text-gray-900 dark:text-white tabular-nums">{row.value}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
