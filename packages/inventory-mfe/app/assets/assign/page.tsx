'use client'

import { useState, useEffect } from 'react'
import { InventoryApiService, Asset, AssetIssue, ASSET_CATEGORIES, ASSET_STATUSES, ASSET_CONDITIONS } from '../../../lib/api/inventory-service'

export default function AssetAssignPage() {
  const [formData, setFormData] = useState<Partial<AssetIssue>>({
    asset_id: '',
    employee_id: '',
    employee_name: '',
    employee_code: '',
    designation: '',
    store_department: '',
    joining_date: '',
    reporting_manager: '',
    condition_at_issue: 'new',
    // Category-specific fields
    uniform_size: '',
    id_card_number: '',
    imei_number: '',
    serial_number_custom: '',
    tool_specification: ''
  })

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [assets, setAssets] = useState<Asset[]>([])
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null)

  useEffect(() => {
    loadAssets()
  }, [])

  const loadAssets = async () => {
    try {
      const response = await InventoryApiService.getAssets({ status: 'available' })
      setAssets(response.data?.assets || [])
    } catch (error) {
      console.error('Error loading assets:', error)
    }
  }

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {}

    // Required field validations
    const requiredFields = [
      'asset_id', 'employee_id', 'employee_name', 'employee_code', 'designation',
      'store_department', 'joining_date', 'reporting_manager', 'condition_at_issue'
    ]
    
    requiredFields.forEach(field => {
      if (!formData[field as keyof typeof formData]) {
        newErrors[field] = `${field.replace('_', ' ')} is required`
      }
    })

    // Date validation
    if (formData.joining_date && !isValidDate(formData.joining_date)) {
      newErrors.joining_date = 'Invalid date format (YYYY-MM-DD)'
    }

    // Category-specific validations
    if (selectedAsset) {
      const categoryFields = getCategorySpecificFields(selectedAsset.category)
      categoryFields.forEach(field => {
        if (!formData[field as keyof typeof formData]) {
          newErrors[field] = `${field.replace('_', ' ')} is required for ${selectedAsset.category} category`
        }
      })
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const getCategorySpecificFields = (category?: string): string[] => {
    const categoryFields: { [key: string]: string[] } = {
      'uniform': ['uniform_size'],
      'id_card': ['id_card_number'],
      'phone': ['imei_number'],
      'laptop': ['serial_number_custom'],
      'desktop': ['serial_number_custom'],
      'tablet': ['serial_number_custom'],
      'tool': ['tool_specification']
    }
    
    return categoryFields[category || ''] || []
  }

  const isValidDate = (dateString: string): boolean => {
    const date = new Date(dateString)
    return date instanceof Date && !isNaN(date.getTime())
  }

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev: Partial<AssetIssue>) => ({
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

  const handleAssetChange = (assetId: string) => {
    const asset = assets.find(a => a.id === assetId)
    setSelectedAsset(asset || null)
    handleInputChange('asset_id', assetId)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    setLoading(true)
    setSuccess(false)

    try {
      await InventoryApiService.issueAsset(formData.asset_id!, formData as AssetIssue)
      setSuccess(true)
      
      // Reset form
      setFormData({
        asset_id: '',
        employee_id: '',
        employee_name: '',
        employee_code: '',
        designation: '',
        store_department: '',
        joining_date: '',
        reporting_manager: '',
        condition_at_issue: 'new',
        uniform_size: '',
        id_card_number: '',
        imei_number: '',
        serial_number_custom: '',
        tool_specification: ''
      })
      setSelectedAsset(null)
    } catch (error) {
      console.error('Error issuing asset:', error)
      setErrors({ submit: 'Failed to issue asset. Please try again.' })
    } finally {
      setLoading(false)
    }
  }

  const getCategorySpecificFieldsToShow = () => {
    if (!selectedAsset) return []
    return getCategorySpecificFields(selectedAsset.category)
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mb-2">
          🏢 Asset Assignment
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Assign assets to employees with proper documentation
        </p>
      </div>

      {success && (
        <div className="mb-6 p-4 bg-green-100 dark:bg-green-900 border border-green-400 text-green-700 dark:text-green-200 rounded-md">
          Asset assigned successfully!
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Asset Selection */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Asset Selection</h2>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Select Asset *
            </label>
            <select
              value={formData.asset_id || ''}
              onChange={(e) => handleAssetChange(e.target.value)}
              className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white ${
                errors.asset_id ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
              }`}
            >
              <option value="">Select Asset</option>
              {(assets || []).map((asset) => (
                <option key={asset.id} value={asset.id}>
                  {asset.name} ({asset.id}) - {asset.category}
                </option>
              ))}
            </select>
            {errors.asset_id && (
              <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.asset_id}</p>
            )}
          </div>

          {selectedAsset && (
            <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <h3 className="font-medium text-gray-900 dark:text-white mb-2">Selected Asset Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium text-gray-700 dark:text-gray-300">Name:</span>
                  <span className="ml-2 text-gray-600 dark:text-gray-400">{selectedAsset.name}</span>
                </div>
                <div>
                  <span className="font-medium text-gray-700 dark:text-gray-300">Asset ID:</span>
                  <span className="ml-2 text-gray-600 dark:text-gray-400">{selectedAsset.id}</span>
                </div>
                <div>
                  <span className="font-medium text-gray-700 dark:text-gray-300">Category:</span>
                  <span className="ml-2 text-gray-600 dark:text-gray-400">{selectedAsset.category}</span>
                </div>
                <div>
                  <span className="font-medium text-gray-700 dark:text-gray-300">Condition:</span>
                  <span className="ml-2 text-gray-600 dark:text-gray-400">{selectedAsset.condition}</span>
                </div>
                {selectedAsset.description && (
                  <div className="md:col-span-2">
                    <span className="font-medium text-gray-700 dark:text-gray-300">Description:</span>
                    <span className="ml-2 text-gray-600 dark:text-gray-400">{selectedAsset.description}</span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Employee Information */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Employee Information</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Employee ID *
              </label>
              <input
                type="text"
                value={formData.employee_id || ''}
                onChange={(e) => handleInputChange('employee_id', e.target.value)}
                className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white ${
                  errors.employee_id ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                }`}
                placeholder="Enter employee ID"
              />
              {errors.employee_id && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.employee_id}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Employee Code *
              </label>
              <input
                type="text"
                value={formData.employee_code || ''}
                onChange={(e) => handleInputChange('employee_code', e.target.value)}
                className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white ${
                  errors.employee_code ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                }`}
                placeholder="Enter employee code"
              />
              {errors.employee_code && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.employee_code}</p>
              )}
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Employee Name *
              </label>
              <input
                type="text"
                value={formData.employee_name || ''}
                onChange={(e) => handleInputChange('employee_name', e.target.value)}
                className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white ${
                  errors.employee_name ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                }`}
                placeholder="Enter employee name"
              />
              {errors.employee_name && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.employee_name}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Designation *
              </label>
              <input
                type="text"
                value={formData.designation || ''}
                onChange={(e) => handleInputChange('designation', e.target.value)}
                className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white ${
                  errors.designation ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                }`}
                placeholder="Enter designation"
              />
              {errors.designation && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.designation}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Store/Department *
              </label>
              <input
                type="text"
                value={formData.store_department || ''}
                onChange={(e) => handleInputChange('store_department', e.target.value)}
                className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white ${
                  errors.store_department ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                }`}
                placeholder="Enter store/department"
              />
              {errors.store_department && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.store_department}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Joining Date *
              </label>
              <input
                type="date"
                value={formData.joining_date || ''}
                onChange={(e) => handleInputChange('joining_date', e.target.value)}
                className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white ${
                  errors.joining_date ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                }`}
              />
              {errors.joining_date && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.joining_date}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Reporting Manager *
              </label>
              <input
                type="text"
                value={formData.reporting_manager || ''}
                onChange={(e) => handleInputChange('reporting_manager', e.target.value)}
                className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white ${
                  errors.reporting_manager ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                }`}
                placeholder="Enter reporting manager"
              />
              {errors.reporting_manager && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.reporting_manager}</p>
              )}
            </div>
          </div>
        </div>

        {/* Asset Condition at Issue */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Asset Condition at Issue</h2>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Condition *
            </label>
            <select
              value={formData.condition_at_issue || 'new'}
              onChange={(e) => handleInputChange('condition_at_issue', e.target.value)}
              className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white ${
                errors.condition_at_issue ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
              }`}
            >
              {ASSET_CONDITIONS.map((condition) => (
                <option key={condition} value={condition}>
                  {condition.charAt(0).toUpperCase() + condition.slice(1)}
                </option>
              ))}
            </select>
            {errors.condition_at_issue && (
              <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.condition_at_issue}</p>
            )}
          </div>
        </div>

        {/* Category-Specific Fields */}
        {getCategorySpecificFieldsToShow().length > 0 && (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              {selectedAsset?.category?.toUpperCase()} Specific Information
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {getCategorySpecificFieldsToShow().map((field) => (
                <div key={field}>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    {field.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())} *
                  </label>
                  <input
                    type="text"
                    value={formData[field as keyof typeof formData] || ''}
                    onChange={(e) => handleInputChange(field, e.target.value)}
                    className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white ${
                      errors[field] ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                    }`}
                    placeholder={`Enter ${field.replace('_', ' ')}`}
                  />
                  {errors[field] && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors[field]}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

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
            {loading ? 'Assigning...' : 'Assign Asset'}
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