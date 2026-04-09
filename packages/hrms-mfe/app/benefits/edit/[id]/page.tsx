'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useParams, useRouter } from 'next/navigation'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { ArrowLeft, Gift, Save, Loader2, CheckCircle, AlertTriangle } from 'lucide-react'
import { getAuthHeaders } from '@/lib/api-auth'

export default function EditBenefitPage() {
  const params = useParams()
  const router = useRouter()
  const benefitId = params?.id as string
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: '',
    type: '',
    cost: '',
    status: 'Active',
    provider: '',
    coverage: ''
  })

  const categories = ['Medical', 'Insurance', 'Retirement', 'Wellness', 'Food', 'Transport', 'Telecom']
  const types = ['Mandatory', 'Optional']
  const statuses = ['Active', 'Inactive', 'Pending', 'Expired']

  useEffect(() => {
    const fetchBenefit = async () => {
      try {
        setLoading(true)
        const response = await fetch(`/api/benefits?id=${benefitId}`, {
          headers: getAuthHeaders(),
          credentials: 'include',
        })
        const data = await response.json()
        
        if (data.success && data.data) {
          const benefit = Array.isArray(data.data) ? data.data[0] : data.data
          setFormData({
            name: benefit.name || '',
            description: benefit.description || '',
            category: benefit.category || '',
            type: benefit.type || '',
            cost: benefit.cost?.toString() || '',
            status: benefit.status || 'Active',
            provider: benefit.provider || '',
            coverage: benefit.coverage || ''
          })
        }
      } catch (error) {
        console.error('Error fetching benefit:', error)
        setErrorMessage('Failed to load benefit details')
      } finally {
        setLoading(false)
      }
    }

    if (benefitId) {
      fetchBenefit()
    }
  }, [benefitId])

  const handleInputChange = (name: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validation
    if (!formData.name || !formData.category || !formData.type || !formData.cost) {
      setErrorMessage('Please fill in all required fields')
      setTimeout(() => setErrorMessage(''), 5000)
      return
    }

    try {
      setSaving(true)
      setErrorMessage('')
      setSuccessMessage('')

      const { apiClient } = await import('@etelios/shared/lib/api-client')
      const response = await apiClient.put(`/api/benefits/${benefitId}`, {
        ...formData,
        cost: parseFloat(formData.cost)
      })
      const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse

      if (result.success) {
        setSuccessMessage('Benefit updated successfully!')
        setTimeout(() => {
          router.push('/benefits/list')
        }, 1500)
      } else {
        setErrorMessage(result.error || result.message || 'Failed to update benefit')
        setTimeout(() => setErrorMessage(''), 5000)
      }
    } catch (error) {
      console.error('Error updating benefit:', error)
      setErrorMessage('An error occurred while updating the benefit')
      setTimeout(() => setErrorMessage(''), 5000)
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <AppLayout>
        <div className="max-w-4xl mx-auto px-3 sm:px-4 md:px-6 pt-4">
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
            <span className="ml-3 text-gray-600 dark:text-gray-300">Loading benefit details...</span>
          </div>
        </div>
      </AppLayout>
    )
  }

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto px-3 sm:px-4 md:px-6">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8 pt-4">
          <div className="flex items-center gap-3 mb-4">
            <Link href="/benefits/list">
              <Button variant="ghost" size="sm" className="p-2">
                <ArrowLeft className="w-4 h-4" />
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Gift className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                Edit Benefit
              </h1>
            </div>
          </div>
        </div>

        {/* Messages */}
        {successMessage && (
          <Card className="mb-6 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 text-green-800 dark:text-green-200">
                <CheckCircle className="h-5 w-5" />
                <p>{successMessage}</p>
              </div>
            </CardContent>
          </Card>
        )}

        {errorMessage && (
          <Card className="mb-6 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 text-red-800 dark:text-red-200">
                <AlertTriangle className="h-5 w-5" />
                <p>{errorMessage}</p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Form */}
        <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
              Benefit Information
            </CardTitle>
            <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
              Update the benefit details
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <Label htmlFor="name" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Benefit Name <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  placeholder="e.g., Health Insurance"
                  className="mt-1 h-10 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600"
                  required
                />
              </div>

              {/* Description */}
              <div>
                <Label htmlFor="description" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Description
                </Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  placeholder="Describe the benefit..."
                  className="mt-1 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600"
                  rows={3}
                />
              </div>

              {/* Category and Type */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Category <span className="text-red-500">*</span>
                  </Label>
                  <Select value={formData.category} onValueChange={(value) => handleInputChange('category', value)}>
                    <SelectTrigger className="mt-1 h-10 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat} value={cat}>
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Type <span className="text-red-500">*</span>
                  </Label>
                  <Select value={formData.type} onValueChange={(value) => handleInputChange('type', value)}>
                    <SelectTrigger className="mt-1 h-10 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      {types.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Cost and Status */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="cost" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Cost (₹) <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="cost"
                    type="number"
                    min="0"
                    step="0.01"
                    value={formData.cost}
                    onChange={(e) => handleInputChange('cost', e.target.value)}
                    placeholder="0.00"
                    className="mt-1 h-10 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600"
                    required
                  />
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Status
                  </Label>
                  <Select value={formData.status} onValueChange={(value) => handleInputChange('status', value)}>
                    <SelectTrigger className="mt-1 h-10 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {statuses.map((status) => (
                        <SelectItem key={status} value={status}>
                          {status}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Provider and Coverage */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="provider" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Provider
                  </Label>
                  <Input
                    id="provider"
                    value={formData.provider}
                    onChange={(e) => handleInputChange('provider', e.target.value)}
                    placeholder="e.g., Insurance Company Name"
                    className="mt-1 h-10 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600"
                  />
                </div>

                <div>
                  <Label htmlFor="coverage" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Coverage
                  </Label>
                  <Input
                    id="coverage"
                    value={formData.coverage}
                    onChange={(e) => handleInputChange('coverage', e.target.value)}
                    placeholder="e.g., ₹5,00,000"
                    className="mt-1 h-10 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600"
                  />
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="flex items-center justify-end gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                <Link href="/benefits/list">
                  <Button type="button" variant="outline" className="border-gray-300 dark:border-gray-600">
                    Cancel
                  </Button>
                </Link>
                <Button 
                  type="submit" 
                  disabled={saving}
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                >
                  {saving ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Updating...
                    </>
                  ) : (
                    <>
                      <Save className="h-4 w-4 mr-2" />
                      Update Benefit
                    </>
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}






