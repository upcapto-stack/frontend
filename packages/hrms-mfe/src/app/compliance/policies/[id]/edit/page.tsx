'use client'

import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import Link from 'next/link'
import { 
  Shield, 
  ChevronRight,
  Save,
  X,
  Check,
  Loader2
} from 'lucide-react'
import { apiClient } from '@etelios/shared'
import { Button } from '@/components/ui/button'
import { fetchCompliancePolicyById } from '@/core/api'


export default function EditPolicyPage() {
  const router = useRouter()
  const params = useParams()
  const policyId = params?.id as string

  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [formData, setFormData] = useState({
    policyName: '',
    policyCode: '',
    policyType: '',
    description: '',
    department: '',
    policyContent: '',
    effectiveDate: '',
    expiryDate: '',
    complianceLevel: '',
    priority: '',
    mandatory: false,
    trainingRequired: false
  })

  const [policyTypes] = useState([
    'POSH', 'NDA', 'Confidentiality', 'Data Protection', 'Safety', 'General'
  ])

  const [departments] = useState([
    'HR', 'IT', 'Finance', 'Sales', 'Marketing', 'Operations', 'All'
  ])

  const [complianceLevels] = useState([
    'Critical', 'High', 'Medium', 'Low'
  ])

  useEffect(() => {
    const fetchPolicy = async () => {
      try {
        setIsLoading(true)
        const response = ({ data: await fetchCompliancePolicyById(String(policyId) as any) } as any)
        const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse
        
        if (result.success && result.data) {
          const policy = result.data
          setFormData({
            policyName: policy.name || '',
            policyCode: policy.code || policy.id || '',
            policyType: policy.type || '',
            description: policy.description || '',
            department: policy.department || 'All',
            policyContent: policy.content || '',
            effectiveDate: policy.effectiveDate || '',
            expiryDate: policy.expiryDate || '',
            complianceLevel: policy.complianceLevel || '',
            priority: policy.priority || '',
            mandatory: policy.mandatory || false,
            trainingRequired: policy.trainingRequired || false
          })
        } else {
          alert('Policy not found')
          router.push('/compliance/policies')
        }
      } catch (error) {
        console.error('Error fetching policy:', error)
        alert('Failed to fetch policy details')
        router.push('/compliance/policies')
      } finally {
        setIsLoading(false)
      }
    }

    if (policyId) {
      fetchPolicy()
    }
  }, [policyId, router])

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.policyName || !formData.policyType || !formData.complianceLevel) {
      alert('Please fill in all required fields')
      return
    }

    setIsSaving(true)
    
    try {
      const response = await apiClient.put(`/api/compliance/policies/${policyId}`, {
        name: formData.policyName,
        code: formData.policyCode,
        type: formData.policyType,
        description: formData.description,
        department: formData.department || 'All',
        effectiveDate: formData.effectiveDate,
        expiryDate: formData.expiryDate || null,
        complianceLevel: formData.complianceLevel,
        priority: formData.priority || (formData.complianceLevel === 'Critical' ? 'HIGH' : formData.complianceLevel === 'High' ? 'HIGH' : 'MEDIUM'),
        content: formData.policyContent,
        mandatory: formData.mandatory,
        trainingRequired: formData.trainingRequired
      })
      const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse

      if (result.success) {
        alert('Policy updated successfully')
        router.push(`/compliance/policies/${policyId}`)
      } else {
        alert(result.error || 'Failed to update policy')
      }
    } catch (error) {
      console.error('Error updating policy:', error)
      alert('An error occurred while updating the policy')
    } finally {
      setIsSaving(false)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-slate-600 dark:text-slate-400">Loading Policy...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Header */}
      <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl border-b border-slate-200/60 dark:border-slate-700/60 sticky top-0 z-50">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href={`/compliance/policies/${policyId}`} className="flex items-center space-x-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                <ChevronRight className="w-4 h-4 rotate-180" />
                <span className="text-sm font-medium">Back to Policy</span>
              </Link>
              <div className="h-6 w-px bg-slate-300 dark:bg-slate-600"></div>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-green-600 to-blue-600 rounded-xl flex items-center justify-center">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Edit Compliance Policy</h1>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Update policy information</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <Link href={`/compliance/policies/${policyId}`}>
                <Button variant="outline" className="flex items-center space-x-2">
                  <X className="w-4 h-4" />
                  Cancel
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        <form onSubmit={handleSubmit} className="max-w-4xl mx-auto space-y-6">
          {/* Policy Information */}
          <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Policy Information</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Policy Name *
                </label>
                <input
                  type="text"
                  value={formData.policyName}
                  onChange={(e) => handleInputChange('policyName', e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                  placeholder="Enter policy name"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Policy Code *
                </label>
                <input
                  type="text"
                  value={formData.policyCode}
                  onChange={(e) => handleInputChange('policyCode', e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                  placeholder="Enter policy code"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Policy Type *
                </label>
                <select
                  value={formData.policyType}
                  onChange={(e) => handleInputChange('policyType', e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                  required
                >
                  <option value="">Select type</option>
                  {policyTypes.map((type) => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Department
                </label>
                <select
                  value={formData.department}
                  onChange={(e) => handleInputChange('department', e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                >
                  {departments.map((dept) => (
                    <option key={dept} value={dept}>{dept}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Description *
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                  placeholder="Enter policy description"
                  rows={3}
                  required
                />
              </div>
            </div>
          </div>

          {/* Policy Details */}
          <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Policy Details</h3>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Policy Content *
                </label>
                <textarea
                  value={formData.policyContent}
                  onChange={(e) => handleInputChange('policyContent', e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                  placeholder="Enter policy content"
                  rows={8}
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Effective Date *
                  </label>
                  <input
                    type="date"
                    value={formData.effectiveDate}
                    onChange={(e) => handleInputChange('effectiveDate', e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Expiry Date
                  </label>
                  <input
                    type="date"
                    value={formData.expiryDate}
                    onChange={(e) => handleInputChange('expiryDate', e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Compliance Requirements */}
          <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Compliance Requirements</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Compliance Level *
                </label>
                <select
                  value={formData.complianceLevel}
                  onChange={(e) => handleInputChange('complianceLevel', e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                  required
                >
                  <option value="">Select level</option>
                  {complianceLevels.map((level) => (
                    <option key={level} value={level}>{level}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id="mandatory"
                    checked={formData.mandatory}
                    onChange={(e) => handleInputChange('mandatory', e.target.checked)}
                    className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
                  />
                  <label htmlFor="mandatory" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    Mandatory
                  </label>
                </div>

                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id="trainingRequired"
                    checked={formData.trainingRequired}
                    onChange={(e) => handleInputChange('trainingRequired', e.target.checked)}
                    className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
                  />
                  <label htmlFor="trainingRequired" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    Training Required
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end space-x-4">
            <Link href={`/compliance/policies/${policyId}`}>
              <Button type="button" variant="outline" className="flex items-center space-x-2">
                <X className="w-4 h-4" />
                Cancel
              </Button>
            </Link>
            
            <Button
              type="submit"
              disabled={isSaving}
              className="flex items-center space-x-2"
            >
              {isSaving ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Updating...</span>
                </>
              ) : (
                <>
                  <Check className="w-4 h-4" />
                  <span>Update Policy</span>
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}

