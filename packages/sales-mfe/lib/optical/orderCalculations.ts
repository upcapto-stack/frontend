import type { OrderLine, PaymentEntry } from '@/types/opticalOrder'

export function calcLineTotal(item: {
  qty: number
  unitPrice: number
  discountAmt: number
  gstPercent: number
}): Pick<OrderLine, 'gstAmt' | 'lineTotal'> {
  const base = (item.unitPrice - item.discountAmt) * item.qty
  const gstAmt = Math.round((base * item.gstPercent) / 100)
  const lineTotal = base + gstAmt
  return { gstAmt, lineTotal }
}

export function calcOrderTotals(items: OrderLine[], orderDiscountAmt = 0) {
  const subTotal = items.reduce((s, i) => s + (i.unitPrice - i.discountAmt) * i.qty, 0)
  const gstAmt = items.reduce((s, i) => s + i.gstAmt, 0)
  const totalAmt = subTotal + gstAmt - orderDiscountAmt
  return { subTotal, gstAmt, totalAmt }
}

export function calcPaymentStatus(totalAmt: number, payments: Pick<PaymentEntry, 'amount'>[]) {
  const paidAmt = payments.reduce((s, p) => s + p.amount, 0)
  const dueAmt = Math.max(0, totalAmt - paidAmt)
  return {
    paidAmt,
    dueAmt,
    paymentStatus: (dueAmt === 0 ? 'paid' : paidAmt > 0 ? 'partial' : 'pending') as
      | 'paid'
      | 'partial'
      | 'pending',
  }
}
