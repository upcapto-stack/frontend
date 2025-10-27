'use client'

import { useState, useEffect } from 'react'
import { InventoryApiService } from '../../../lib/api/inventory-service'

export default function AssetAcknowledgmentPage() {
  const [formData, setFormData] = useState({
    asset_id: '',
    employee_signature: '',
    hr_admin_signature: ''
  })

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [assignedAssets, setAssignedAssets] = useState<any[]>([])

  useEffect(() => {
    loadAssignedAssets()
  }, [])

  const loadAssignedAssets = async () => {
    try {
      const response = await InventoryApiService.getAssets({ status: 'assigned' })
      setAssignedAssets(response.data?.assets || [])
    } catch (error) {
      console.error('Error loading assigned assets:', error)
    }
  }

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {}

    if (!formData.asset_id) newErrors.asset_id = 'Asset selection is required'
    if (!formData.employee_signature) newErrors.employee_signature = 'Employee signature is required'
    if (!formData.hr_admin_signature) newErrors.hr_admin_signature = 'HR Admin signature is required'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))

    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    setLoading(true)
    setSuccess(false)

    try {
      await InventoryApiService.acknowledgeAsset(formData.asset_id, {
        employee_signature: formData.employee_signature,
        hr_admin_signature: formData.hr_admin_signature
      })
      setSuccess(true)
      
      // Reset form
      setFormData({
        asset_id: '',
        employee_signature: '',
        hr_admin_signature: ''
      })
    } catch (error) {
      console.error('Error acknowledging asset:', error)
      setErrors({ submit: 'Failed to acknowledge asset. Please try again.' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mb-2">
          ✅ Asset Acknowledgment
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Acknowledge asset assignment with digital signatures
        </p>
      </div>

      {success && (
        <div className="mb-6 p-4 bg-green-100 dark:bg-green-900 border border-green-400 text-green-700 dark:text-green-200 rounded-md">
          Asset acknowledged successfully!
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Asset Selection */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Asset Selection</h2>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Select Asset to Acknowledge *
            </label>
            <select
              value={formData.asset_id || ''}
              onChange={(e) => handleInputChange('asset_id', e.target.value)}
              className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white ${
                errors.asset_id ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
              }`}
            >
              <option value="">Select Asset to Acknowledge</option>
              {assignedAssets.map((asset) => (
                <option key={asset.id} value={asset.id}>
                  {asset.name} ({asset.assetId}) - Assigned to: {asset.assignedTo}
                </option>
              ))}
            </select>
            {errors.asset_id && (
              <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.asset_id}</p>
            )}
          </div>
        </div>

        {/* Digital Signatures */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Digital Signatures</h2>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Employee Signature *
              </label>
              <input
                type="text"
                value={formData.employee_signature || ''}
                onChange={(e) => handleInputChange('employee_signature', e.target.value)}
                className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white ${
                  errors.employee_signature ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                }`}
                placeholder="Enter employee signature"
              />
              {errors.employee_signature && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.employee_signature}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                HR Admin Signature *
              </label>
              <input
                type="text"
                value={formData.hr_admin_signature || ''}
                onChange={(e) => handleInputChange('hr_admin_signature', e.target.value)}
                className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white ${
                  errors.hr_admin_signature ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                }`}
                placeholder="Enter HR admin signature"
              />
              {errors.hr_admin_signature && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.hr_admin_signature}</p>
              )}
            </div>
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
            {loading ? 'Acknowledging...' : 'Acknowledge Asset'}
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