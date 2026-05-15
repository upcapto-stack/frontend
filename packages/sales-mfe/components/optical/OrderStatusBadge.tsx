'use client'

import { STATUS_COLORS } from '@/lib/optical/opticalConstants'

const LABELS: Record<string, string> = {
  pending: 'Pending',
  confirmed: 'Confirmed',
  'lens-ordered': 'Lens Ordered',
  'lens-received': 'Lens Received',
  'lens-inward-received': 'Lens Inward Received',
  'in-progress': 'In Progress',
  ready: 'Ready',
  dispatched: 'Dispatched',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
}

export function OrderStatusBadge({ status }: { status: string }) {
  return (
    <span
      className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${
        STATUS_COLORS[status] || 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-200'
      }`}
    >
      {LABELS[status] || status}
    </span>
  )
}
