'use client'

import { fetchWithBrowserAuth } from '@etelios/shared/lib/fetch-with-browser-auth'
import React, { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '../../../../components/layout/AdminLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { 
  ArrowLeft,
  Save,
  Loader2,
  UserPlus,
  Building,
  Mail,
  Phone,
  Target,
  DollarSign,
  Calendar,
  Star,
  FileText
} from 'lucide-react'

export default function CreateLeadPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    source: 'Website',
    status: 'New',
    score: 5,
    value: 0,
    assignedTo: '',
    notes: '',
    nextFollowUp: ''
  })

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [availableSalesReps, setAvailableSalesReps] = useState<string[]>([])

  // Fetch available sales reps
  useEffect(() => {
    // Mock sales reps - in real app, fetch from API
    setAvailableSalesReps([
      'John Smith',
      'Sarah Brown',
      'Mike Johnson',
      'Jennifer Davis',
      'David Lee'
    ])
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const handleScoreChange = (newScore: number) => {
    // Clamp score between 0 and 10
    const clampedScore = Math.max(0, Math.min(10, newScore))
    setFormData(prev => ({ ...prev, score: clampedScore }))
    
    // Auto-update status based on score
    if (clampedScore >= 8) {
      setFormData(prev => ({ ...prev, status: 'Hot' }))
    } else if (clampedScore >= 6) {
      setFormData(prev => ({ ...prev, status: 'Warm' }))
    } else if (clampedScore > 0) {
      setFormData(prev => ({ ...prev, status: 'Cold' }))
    }
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}
    
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.company.trim()) newErrors.company = 'Company is required'
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required'
    
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format'
    }

    if (formData.value < 0) {
      newErrors.value = 'Value cannot be negative'
    }

    if (formData.score < 0 || formData.score > 10) {
      newErrors.score = 'Score must be between 0 and 10'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    setIsLoading(true)
    try {
      const leadData = {
        ...formData,
        value: parseFloat(formData.value.toString()) || 0,
        score: parseFloat(formData.score.toString()) || 5,
        assignedTo: formData.assignedTo || 'Unassigned',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        lastContact: new Date().toISOString().split('T')[0]
      }
      
      const response = await fetchWithBrowserAuth('/api/leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(leadData)
      })

      if (response.ok) {
        const result = await response.json()
        if (result.success) {
          alert(`✅ Lead created successfully! Lead ID: ${result.data?.id || 'N/A'}`)
          router.push('/sales/leads')
        } else {
          alert('❌ Failed to create lead: ' + (result.error || 'Unknown error'))
        }
      } else {
        const errorData = await response.json().catch(() => ({}))
        alert('❌ Failed to create lead: ' + (errorData.error || 'Server error'))
      }
    } catch (error) {
      console.error('Error creating lead:', error)
      alert('❌ Error creating lead. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Hot': return 'bg-red-100 text-red-800'
      case 'Warm': return 'bg-yellow-100 text-yellow-800'
      case 'Cold': return 'bg-blue-100 text-blue-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getScoreColor = (score: number) => {
    if (score >= 8) return 'text-green-600'
    if (score >= 6) return 'text-yellow-600'
    return 'text-red-600'
  }

  return (
    <AdminLayout>
      <div className="min-h-screen bg-[#F9FAFB]">
        {/* Header Bar */}
        <div className="bg-white border-b border-[#E5E7EB] h-16 flex items-center justify-between px-6">
          <div className="flex items-center space-x-4">
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => router.back()}
              className="h-10 w-10"
            >
              <ArrowLeft className="h-5 w-5 text-[#111827]" />
            </Button>
            <h1 className="text-xl font-semibold text-[#111827]">Create New Lead</h1>
          </div>
        </div>

        {/* Form Container */}
        <div className="max-w-4xl mx-auto p-6">
          <form onSubmit={handleSubmit}>
            {/* Basic Information */}
            <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm mb-6">
              <CardHeader className="border-b border-[#E5E7EB]">
                <CardTitle className="text-lg font-semibold text-[#111827] flex items-center">
                  <UserPlus className="h-5 w-5 mr-2" />
                  Contact Information
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name" className="text-sm font-medium text-[#374151] mb-2 block">
                      Full Name <span className="text-[#EF4444]">*</span>
                    </Label>
                    <div className="relative">
                      <UserPlus className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-[#6B7280]" />
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Raj Kumar"
                        className={`pl-10 h-11 border-2 rounded-lg ${errors.name ? 'border-[#EF4444]' : 'border-[#E5E7EB]'}`}
                      />
                    </div>
                    {errors.name && <p className="text-xs text-[#EF4444] mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <Label htmlFor="company" className="text-sm font-medium text-[#374151] mb-2 block">
                      Company <span className="text-[#EF4444]">*</span>
                    </Label>
                    <div className="relative">
                      <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-[#6B7280]" />
                      <Input
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="ABC Corp"
                        className={`pl-10 h-11 border-2 rounded-lg ${errors.company ? 'border-[#EF4444]' : 'border-[#E5E7EB]'}`}
                      />
                    </div>
                    {errors.company && <p className="text-xs text-[#EF4444] mt-1">{errors.company}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="email" className="text-sm font-medium text-[#374151] mb-2 block">
                      Email Address
                    </Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-[#6B7280]" />
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="raj@abc.com"
                        className={`pl-10 h-11 border-2 rounded-lg ${errors.email ? 'border-[#EF4444]' : 'border-[#E5E7EB]'}`}
                      />
                    </div>
                    {errors.email && <p className="text-xs text-[#EF4444] mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <Label htmlFor="phone" className="text-sm font-medium text-[#374151] mb-2 block">
                      Phone Number <span className="text-[#EF4444]">*</span>
                    </Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-[#6B7280]" />
                      <Input
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91-9876543210"
                        className={`pl-10 h-11 border-2 rounded-lg ${errors.phone ? 'border-[#EF4444]' : 'border-[#E5E7EB]'}`}
                      />
                    </div>
                    {errors.phone && <p className="text-xs text-[#EF4444] mt-1">{errors.phone}</p>}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Lead Details */}
            <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm mb-6">
              <CardHeader className="border-b border-[#E5E7EB]">
                <CardTitle className="text-lg font-semibold text-[#111827] flex items-center">
                  <Target className="h-5 w-5 mr-2" />
                  Lead Details
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="source" className="text-sm font-medium text-[#374151] mb-2 block">
                      Lead Source <span className="text-[#EF4444]">*</span>
                    </Label>
                    <select
                      id="source"
                      name="source"
                      value={formData.source}
                      onChange={handleChange}
                      className="w-full h-11 border-2 border-[#E5E7EB] rounded-lg px-4"
                    >
                      <option value="Website">Website</option>
                      <option value="Referral">Referral</option>
                      <option value="Social">Social Media</option>
                      <option value="Email">Email Campaign</option>
                      <option value="Cold Call">Cold Call</option>
                      <option value="Trade Show">Trade Show</option>
                      <option value="Partner">Partner</option>
                    </select>
                  </div>

                  <div>
                    <Label htmlFor="assignedTo" className="text-sm font-medium text-[#374151] mb-2 block">
                      Assign To
                    </Label>
                    <select
                      id="assignedTo"
                      name="assignedTo"
                      value={formData.assignedTo}
                      onChange={handleChange}
                      className="w-full h-11 border-2 border-[#E5E7EB] rounded-lg px-4"
                    >
                      <option value="">Unassigned</option>
                      {availableSalesReps.map(rep => (
                        <option key={rep} value={rep}>{rep}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="status" className="text-sm font-medium text-[#374151] mb-2 block">
                      Status
                    </Label>
                    <div className="flex items-center space-x-3">
                      <select
                        id="status"
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                        className="flex-1 h-11 border-2 border-[#E5E7EB] rounded-lg px-4"
                      >
                        <option value="New">🆕 New</option>
                        <option value="Hot">🔥 Hot</option>
                        <option value="Warm">🟡 Warm</option>
                        <option value="Cold">🔵 Cold</option>
                      </select>
                      <span className={`px-3 py-2 rounded-lg text-sm font-medium ${getStatusColor(formData.status)}`}>
                        {formData.status}
                      </span>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="value" className="text-sm font-medium text-[#374151] mb-2 block">
                      Potential Value (₹)
                    </Label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-[#6B7280]" />
                      <Input
                        id="value"
                        name="value"
                        type="number"
                        value={formData.value}
                        onChange={handleChange}
                        placeholder="500000"
                        min="0"
                        className={`pl-10 h-11 border-2 rounded-lg ${errors.value ? 'border-[#EF4444]' : 'border-[#E5E7EB]'}`}
                      />
                    </div>
                    {errors.value && <p className="text-xs text-[#EF4444] mt-1">{errors.value}</p>}
                  </div>
                </div>

                {/* Lead Score */}
                <div>
                  <Label className="text-sm font-medium text-[#374151] mb-2 block">
                    Lead Score <span className="text-sm font-normal text-[#6B7280]">(0-10)</span>
                  </Label>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-4">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => handleScoreChange(formData.score - 1)}
                        className="h-10 w-10"
                      >
                        -
                      </Button>
                      <div className="flex-1 relative">
                        <Input
                          type="number"
                          min="0"
                          max="10"
                          step="0.1"
                          value={formData.score}
                          onChange={(e) => handleScoreChange(parseFloat(e.target.value) || 0)}
                          className={`h-11 border-2 rounded-lg text-center text-lg font-semibold ${errors.score ? 'border-[#EF4444]' : 'border-[#E5E7EB]'} ${getScoreColor(formData.score)}`}
                        />
                        <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                          <Star className={`h-5 w-5 ${getScoreColor(formData.score)} fill-current`} />
                        </div>
                      </div>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => handleScoreChange(formData.score + 1)}
                        className="h-10 w-10"
                      >
                        +
                      </Button>
                    </div>
                    <div className="flex items-center justify-between text-xs text-[#6B7280]">
                      <span>0 - Cold</span>
                      <span>6 - Warm</span>
                      <span>8+ - Hot</span>
                    </div>
                    {errors.score && <p className="text-xs text-[#EF4444] mt-1">{errors.score}</p>}
                  </div>
                </div>

                <div>
                  <Label htmlFor="nextFollowUp" className="text-sm font-medium text-[#374151] mb-2 block">
                    Next Follow Up Date
                  </Label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-[#6B7280]" />
                    <Input
                      id="nextFollowUp"
                      name="nextFollowUp"
                      type="date"
                      value={formData.nextFollowUp}
                      onChange={handleChange}
                      className="pl-10 h-11 border-2 border-[#E5E7EB] rounded-lg"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Additional Notes */}
            <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm mb-6">
              <CardHeader className="border-b border-[#E5E7EB]">
                <CardTitle className="text-lg font-semibold text-[#111827] flex items-center">
                  <FileText className="h-5 w-5 mr-2" />
                  Additional Information
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <Label htmlFor="notes" className="text-sm font-medium text-[#374151] mb-2 block">
                  Notes
                </Label>
                <Textarea
                  id="notes"
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Add any additional information about this lead, such as interests, requirements, or previous interactions..."
                  className="min-h-[120px] border-2 border-[#E5E7EB] rounded-lg"
                />
                <p className="text-xs text-[#6B7280] mt-2">
                  Use this field to record important details about the lead, their requirements, or any previous interactions.
                </p>
              </CardContent>
            </Card>

            {/* Form Actions */}
            <div className="flex items-center justify-end space-x-3 pt-6 border-t border-[#E5E7EB]">
              <Button
                type="button"
                variant="outline"
                onClick={() => router.back()}
                disabled={isLoading}
                className="h-11 px-6 border-2 border-[#E5E7EB] rounded-lg"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isLoading}
                className="h-11 px-6 bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-lg font-semibold disabled:opacity-50"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Creating...
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4 mr-2" />
                    Create Lead
                  </>
                )}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </AdminLayout>
  )
}

