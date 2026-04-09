// Inventory API Integration Service
import { fetchWithBrowserAuth } from '@etelios/shared/lib/fetch-with-browser-auth'

export interface InventoryItem {
  id: string
  sku: string
  name: string
  description: string
  category: string
  subcategory: string
  brand: string
  model: string
  productType: string
  variant: string
  currentStock: number
  minStock: number
  maxStock: number
  reorderLevel: number
  reorderQty: number
  unit: string
  location: string
  bin: string
  unitPrice: number
  costPrice: number
  taxRate: number
  currency: string
  supplier: string
  status: 'active' | 'inactive' | 'discontinued'
  lastUpdated: string
  createdBy: string
}

export interface InventorySummary {
  totalItems: number
  inStock: number
  lowStock: number
  outOfStock: number
  totalValue: number
  averagePrice: number
  categories: number
  suppliers: number
  locations: number
}

export interface LowStockItem {
  id: string
  sku: string
  name: string
  category: string
  currentStock: number
  minStock: number
  difference: number
  priority: 'high' | 'medium' | 'low'
  lastMovement: string
  supplier: string
  unitPrice: number
  reorderQty: number
}

export interface ProductMaster {
  id: string
  name: string
  type: string
  brand: string
  variants: number
  status: 'active' | 'inactive' | 'discontinued'
  category: string
  subcategory: string
  totalStock: number
  totalValue: number
  lastUpdated: string
  createdBy: string
}

export interface ProductVariant {
  id: string
  productId: string
  name: string
  sku: string
  specifications: string
  price: number
  stock: number
  status: 'active' | 'inactive' | 'discontinued'
  createdDate: string
  lastUpdated: string
}

export interface InventoryAnalytics {
  stockLevels: {
    inStock: number
    lowStock: number
    outOfStock: number
    total: number
  }
  categoryDistribution: Array<{
    category: string
    count: number
    percentage: number
    value: number
  }>
  movementTrends: Array<{
    month: string
    incoming: number
    outgoing: number
    net: number
  }>
  valueAnalysis: {
    totalValue: number
    averageValue: number
    topValueItems: number
    valueGrowth: number
  }
  locationAnalysis: Array<{
    location: string
    items: number
    value: number
    utilization: number
  }>
  supplierPerformance: Array<{
    supplier: string
    items: number
    value: number
    rating: number
    lastDelivery: string
  }>
}

export interface InventoryReport {
  id: string
  name: string
  type: string
  description: string
  status: 'generated' | 'pending' | 'failed'
  createdDate: string
  createdBy: string
  format: 'pdf' | 'excel' | 'csv'
  size: string
  lastGenerated: string
}

export interface SearchFilters {
  category?: string
  brand?: string
  status?: string
  location?: string
  priceRange?: {
    min: number
    max: number
  }
  dateRange?: {
    from: string
    to: string
  }
  supplier?: string
}

// Inventory API Service Class
export class InventoryApiService {
  private baseUrl: string

  constructor(baseUrl: string = '/api/inventory') {
    this.baseUrl = baseUrl
  }

  // Inventory Items Management
  async getInventoryItems(filters?: SearchFilters): Promise<InventoryItem[]> {
    try {
      const params = new URLSearchParams()
      if (filters?.category) params.append('category', filters.category)
      if (filters?.brand) params.append('brand', filters.brand)
      if (filters?.status) params.append('status', filters.status)
      if (filters?.location) params.append('location', filters.location)
      if (filters?.supplier) params.append('supplier', filters.supplier)
      if (filters?.priceRange) {
        params.append('minPrice', filters.priceRange.min.toString())
        params.append('maxPrice', filters.priceRange.max.toString())
      }
      if (filters?.dateRange) {
        params.append('fromDate', filters.dateRange.from)
        params.append('toDate', filters.dateRange.to)
      }

      const response = await fetchWithBrowserAuth(`${this.baseUrl}/items?${params.toString()}`)
      if (!response.ok) throw new Error('Failed to fetch inventory items')
      return await response.json()
    } catch (error) {
      console.error('Error fetching inventory items:', error)
      throw error
    }
  }

