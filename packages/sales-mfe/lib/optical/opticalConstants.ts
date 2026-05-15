import type { PaymentMode, ProductType } from '@/types/opticalOrder'

export const GST_SLABS = [
  { label: 'Exempt (0%)', value: 0 },
  { label: '5%', value: 5 },
  { label: '12%', value: 12 },
  { label: '18%', value: 18 },
] as const

export const HSN_CODES: Record<ProductType, string> = {
  lens: '9001',
  frame: '9004',
  cl: '9001',
  accessory: '9004',
  service: '998314',
}

export const PAYMENT_MODES: { value: PaymentMode; label: string }[] = [
  { value: 'cash', label: 'Cash' },
  { value: 'card', label: 'Card' },
  { value: 'upi', label: 'UPI' },
  { value: 'cheque', label: 'Cheque' },
  { value: 'bank', label: 'Bank Transfer' },
  { value: 'wallet', label: 'Wallet' },
  { value: 'due', label: 'Due (Credit)' },
]

export const STATUS_COLORS: Record<string, string> = {
  pending: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-100',
  confirmed: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-200',
  'lens-ordered': 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-200',
  'lens-received': 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-200',
  'lens-inward-received': 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-200',
  'in-progress': 'bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-200',
  ready: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/40 dark:text-cyan-200',
  dispatched: 'bg-teal-100 text-teal-700 dark:bg-teal-900/40 dark:text-teal-200',
  delivered: 'bg-green-500 text-white dark:bg-green-600',
  cancelled: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-200',
}

export const PAYMENT_STATUS_COLORS: Record<string, string> = {
  pending: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-200',
  partial: 'bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-200',
  paid: 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-200',
  refunded: 'bg-gray-100 text-gray-600',
}

/** Valid next statuses from current (server enforces; UI hint). */
export const ORDER_STATUS_NEXT: Record<string, string[]> = {
  pending: ['confirmed', 'cancelled'],
  confirmed: ['lens-ordered', 'cancelled'],
  'lens-ordered': ['lens-received', 'cancelled'],
  'lens-received': ['lens-inward-received', 'cancelled'],
  'lens-inward-received': ['in-progress', 'cancelled'],
  'in-progress': ['ready', 'cancelled'],
  ready: ['dispatched', 'cancelled'],
  dispatched: ['delivered', 'cancelled'],
  delivered: [],
  cancelled: [],
}
