'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { PrescriptionInput } from '@/components/optical/PrescriptionInput'
import { PaymentSplitInput } from '@/components/optical/PaymentSplitInput'
import { useCreateOrder } from '@/hooks/useCreateOrder'
import { calcLineTotal, calcOrderTotals, calcPaymentStatus } from '@/utils/orderCalculations'
import { GST_SLABS, HSN_CODES } from '@/lib/optical/opticalConstants'
import { POS_ROUTES } from '@/lib/pos-routes'
import type { CreateOrderLineInput, PaymentEntry, PrescriptionData } from '@/types/opticalOrder'

function emptyLine(n: number): CreateOrderLineInput {
  return {
    lineNo: n,
    productType: 'lens',
    productName: '',
    hsnCode: HSN_CODES.lens,
    qty: 1,
    unitPrice: 0,
    discountAmt: 0,
    gstPercent: 18,
    gstAmt: 0,
    lineTotal: 0,
  }
}

function mergeLine(line: CreateOrderLineInput, patch: Partial<CreateOrderLineInput>): CreateOrderLineInput {
  const next = { ...line, ...patch } as CreateOrderLineInput
  if (patch.productType) {
    next.hsnCode = HSN_CODES[patch.productType]
  }
  const { gstAmt, lineTotal } = calcLineTotal(next)
  return { ...next, gstAmt, lineTotal }
}

