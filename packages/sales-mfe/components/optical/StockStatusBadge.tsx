'use client'

const STOCK_LABELS: Record<string, { label: string; className: string }> = {
  available: { label: 'In Stock', className: 'text-green-600' },
  'pending-rx': { label: 'Pending RX', className: 'text-orange-500' },
  reserved: { label: 'Reserved', className: 'text-blue-500' },
  inward: { label: 'Inward', className: 'text-purple-500' },
  partial: { label: 'Partial', className: 'text-yellow-600' },
}

export function StockStatusBadge({ status }: { status: string | undefined }) {
  if (!status) return <span className="text-xs text-gray-400">—</span>
  const s = STOCK_LABELS[status] || { label: status, className: 'text-gray-500' }
  return <span className={`text-xs font-medium ${s.className}`}>{s.label}</span>
}
