'use client'

import { PAYMENT_STATUS_COLORS } from '@/lib/optical/opticalConstants'

const LABELS: Record<string, string> = {
  pending: 'Pending',
  partial: 'Partial',
  paid: 'Paid',
  refunded: 'Refunded',
}

export function PaymentStatusBadge({ status }: { status: string }) {
  return (
    <span
      className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${
        PAYMENT_STATUS_COLORS[status] || 'bg-gray-100 text-gray-700'
      }`}
    >
      {LABELS[status] || status}
    </span>
  )
}
