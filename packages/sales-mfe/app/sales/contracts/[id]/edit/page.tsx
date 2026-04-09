'use client'

import { fetchWithBrowserAuth } from '@etelios/shared/lib/fetch-with-browser-auth'
import React, { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import AdminLayout from '../../../../../components/layout/AdminLayout'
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
  User,
  Building
} from 'lucide-react'

export default function EditContractPage() {
  const router = useRouter()
  const params = useParams()
  const contractId = params?.id as string
  const [isLoading, setIsLoading] = useState(false)
  const [loading, setLoading] = useState(true)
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

  useEffect(() => {
    const fetchContract = async () => {
      try {
        const response = await fetchWithBrowserAuth(`/api/contracts/${contractId}`)
        const result = await response.json()
        
        if (result.success && result.data) {
          const contract = result.data
          setFormData({
            contractNumber: contract.contractNumber || '',
            customerName: contract.customerName || '',
            customerCompany: contract.customerCompany || '',
            contractType: contract.contractType || 'Sales',
            status: contract.status || 'Draft',
            startDate: contract.startDate || '',
            endDate: contract.endDate || '',
            totalValue: contract.totalValue || 0,
            description: contract.description || '',
            terms: contract.terms || ''
          })
        }
      } catch (error) {
        console.error('Error fetching contract:', error)
      } finally {
        setLoading(false)
      }
    }

    if (contractId) {
      fetchContract()
    }
  }, [contractId])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    setIsLoading(true)
    try {
      const response = await fetchWithBrowserAuth(`/api/contracts/${contractId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      })

      if (response.ok) {
        const result = await response.json()
        if (result.success) {
          alert('✅ Contract updated successfully!')
          router.push(`/sales/contracts/${contractId}`)
        } else {
          alert('❌ Failed to update contract: ' + (result.error || 'Unknown error'))
        }
      } else {
        const errorData = await response.json().catch(() => ({}))
        alert('❌ Failed to update contract: ' + (errorData.error || 'Server error'))
      }
    } catch (error) {
      console.error('Error updating contract:', error)
      alert('❌ Error updating contract. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  if (loading) {
    return (
      <AdminLayout>
        <div className="min-h-screen bg-[#F9FAFB] flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-[#2563EB]" />
        </div>
      </AdminLayout>
    )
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
            <h1 className="text-xl font-semibold text-[#111827]">Edit Contract</h1>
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
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="contractNumber" className="text-sm font-medium text-[#374151] mb-2 block">
                      Contract Number <span className="text-[#EF4444]">*</span>
                    </Label>
                    <Input
                      id="contractNumber"
                      name="contractNumber"
                      value={formData.contractNumber}
                      onChange={handleChange}
                      required
                      className="h-11 border-2 border-[#E5E7EB] rounded-lg"
                    />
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
                      <option value="Completed">Completed</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </div>
                </div>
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
                    Updating...
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4 mr-2" />
                    Update Contract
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

