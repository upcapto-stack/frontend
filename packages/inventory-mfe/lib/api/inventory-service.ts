// Inventory Service for Product Master Management

import { fetchWithBrowserAuth } from '@etelios/shared/lib/fetch-with-browser-auth'
import type { Asset } from './assets'

export type { Asset }

// Constants
export const GENDER_OPTIONS = ['MEN', 'WOMEN', 'UNISEX', 'KIDS_MALE', 'KIDS_FEMALE', 'KIDS_UNISEX'] as const

export const SALES_MODES = ['ONLINE', 'OFFLINE', 'BOTH'] as const

export const PRODUCT_TYPES: string[] = [] // Will be populated from API

// Asset Constants
export const ASSET_CATEGORIES = ['IT Equipment', 'Furniture', 'Vehicles', 'Machinery', 'Uniform', 'ID Card', 'Mobile Phone', 'Tool'] as const

export const ASSET_STATUSES = ['Available', 'Assigned', 'Maintenance', 'Retired'] as const

export const ASSET_CONDITIONS = ['new', 'used', 'refurbished', 'damaged'] as const

// Transfer Constants
export const TRANSFER_TYPES = ['MANUAL', 'AUTOMATED', 'INTER_WAREHOUSE', 'BRANCH_TRANSFER', 'RETURN_TRANSFER', 'EMERGENCY_TRANSFER'] as const

// Product Master Interface
export interface ProductMaster {
  id?: string
  model_number: string
  product_type_id: string
  brand_id: string
  sub_brand_id?: string
  name: string
  description?: string
  shape_id?: string
  material_id?: string
  measurements?: {
    a_size?: number
    b_size?: number
    dia?: number
    dbl?: number
    temple_length?: number
    bridge_size?: number
  }
  gender?: 'MEN' | 'WOMEN' | 'UNISEX' | 'KIDS_MALE' | 'KIDS_FEMALE' | 'KIDS_UNISEX'
  rxable?: boolean
  purchase_price?: number
  b2b_price?: number
  mrp?: number
  mode_of_sales?: ('ONLINE' | 'OFFLINE' | 'BOTH')[]
  traits?: {
    variants_matrix?: boolean
    serial_tracking?: boolean
    batch_expiry?: boolean
    service_item?: boolean
    rx_required?: boolean
    recipe_bom?: boolean
  }
  is_active?: boolean
  images?: File[] | string[]
  primary_image_index?: number
}

// Validation Rules
export const validationRules = {
  model_number: {
    required: true,
    message: 'Model number is required'
  },
  product_type_id: {
    required: true,
    message: 'Product type is required'
  },
  brand_id: {
    required: true,
    message: 'Brand is required'
  },
  name: {
    required: true,
    message: 'Product name is required'
  },
  purchase_price: {
    min: 0,
    message: 'Purchase price must be non-negative'
  },
  b2b_price: {
    min: 0,
    message: 'B2B price must be non-negative'
  },
  mrp: {
    min: 0,
    message: 'MRP must be non-negative'
  }
}

/** Asset issue / assignment payload (HR asset flows) */
export interface AssetIssue {
  asset_id?: string
  employee_id?: string
  employee_name?: string
  employee_code?: string
  designation?: string
  store_department?: string
  joining_date?: string
  reporting_manager?: string
  condition_at_issue?: string
  uniform_size?: string
  id_card_number?: string
  imei_number?: string
  serial_number_custom?: string
  tool_specification?: string
}

export interface StockTransferLineItem {
  product_variant_id: string
  quantity: number
  unit_cost: number
  reason: string
}

export interface StockTransfer {
  transfer_type: string
  from_store_id: string
  to_store_id: string
  items: StockTransferLineItem[]
  expected_delivery_date?: string
  courier_details?: {
    courier_name?: string
    tracking_number?: string
    courier_contact?: string
  }
  notes?: string
}

export interface ProductVariant {
  product_master_id?: string
  color_id?: string
  variant_name?: string
  sub_sku?: string
  sub_product_code?: string
  purchase_price?: number
  b2b_price?: number
  mrp?: number
  barcode?: string
  qr_code?: string
  primary_image_index?: number
  is_active?: boolean
}

