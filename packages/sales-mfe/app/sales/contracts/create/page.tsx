'use client'

import { fetchWithBrowserAuth } from '@etelios/shared/lib/fetch-with-browser-auth'
import React, { useState } from 'react'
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
  FileText,
  Calendar,
  DollarSign,
  User
} from 'lucide-react'

export default function CreateContractPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    contractNumber: '',
    customerName: '',
    customerCompany: '',
    contractType: 'Sales',
    status: 'Draft',
    startDate: '',
    endDate: '',
    totalValue: 0,
    description: '',
    terms: ''
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    setIsLoading(true)
    try {
      const response = await fetchWithBrowserAuth('/api/contracts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      })

      if (response.ok) {
        const result = await response.json()
        if (result.success) {
          alert(`✅ Contract created successfully! Contract ID: ${result.data?.id || 'N/A'}`)
          router.push('/sales/contracts')
        } else {
          alert('❌ Failed to create contract: ' + (result.error || 'Unknown error'))
        }
      } else {
        const errorData = await response.json().catch(() => ({}))
        alert('❌ Failed to create contract: ' + (errorData.error || 'Server error'))
      }
    } catch (error) {
      console.error('Error creating contract:', error)
      alert('❌ Error creating contract. Please try again.')
    } finally {
      setIsLoading(false)
    }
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
            <h1 className="text-xl font-semibold text-[#111827]">Create New Contract</h1>
          </div>
        </div>

        {/* Form Container */}
        <div className="max-w-4xl mx-auto p-6">
          <form onSubmit={handleSubmit}>
            {/* Contract Information */}
            <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm mb-6">
              <CardHeader className="border-b border-[#E5E7EB]">
                <CardTitle className="text-lg font-semibold text-[#111827] flex items-center">
                  <FileText className="h-5 w-5 mr-2" />
                  Contract Information
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div>
                  <Label htmlFor="contractType" className="text-sm font-medium text-[#374151] mb-2 block">
                    Contract Type
                  </Label>
                  <select
                    id="contractType"
                    name="contractType"
                    value={formData.contractType}
                    onChange={handleChange}
                    className="w-full h-11 border-2 border-[#E5E7EB] rounded-lg px-4"
                  >
                    <option value="Sales">Sales</option>
                    <option value="Service">Service</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="status" className="text-sm font-medium text-[#374151] mb-2 block">
                    Status
                  </Label>
                  <select
                    id="status"
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    className="w-full h-11 border-2 border-[#E5E7EB] rounded-lg px-4"
                  >
                    <option value="Draft">Draft</option>
                    <option value="Pending">Pending</option>
                    <option value="Active">Active</option>
                  </select>
                </div>
              </CardContent>
            </Card>

            {/* Customer Information */}
            <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm mb-6">
              <CardHeader className="border-b border-[#E5E7EB]">
                <CardTitle className="text-lg font-semibold text-[#111827] flex items-center">
                  <User className="h-5 w-5 mr-2" />
                  Customer Information
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div>
                  <Label htmlFor="customerName" className="text-sm font-medium text-[#374151] mb-2 block">
                    Customer Name <span className="text-[#EF4444]">*</span>
                  </Label>
                  <Input
                    id="customerName"
                    name="customerName"
                    value={formData.customerName}
                    onChange={handleChange}
                    required
                    placeholder="Enter customer name"
                    className="h-11 border-2 border-[#E5E7EB] rounded-lg"
                  />
                </div>
                <div>
                  <Label htmlFor="customerCompany" className="text-sm font-medium text-[#374151] mb-2 block">
                    Company
                  </Label>
                  <Input
                    id="customerCompany"
                    name="customerCompany"
                    value={formData.customerCompany}
                    onChange={handleChange}
                    placeholder="Enter company name"
                    className="h-11 border-2 border-[#E5E7EB] rounded-lg"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Contract Dates & Value */}
            <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm mb-6">
              <CardHeader className="border-b border-[#E5E7EB]">
                <CardTitle className="text-lg font-semibold text-[#111827] flex items-center">
                  <Calendar className="h-5 w-5 mr-2" />
                  Dates & Financial
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="startDate" className="text-sm font-medium text-[#374151] mb-2 block">
                      Start Date <span className="text-[#EF4444]">*</span>
                    </Label>
                    <Input
                      id="startDate"
                      name="startDate"
                      type="date"
                      value={formData.startDate}
                      onChange={handleChange}
                      required
                      className="h-11 border-2 border-[#E5E7EB] rounded-lg"
                    />
                  </div>
                  <div>
                    <Label htmlFor="endDate" className="text-sm font-medium text-[#374151] mb-2 block">
                      End Date <span className="text-[#EF4444]">*</span>
                    </Label>
                    <Input
                      id="endDate"
                      name="endDate"
                      type="date"
                      value={formData.endDate}
                      onChange={handleChange}
                      required
                      className="h-11 border-2 border-[#E5E7EB] rounded-lg"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="totalValue" className="text-sm font-medium text-[#374151] mb-2 block">
                    Total Value (₹) <span className="text-[#EF4444]">*</span>
                  </Label>
                  <Input
                    id="totalValue"
                    name="totalValue"
                    type="number"
                    value={formData.totalValue}
                    onChange={handleChange}
                    required
                    min="0"
                    placeholder="Enter contract value"
                    className="h-11 border-2 border-[#E5E7EB] rounded-lg"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Description & Terms */}
            <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm mb-6">
              <CardHeader className="border-b border-[#E5E7EB]">
                <CardTitle className="text-lg font-semibold text-[#111827]">Additional Information</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div>
                  <Label htmlFor="description" className="text-sm font-medium text-[#374151] mb-2 block">
                    Description
                  </Label>
                  <Textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Enter contract description..."
                    className="min-h-[100px] border-2 border-[#E5E7EB] rounded-lg"
                  />
                </div>
                <div>
                  <Label htmlFor="terms" className="text-sm font-medium text-[#374151] mb-2 block">
                    Terms & Conditions
                  </Label>
                  <Textarea
                    id="terms"
                    name="terms"
                    value={formData.terms}
                    onChange={handleChange}
                    placeholder="Enter contract terms and conditions..."
                    className="min-h-[120px] border-2 border-[#E5E7EB] rounded-lg"
                  />
                </div>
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
                    Create Contract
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

