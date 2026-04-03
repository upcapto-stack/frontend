'use client'

import { useState, useEffect } from 'react'
import {
  InventoryApiService,
  StockTransfer,
  StockTransferLineItem,
  TRANSFER_TYPES,
} from '../../../lib/api/inventory-service'

export default function StockTransferPage() {
  const [formData, setFormData] = useState<Partial<StockTransfer>>({
    transfer_type: 'MANUAL',
    from_store_id: '',
    to_store_id: '',
    items: [],
    expected_delivery_date: '',
    courier_details: {
      courier_name: '',
      tracking_number: '',
      courier_contact: ''
    },
    notes: ''
  })

  const [newItem, setNewItem] = useState({
    product_variant_id: '',
    quantity: 1,
    unit_cost: 0,
    reason: ''
  })

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [stores, setStores] = useState<any[]>([])
  const [products, setProducts] = useState<any[]>([])

  useEffect(() => {
    loadDropdownData()
  }, [])

  const loadDropdownData = async () => {
    try {
      const [storesData, productsData] = await Promise.all([
        InventoryApiService.getStores(),
        InventoryApiService.getProducts()
      ])
      
      setStores(storesData.data || [])
      setProducts(productsData.data?.products || [])
    } catch (error) {
      console.error('Error loading dropdown data:', error)
    }
  }

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {}

    if (!formData.from_store_id) newErrors.from_store_id = 'From store is required'
    if (!formData.to_store_id) newErrors.to_store_id = 'To store is required'
    if (formData.from_store_id === formData.to_store_id) {
      newErrors.to_store_id = 'To store must be different from from store'
    }
    if (!formData.items || formData.items.length === 0) {
      newErrors.items = 'At least one item is required'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleInputChange = (field: string, value: any) => {
    if (field.startsWith('courier_details.')) {
      const courierField = field.split('.')[1]
      setFormData((prev: Partial<StockTransfer>) => ({
        ...prev,
        courier_details: {
          ...prev.courier_details,
          [courierField]: value
        }
      }))
    } else {
      setFormData((prev: Partial<StockTransfer>) => ({
        ...prev,
        [field]: value
      }))
    }

    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }))
    }
  }

  const handleNewItemChange = (field: string, value: any) => {
    setNewItem(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const addItem = () => {
    if (!newItem.product_variant_id || newItem.quantity <= 0) {
      setErrors({ items: 'Please select product and enter valid quantity' })
      return
    }

    setFormData((prev: Partial<StockTransfer>) => ({
      ...prev,
      items: [...(prev.items || []), { ...newItem }]
    }))

    setNewItem({
      product_variant_id: '',
      quantity: 1,
      unit_cost: 0,
      reason: ''
    })

    setErrors(prev => ({
      ...prev,
      items: ''
    }))
  }

  const removeItem = (index: number) => {
    setFormData((prev: Partial<StockTransfer>) => ({
      ...prev,
      items: prev.items?.filter((_line: StockTransferLineItem, i: number) => i !== index) || []
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    setLoading(true)
    setSuccess(false)

    try {
      await InventoryApiService.createStockTransfer(formData as StockTransfer)
      setSuccess(true)
      
      // Reset form
      setFormData({
        transfer_type: 'MANUAL',
        from_store_id: '',
        to_store_id: '',
        items: [],
        expected_delivery_date: '',
        courier_details: {
          courier_name: '',
          tracking_number: '',
          courier_contact: ''
        },
        notes: ''
      })
    } catch (error) {
      console.error('Error creating stock transfer:', error)
      setErrors({ submit: 'Failed to create stock transfer. Please try again.' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mb-2">
          📦 Stock Transfer
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Transfer stock between stores with proper documentation
        </p>
      </div>

      {success && (
        <div className="mb-6 p-4 bg-green-100 dark:bg-green-900 border border-green-400 text-green-700 dark:text-green-200 rounded-md">
          Stock transfer created successfully!
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Transfer Information */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Transfer Information</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Transfer Type
              </label>
              <select
                value={formData.transfer_type || 'MANUAL'}
                onChange={(e) => handleInputChange('transfer_type', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
              >
                {(TRANSFER_TYPES || []).map((type) => (
                  <option key={type} value={type}>
                    {type.replace('_', ' ')}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Expected Delivery Date
              </label>
              <input
                type="date"
                value={formData.expected_delivery_date || ''}
                onChange={(e) => handleInputChange('expected_delivery_date', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                From Store *
              </label>
              <select
                value={formData.from_store_id || ''}
                onChange={(e) => handleInputChange('from_store_id', e.target.value)}
                className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white ${
                  errors.from_store_id ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                }`}
              >
                <option value="">Select From Store</option>
                {(stores || []).map((store) => (
                  <option key={store.id} value={store.id}>
                    {store.name}
                  </option>
                ))}
              </select>
              {errors.from_store_id && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.from_store_id}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                To Store *
              </label>
              <select
                value={formData.to_store_id || ''}
                onChange={(e) => handleInputChange('to_store_id', e.target.value)}
                className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white ${
                  errors.to_store_id ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                }`}
              >
                <option value="">Select To Store</option>
                {(stores || []).map((store) => (
                  <option key={store.id} value={store.id}>
                    {store.name}
                  </option>
                ))}
              </select>
              {errors.to_store_id && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.to_store_id}</p>
              )}
            </div>
          </div>
        </div>

        {/* Transfer Items */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Transfer Items</h2>
          
          {/* Add New Item */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Product
              </label>
              <select
                value={newItem.product_variant_id}
                onChange={(e) => handleNewItemChange('product_variant_id', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
              >
                <option value="">Select Product</option>
                {(products || []).map((product) => (
                  <option key={product.id} value={product.id}>
                    {product.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Quantity
              </label>
              <input
                type="number"
                min="1"
                value={newItem.quantity}
                onChange={(e) => handleNewItemChange('quantity', parseInt(e.target.value) || 1)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Unit Cost
              </label>
              <input
                type="number"
                step="0.01"
                value={newItem.unit_cost}
                onChange={(e) => handleNewItemChange('unit_cost', parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
              />
            </div>

            <div className="flex items-end">
              <button
                type="button"
                onClick={addItem}
                className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors"
              >
                Add Item
              </button>
            </div>
          </div>

          {/* Items List */}
          {formData.items && formData.items.length > 0 && (
            <div className="space-y-2">
              <h3 className="font-medium text-gray-900 dark:text-white">Items to Transfer</h3>
              {(formData.items || []).map((item: StockTransferLineItem, index: number) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div className="flex-1 grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Product:</span>
                      <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">
                        {products.find(p => p.id === item.product_variant_id)?.name || 'Unknown'}
                      </span>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Quantity:</span>
                      <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">{item.quantity}</span>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Unit Cost:</span>
                      <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">${item.unit_cost}</span>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Reason:</span>
                      <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">{item.reason || 'N/A'}</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(index)}
                    className="ml-4 text-red-600 hover:text-red-800"
                  >
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          )}

          {errors.items && (
            <p className="mt-2 text-sm text-red-600 dark:text-red-400">{errors.items}</p>
          )}
        </div>

        {/* Courier Details */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Courier Details (Optional)</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Courier Name
              </label>
              <input
                type="text"
                value={formData.courier_details?.courier_name || ''}
                onChange={(e) => handleInputChange('courier_details.courier_name', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                placeholder="Enter courier name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Tracking Number
              </label>
              <input
                type="text"
                value={formData.courier_details?.tracking_number || ''}
                onChange={(e) => handleInputChange('courier_details.tracking_number', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                placeholder="Enter tracking number"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Courier Contact
              </label>
              <input
                type="text"
                value={formData.courier_details?.courier_contact || ''}
                onChange={(e) => handleInputChange('courier_details.courier_contact', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                placeholder="Enter courier contact"
              />
            </div>
          </div>
        </div>

        {/* Notes */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Additional Notes</h2>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Notes
            </label>
            <textarea
              value={formData.notes || ''}
              onChange={(e) => handleInputChange('notes', e.target.value)}
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
              placeholder="Enter any additional notes about the transfer"
            />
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
            {loading ? 'Creating...' : 'Create Transfer'}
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