// Inventory API Service Class
export class InventoryApiService {
  private baseUrl: string

  constructor(baseUrl: string = '/api/inventory') {
    this.baseUrl = baseUrl
  }

  // Get Product Types
  static async getProductTypes(): Promise<{ data: Array<{ id: string; name: string }> }> {
    try {
      const response = await fetchWithBrowserAuth('/api/inventory/product-types')
      if (!response.ok) throw new Error('Failed to fetch product types')
      const data = await response.json()
      return { data: Array.isArray(data) ? data : [] }
    } catch (error) {
      console.error('Error fetching product types:', error)
      // Return empty array on error to prevent crashes
      return { data: [] }
    }
  }

  // Get Brands
  static async getBrands(): Promise<{ data: Array<{ id: string; name: string }> }> {
    try {
      const response = await fetchWithBrowserAuth('/api/inventory/brands')
      if (!response.ok) throw new Error('Failed to fetch brands')
      const data = await response.json()
      return { data: Array.isArray(data) ? data : [] }
    } catch (error) {
      console.error('Error fetching brands:', error)
      return { data: [] }
    }
  }

  // Get Shapes
  static async getShapes(): Promise<{ data: Array<{ id: string; name: string }> }> {
    try {
      const response = await fetchWithBrowserAuth('/api/inventory/shapes')
      if (!response.ok) throw new Error('Failed to fetch shapes')
      const data = await response.json()
      return { data: Array.isArray(data) ? data : [] }
    } catch (error) {
      console.error('Error fetching shapes:', error)
      return { data: [] }
    }
  }

  // Get Materials
  static async getMaterials(): Promise<{ data: Array<{ id: string; name: string }> }> {
    try {
      const response = await fetchWithBrowserAuth('/api/inventory/materials')
      if (!response.ok) throw new Error('Failed to fetch materials')
      const data = await response.json()
      return { data: Array.isArray(data) ? data : [] }
    } catch (error) {
      console.error('Error fetching materials:', error)
      return { data: [] }
    }
  }

  // Create Product
  static async createProduct(formData: FormData): Promise<ProductMaster> {
    try {
      const response = await fetchWithBrowserAuth('/api/inventory/product-masters', {
        method: 'POST',
        body: formData
      })
      if (!response.ok) {
        const errorText = await response.text()
        throw new Error(`Failed to create product: ${errorText}`)
      }
      return await response.json()
    } catch (error) {
      console.error('Error creating product:', error)
      throw error
    }
  }

  /** List assets (stub — wire to API when backend exists) */
  static async getAssets(_params?: { status?: string }): Promise<{ data?: { assets: Asset[] } }> {
    return { data: { assets: [] } }
  }

  static async acknowledgeAsset(
    _assetId: string,
    _payload: { employee_signature: string; hr_admin_signature: string }
  ): Promise<void> {
    console.warn('[InventoryApiService] acknowledgeAsset: stub')
  }

  static async issueAsset(_assetId: string, _payload: AssetIssue): Promise<void> {
    console.warn('[InventoryApiService] issueAsset: stub')
  }

  static async getStores(): Promise<{ data: Array<{ id: string; name: string; [k: string]: unknown }> }> {
    return { data: [] }
  }

  static async getProducts(): Promise<{
    data?: { products: Array<{ id: string; name?: string; [k: string]: unknown }> }
  }> {
    return { data: { products: [] } }
  }

  static async getColors(): Promise<{ data: Array<{ id: string; name: string; [k: string]: unknown }> }> {
    return { data: [] }
  }

  static async createStockTransfer(_transfer: StockTransfer): Promise<void> {
    console.warn('[InventoryApiService] createStockTransfer: stub')
  }

  static async createProductVariant(_productMasterId: string, _formData: FormData): Promise<void> {
    console.warn('[InventoryApiService] createProductVariant: stub')
  }

  static async generateAgingReport(
    _storeId: string,
    _options: {
      report_date: string
      include_slow_moving: boolean
      include_dead_stock: boolean
      include_transfer_recommendations: boolean
      aging_threshold_days: number
    }
  ): Promise<{ data: unknown }> {
    return { data: null }
  }
}
