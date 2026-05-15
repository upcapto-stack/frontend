'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { OrderStatusBadge } from '@/components/optical/OrderStatusBadge'
import { PaymentStatusBadge } from '@/components/optical/PaymentStatusBadge'
import { StockStatusBadge } from '@/components/optical/StockStatusBadge'
import { OrderStatusTimeline } from '@/components/optical/OrderStatusTimeline'
import { useAddPayment, useCancelOrder, useUpdateOrderStatus } from '@/hooks/useOrderMutations'
import { useOpticalOrder } from '@/hooks/useOpticalOrders'
import { ORDER_STATUS_NEXT } from '@/lib/optical/opticalConstants'
import { POS_ROUTES } from '@/lib/pos-routes'
import type { AddPaymentPayload } from '@/types/opticalOrder'
import { Loader2 } from 'lucide-react'

function formatPrescription(pr: { eye?: string; sph?: number; cyl?: number; axis?: number } | undefined) {
  if (!pr) return '—'
  const sph = pr.sph !== undefined ? `${pr.sph >= 0 ? '+' : ''}${pr.sph}` : ''
  const cyl = pr.cyl !== undefined ? String(pr.cyl) : ''
  const ax = pr.axis !== undefined ? String(pr.axis) : ''
  return [pr.eye?.toUpperCase(), sph, cyl && `/${cyl}`, ax && `×${ax}°`].filter(Boolean).join(' ')
}

