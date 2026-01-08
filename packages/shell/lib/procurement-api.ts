/**
 * Procurement API Service
 * Handles all procurement and purchase order related API calls
 */

import { apiClient, apiUtils } from '@etelios/shared'

// Types
export interface PurchaseOrder {
  id: string
  orderNumber: string
  supplierId: string
  supplierName?: string
  buyerId?: string
  orderDate: string
  expectedDate?: string
  receivedDate?: string
  status: 'Draft' | 'Pending' | 'Approved' | 'Ordered' | 'Received' | 'Cancelled'
  subtotal?: number
  discountAmount?: number
  taxAmount?: number
  shippingAmount?: number
  totalAmount: number
  currency?: string
  paymentTerms?: number
  reference?: string
  notes?: string
  priority?: 'Low' | 'Medium' | 'High' | 'Critical'
  createdAt?: string
  updatedAt?: string
  items?: PurchaseOrderItem[]
  itemsCount?: number
}

export interface PurchaseOrderItem {
  id: string
  orderId: string
  productId: string
  productName?: string
  productCode?: string
  quantity: number
  unitPrice: number
  discountPercent?: number
  taxRate: number
  lineTotal: number
}

export interface PurchaseOrderStats {
  totalPOs: number
  pendingApproval: number
  approved: number
  received: number
  totalValue: number
  avgPOValue: number
  onTimeDelivery: number
}

export interface PurchaseOrderFilters {
  page?: number
  limit?: number
  search?: string
  status?: string
  priority?: string
  supplierId?: string
  dateFrom?: string
  dateTo?: string
}

export interface PurchaseOrderResponse {
  data: PurchaseOrder[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

// API Endpoints
const PROCUREMENT_API_BASE = '/api/procurement'
const PURCHASE_ORDERS_ENDPOINT = `${PROCUREMENT_API_BASE}/purchase-orders`

export const procurementApi = {
  /**
   * Get all purchase orders with filters and pagination
   */
  async getPurchaseOrders(filters?: PurchaseOrderFilters): Promise<PurchaseOrderResponse> {
    try {
      const params = new URLSearchParams()
      if (filters?.page) params.append('page', filters.page.toString())
      if (filters?.limit) params.append('limit', filters.limit.toString())
      if (filters?.search) params.append('search', filters.search)
      if (filters?.status) params.append('status', filters.status)
      if (filters?.priority) params.append('priority', filters.priority)
      if (filters?.supplierId) params.append('supplierId', filters.supplierId)
      if (filters?.dateFrom) params.append('dateFrom', filters.dateFrom)
      if (filters?.dateTo) params.append('dateTo', filters.dateTo)

      const queryString = params.toString()
      const url = queryString ? `${PURCHASE_ORDERS_ENDPOINT}?${queryString}` : PURCHASE_ORDERS_ENDPOINT
      
      return await apiUtils.get<PurchaseOrderResponse>(url)
    } catch (error) {
      console.error('Error fetching purchase orders:', error)
      throw error
    }
  },

  /**
   * Get a single purchase order by ID
   */
  async getPurchaseOrder(id: string): Promise<PurchaseOrder> {
    try {
      return await apiUtils.get<PurchaseOrder>(`${PURCHASE_ORDERS_ENDPOINT}/${id}`)
    } catch (error) {
      console.error('Error fetching purchase order:', error)
      throw error
    }
  },

  /**
   * Create a new purchase order
   */
  async createPurchaseOrder(data: Partial<PurchaseOrder>): Promise<PurchaseOrder> {
    try {
      return await apiUtils.post<PurchaseOrder>(PURCHASE_ORDERS_ENDPOINT, data)
    } catch (error) {
      console.error('Error creating purchase order:', error)
      throw error
    }
  },

  /**
   * Update an existing purchase order
   */
  async updatePurchaseOrder(id: string, data: Partial<PurchaseOrder>): Promise<PurchaseOrder> {
    try {
      return await apiUtils.put<PurchaseOrder>(`${PURCHASE_ORDERS_ENDPOINT}/${id}`, data)
    } catch (error) {
      console.error('Error updating purchase order:', error)
      throw error
    }
  },

  /**
   * Delete a purchase order
   */
  async deletePurchaseOrder(id: string): Promise<void> {
    try {
      return await apiUtils.delete<void>(`${PURCHASE_ORDERS_ENDPOINT}/${id}`)
    } catch (error) {
      console.error('Error deleting purchase order:', error)
      throw error
    }
  },

  /**
   * Approve a purchase order
   */
  async approvePurchaseOrder(id: string): Promise<PurchaseOrder> {
    try {
      return await apiUtils.post<PurchaseOrder>(`${PURCHASE_ORDERS_ENDPOINT}/${id}/approve`)
    } catch (error) {
      console.error('Error approving purchase order:', error)
      throw error
    }
  },

  /**
   * Reject a purchase order
   */
  async rejectPurchaseOrder(id: string, reason?: string): Promise<PurchaseOrder> {
    try {
      return await apiUtils.post<PurchaseOrder>(`${PURCHASE_ORDERS_ENDPOINT}/${id}/reject`, { reason })
    } catch (error) {
      console.error('Error rejecting purchase order:', error)
      throw error
    }
  },

  /**
   * Mark purchase order as received
   */
  async receivePurchaseOrder(id: string, data?: { receivedDate?: string; notes?: string }): Promise<PurchaseOrder> {
    try {
      return await apiUtils.post<PurchaseOrder>(`${PURCHASE_ORDERS_ENDPOINT}/${id}/receive`, data)
    } catch (error) {
      console.error('Error receiving purchase order:', error)
      throw error
    }
  },

  /**
   * Get purchase order statistics
   */
  async getPurchaseOrderStats(): Promise<PurchaseOrderStats> {
    try {
      return await apiUtils.get<PurchaseOrderStats>(`${PURCHASE_ORDERS_ENDPOINT}/stats`)
    } catch (error) {
      console.error('Error fetching purchase order stats:', error)
      throw error
    }
  },

  /**
   * Export purchase orders
   */
  async exportPurchaseOrders(filters?: PurchaseOrderFilters, format: 'excel' | 'pdf' = 'excel'): Promise<Blob> {
    try {
      const params = new URLSearchParams()
      if (filters?.search) params.append('search', filters.search)
      if (filters?.status) params.append('status', filters.status)
      if (filters?.priority) params.append('priority', filters.priority)
      if (filters?.dateFrom) params.append('dateFrom', filters.dateFrom)
      if (filters?.dateTo) params.append('dateTo', filters.dateTo)
      params.append('format', format)

      const queryString = params.toString()
      const url = queryString 
        ? `${PURCHASE_ORDERS_ENDPOINT}/export?${queryString}` 
        : `${PURCHASE_ORDERS_ENDPOINT}/export?format=${format}`

      const response = await apiClient.get(url, { responseType: 'blob' })
      return response.data
    } catch (error) {
      console.error('Error exporting purchase orders:', error)
      throw error
    }
  }
}






