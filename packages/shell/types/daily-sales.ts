/**
 * Types for Employee Daily Sales API (see docs/EMPLOYEE_DAILY_SALES_IMPLEMENTATION.md)
 */

export interface SalesItem {
  product_name: string
  quantity: number
  unit_price: number
  discount_percentage?: number
  tax_rate?: number
  sku?: string
}

export type PaymentMethod =
  | 'CASH'
  | 'CARD'
  | 'UPI'
  | 'NET_BANKING'
  | 'CHEQUE'
  | 'EMI'
  | 'OTHER'

export interface SalesEntryData {
  customer_name: string
  customer_phone?: string
  items: SalesItem[]
  store_id: string
  payment_method?: PaymentMethod
  notes?: string
}

export interface SalesEntryResponse {
  success: boolean
  message: string
  data: {
    order_number: string
    total_amount: number
    order_date: string
    sales_person_id: string
    sales_person_name: string
  }
}

export interface TodaySalesOrder {
  order_number: string
  total_amount: number
  order_date: string
  customer_name: string
  items_count: number
}

export interface TodaySalesData {
  employeeId: string
  employeeName: string
  date: string
  totalSales: number
  totalOrders: number
  totalItems: number
  orders: TodaySalesOrder[]
}

export interface TodaySalesResponse {
  success: boolean
  data: TodaySalesData
}

export interface EndDayResponse {
  success: boolean
  message: string
  data: {
    employeeId: string
    employeeName: string
    date: string
    totalSales: number
    totalOrders: number
    totalItems: number
    summary: { message: string; orders: number; items: number }
  }
}
