'use client'

import { useState, useEffect } from 'react'
import { InventoryApiService, ProductMaster, validationRules, PRODUCT_TYPES, GENDER_OPTIONS, SALES_MODES } from '../../../lib/api/inventory-service'

export default function ProductMasterPage() {
  const [formData, setFormData] = useState<Partial<ProductMaster>>({
    model_number: '',
    product_type_id: '',
    brand_id: '',
    sub_brand_id: '',
    name: '',
    description: '',
    shape_id: '',
    material_id: '',
    measurements: {
      a_size: undefined,
      b_size: undefined,
      dia: undefined,
      dbl: undefined,
      temple_length: undefined,
      bridge_size: undefined
    },
    gender: 'UNISEX',
    rxable: false,
    purchase_price: undefined,
    b2b_price: undefined,
    mrp: undefined,
    mode_of_sales: ['BOTH'],
    traits: {
      variants_matrix: false,
      serial_tracking: false,
      batch_expiry: false,
      service_item: false,
      rx_required: false,
      recipe_bom: false
    },
    is_active: true
  })

  // Image upload states
  const [images, setImages] = useState<File[]>([])
  const [imagePreviews, setImagePreviews] = useState<string[]>([])
  const [primaryImageIndex, setPrimaryImageIndex] = useState<number>(0)

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [productTypes, setProductTypes] = useState<any[]>([])
  const [brands, setBrands] = useState<any[]>([])
  const [shapes, setShapes] = useState<any[]>([])
  const [materials, setMaterials] = useState<any[]>([])

  useEffect(() => {
    loadDropdownData()
  }, [])

  const loadDropdownData = async () => {
    try {
      const [productTypesData, brandsData, shapesData, materialsData] = await Promise.all([
        InventoryApiService.getProductTypes(),
        InventoryApiService.getBrands(),
        InventoryApiService.getShapes(),
        InventoryApiService.getMaterials()
      ])
      
      setProductTypes(productTypesData.data || [])
      setBrands(brandsData.data || [])
      setShapes(shapesData.data || [])
      setMaterials(materialsData.data || [])
    } catch (error) {
      console.error('Error loading dropdown data:', error)
    }
  }

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {}

    // Required field validations
    if (!formData.model_number) newErrors.model_number = 'Model number is required'
    if (!formData.product_type_id) newErrors.product_type_id = 'Product type is required'
    if (!formData.brand_id) newErrors.brand_id = 'Brand is required'
    if (!formData.name) newErrors.name = 'Product name is required'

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

    // Measurement validations
    if (formData.measurements) {
      Object.entries(formData.measurements).forEach(([key, value]) => {
        if (value !== undefined && value !== null && typeof value === 'number' && value < 0) {
          newErrors[`measurements.${key}`] = `${key} must be non-negative`
        }
      })
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleInputChange = (field: string, value: any) => {
    if (field.startsWith('measurements.')) {
      const measurementField = field.split('.')[1]
      setFormData((prev: Partial<ProductMaster>) => ({
        ...prev,
        measurements: {
          ...prev.measurements,
          [measurementField]: value
        }
      }))
    } else if (field.startsWith('traits.')) {
      const traitField = field.split('.')[1]
      setFormData((prev: Partial<ProductMaster>) => ({
        ...prev,
        traits: {
          ...prev.traits,
          [traitField]: value
        }
      }))
    } else {
      setFormData((prev: Partial<ProductMaster>) => ({
        ...prev,
        [field]: value
      }))
    }

    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }))
    }
  }

  // Image upload functions
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    const validFiles = files.filter(file => {
      const isValidType = file.type.startsWith('image/')
      const isValidSize = file.size <= 5 * 1024 * 1024 // 5MB limit
      return isValidType && isValidSize
    })

    if (validFiles.length !== files.length) {
      setErrors({ images: 'Some files were rejected. Please upload only image files under 5MB.' })
      return
    }

    if (images.length + validFiles.length > 5) {
      setErrors({ images: 'Maximum 5 images allowed.' })
      return
    }

    setImages(prev => [...prev, ...validFiles])
    
    // Create previews
    validFiles.forEach(file => {
      const reader = new FileReader()
      reader.onload = (e) => {
        setImagePreviews(prev => [...prev, e.target?.result as string])
      }
      reader.readAsDataURL(file)
    })

    setErrors(prev => ({ ...prev, images: '' }))
  }

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index))
    setImagePreviews(prev => prev.filter((_, i) => i !== index))
    
    if (primaryImageIndex >= index && primaryImageIndex > 0) {
      setPrimaryImageIndex(prev => prev - 1)
    } else if (primaryImageIndex >= images.length - 1) {
      setPrimaryImageIndex(0)
    }
  }

  const setPrimaryImage = (index: number) => {
    setPrimaryImageIndex(index)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    setLoading(true)
    setSuccess(false)

    try {
      // Create FormData for file upload
      const formDataToSend = new FormData()
      
      // Add all form fields
      Object.entries(formData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          if (typeof value === 'object' && !Array.isArray(value)) {
            // Handle nested objects like measurements and traits
            Object.entries(value).forEach(([nestedKey, nestedValue]) => {
              if (nestedValue !== undefined && nestedValue !== null) {
                formDataToSend.append(`${key}.${nestedKey}`, nestedValue.toString())
              }
            })
          } else if (Array.isArray(value)) {
            // Handle arrays like mode_of_sales
            value.forEach((item, index) => {
              formDataToSend.append(`${key}[${index}]`, item.toString())
            })
          } else {
            formDataToSend.append(key, value.toString())
          }
        }
      })

      // Add images
      images.forEach((image, index) => {
        formDataToSend.append('images', image)
      })

      // Add primary image index
      formDataToSend.append('primary_image_index', primaryImageIndex.toString())

      await InventoryApiService.createProduct(formDataToSend)
      setSuccess(true)
      
      // Reset form
      setFormData({
        model_number: '',
        product_type_id: '',
        brand_id: '',
        sub_brand_id: '',
        name: '',
        description: '',
        shape_id: '',
        material_id: '',
        measurements: {},
        gender: 'UNISEX',
        rxable: false,
        purchase_price: undefined,
        b2b_price: undefined,
        mrp: undefined,
        mode_of_sales: ['BOTH'],
        traits: {
          variants_matrix: false,
          serial_tracking: false,
          batch_expiry: false,
          service_item: false,
          rx_required: false,
          recipe_bom: false
        },
        is_active: true
      })
      
      // Reset images
      setImages([])
      setImagePreviews([])
      setPrimaryImageIndex(0)
    } catch (error) {
      console.error('Error creating product:', error)
      setErrors({ submit: 'Failed to create product. Please try again.' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="p-4 sm:p-6">
      <div className="mb-6">
        <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mb-2">
          🏷️ Product Master Creation
        </h1>
        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">
          Create new product master with all specifications and attributes
        </p>
      </div>

      {success && (
        <div className="mb-6 p-4 bg-green-100 dark:bg-green-900 border border-green-400 text-green-700 dark:text-green-200 rounded-md">
          Product created successfully!
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Basic Information */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4 sm:p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Basic Information</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Model Number *
              </label>
              <input
                type="text"
                value={formData.model_number || ''}
                onChange={(e) => handleInputChange('model_number', e.target.value)}
                className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white ${
                  errors.model_number ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                }`}
                placeholder="Enter model number"
              />
              {errors.model_number && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.model_number}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Product Type *
              </label>
              <select
                value={formData.product_type_id || ''}
                onChange={(e) => handleInputChange('product_type_id', e.target.value)}
                className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white ${
                  errors.product_type_id ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                }`}
              >
                <option value="">Select Product Type</option>
                {productTypes.map((type) => (
                  <option key={type.id} value={type.id}>
                    {type.name}
                  </option>
                ))}
              </select>
              {errors.product_type_id && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.product_type_id}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Brand *
              </label>
              <select
                value={formData.brand_id || ''}
                onChange={(e) => handleInputChange('brand_id', e.target.value)}
                className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white ${
                  errors.brand_id ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                }`}
              >
                <option value="">Select Brand</option>
                {brands.map((brand) => (
                  <option key={brand.id} value={brand.id}>
                    {brand.name}
                  </option>
                ))}
              </select>
              {errors.brand_id && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.brand_id}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Sub Brand
              </label>
              <select
                value={formData.sub_brand_id || ''}
                onChange={(e) => handleInputChange('sub_brand_id', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
              >
                <option value="">Select Sub Brand</option>
                {/* Add sub brands based on selected brand */}
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Product Name *
              </label>
              <input
                type="text"
                value={formData.name || ''}
                onChange={(e) => handleInputChange('name', e.target.value)}
                className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white ${
                  errors.name ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                }`}
                placeholder="Enter product name"
              />
              {errors.name && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.name}</p>
              )}
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Description
              </label>
              <textarea
                value={formData.description || ''}
                onChange={(e) => handleInputChange('description', e.target.value)}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                placeholder="Enter product description"
              />
            </div>
          </div>
        </div>

        {/* Physical Attributes */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4 sm:p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Physical Attributes</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Shape
              </label>
              <select
                value={formData.shape_id || ''}
                onChange={(e) => handleInputChange('shape_id', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
              >
                <option value="">Select Shape</option>
                {shapes.map((shape) => (
                  <option key={shape.id} value={shape.id}>
                    {shape.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Material
              </label>
              <select
                value={formData.material_id || ''}
                onChange={(e) => handleInputChange('material_id', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
              >
                <option value="">Select Material</option>
                {materials.map((material) => (
                  <option key={material.id} value={material.id}>
                    {material.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Measurements */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4 sm:p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Measurements (for frames/sunglasses)</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                A Size (Lens Width)
              </label>
              <input
                type="number"
                value={formData.measurements?.a_size || ''}
                onChange={(e) => handleInputChange('measurements.a_size', parseFloat(e.target.value) || undefined)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                placeholder="mm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                B Size (Bridge Width)
              </label>
              <input
                type="number"
                value={formData.measurements?.b_size || ''}
                onChange={(e) => handleInputChange('measurements.b_size', parseFloat(e.target.value) || undefined)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                placeholder="mm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Dia (Lens Diameter)
              </label>
              <input
                type="number"
                value={formData.measurements?.dia || ''}
                onChange={(e) => handleInputChange('measurements.dia', parseFloat(e.target.value) || undefined)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                placeholder="mm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                DBL (Distance Between Lenses)
              </label>
              <input
                type="number"
                value={formData.measurements?.dbl || ''}
                onChange={(e) => handleInputChange('measurements.dbl', parseFloat(e.target.value) || undefined)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                placeholder="mm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Temple Length
              </label>
              <input
                type="number"
                value={formData.measurements?.temple_length || ''}
                onChange={(e) => handleInputChange('measurements.temple_length', parseFloat(e.target.value) || undefined)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                placeholder="mm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Bridge Size
              </label>
              <input
                type="number"
                value={formData.measurements?.bridge_size || ''}
                onChange={(e) => handleInputChange('measurements.bridge_size', parseFloat(e.target.value) || undefined)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                placeholder="mm"
              />
            </div>
          </div>
        </div>

        {/* Special Attributes */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4 sm:p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Special Attributes</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Gender
              </label>
              <select
                value={formData.gender || 'UNISEX'}
                onChange={(e) => handleInputChange('gender', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
              >
                {(GENDER_OPTIONS || []).map((gender: string) => (
                  <option key={gender} value={gender}>
                    {gender}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="rxable"
                checked={formData.rxable || false}
                onChange={(e) => handleInputChange('rxable', e.target.checked)}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label htmlFor="rxable" className="ml-2 block text-sm text-gray-700 dark:text-gray-300">
                Rxable (Prescription Required)
              </label>
            </div>
          </div>
        </div>

        {/* Pricing */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4 sm:p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Pricing</h2>
          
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

        {/* Sales Configuration */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4 sm:p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Sales Configuration</h2>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Mode of Sales
            </label>
            <div className="space-y-2">
              {(SALES_MODES || []).map((mode: string) => (
                <label key={mode} className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.mode_of_sales?.includes(mode as any) || false}
                    onChange={(e) => {
                      const currentModes = formData.mode_of_sales || []
                      if (e.target.checked) {
                        handleInputChange('mode_of_sales', [...currentModes, mode])
                      } else {
                        handleInputChange('mode_of_sales', currentModes.filter((m: string) => m !== mode))
                      }
                    }}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">{mode}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Product Traits */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4 sm:p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Product Traits</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={formData.traits?.variants_matrix || false}
                  onChange={(e) => handleInputChange('traits.variants_matrix', e.target.checked)}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">Variants Matrix</span>
              </label>

              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={formData.traits?.serial_tracking || false}
                  onChange={(e) => handleInputChange('traits.serial_tracking', e.target.checked)}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">Serial Tracking</span>
              </label>

              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={formData.traits?.batch_expiry || false}
                  onChange={(e) => handleInputChange('traits.batch_expiry', e.target.checked)}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">Batch Expiry</span>
              </label>
            </div>

            <div className="space-y-4">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={formData.traits?.service_item || false}
                  onChange={(e) => handleInputChange('traits.service_item', e.target.checked)}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">Service Item</span>
              </label>

              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={formData.traits?.rx_required || false}
                  onChange={(e) => handleInputChange('traits.rx_required', e.target.checked)}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">RX Required</span>
              </label>

              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={formData.traits?.recipe_bom || false}
                  onChange={(e) => handleInputChange('traits.recipe_bom', e.target.checked)}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">Recipe BOM</span>
              </label>
            </div>
          </div>
        </div>

        {/* Status */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4 sm:p-6">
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

        {/* Product Images */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4 sm:p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Product Images</h2>
          
          <div className="space-y-6">
            {/* Upload Section */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Upload Images (Max 5 images, 5MB each)
              </label>
              <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 dark:border-gray-600 border-dashed rounded-md hover:border-gray-400 dark:hover:border-gray-500 transition-colors">
                <div className="space-y-1 text-center">
                  <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                    <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <div className="flex text-sm text-gray-600 dark:text-gray-400">
                    <label htmlFor="image-upload" className="relative cursor-pointer bg-white dark:bg-gray-800 rounded-md font-medium text-blue-600 hover:text-blue-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-blue-500">
                      <span>Upload images</span>
                      <input
                        id="image-upload"
                        name="image-upload"
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="sr-only"
                      />
                    </label>
                    <p className="pl-1">or drag and drop</p>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">PNG, JPG, GIF up to 5MB each</p>
                </div>
              </div>
              {errors.images && (
                <p className="mt-2 text-sm text-red-600 dark:text-red-400">{errors.images}</p>
              )}
            </div>

            {/* Image Previews */}
            {imagePreviews.length > 0 && (
              <div>
                <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Uploaded Images</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {imagePreviews.map((preview, index) => (
                    <div key={index} className="relative group">
                      <div className={`aspect-square rounded-lg overflow-hidden border-2 ${
                        index === primaryImageIndex 
                          ? 'border-blue-500 ring-2 ring-blue-200' 
                          : 'border-gray-200 dark:border-gray-700'
                      }`}>
                        <img
                          src={preview}
                          alt={`Product image ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      
                      {/* Primary Image Badge */}
                      {index === primaryImageIndex && (
                        <div className="absolute top-2 left-2 bg-blue-600 text-white text-xs px-2 py-1 rounded-full">
                          Primary
                        </div>
                      )}
                      
                      {/* Action Buttons */}
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-200 rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100">
                        <div className="flex space-x-2">
                          <button
                            type="button"
                            onClick={() => setPrimaryImage(index)}
                            className="p-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors"
                            title="Set as primary"
                          >
                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          </button>
                          <button
                            type="button"
                            onClick={() => removeImage(index)}
                            className="p-2 bg-red-600 text-white rounded-full hover:bg-red-700 transition-colors"
                            title="Remove image"
                          >
                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                {imagePreviews.length > 1 && (
                  <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                    Click the checkmark to set an image as primary
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex flex-col sm:flex-row justify-end gap-4 sm:space-x-4">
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
            {loading ? 'Creating...' : 'Create Product'}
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