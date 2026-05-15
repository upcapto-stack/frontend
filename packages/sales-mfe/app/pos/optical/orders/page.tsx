'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent } from '@/components/ui/card'
import { OrderStatusBadge } from '@/components/optical/OrderStatusBadge'
import { PaymentStatusBadge } from '@/components/optical/PaymentStatusBadge'
import { useOpticalOrders } from '@/hooks/useOpticalOrders'
import { POS_ROUTES } from '@/lib/pos-routes'
import { Plus, Loader2 } from 'lucide-react'

export default function PosOpticalOrdersListPage() {
  const router = useRouter()
  const [storeId, setStoreId] = useState('')
  const [status, setStatus] = useState('')
  const [paymentStatus, setPaymentStatus] = useState('')
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')
  const [page, setPage] = useState(1)

  const filters = useMemo(
    () => ({
      page,
      limit: 20,
      ...(storeId.trim() ? { storeId: storeId.trim() } : {}),
      ...(status.trim() ? { status: status.trim() } : {}),
      ...(paymentStatus.trim() ? { paymentStatus: paymentStatus.trim() } : {}),
      ...(dateFrom ? { dateFrom } : {}),
      ...(dateTo ? { dateTo } : {}),
    }),
    [page, storeId, status, paymentStatus, dateFrom, dateTo]
  )

  const q = useOpticalOrders(filters)

  const summary = useMemo(() => {
    const orders = q.data?.orders ?? []
    return orders.reduce(
      (acc, o) => {
        acc.revenue += o.totalAmt ?? 0
        acc.paid += o.paidAmt ?? 0
        acc.due += o.dueAmt ?? 0
        return acc
      },
      { revenue: 0, paid: 0, due: 0 }
    )
  }, [q.data])

  const orders = q.data?.orders ?? []

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Optical orders</h1>
        <Button asChild className="bg-blue-600 text-white hover:bg-blue-700">
          <Link href={POS_ROUTES.optical.newOrder}>
            <Plus className="mr-2 h-4 w-4" />
            New order
          </Link>
        </Button>
      </div>

      <Card>
        <CardContent className="grid gap-4 p-4 sm:grid-cols-2 lg:grid-cols-5">
          <div>
            <Label className="text-xs text-gray-500">Store ID</Label>
            <Input value={storeId} onChange={(e) => setStoreId(e.target.value)} placeholder="Optional" />
          </div>
          <div>
            <Label className="text-xs text-gray-500">Order status</Label>
            <Input value={status} onChange={(e) => setStatus(e.target.value)} placeholder="e.g. confirmed" />
          </div>
          <div>
            <Label className="text-xs text-gray-500">Payment status</Label>
            <Input
              value={paymentStatus}
              onChange={(e) => setPaymentStatus(e.target.value)}
              placeholder="e.g. partial"
            />
          </div>
          <div>
            <Label className="text-xs text-gray-500">From</Label>
            <Input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} />
          </div>
          <div>
            <Label className="text-xs text-gray-500">To</Label>
            <Input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} />
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 sm:grid-cols-4">
        {[
          { label: 'Orders (page)', value: orders.length },
          { label: 'Revenue (page)', value: `₹${summary.revenue.toLocaleString('en-IN')}` },
          { label: 'Collected', value: `₹${summary.paid.toLocaleString('en-IN')}` },
          { label: 'Due', value: `₹${summary.due.toLocaleString('en-IN')}` },
        ].map((c) => (
          <Card key={c.label}>
            <CardContent className="p-4">
              <p className="text-xs text-gray-500">{c.label}</p>
              <p className="text-lg font-semibold text-gray-900 dark:text-white">{c.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {q.isLoading ? (
        <div className="flex items-center gap-2 text-gray-600">
          <Loader2 className="h-5 w-5 animate-spin" /> Loading…
        </div>
      ) : null}
      {q.error ? (
        <div className="rounded border border-red-200 bg-red-50 p-3 text-sm text-red-800">
          {q.error.message}
        </div>
      ) : null}

      <Card>
        <CardContent className="overflow-x-auto p-0">
          <table className="w-full min-w-[720px] text-sm">
            <thead className="border-b bg-gray-50 dark:border-gray-800 dark:bg-gray-900">
              <tr>
                <th className="p-3 text-left">Order</th>
                <th className="p-3 text-left">Customer</th>
                <th className="p-3 text-right">Total</th>
                <th className="p-3 text-right">Paid</th>
                <th className="p-3 text-center">Payment</th>
                <th className="p-3 text-center">Status</th>
                <th className="p-3 text-left">Created</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr
                  key={o.id}
                  className="cursor-pointer border-t hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-900/50"
                  onClick={() => router.push(POS_ROUTES.optical.order(o.id))}
                >
                  <td className="p-3">
                    <div className="font-medium text-blue-700 dark:text-blue-400">{o.orderNo}</div>
                    <div className="text-xs text-gray-500">{o.invoiceNo}</div>
                  </td>
                  <td className="p-3">
                    <div>{o.customerName}</div>
                    {o.customerPhone ? <div className="text-xs text-gray-500">{o.customerPhone}</div> : null}
                  </td>
                  <td className="p-3 text-right">₹{(o.totalAmt ?? 0).toLocaleString('en-IN')}</td>
                  <td className="p-3 text-right text-green-700 dark:text-green-400">
                    ₹{(o.paidAmt ?? 0).toLocaleString('en-IN')}
                  </td>
                  <td className="p-3 text-center">
                    <PaymentStatusBadge status={o.paymentStatus} />
                  </td>
                  <td className="p-3 text-center">
                    <OrderStatusBadge status={o.status} />
                  </td>
                  <td className="p-3 text-gray-600">
                    {o.createdAt ? new Date(o.createdAt).toLocaleDateString('en-IN') : '—'}
                  </td>
                </tr>
              ))}
              {!q.isLoading && orders.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-gray-500">
                    No orders found.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </CardContent>
      </Card>

      {q.data && q.data.total > q.data.limit ? (
        <div className="flex items-center justify-between text-sm">
          <Button variant="outline" disabled={page <= 1} onClick={() => setPage((p) => Math.max(1, p - 1))}>
            Previous
          </Button>
          <span>
            Page {q.data.page} · {q.data.total} total
          </span>
          <Button
            variant="outline"
            disabled={page * q.data.limit >= q.data.total}
            onClick={() => setPage((p) => p + 1)}
          >
            Next
          </Button>
        </div>
      ) : null}
    </div>
  )
}
