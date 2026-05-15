export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'lens-ordered'
  | 'lens-received'
  | 'lens-inward-received'
  | 'in-progress'
  | 'ready'
  | 'dispatched'
  | 'delivered'
  | 'cancelled'

export type PaymentStatus = 'pending' | 'partial' | 'paid' | 'refunded'

export type PaymentMode = 'cash' | 'card' | 'upi' | 'cheque' | 'wallet' | 'due' | 'bank'

export type ProductType = 'lens' | 'cl' | 'frame' | 'accessory' | 'service'

export type StockStatus = 'available' | 'pending-rx' | 'reserved' | 'inward' | 'partial'

export interface PrescriptionData {
  eye?: 'right' | 'left' | 'both'
  sph?: number
  cyl?: number
  axis?: number
  add?: number
  pd?: number
  bvd?: number
  notes?: string
}

export interface OrderLine {
  lineNo: number
  productType: ProductType
  productName: string
  hsnCode?: string
  lensMasterId?: string
  clMasterId?: string
  qty: number
  unitPrice: number
  discountAmt: number
  gstPercent: number
  gstAmt: number
  lineTotal: number
  stockStatus?: StockStatus
  reservationId?: string
  prescription?: PrescriptionData
}

export interface PaymentEntry {
  id?: string
  amount: number
  mode: PaymentMode
  reference?: string
  paidAt?: string
  recordedBy?: string
}

export interface StatusHistoryEntry {
  status: string
  changedAt: string
  changedBy?: string
  note?: string | null
}

export interface OpticalOrder {
  id: string
  tenantId?: string
  storeId: string
  orderNo: string
  invoiceNo: string
  gstInvoice: boolean
  customerId?: string | null
  customerName: string
  customerPhone?: string
  customerEmail?: string
  items: OrderLine[]
  subTotal: number
  discountAmt: number
  gstAmt: number
  totalAmt: number
  payments: PaymentEntry[]
  paidAmt: number
  dueAmt: number
  paymentStatus: PaymentStatus
  status: OrderStatus
  statusHistory: StatusHistoryEntry[]
  labOrderId?: string | null
  prescriptionData?: {
    right?: PrescriptionData
    left?: PrescriptionData
    pd?: number
    notes?: string
  }
  customerDueId?: string
  deliveryDate?: string
  remarks?: string
  cancelReason?: string
  createdBy?: string
  createdAt: string
  updatedAt?: string
}

export type CreateOrderLineInput = Omit<OrderLine, 'stockStatus' | 'reservationId'>

export interface CreateOrderPayload {
  storeId: string
  customerName: string
  customerPhone?: string
  customerEmail?: string
  customerId?: string
  gstInvoice: boolean
  items: CreateOrderLineInput[]
  subTotal: number
  discountAmt: number
  gstAmt: number
  totalAmt: number
  payments: Array<Pick<PaymentEntry, 'amount' | 'mode' | 'reference'>>
  prescriptionData?: OpticalOrder['prescriptionData']
  deliveryDate?: string
  remarks?: string
}

export interface OpticalOrderListItem {
  id: string
  orderNo: string
  invoiceNo: string
  gstInvoice: boolean
  customerName: string
  customerPhone?: string
  totalAmt: number
  paidAmt: number
  dueAmt: number
  paymentStatus: PaymentStatus
  status: OrderStatus
  itemCount?: number
  deliveryDate?: string
  createdAt: string
}

export interface OpticalOrdersListResponse {
  orders: OpticalOrderListItem[]
  total: number
  page: number
  limit: number
}

export interface AddPaymentPayload {
  amount: number
  mode: PaymentMode
  reference?: string
}

export interface UpdateStatusPayload {
  status: string
  note?: string
}