export default function PosNewOpticalOrderPage() {
  const router = useRouter()
  const create = useCreateOrder()

  const [storeId, setStoreId] = useState('')
  const [customerName, setCustomerName] = useState('')
  const [customerPhone, setCustomerPhone] = useState('')
  const [customerEmail, setCustomerEmail] = useState('')
  const [gstInvoice, setGstInvoice] = useState(true)
  const [orderDiscount, setOrderDiscount] = useState(0)
  const [deliveryDate, setDeliveryDate] = useState('')
  const [remarks, setRemarks] = useState('')
  const [right, setRight] = useState<PrescriptionData>({})
  const [left, setLeft] = useState<PrescriptionData>({})
  const [pd, setPd] = useState<number | ''>('')

  const [items, setItems] = useState<CreateOrderLineInput[]>([emptyLine(1)])
  const [payments, setPayments] = useState<Pick<PaymentEntry, 'amount' | 'mode' | 'reference'>[]>([
    { amount: 0, mode: 'cash' },
  ])

  const linesWithTotals = useMemo(
    () => items.map((l, i) => mergeLine(l, { lineNo: i + 1 })),
    [items]
  )

  const totals = useMemo(() => calcOrderTotals(linesWithTotals, orderDiscount), [linesWithTotals, orderDiscount])
  const pmt = useMemo(() => calcPaymentStatus(totals.totalAmt, payments), [totals.totalAmt, payments])

  const updateLine = (idx: number, patch: Partial<CreateOrderLineInput>) => {
    setItems((prev) => prev.map((l, i) => (i === idx ? mergeLine(l, patch) : l)))
  }

  const addLine = () => {
    setItems((prev) => [...prev, emptyLine(prev.length + 1)])
  }

  const removeLine = (idx: number) => {
    setItems((prev) => (prev.length <= 1 ? prev : prev.filter((_, i) => i !== idx)))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!customerName.trim() || !storeId.trim()) {
      alert('Store ID and customer name are required.')
      return
    }
    const validItems = linesWithTotals.filter((l) => l.productName.trim() && l.qty >= 1)
    if (validItems.length === 0) {
      alert('Add at least one line item with product name.')
      return
    }

    const payload = {
      storeId: storeId.trim(),
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim() || undefined,
      customerEmail: customerEmail.trim() || undefined,
      gstInvoice,
      items: validItems.map((l, i) => ({ ...l, lineNo: i + 1 })),
      subTotal: totals.subTotal,
      discountAmt: orderDiscount,
      gstAmt: totals.gstAmt,
      totalAmt: totals.totalAmt,
      payments: payments.filter((p) => p.amount > 0),
      prescriptionData: {
        right: Object.keys(right).length ? right : undefined,
        left: Object.keys(left).length ? left : undefined,
        pd: pd === '' ? undefined : Number(pd),
      },
      deliveryDate: deliveryDate || undefined,
      remarks: remarks.trim() || undefined,
    }

    try {
      const data = await create.mutateAsync(payload)
      router.push(POS_ROUTES.optical.order(data.id))
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Failed to create order')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">New optical order</h1>
        <div className="flex gap-2">
          <Button type="button" variant="outline" asChild>
            <Link href={POS_ROUTES.optical.orders}>Cancel</Link>
          </Button>
          <Button type="submit" disabled={create.isPending} className="bg-blue-600 text-white hover:bg-blue-700">
            {create.isPending ? 'Saving…' : 'Save order'}
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Customer</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div>
            <Label>Store ID *</Label>
            <Input value={storeId} onChange={(e) => setStoreId(e.target.value)} placeholder="store-lenstrack-001" />
          </div>
          <div>
            <Label>Customer name *</Label>
            <Input value={customerName} onChange={(e) => setCustomerName(e.target.value)} />
          </div>
          <div>
            <Label>Phone</Label>
            <Input value={customerPhone} onChange={(e) => setCustomerPhone(e.target.value)} />
          </div>
          <div>
            <Label>Email</Label>
            <Input type="email" value={customerEmail} onChange={(e) => setCustomerEmail(e.target.value)} />
          </div>
          <div className="flex items-center gap-2 sm:col-span-2">
            <input
              id="gst"
              type="checkbox"
              checked={gstInvoice}
              onChange={(e) => setGstInvoice(e.target.checked)}
              className="h-4 w-4 rounded border-gray-300"
            />
            <Label htmlFor="gst">GST invoice</Label>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Prescription</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <PrescriptionInput label="RE" value={right} onChange={setRight} />
          <PrescriptionInput label="LE" value={left} onChange={setLeft} />
          <div className="max-w-xs">
            <Label>PD (combined)</Label>
            <Input
              type="number"
              value={pd}
              onChange={(e) => setPd(e.target.value === '' ? '' : Number(e.target.value))}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Line items</CardTitle>
          <Button type="button" variant="outline" size="sm" onClick={addLine}>
            + Add item
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          {linesWithTotals.map((line, idx) => (
            <div
              key={idx}
              className="grid gap-3 rounded-lg border border-gray-200 p-3 dark:border-gray-700 sm:grid-cols-6"
            >
              <div>
                <Label className="text-xs">Type</Label>
                <select
                  value={line.productType}
                  onChange={(e) =>
                    updateLine(idx, { productType: e.target.value as CreateOrderLineInput['productType'] })
                  }
                  className="mt-1 w-full rounded border border-gray-300 bg-white px-2 py-2 text-sm dark:border-gray-600 dark:bg-gray-800"
                >
                  {(['lens', 'cl', 'frame', 'accessory', 'service'] as const).map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <Label className="text-xs">Product</Label>
                <Input value={line.productName} onChange={(e) => updateLine(idx, { productName: e.target.value })} />
              </div>
              <div>
                <Label className="text-xs">Qty</Label>
                <Input
                  type="number"
                  min={1}
                  value={line.qty}
                  onChange={(e) => updateLine(idx, { qty: Math.max(1, Number(e.target.value) || 1) })}
                />
              </div>
              <div>
                <Label className="text-xs">Unit ₹</Label>
                <Input
                  type="number"
                  min={0}
                  value={line.unitPrice || ''}
                  onChange={(e) => updateLine(idx, { unitPrice: Number(e.target.value) || 0 })}
                />
              </div>
              <div>
                <Label className="text-xs">Disc ₹</Label>
                <Input
                  type="number"
                  min={0}
                  value={line.discountAmt || ''}
                  onChange={(e) => updateLine(idx, { discountAmt: Number(e.target.value) || 0 })}
                />
              </div>
              <div>
                <Label className="text-xs">GST %</Label>
                <select
                  value={line.gstPercent}
                  onChange={(e) => updateLine(idx, { gstPercent: Number(e.target.value) })}
                  className="mt-1 w-full rounded border border-gray-300 bg-white px-2 py-2 text-sm dark:border-gray-600 dark:bg-gray-800"
                >
                  {GST_SLABS.map((g) => (
                    <option key={g.value} value={g.value}>
                      {g.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="text-sm sm:col-span-6">
                Line GST: ₹{line.gstAmt.toLocaleString('en-IN')} · Line total: ₹
                {line.lineTotal.toLocaleString('en-IN')}
              </div>
              {items.length > 1 ? (
                <div className="sm:col-span-6">
                  <Button type="button" variant="ghost" size="sm" onClick={() => removeLine(idx)}>
                    Remove line
                  </Button>
                </div>
              ) : null}
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Billing</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>₹{totals.subTotal.toLocaleString('en-IN')}</span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span>Order discount ₹</span>
            <Input
              className="max-w-[8rem]"
              type="number"
              min={0}
              value={orderDiscount || ''}
              onChange={(e) => setOrderDiscount(Math.max(0, Number(e.target.value) || 0))}
            />
          </div>
          <div className="flex justify-between text-gray-600">
            <span>GST</span>
            <span>₹{totals.gstAmt.toLocaleString('en-IN')}</span>
          </div>
          <div className="flex justify-between text-lg font-semibold">
            <span>Total</span>
            <span>₹{totals.totalAmt.toLocaleString('en-IN')}</span>
          </div>
          <p className="text-xs text-gray-500">
            Payment status (preview): {pmt.paymentStatus} · Paid ₹{pmt.paidAmt.toLocaleString('en-IN')} · Due ₹
            {pmt.dueAmt.toLocaleString('en-IN')}
          </p>
        </CardContent>
      </Card>

      <PaymentSplitInput totalAmt={totals.totalAmt} payments={payments} onChange={setPayments} />

      <Card>
        <CardHeader>
          <CardTitle>Delivery</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div>
            <Label>Delivery date</Label>
            <Input type="date" value={deliveryDate} onChange={(e) => setDeliveryDate(e.target.value)} />
          </div>
          <div className="sm:col-span-2">
            <Label>Remarks</Label>
            <Input value={remarks} onChange={(e) => setRemarks(e.target.value)} />
          </div>
        </CardContent>
      </Card>
    </form>
  )
}
