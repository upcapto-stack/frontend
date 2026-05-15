'use client'

import { useState, useEffect } from 'react'
import { InventoryApiService } from '../../../lib/api/inventory-service'

export default function AgingReportPage() {
  const [formData, setFormData] = useState({
    store_id: '',
    report_date: '',
    include_slow_moving: true,
    include_dead_stock: true,
    include_transfer_recommendations: true,
    aging_threshold_days: 90
  })

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [stores, setStores] = useState<any[]>([])
  const [reportData, setReportData] = useState<any>(null)

  useEffect(() => {
    loadStores()
    // Set default date to today
    setFormData(prev => ({
      ...prev,
      report_date: new Date().toISOString().split('T')[0]
    }))
  }, [])

  const loadStores = async () => {
    try {
      const response = await InventoryApiService.getStores()
      setStores(response.data || [])
    } catch (error) {
      console.error('Error loading stores:', error)
    }
  }

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {}

    if (!formData.store_id) newErrors.store_id = 'Store selection is required'
    if (!formData.report_date) newErrors.report_date = 'Report date is required'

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

  const handleGenerateReport = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    setLoading(true)
    setSuccess(false)
    setReportData(null)

    try {
      const response = await InventoryApiService.generateAgingReport(formData.store_id, {
        report_date: formData.report_date,
        include_slow_moving: formData.include_slow_moving,
        include_dead_stock: formData.include_dead_stock,
        include_transfer_recommendations: formData.include_transfer_recommendations,
        aging_threshold_days: formData.aging_threshold_days
      })
      
      setReportData(response.data)
      setSuccess(true)
    } catch (error) {
      console.error('Error generating aging report:', error)
      setErrors({ submit: 'Failed to generate aging report. Please try again.' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mb-2">
          📈 Aging Report Generation
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Generate comprehensive aging reports for inventory analysis
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Report Configuration */}
        <div className="space-y-6">
          <form onSubmit={handleGenerateReport} className="space-y-6">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Report Configuration</h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Store *
                  </label>
                  <select
                    value={formData.store_id}
                    onChange={(e) => handleInputChange('store_id', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white ${
                      errors.store_id ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                    }`}
                  >
                    <option value="">Select Store</option>
                    {stores.map((store) => (
                      <option key={store.id} value={store.id}>
                        {store.name}
                      </option>
                    ))}
                  </select>
                  {errors.store_id && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.store_id}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Report Date *
                  </label>
                  <input
                    type="date"
                    value={formData.report_date}
                    onChange={(e) => handleInputChange('report_date', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white ${
                      errors.report_date ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                    }`}
                  />
                  {errors.report_date && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.report_date}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Aging Threshold (Days)
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="365"
                    value={formData.aging_threshold_days}
                    onChange={(e) => handleInputChange('aging_threshold_days', parseInt(e.target.value) || 90)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  />
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Report Options</h2>
              
              <div className="space-y-4">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.include_slow_moving}
                    onChange={(e) => handleInputChange('include_slow_moving', e.target.checked)}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">Include Slow Moving Items</span>
                </label>

                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.include_dead_stock}
                    onChange={(e) => handleInputChange('include_dead_stock', e.target.checked)}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">Include Dead Stock</span>
                </label>

                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.include_transfer_recommendations}
                    onChange={(e) => handleInputChange('include_transfer_recommendations', e.target.checked)}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">Include Transfer Recommendations</span>
                </label>
              </div>
            </div>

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
                {loading ? 'Generating...' : 'Generate Report'}
              </button>
            </div>

            {errors.submit && (
              <div className="mt-4 p-4 bg-red-100 dark:bg-red-900 border border-red-400 text-red-700 dark:text-red-200 rounded-md">
                {errors.submit}
              </div>
            )}
          </form>
        </div>

        {/* Report Results */}
        <div className="space-y-6">
          {success && reportData && (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Report Results</h2>
              
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-blue-50 dark:bg-blue-900 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                      {reportData.total_items || 0}
                    </div>
                    <div className="text-sm text-blue-600 dark:text-blue-400">Total Items</div>
                  </div>
                  <div className="p-4 bg-yellow-50 dark:bg-yellow-900 rounded-lg">
                    <div className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
                      {reportData.slow_moving_items || 0}
                    </div>
                    <div className="text-sm text-yellow-600 dark:text-yellow-400">Slow Moving</div>
                  </div>
                  <div className="p-4 bg-red-50 dark:bg-red-900 rounded-lg">
                    <div className="text-2xl font-bold text-red-600 dark:text-red-400">
                      {reportData.dead_stock_items || 0}
                    </div>
                    <div className="text-sm text-red-600 dark:text-red-400">Dead Stock</div>
                  </div>
                  <div className="p-4 bg-green-50 dark:bg-green-900 rounded-lg">
                    <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                      {reportData.transfer_recommendations || 0}
                    </div>
                    <div className="text-sm text-green-600 dark:text-green-400">Transfer Recommendations</div>
                  </div>
                </div>

                {reportData.items && reportData.items.length > 0 && (
                  <div>
                    <h3 className="font-medium text-gray-900 dark:text-white mb-2">Aging Items</h3>
                    <div className="max-h-96 overflow-y-auto">
                      <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                        <thead className="bg-gray-50 dark:bg-gray-700">
                          <tr>
                            <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                              Item
                            </th>
                            <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                              Days Old
                            </th>
                            <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                              Status
                            </th>
                          </tr>
                        </thead>
                        <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                          {reportData.items.slice(0, 10).map((item: any, index: number) => (
                            <tr key={index}>
                              <td className="px-3 py-2 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                                {item.name}
                              </td>
                              <td className="px-3 py-2 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                                {item.days_old}
                              </td>
                              <td className="px-3 py-2 whitespace-nowrap">
                                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                  item.status === 'slow_moving' 
                                    ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                                    : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                                }`}>
                                  {item.status.replace('_', ' ')}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {!success && !loading && (
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-8 text-center">
              <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">No Report Generated</h3>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                Configure the report settings and click &quot;Generate Report&quot; to view aging analysis.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}