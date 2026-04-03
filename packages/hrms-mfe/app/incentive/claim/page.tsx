'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { apiClient } from '@etelios/shared'
import { ArrowLeft, Loader2, Upload, FileText } from 'lucide-react'

export default function SubmitIncentiveClaimPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    type: '',
    period: '',
    date: new Date().toISOString().split('T')[0],
    amount: '',
    description: '',
    supportingDocuments: [] as File[],
    remarks: ''
  })

  const claimTypes = [
    { value: 'sales', label: 'Sales Incentive' },
    { value: 'performance', label: 'Performance Incentive' },
    { value: 'task', label: 'Task Completion' },
    { value: 'other', label: 'Other' }
  ]

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFormData(prev => ({
        ...prev,
        supportingDocuments: Array.from(e.target.files || [])
      }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.type || !formData.amount) {
      alert('Please fill all required fields')
      return
    }

    try {
      setLoading(true)
      
      // Upload documents if any
      let documentUrls: string[] = []
      if (formData.supportingDocuments.length > 0) {
        for (const file of formData.supportingDocuments) {
          const formDataUpload = new FormData()
          formDataUpload.append('file', file)
          
          const uploadResponse = await apiClient.post('/api/documents/upload', formDataUpload, {
            headers: { 'Content-Type': 'multipart/form-data' }
          })
          const uploadResult = { success: true, data: uploadResponse.data } as import('@/lib/api-utils').ApiResponse
          
          if (uploadResult.success && uploadResult.data?.url) {
            documentUrls.push(uploadResult.data.url)
          }
        }
      }
      
      const response = await apiClient.post('/api/hr/incentive/claims', {
        type: 'manual',
        claimType: formData.type,
        period: formData.period || formData.date,
        date: formData.date,
        amount: parseFloat(formData.amount),
        description: formData.description,
        supportingDocuments: documentUrls,
        remarks: formData.remarks,
        status: 'pending'
      })
      const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse

      if (result.success) {
        alert('Incentive claim submitted successfully! It will be reviewed by HR.')
        router.push('/incentive/my-claims')
      } else {
        alert(result.error || 'Failed to submit claim')
      }
    } catch (error) {
      console.error('Error submitting claim:', error)
      alert('An error occurred while submitting claim')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => router.push('/incentive/my-claims')}
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Submit Incentive Claim
            </h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1">
              Submit a manual incentive claim for HR approval (if not automated from POS)
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Claim Details */}
          <Card>
            <CardHeader>
              <CardTitle>Claim Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Claim Type *</label>
                  <select
                    value={formData.type}
                    onChange={(e) => handleInputChange('type', e.target.value)}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                  >
                    <option value="">Select Type</option>
                    {claimTypes.map(type => (
                      <option key={type.value} value={type.value}>{type.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Date *</label>
                  <input
                    type="date"
                    required
                    value={formData.date}
                    onChange={(e) => handleInputChange('date', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Period (Optional)</label>
                <input
                  type="text"
                  placeholder="2024-03 or Q1 2024"
                  value={formData.period}
                  onChange={(e) => handleInputChange('period', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Incentive Amount (₹) *</label>
                <input
                  type="number"
                  required
                  step="0.01"
                  value={formData.amount}
                  onChange={(e) => handleInputChange('amount', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                  placeholder="Enter amount"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Description *</label>
                <textarea
                  required
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                  placeholder="Describe the reason for this incentive claim..."
                />
              </div>
            </CardContent>
          </Card>

          {/* Supporting Documents */}
          <Card>
            <CardHeader>
              <CardTitle>Supporting Documents</CardTitle>
              <CardDescription>Upload documents to support your claim (receipts, screenshots, etc.)</CardDescription>
            </CardHeader>
            <CardContent>
              <div>
                <label className="block text-sm font-medium mb-2">Upload Documents</label>
                <div className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg p-6 text-center">
                  <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <input
                    type="file"
                    multiple
                    onChange={handleFileChange}
                    className="hidden"
                    id="file-upload"
                    accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                  />
                  <label
                    htmlFor="file-upload"
                    className="cursor-pointer text-blue-600 hover:text-blue-700 font-medium"
                  >
                    Click to upload files
                  </label>
                  <p className="text-sm text-gray-500 mt-2">
                    PDF, JPG, PNG, DOC, DOCX (Max 10MB each)
                  </p>
                  {formData.supportingDocuments.length > 0 && (
                    <div className="mt-4 space-y-2">
                      {formData.supportingDocuments.map((file, index) => (
                        <div key={index} className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-800 rounded">
                          <div className="flex items-center space-x-2">
                            <FileText className="h-4 w-4 text-gray-400" />
                            <span className="text-sm">{file.name}</span>
                          </div>
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              const newFiles = formData.supportingDocuments.filter((_, i) => i !== index)
                              setFormData(prev => ({ ...prev, supportingDocuments: newFiles }))
                            }}
                          >
                            Remove
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Remarks */}
          <Card>
            <CardHeader>
              <CardTitle>Additional Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div>
                <label className="block text-sm font-medium mb-2">Remarks</label>
                <textarea
                  value={formData.remarks}
                  onChange={(e) => handleInputChange('remarks', e.target.value)}
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                  placeholder="Add any additional notes..."
                />
              </div>
            </CardContent>
          </Card>

          {/* Submit */}
          <div className="flex justify-end space-x-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => router.back()}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Submitting...
                </>
              ) : (
                'Submit Claim for Approval'
              )}
            </Button>
          </div>
        </form>
      </div>
    </AppLayout>
  )
}

