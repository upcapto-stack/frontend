import { api } from '../../../packages/shell/lib/api-client'

// Type definitions
export interface ProductMaster {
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
  gender?: 'MALE' | 'FEMALE' | 'UNISEX'
  rxable?: boolean
  purchase_price?: number
  b2b_price?: number
  mrp?: number
  mode_of_sales?: string[]
  traits?: {
    variants_matrix?: boolean
    serial_tracking?: boolean
    batch_expiry?: boolean
    service_item?: boolean
    rx_required?: boolean
    recipe_bom?: boolean
  }
  is_active?: boolean
}

export interface ProductVariant {
  product_id: string
  variant_name: string
  variant_code: string
  sku: string
  barcode?: string
  pricing_override?: {
    purchase_price?: number
    b2b_price?: number
    mrp?: number
  }
  images?: File[]
  primary_image_index?: number
  alt_text?: string
  is_active?: boolean
}

export interface AssetIssue {
  asset_id: string
  employee_id: string
  employee_name: string
  employee_email: string
  employee_phone: string
  department: string
  designation: string
  issue_date: string
  expected_return_date?: string
  condition_at_issue: string
  notes?: string
  // Category-specific fields
  prescription_details?: {
    right_eye_power?: string
    left_eye_power?: string
    pupillary_distance?: number
    frame_material?: string
    lens_type?: string
  }
  vehicle_details?: {
    license_plate?: string
    vehicle_type?: string
    insurance_expiry?: string
    registration_number?: string
  }
  equipment_details?: {
    serial_number?: string
    model_number?: string
    warranty_expiry?: string
    maintenance_schedule?: string
  }
}

export interface AssetReturn {
  asset_id: string
  return_reason: string
  condition_at_return: string
  damage_remarks?: string
}

export interface StockTransfer {
  transfer_type: 'MANUAL' | 'AUTOMATIC' | 'EMERGENCY'
  from_store_id: string
  to_store_id: string
  items: Array<{
    product_variant_id: string
    quantity: number
    unit_cost: number
    reason?: string
  }>
  expected_delivery_date?: string
  courier_details?: {
    courier_name?: string
    tracking_number?: string
    courier_contact?: string
  }
  notes?: string
}

// Constants
export const PRODUCT_TYPES = ['FRAME', 'SUNGLASSES', 'LENS', 'ACCESSORY', 'EQUIPMENT']
export const GENDER_OPTIONS = ['MALE', 'FEMALE', 'UNISEX']
export const SALES_MODES = ['RETAIL', 'B2B', 'BOTH']
export const ASSET_CONDITIONS = ['excellent', 'good', 'fair', 'poor', 'damaged']
export const TRANSFER_TYPES = ['MANUAL', 'AUTOMATIC', 'EMERGENCY']

// Validation rules
export const validationRules = {
  required: (value: any) => !!value || 'This field is required',
  email: (value: string) => /.+@.+\..+/.test(value) || 'Invalid email format',
  minLength: (min: number) => (value: string) => value.length >= min || `Minimum ${min} characters required`,
  maxLength: (max: number) => (value: string) => value.length <= max || `Maximum ${max} characters allowed`,
  min: (min: number) => (value: number) => value >= min || `Value must be at least ${min}`,
  max: (max: number) => (value: number) => value <= max || `Value must be at most ${max}`,
  positive: (value: number) => value > 0 || 'Value must be positive',
  nonNegative: (value: number) => value >= 0 || 'Value must be non-negative'
}

// API Service Class
export class InventoryApiService {
  // Product Management
  static async getProducts(params?: any) {
    return api.get('/inventory/products', { params })
  }

  static async createProduct(data: FormData | ProductMaster) {
    return api.post('/inventory/products', data)
  }

  static async updateProduct(id: string, data: ProductMaster) {
    return api.put(`/inventory/products/${id}`, data)
  }

  static async deleteProduct(id: string) {
    return api.delete(`/inventory/products/${id}`)
  }

  // Product Variants
  static async getProductVariants(productId: string) {
    return api.get(`/inventory/products/${productId}/variants`)
  }

  static async createProductVariant(productId: string, data: FormData | ProductVariant) {
    return api.post(`/inventory/products/${productId}/variants`, data)
  }

  static async updateProductVariant(productId: string, variantId: string, data: ProductVariant) {
    return api.put(`/inventory/products/${productId}/variants/${variantId}`, data)
  }

  static async deleteProductVariant(productId: string, variantId: string) {
    return api.delete(`/inventory/products/${productId}/variants/${variantId}`)
  }

  // Inventory Stock
  static async getInventoryStock(params?: any) {
    return api.get('/inventory/stock', { params })
  }

  static async createInventoryStock(data: any) {
    return api.post('/inventory/stock', data)
  }

  static async updateInventoryStock(id: string, data: any) {
    return api.put(`/inventory/stock/${id}`, data)
  }

  static async deleteInventoryStock(id: string) {
    return api.delete(`/inventory/stock/${id}`)
  }

  // Asset Management
  static async getAssets(params?: any) {
    return api.get('/assets', { params })
  }

  static async createAsset(data: any) {
    return api.post('/assets', data)
  }

  static async updateAsset(id: string, data: any) {
    return api.put(`/assets/${id}`, data)
  }

  static async deleteAsset(id: string) {
    return api.delete(`/assets/${id}`)
  }

  // Asset Assignment
  static async issueAsset(assetId: string, data: AssetIssue) {
    return api.post(`/asset-register/${assetId}/issue`, data)
  }

  static async returnAsset(assetId: string, data: AssetReturn) {
    return api.post(`/asset-register/${assetId}/return`, data)
  }

  static async acknowledgeAsset(assetId: string, data: any) {
    return api.post(`/asset-register/${assetId}/acknowledge`, data)
  }

  static async recoverAsset(assetId: string, data: any) {
    return api.post(`/asset-register/${assetId}/recovery`, data)
  }

  // Stock Transfer
  static async createStockTransfer(data: StockTransfer) {
    return api.post('/inventory/transfer', data)
  }

  static async getStockTransfers(params?: any) {
    return api.get('/inventory/transfer', { params })
  }

  // Stock Adjustment
  static async adjustStock(data: any) {
    return api.post('/inventory/adjust', data)
  }

  // Aging Report
  static async generateAgingReport(storeId: string, data: any) {
    return api.post(`/erp/aging/report/${storeId}`, data)
  }

  // Reference Data
  static async getProductTypes() {
    return api.get('/inventory/product-types')
  }

  static async getBrands() {
    return api.get('/inventory/brands')
  }

  static async getShapes() {
    return api.get('/inventory/shapes')
  }

  static async getMaterials() {
    return api.get('/inventory/materials')
  }

  static async getStores() {
    return api.get('/inventory/stores')
  }

  static async getEmployees() {
    return api.get('/inventory/employees')
  }

  static async getDepartments() {
    return api.get('/inventory/departments')
  }
}