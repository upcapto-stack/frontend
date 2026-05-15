'use client'

import { PAYMENT_MODES } from '@/lib/optical/opticalConstants'
import type { PaymentEntry } from '@/types/opticalOrder'

type Row = Pick<PaymentEntry, 'amount' | 'mode' | 'reference'>

interface Props {
  totalAmt: number
  payments: Row[]
  onChange: (payments: Row[]) => void
}

const REF_MODES = new Set(['upi', 'card', 'cheque', 'bank'])

export function PaymentSplitInput({ totalAmt, payments, onChange }: Props) {
  const totalPaid = payments.reduce((s, p) => s + (Number(p.amount) || 0), 0)
  const due = Math.max(0, totalAmt - totalPaid)

  const updateRow = (idx: number, patch: Partial<Row>) => {
    const next = payments.map((p, i) => (i === idx ? { ...p, ...patch } : p))
    onChange(next)
  }

  const addSplit = () => {
    onChange([...payments, { amount: 0, mode: 'cash', reference: undefined }])
  }

  const removeRow = (idx: number) => {
    onChange(payments.filter((_, i) => i !== idx))
  }

  return (
    <div className="space-y-3 rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900">
      <p className="text-sm font-medium text-gray-800 dark:text-gray-100">Payments</p>
      {payments.map((pmt, idx) => (
        <div key={idx} className="flex flex-wrap items-center gap-2">
          <select
            value={pmt.mode}
            onChange={(e) => updateRow(idx, { mode: e.target.value as Row['mode'] })}
            className="rounded border border-gray-300 bg-white px-2 py-1.5 text-sm dark:border-gray-600 dark:bg-gray-800"
          >
            {PAYMENT_MODES.map((m) => (
              <option key={m.value} value={m.value}>
                {m.label}
              </option>
            ))}
          </select>
          <input
            type="number"
            min={0}
            step={1}
            value={pmt.amount === 0 ? '' : pmt.amount}
            onChange={(e) => updateRow(idx, { amount: Number(e.target.value) || 0 })}
            placeholder="Amount (₹)"
            className="w-28 rounded border border-gray-300 px-2 py-1.5 text-sm dark:border-gray-600 dark:bg-gray-800"
          />
          {REF_MODES.has(pmt.mode) ? (
            <input
              type="text"
              value={pmt.reference ?? ''}
              onChange={(e) => updateRow(idx, { reference: e.target.value || undefined })}
              placeholder={
                pmt.mode === 'upi' ? 'UPI ref' : pmt.mode === 'card' ? 'Last 4 digits' : 'Reference'
              }
              className="min-w-[8rem] flex-1 rounded border border-gray-300 px-2 py-1.5 text-sm dark:border-gray-600 dark:bg-gray-800"
            />
          ) : null}
          {payments.length > 1 ? (
            <button
              type="button"
              onClick={() => removeRow(idx)}
              className="text-sm text-red-600 hover:underline"
            >
              Remove
            </button>
          ) : null}
        </div>
      ))}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button type="button" onClick={addSplit} className="text-sm font-medium text-blue-600 hover:underline">
          + Add payment split
        </button>
        <div className={`text-sm font-medium ${due > 0 ? 'text-orange-600' : 'text-green-600'}`}>
          {due > 0 ? `Due: ₹${due.toLocaleString('en-IN')}` : 'Fully paid'}
        </div>
      </div>
    </div>
  )
}
