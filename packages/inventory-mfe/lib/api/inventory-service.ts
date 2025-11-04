// Inventory Service for Product Master Management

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

// Inventory API Service Class
export class InventoryApiService {
  private baseUrl: string

  constructor(baseUrl: string = '/api/inventory') {
    this.baseUrl = baseUrl
  }

  // Get Product Types
  static async getProductTypes(): Promise<{ data: Array<{ id: string; name: string }> }> {
    try {
      const response = await fetch('/api/inventory/product-types')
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
      const response = await fetch('/api/inventory/brands')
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
      const response = await fetch('/api/inventory/shapes')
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
      const response = await fetch('/api/inventory/materials')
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
      const response = await fetch('/api/inventory/product-masters', {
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
}
