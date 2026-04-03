'use client'

import { useState, useEffect } from 'react'
import { InventoryApiService, ProductVariant, validationRules } from '../../../lib/api/inventory-service'

export default function ProductVariantsPage() {
  const [formData, setFormData] = useState<Partial<ProductVariant>>({
    product_master_id: '',
    color_id: '',
    variant_name: '',
    sub_sku: '',
    sub_product_code: '',
    purchase_price: undefined,
    b2b_price: undefined,
    mrp: undefined,
    barcode: '',
    qr_code: '',
    primary_image_index: 0,
    is_active: true
  })

  const [images, setImages] = useState<File[]>([])
  const [altTexts, setAltTexts] = useState<string[]>([])
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [products, setProducts] = useState<any[]>([])
  const [colors, setColors] = useState<any[]>([])

  useEffect(() => {
    loadDropdownData()
  }, [])

  const loadDropdownData = async () => {
    try {
      const [productsData, colorsData] = await Promise.all([
        InventoryApiService.getProducts(),
        InventoryApiService.getColors()
      ])
      
      setProducts(productsData.data?.products || [])
      setColors(colorsData.data || [])
    } catch (error) {
      console.error('Error loading dropdown data:', error)
    }
  }

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {}

    // Required field validations
    if (!formData.product_master_id) newErrors.product_master_id = 'Product master is required'
    if (!formData.color_id) newErrors.color_id = 'Color is required'
    if (!formData.variant_name) newErrors.variant_name = 'Variant name is required'

    // Numeric field validations
    if (formData.purchase_price !== undefined && formData.purchase_price < 0) {
      newErrors.purchase_price = 'Purchase price must be non-negative'
    }
    if (formData.b2b_price !== undefined && formData.b2b_price < 0) {
      newErrors.b2b_price = 'B2B price must be non-negative'
    }
    if (formData.mrp !== undefined && formData.mrp < 0) {
      newErrors.mrp = 'MRP must be non-negative'
    }

    // Image validations
    if (images.length > 5) {
      newErrors.images = 'Maximum 5 images allowed'
    }

    // Validate image files
    for (let i = 0; i < images.length; i++) {
      const file = images[i]
      if (file.size > 10 * 1024 * 1024) { // 10MB limit
        newErrors.images = 'Each image must be less than 10MB'
        break
      }

      const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp']
      if (!allowedTypes.includes(file.type)) {
        newErrors.images = 'Only JPEG, PNG, GIF, and WebP images are allowed'
        break
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev: Partial<ProductVariant>) => ({
      ...prev,
      [field]: value
    }))

    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }))
    }
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    
    if (files.length + images.length > 5) {
      setErrors(prev => ({
        ...prev,
        images: 'Maximum 5 images allowed'
      }))
      return
    }

    // Validate each file
    for (const file of files) {
      if (file.size > 10 * 1024 * 1024) {
        setErrors(prev => ({
          ...prev,
          images: 'Each image must be less than 10MB'
        }))
        return
      }

      const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp']
      if (!allowedTypes.includes(file.type)) {
        setErrors(prev => ({
          ...prev,
          images: 'Only JPEG, PNG, GIF, and WebP images are allowed'
        }))
        return
      }
    }

    setImages(prev => [...prev, ...files])
    setAltTexts(prev => [...prev, ...files.map(() => '')])
  }

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index))
    setAltTexts(prev => prev.filter((_, i) => i !== index))
    
    // Adjust primary image index if needed
    if (formData.primary_image_index && formData.primary_image_index >= index) {
      handleInputChange('primary_image_index', Math.max(0, formData.primary_image_index - 1))
    }
  }

  const handleAltTextChange = (index: number, value: string) => {
    const newAltTexts = [...altTexts]
    newAltTexts[index] = value
    setAltTexts(newAltTexts)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    setLoading(true)
    setSuccess(false)

    try {
      const formDataToSend = new FormData()
      
      // Add form fields
      Object.entries(formData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          if (Array.isArray(value)) {
            value.forEach(item => formDataToSend.append(key, item))
          } else {
            formDataToSend.append(key, value.toString())
          }
        }
      })

      // Add images
      images.forEach((image, index) => {
        formDataToSend.append('images', image)
        formDataToSend.append(`alt_text_${index}`, altTexts[index] || '')
      })

      await InventoryApiService.createProductVariant(formData.product_master_id!, formDataToSend)
      setSuccess(true)
      
      // Reset form
      setFormData({
        product_master_id: '',
        color_id: '',
        variant_name: '',
        sub_sku: '',
        sub_product_code: '',
        purchase_price: undefined,
        b2b_price: undefined,
        mrp: undefined,
        barcode: '',
        qr_code: '',
        primary_image_index: 0,
        is_active: true
      })
      setImages([])
      setAltTexts([])
    } catch (error) {
      console.error('Error creating product variant:', error)
      setErrors({ submit: 'Failed to create product variant. Please try again.' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mb-2">
          🎨 Product Variant Creation
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Create product variants with colors, images, and pricing
        </p>
      </div>

      {success && (
        <div className="mb-6 p-4 bg-green-100 dark:bg-green-900 border border-green-400 text-green-700 dark:text-green-200 rounded-md">
          Product variant created successfully!
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Basic Information */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Basic Information</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Product Master *
              </label>
              <select
                value={formData.product_master_id || ''}
                onChange={(e) => handleInputChange('product_master_id', e.target.value)}
                className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white ${
                  errors.product_master_id ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                }`}
              >
                <option value="">Select Product Master</option>
                {products.map((product) => (
                  <option key={product.id} value={product.id}>
                    {product.name} ({product.model_number})
                  </option>
                ))}
              </select>
              {errors.product_master_id && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.product_master_id}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Color *
              </label>
              <select
                value={formData.color_id || ''}
                onChange={(e) => handleInputChange('color_id', e.target.value)}
                className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white ${
                  errors.color_id ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                }`}
              >
                <option value="">Select Color</option>
                {colors.map((color) => (
                  <option key={color.id} value={color.id}>
                    {color.name}
                  </option>
                ))}
              </select>
              {errors.color_id && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.color_id}</p>
              )}
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Variant Name *
              </label>
              <input
                type="text"
                value={formData.variant_name || ''}
                onChange={(e) => handleInputChange('variant_name', e.target.value)}
                className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white ${
                  errors.variant_name ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                }`}
                placeholder="Enter variant name"
              />
              {errors.variant_name && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.variant_name}</p>
              )}
            </div>
          </div>
        </div>

        {/* Product Codes */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Product Codes (Auto-generated if not provided)</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Sub SKU
              </label>
              <input
                type="text"
                value={formData.sub_sku || ''}
                onChange={(e) => handleInputChange('sub_sku', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                placeholder="Auto-generated if empty"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Sub Product Code
              </label>
              <input
                type="text"
                value={formData.sub_product_code || ''}
                onChange={(e) => handleInputChange('sub_product_code', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                placeholder="Auto-generated if empty"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Barcode
              </label>
              <input
                type="text"
                value={formData.barcode || ''}
                onChange={(e) => handleInputChange('barcode', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                placeholder="Auto-generated if empty"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                QR Code
              </label>
              <input
                type="text"
                value={formData.qr_code || ''}
                onChange={(e) => handleInputChange('qr_code', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                placeholder="Auto-generated if empty"
              />
            </div>
          </div>
        </div>

        {/* Pricing (can override master pricing) */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Pricing (Override Master Pricing)</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Purchase Price
              </label>
              <input
                type="number"
                step="0.01"
                value={formData.purchase_price || ''}
                onChange={(e) => handleInputChange('purchase_price', parseFloat(e.target.value) || undefined)}
                className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white ${
                  errors.purchase_price ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                }`}
                placeholder="0.00"
              />
              {errors.purchase_price && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.purchase_price}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                B2B Price
              </label>
              <input
                type="number"
                step="0.01"
                value={formData.b2b_price || ''}
                onChange={(e) => handleInputChange('b2b_price', parseFloat(e.target.value) || undefined)}
                className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white ${
                  errors.b2b_price ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                }`}
                placeholder="0.00"
              />
              {errors.b2b_price && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.b2b_price}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                MRP
              </label>
              <input
                type="number"
                step="0.01"
                value={formData.mrp || ''}
                onChange={(e) => handleInputChange('mrp', parseFloat(e.target.value) || undefined)}
                className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white ${
                  errors.mrp ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                }`}
                placeholder="0.00"
              />
              {errors.mrp && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.mrp}</p>
              )}
            </div>
          </div>
        </div>

        {/* Image Upload */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Images (Max 5 files, 10MB each)</h2>
          
          <div className="space-y-4">
            <div>
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleImageUpload}
                className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
              />
              {errors.images && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.images}</p>
              )}
            </div>

            {images.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {images.map((image, index) => (
                  <div key={index} className="relative border border-gray-200 dark:border-gray-600 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Image {index + 1}
                      </span>
                      <div className="flex items-center space-x-2">
                        <input
                          type="radio"
                          name="primary_image"
                          checked={formData.primary_image_index === index}
                          onChange={() => handleInputChange('primary_image_index', index)}
                          className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                        />
                        <span className="text-xs text-gray-500">Primary</span>
                        <button
                          type="button"
                          onClick={() => removeImage(index)}
                          className="text-red-600 hover:text-red-800"
                        >
                          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </div>
                    </div>
                    
                    <div className="aspect-square bg-gray-100 dark:bg-gray-700 rounded-lg mb-2 flex items-center justify-center">
                      <img
                        src={URL.createObjectURL(image)}
                        alt={`Preview ${index + 1}`}
                        className="max-w-full max-h-full object-contain rounded-lg"
                      />
                    </div>
                    
                    <input
                      type="text"
                      value={altTexts[index] || ''}
                      onChange={(e) => handleAltTextChange(index, e.target.value)}
                      placeholder="Alt text for accessibility"
                      className="w-full px-2 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Status */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Status</h2>
          
          <div className="flex items-center">
            <input
              type="checkbox"
              id="is_active"
              checked={formData.is_active || false}
              onChange={(e) => handleInputChange('is_active', e.target.checked)}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
            <label htmlFor="is_active" className="ml-2 block text-sm text-gray-700 dark:text-gray-300">
              Active
            </label>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-end space-x-4">
          <button
            type="button"
            className="px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-md transition-colors"
          >
            {loading ? 'Creating...' : 'Create Variant'}
          </button>
        </div>

        {errors.submit && (
          <div className="mt-4 p-4 bg-red-100 dark:bg-red-900 border border-red-400 text-red-700 dark:text-red-200 rounded-md">
            {errors.submit}
          </div>
        )}
      </form>
    </div>
  )
}