export default function PosOpticalOrderDetailPage() {
  const params = useParams()
  const id = params && typeof params.id === 'string' ? params.id : ''
  const q = useOpticalOrder(id)
  const updateStatus = useUpdateOrderStatus(id)
  const addPayment = useAddPayment(id)
  const cancelOrder = useCancelOrder(id)

  const [nextStatus, setNextStatus] = useState('')
  const [statusNote, setStatusNote] = useState('')
  const [payAmount, setPayAmount] = useState<number | ''>('')
  const [payMode, setPayMode] = useState<AddPaymentPayload['mode']>('cash')
  const [payRef, setPayRef] = useState('')

  const allowedNext = useMemo(() => {
    const st = q.data?.status
    if (!st) return [] as string[]
    return ORDER_STATUS_NEXT[st] ?? []
  }, [q.data?.status])

  if (q.isLoading) {
    return (
      <div className="flex items-center gap-2 text-gray-600">
        <Loader2 className="h-5 w-5 animate-spin" /> Loading…
      </div>
    )
  }

  if (q.error || !q.data) {
    return (
      <div className="rounded border border-red-200 bg-red-50 p-4 text-red-800">
        {q.error?.message ?? 'Order not found'}
        <div className="mt-2">
          <Button asChild variant="outline" size="sm">
            <Link href={POS_ROUTES.optical.orders}>Back to list</Link>
          </Button>
        </div>
      </div>
    )
  }

  const order = q.data
  const financialRevenueUrl =
    (typeof process !== 'undefined' && process.env.NEXT_PUBLIC_FINANCIAL_URL?.replace(/\/$/, '')) ||
    'http://localhost:3004'
  const revenueHref = `${financialRevenueUrl}/financial/revenue`

  const onAddPayment = async () => {
    if (payAmount === '' || Number(payAmount) <= 0) {
      alert('Enter payment amount')
      return
    }
    try {
      await addPayment.mutateAsync({
        amount: Number(payAmount),
        mode: payMode,
        reference: payRef.trim() || undefined,
      })
      setPayAmount('')
      setPayRef('')
    } catch (e) {
      alert(e instanceof Error ? e.message : 'Payment failed')
    }
  }

  const onStatus = async () => {
    if (!nextStatus) return
    try {
      await updateStatus.mutateAsync({ status: nextStatus, note: statusNote.trim() || undefined })
      setNextStatus('')
      setStatusNote('')
    } catch (e) {
      alert(e instanceof Error ? e.message : 'Update failed')
    }
  }

  const onCancel = async () => {
    if (!confirm('Cancel this order?')) return
    try {
      await cancelOrder.mutateAsync('Cancelled from POS optical')
    } catch (e) {
      alert(e instanceof Error ? e.message : 'Cancel failed')
    }
  }

  const lineItems = order.items ?? []

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">{order.orderNo}</h1>
          <p className="text-sm text-gray-500">
            {order.invoiceNo}
            {order.gstInvoice ? ' · GST invoice' : ''}
          </p>
          <Button asChild variant="link" className="mt-2 h-auto p-0 text-sm">
            <a href={revenueHref} target="_blank" rel="noreferrer">
              Open revenue dashboard (financial)
            </a>
          </Button>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <OrderStatusBadge status={order.status} />
          <PaymentStatusBadge status={order.paymentStatus} />
          {order.status !== 'cancelled' && order.status !== 'delivered' ? (
            <Button variant="destructive" size="sm" onClick={() => void onCancel()} disabled={cancelOrder.isPending}>
              Cancel order
            </Button>
          ) : null}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Customer</CardTitle>
          </CardHeader>
          <CardContent className="space-y-1 text-sm">
            <div className="font-medium">{order.customerName}</div>
            {order.customerPhone ? <div>{order.customerPhone}</div> : null}
            {order.customerEmail ? <div>{order.customerEmail}</div> : null}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Store & dates</CardTitle>
          </CardHeader>
          <CardContent className="space-y-1 text-sm text-gray-700 dark:text-gray-300">
            <div>Store: {order.storeId}</div>
            <div>Created: {new Date(order.createdAt).toLocaleString('en-IN')}</div>
            {order.deliveryDate ? <div>Delivery: {new Date(order.deliveryDate).toLocaleDateString('en-IN')}</div> : null}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Items</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto p-0">
          <table className="w-full min-w-[640px] text-sm">
            <thead className="border-b bg-gray-50 dark:border-gray-800 dark:bg-gray-900">
              <tr>
                <th className="p-2 text-left">#</th>
                <th className="p-2 text-left">Product</th>
                <th className="p-2 text-left">Rx</th>
                <th className="p-2 text-right">Qty</th>
                <th className="p-2 text-right">GST%</th>
                <th className="p-2 text-right">Total</th>
                <th className="p-2 text-center">Stock</th>
              </tr>
            </thead>
            <tbody>
              {lineItems.map((item) => (
                <tr key={item.lineNo} className="border-t dark:border-gray-800">
                  <td className="p-2">{item.lineNo}</td>
                  <td className="p-2">
                    <div className="font-medium">{item.productName}</div>
                    <div className="text-xs text-gray-500">
                      {item.productType}
                      {item.hsnCode ? ` · HSN ${item.hsnCode}` : ''}
                    </div>
                  </td>
                  <td className="p-2 font-mono text-xs">{formatPrescription(item.prescription)}</td>
                  <td className="p-2 text-right">{item.qty}</td>
                  <td className="p-2 text-right">{item.gstPercent}%</td>
                  <td className="p-2 text-right">₹{(item.lineTotal ?? 0).toLocaleString('en-IN')}</td>
                  <td className="p-2 text-center">
                    <StockStatusBadge status={item.stockStatus} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="flex justify-end border-t p-4 text-sm dark:border-gray-800">
            <div className="w-64 space-y-1">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{(order.subTotal ?? 0).toLocaleString('en-IN')}</span>
              </div>
              {order.discountAmt ? (
                <div className="flex justify-between text-green-600">
                  <span>Discount</span>
                  <span>-₹{order.discountAmt.toLocaleString('en-IN')}</span>
                </div>
              ) : null}
              {order.gstInvoice ? (
                <div className="flex justify-between text-gray-600">
                  <span>GST</span>
                  <span>₹{(order.gstAmt ?? 0).toLocaleString('en-IN')}</span>
                </div>
              ) : null}
              <div className="flex justify-between border-t pt-1 font-semibold dark:border-gray-700">
                <span>Total</span>
                <span>₹{(order.totalAmt ?? 0).toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Payments</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          {(order.payments ?? []).map((p, i) => (
            <div
              key={p.id ?? `${p.mode}-${p.amount}-${i}`}
              className="flex flex-wrap justify-between gap-2 border-b py-2 last:border-0 dark:border-gray-800"
            >
              <span className="font-medium capitalize">{p.mode}</span>
              <span>₹{(p.amount ?? 0).toLocaleString('en-IN')}</span>
              <span className="text-gray-500">{p.reference ?? '—'}</span>
              <span className="text-gray-400">{p.paidAt ? new Date(p.paidAt).toLocaleString('en-IN') : ''}</span>
            </div>
          ))}
          <div className="flex justify-between pt-2 font-semibold">
            <span>Paid</span>
            <span className="text-green-700">₹{(order.paidAmt ?? 0).toLocaleString('en-IN')}</span>
          </div>
          <div className="flex justify-between">
            <span>Due</span>
            <span className="text-orange-600">₹{(order.dueAmt ?? 0).toLocaleString('en-IN')}</span>
          </div>
          {order.dueAmt && order.dueAmt > 0 && order.status !== 'cancelled' ? (
            <div className="mt-4 grid gap-2 sm:grid-cols-4">
              <div>
                <Label>Amount</Label>
                <Input
                  type="number"
                  min={1}
                  value={payAmount}
                  onChange={(e) => setPayAmount(e.target.value === '' ? '' : Number(e.target.value))}
                />
              </div>
              <div>
                <Label>Mode</Label>
                <select
                  value={payMode}
                  onChange={(e) => setPayMode(e.target.value as AddPaymentPayload['mode'])}
                  className="mt-1 w-full rounded border border-gray-300 bg-white px-2 py-2 text-sm dark:border-gray-600 dark:bg-gray-800"
                >
                  {['cash', 'card', 'upi', 'cheque', 'bank'].map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <Label>Reference</Label>
                <Input value={payRef} onChange={(e) => setPayRef(e.target.value)} />
              </div>
              <div className="sm:col-span-4">
                <Button type="button" onClick={() => void onAddPayment()} disabled={addPayment.isPending}>
                  Add payment
                </Button>
              </div>
            </div>
          ) : null}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Status</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <OrderStatusTimeline history={order.statusHistory ?? []} />
          {allowedNext.length > 0 ? (
            <div className="grid gap-2 sm:grid-cols-3">
              <div>
                <Label>Move to</Label>
                <select
                  value={nextStatus}
                  onChange={(e) => setNextStatus(e.target.value)}
                  className="mt-1 w-full rounded border border-gray-300 bg-white px-2 py-2 text-sm dark:border-gray-600 dark:bg-gray-800"
                >
                  <option value="">Select…</option>
                  {allowedNext.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <Label>Note</Label>
                <Input value={statusNote} onChange={(e) => setStatusNote(e.target.value)} />
              </div>
              <div className="sm:col-span-3">
                <Button type="button" onClick={() => void onStatus()} disabled={updateStatus.isPending || !nextStatus}>
                  Update status
                </Button>
              </div>
            </div>
          ) : (
            <p className="text-sm text-gray-500">No further status transitions from current state.</p>
          )}
        </CardContent>
      </Card>

      <div className="flex flex-wrap gap-2">
        <Button variant="outline" asChild>
          <Link href={POS_ROUTES.optical.orders}>← Back to orders</Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href={POS_ROUTES.billing}>POS billing</Link>
        </Button>
      </div>
    </div>
  )
}