  async getInventoryItem(id: string): Promise<InventoryItem> {
    try {
      const response = await fetchWithBrowserAuth(`${this.baseUrl}/items/${id}`)
      if (!response.ok) throw new Error('Failed to fetch inventory item')
      return await response.json()
    } catch (error) {
      console.error('Error fetching inventory item:', error)
      throw error
    }
  }

  async createInventoryItem(item: Omit<InventoryItem, 'id' | 'lastUpdated' | 'createdBy'>): Promise<InventoryItem> {
    try {
      const response = await fetchWithBrowserAuth(`${this.baseUrl}/items`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(item)
      })
      if (!response.ok) throw new Error('Failed to create inventory item')
      return await response.json()
    } catch (error) {
      console.error('Error creating inventory item:', error)
      throw error
    }
  }

  async updateInventoryItem(id: string, item: Partial<InventoryItem>): Promise<InventoryItem> {
    try {
      const response = await fetchWithBrowserAuth(`${this.baseUrl}/items/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(item)
      })
      if (!response.ok) throw new Error('Failed to update inventory item')
      return await response.json()
    } catch (error) {
      console.error('Error updating inventory item:', error)
      throw error
    }
  }

  async deleteInventoryItem(id: string): Promise<void> {
    try {
      const response = await fetchWithBrowserAuth(`${this.baseUrl}/items/${id}`, {
        method: 'DELETE'
      })
      if (!response.ok) throw new Error('Failed to delete inventory item')
    } catch (error) {
      console.error('Error deleting inventory item:', error)
      throw error
    }
  }

  // Inventory Summary
  async getInventorySummary(): Promise<InventorySummary> {
    try {
      const response = await fetchWithBrowserAuth(`${this.baseUrl}/summary`)
      if (!response.ok) throw new Error('Failed to fetch inventory summary')
      return await response.json()
    } catch (error) {
      console.error('Error fetching inventory summary:', error)
      throw error
    }
  }

  // Low Stock Management
  async getLowStockItems(): Promise<LowStockItem[]> {
    try {
      const response = await fetchWithBrowserAuth(`${this.baseUrl}/low-stock`)
      if (!response.ok) throw new Error('Failed to fetch low stock items')
      return await response.json()
    } catch (error) {
      console.error('Error fetching low stock items:', error)
      throw error
    }
  }

  async createPurchaseOrder(items: string[]): Promise<{
    orderId: string
    status: string
    message: string
  }> {
    try {
      const response = await fetchWithBrowserAuth(`${this.baseUrl}/purchase-order`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items })
      })
      if (!response.ok) throw new Error('Failed to create purchase order')
      return await response.json()
    } catch (error) {
      console.error('Error creating purchase order:', error)
      throw error
    }
  }

  async notifySuppliers(items: string[]): Promise<{
    status: string
    message: string
    notifiedSuppliers: number
  }> {
    try {
      const response = await fetchWithBrowserAuth(`${this.baseUrl}/notify-suppliers`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items })
      })
      if (!response.ok) throw new Error('Failed to notify suppliers')
      return await response.json()
    } catch (error) {
      console.error('Error notifying suppliers:', error)
      throw error
    }
  }

  // Product Master Management
  async getProductMasters(): Promise<ProductMaster[]> {
    try {
      const response = await fetchWithBrowserAuth(`${this.baseUrl}/product-masters`)
      if (!response.ok) throw new Error('Failed to fetch product masters')
      return await response.json()
    } catch (error) {
      console.error('Error fetching product masters:', error)
      throw error
    }
  }

  async getProductMaster(id: string): Promise<ProductMaster> {
    try {
      const response = await fetchWithBrowserAuth(`${this.baseUrl}/product-masters/${id}`)
      if (!response.ok) throw new Error('Failed to fetch product master')
      return await response.json()
    } catch (error) {
      console.error('Error fetching product master:', error)
      throw error
    }
  }

  async createProductMaster(product: Omit<ProductMaster, 'id' | 'lastUpdated' | 'createdBy'>): Promise<ProductMaster> {
    try {
      const response = await fetchWithBrowserAuth(`${this.baseUrl}/product-masters`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(product)
      })
      if (!response.ok) throw new Error('Failed to create product master')
      return await response.json()
    } catch (error) {
      console.error('Error creating product master:', error)
      throw error
    }
  }

  async updateProductMaster(id: string, product: Partial<ProductMaster>): Promise<ProductMaster> {
    try {
      const response = await fetchWithBrowserAuth(`${this.baseUrl}/product-masters/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(product)
      })
      if (!response.ok) throw new Error('Failed to update product master')
      return await response.json()
    } catch (error) {
      console.error('Error updating product master:', error)
      throw error
    }
  }

  async deleteProductMaster(id: string): Promise<void> {
    try {
      const response = await fetchWithBrowserAuth(`${this.baseUrl}/product-masters/${id}`, {
        method: 'DELETE'
      })
      if (!response.ok) throw new Error('Failed to delete product master')
    } catch (error) {
      console.error('Error deleting product master:', error)
      throw error
    }
  }

  // Product Variants Management
  async getProductVariants(productId: string): Promise<ProductVariant[]> {
    try {
      const response = await fetchWithBrowserAuth(`${this.baseUrl}/product-masters/${productId}/variants`)
      if (!response.ok) throw new Error('Failed to fetch product variants')
      return await response.json()
    } catch (error) {
      console.error('Error fetching product variants:', error)
      throw error
    }
  }

  async createProductVariant(productId: string, variant: Omit<ProductVariant, 'id' | 'productId' | 'createdDate' | 'lastUpdated'>): Promise<ProductVariant> {
    try {
      const response = await fetchWithBrowserAuth(`${this.baseUrl}/product-masters/${productId}/variants`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(variant)
      })
      if (!response.ok) throw new Error('Failed to create product variant')
      return await response.json()
    } catch (error) {
      console.error('Error creating product variant:', error)
      throw error
    }
  }

  async updateProductVariant(productId: string, variantId: string, variant: Partial<ProductVariant>): Promise<ProductVariant> {
    try {
      const response = await fetchWithBrowserAuth(`${this.baseUrl}/product-masters/${productId}/variants/${variantId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(variant)
      })
      if (!response.ok) throw new Error('Failed to update product variant')
      return await response.json()
    } catch (error) {
      console.error('Error updating product variant:', error)
      throw error
    }
  }

  async deleteProductVariant(productId: string, variantId: string): Promise<void> {
    try {
      const response = await fetchWithBrowserAuth(`${this.baseUrl}/product-masters/${productId}/variants/${variantId}`, {
        method: 'DELETE'
      })
      if (!response.ok) throw new Error('Failed to delete product variant')
    } catch (error) {
      console.error('Error deleting product variant:', error)
      throw error
    }
  }

  // Analytics
  async getInventoryAnalytics(): Promise<InventoryAnalytics> {
    try {
      const response = await fetchWithBrowserAuth(`${this.baseUrl}/analytics`)
      if (!response.ok) throw new Error('Failed to fetch inventory analytics')
      return await response.json()
    } catch (error) {
      console.error('Error fetching inventory analytics:', error)
      throw error
    }
  }

  // Reports
  async getInventoryReports(): Promise<InventoryReport[]> {
    try {
      const response = await fetchWithBrowserAuth(`${this.baseUrl}/reports`)
      if (!response.ok) throw new Error('Failed to fetch inventory reports')
      return await response.json()
    } catch (error) {
      console.error('Error fetching inventory reports:', error)
      throw error
    }
  }

  async generateReport(reportType: string, options: {
    period: string
    format: 'pdf' | 'excel' | 'csv'
    includeCharts: boolean
    includeDetails: boolean
    includeSummary: boolean
  }): Promise<{
    reportId: string
    status: string
    message: string
  }> {
    try {
      const response = await fetchWithBrowserAuth(`${this.baseUrl}/reports/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reportType, ...options })
      })
      if (!response.ok) throw new Error('Failed to generate report')
      return await response.json()
    } catch (error) {
      console.error('Error generating report:', error)
      throw error
    }
  }

  async downloadReport(reportId: string): Promise<Blob> {
    try {
      const response = await fetchWithBrowserAuth(`${this.baseUrl}/reports/${reportId}/download`)
      if (!response.ok) throw new Error('Failed to download report')
      return await response.blob()
    } catch (error) {
      console.error('Error downloading report:', error)
      throw error
    }
  }

  async emailReport(reportId: string, email: string): Promise<{
    status: string
    message: string
  }> {
    try {
      const response = await fetchWithBrowserAuth(`${this.baseUrl}/reports/${reportId}/email`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      })
      if (!response.ok) throw new Error('Failed to email report')
      return await response.json()
    } catch (error) {
      console.error('Error emailing report:', error)
      throw error
    }
  }

  async deleteReport(reportId: string): Promise<void> {
    try {
      const response = await fetchWithBrowserAuth(`${this.baseUrl}/reports/${reportId}`, {
        method: 'DELETE'
      })
      if (!response.ok) throw new Error('Failed to delete report')
    } catch (error) {
      console.error('Error deleting report:', error)
      throw error
    }
  }

  // Search and Filter
  async searchInventoryItems(query: string, filters?: SearchFilters): Promise<InventoryItem[]> {
    try {
      const params = new URLSearchParams()
      params.append('q', query)
      if (filters?.category) params.append('category', filters.category)
      if (filters?.brand) params.append('brand', filters.brand)
      if (filters?.status) params.append('status', filters.status)
      if (filters?.location) params.append('location', filters.location)
      if (filters?.supplier) params.append('supplier', filters.supplier)

      const response = await fetchWithBrowserAuth(`${this.baseUrl}/search?${params.toString()}`)
      if (!response.ok) throw new Error('Failed to search inventory items')
      return await response.json()
    } catch (error) {
      console.error('Error searching inventory items:', error)
      throw error
    }
  }

  // Bulk Operations
  async bulkUpdateItems(itemIds: string[], updates: Partial<InventoryItem>): Promise<{
    updated: number
    failed: number
    errors: string[]
  }> {
    try {
      const response = await fetchWithBrowserAuth(`${this.baseUrl}/bulk-update`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ itemIds, updates })
      })
      if (!response.ok) throw new Error('Failed to bulk update items')
      return await response.json()
    } catch (error) {
      console.error('Error bulk updating items:', error)
      throw error
    }
  }

  async bulkDeleteItems(itemIds: string[]): Promise<{
    deleted: number
    failed: number
    errors: string[]
  }> {
    try {
      const response = await fetchWithBrowserAuth(`${this.baseUrl}/bulk-delete`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ itemIds })
      })
      if (!response.ok) throw new Error('Failed to bulk delete items')
      return await response.json()
    } catch (error) {
      console.error('Error bulk deleting items:', error)
      throw error
    }
  }

  async exportInventoryItems(format: 'excel' | 'csv', filters?: SearchFilters): Promise<Blob> {
    try {
      const params = new URLSearchParams()
      params.append('format', format)
      if (filters?.category) params.append('category', filters.category)
      if (filters?.brand) params.append('brand', filters.brand)
      if (filters?.status) params.append('status', filters.status)
      if (filters?.location) params.append('location', filters.location)
      if (filters?.supplier) params.append('supplier', filters.supplier)

      const response = await fetchWithBrowserAuth(`${this.baseUrl}/export?${params.toString()}`)
      if (!response.ok) throw new Error('Failed to export inventory items')
      return await response.blob()
    } catch (error) {
      console.error('Error exporting inventory items:', error)
      throw error
    }
  }

  // Health Check
  async healthCheck(): Promise<{
    status: 'healthy' | 'unhealthy'
    services: Array<{
      name: string
      status: 'connected' | 'disconnected' | 'error'
      lastCheck: string
    }>
  }> {
    try {
      const response = await fetchWithBrowserAuth(`${this.baseUrl}/health`)
      if (!response.ok) throw new Error('Failed to check health')
      return await response.json()
    } catch (error) {
      console.error('Error checking health:', error)
      throw error
    }
  }
}

// Export singleton instance
export const inventoryApiService = new InventoryApiService()
