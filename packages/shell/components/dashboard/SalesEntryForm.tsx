'use client'

import React, { useState } from 'react'
import { Button, Modal, Input, Label } from '@etelios/shared/components/ui'
import { Plus, Trash2 } from 'lucide-react'
import type { SalesEntryData, SalesItem, PaymentMethod } from '@/types/daily-sales'

const PAYMENT_OPTIONS: { value: PaymentMethod; label: string }[] = [
  { value: 'CASH', label: 'Cash' },
  { value: 'CARD', label: 'Card' },
  { value: 'UPI', label: 'UPI' },
  { value: 'NET_BANKING', label: 'Net Banking' },
  { value: 'CHEQUE', label: 'Cheque' },
  { value: 'EMI', label: 'EMI' },
  { value: 'OTHER', label: 'Other' },
]

const defaultItem: SalesItem = {
  product_name: '',
  quantity: 1,
  unit_price: 0,
  discount_percentage: 0,
  tax_rate: 0,
}

export interface SalesEntryFormProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: SalesEntryData) => Promise<void>
  storeId: string
  /** When true, roster is still loading – show loading message instead of "Store not assigned" */
  storeIdLoading?: boolean
  error: string | null
  clearError: () => void
}

export function SalesEntryForm({
  isOpen,
  onClose,
  onSubmit,
  storeId,
  storeIdLoading = false,
  error,
  clearError,
}: SalesEntryFormProps) {
  const [customerName, setCustomerName] = useState('')
  const [customerPhone, setCustomerPhone] = useState('')
  const [items, setItems] = useState<SalesItem[]>([{ ...defaultItem }])
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('CASH')
  const [notes, setNotes] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleAddItem = () => {
    setItems((prev) => [...prev, { ...defaultItem }])
  }

  const handleRemoveItem = (index: number) => {
    if (items.length <= 1) return
    setItems((prev) => prev.filter((_, i) => i !== index))
  }

  const handleItemChange = (index: number, field: keyof SalesItem, value: string | number) => {
    setItems((prev) => {
      const next = [...prev]
      next[index] = { ...next[index], [field]: value }
      return next
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    clearError()
    if (!customerName.trim()) {
      return
    }
    const validItems = items.filter(
      (item) => item.product_name.trim() && Number(item.unit_price) >= 0 && Number(item.quantity) >= 1
    )
    if (validItems.length === 0) {
      return
    }
    if (!storeId) {
      return
    }
    setSubmitting(true)
    try {
      await onSubmit({
        customer_name: customerName.trim(),
        customer_phone: customerPhone.trim() || undefined,
        items: validItems.map((item) => ({
          product_name: item.product_name.trim(),
          quantity: Number(item.quantity) || 1,
          unit_price: Number(item.unit_price) || 0,
          discount_percentage: Number(item.discount_percentage) || 0,
          tax_rate: Number(item.tax_rate) || 0,
        })),
        store_id: storeId,
        payment_method: paymentMethod,
        notes: notes.trim() || undefined,
      })
      setCustomerName('')
      setCustomerPhone('')
      setItems([{ ...defaultItem }])
      setPaymentMethod('CASH')
      setNotes('')
      onClose()
    } finally {
      setSubmitting(false)
    }
  }

  const handleClose = () => {
    clearError()
    onClose()
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Add Sales Entry"
      size="lg"
      closeOnOverlayClick={!submitting}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 p-3 text-sm text-red-700 dark:text-red-300">
            {error}
          </div>
        )}
        {storeIdLoading && !storeId && (
          <div className="rounded-lg bg-slate-50 dark:bg-slate-900/20 border border-slate-200 dark:border-slate-700 p-3 text-sm text-slate-600 dark:text-slate-400">
            Loading store info…
          </div>
        )}
        {!storeIdLoading && !storeId && (
          <div className="rounded-lg bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 p-3 text-sm text-amber-700 dark:text-amber-300">
            Store not assigned. Please contact HR to assign a store before adding sales.
          </div>
        )}

        <div>
          <Label className="mb-1 block">Customer Name *</Label>
          <Input
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="Enter customer name"
            required
            className="w-full"
          />
        </div>
        <div>
          <Label className="mb-1 block">Customer Phone</Label>
          <Input
            type="tel"
            value={customerPhone}
            onChange={(e) => setCustomerPhone(e.target.value)}
            placeholder="+91 1234567890"
            className="w-full"
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <Label>Items *</Label>
            <Button type="button" variant="outline" size="sm" onClick={handleAddItem} className="gap-1">
              <Plus className="h-4 w-4" />
              Add Item
            </Button>
          </div>
          <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
            {items.map((item, index) => (
              <div
                key={index}
                className="grid grid-cols-12 gap-2 p-3 rounded-lg border border-gray-200 dark:border-slate-600 bg-gray-50/50 dark:bg-slate-800/50"
              >
                <div className="col-span-12 sm:col-span-4">
                  <Input
                    placeholder="Product name"
                    value={item.product_name}
                    onChange={(e) => handleItemChange(index, 'product_name', e.target.value)}
                    required
                    className="w-full text-sm"
                  />
                </div>
                <div className="col-span-4 sm:col-span-2">
                  <Input
                    type="number"
                    min={1}
                    placeholder="Qty"
                    value={item.quantity || ''}
                    onChange={(e) => handleItemChange(index, 'quantity', e.target.value ? parseInt(e.target.value, 10) : 1)}
                    className="w-full text-sm"
                  />
                </div>
                <div className="col-span-4 sm:col-span-2">
                  <Input
                    type="number"
                    min={0}
                    step={0.01}
                    placeholder="Unit price"
                    value={item.unit_price || ''}
                    onChange={(e) => handleItemChange(index, 'unit_price', e.target.value ? parseFloat(e.target.value) : 0)}
                    className="w-full text-sm"
                  />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <Input
                    type="number"
                    min={0}
                    max={100}
                    placeholder="Disc%"
                    value={item.discount_percentage ?? ''}
                    onChange={(e) => handleItemChange(index, 'discount_percentage', e.target.value ? parseFloat(e.target.value) : 0)}
                    className="w-full text-sm"
                  />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <Input
                    type="number"
                    min={0}
                    placeholder="Tax%"
                    value={item.tax_rate ?? ''}
                    onChange={(e) => handleItemChange(index, 'tax_rate', e.target.value ? parseFloat(e.target.value) : 0)}
                    className="w-full text-sm"
                  />
                </div>
                <div className="col-span-2 flex items-center">
                  {items.length > 1 && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => handleRemoveItem(index)}
                      className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <Label className="mb-1 block">Payment Method</Label>
          <select
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
            className="flex h-10 w-full rounded-md border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-gray-900 dark:text-slate-100"
          >
            {PAYMENT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <Label className="mb-1 block">Notes</Label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={2}
            placeholder="Optional notes"
            className="flex w-full rounded-md border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-gray-900 dark:text-slate-100 placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-950 dark:focus-visible:ring-gray-300"
          />
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="outline" onClick={handleClose} disabled={submitting}>
            Cancel
          </Button>
          <Button type="submit" disabled={submitting || !storeId || storeIdLoading}>
            {submitting ? 'Submitting...' : 'Submit'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}
