'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '../../../../components/layout/AdminLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { 
  ArrowLeft,
  Save
} from 'lucide-react'

export default function AddCustomerPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    customerType: 'Individual',
    streetAddress: '',
    city: '',
    state: '',
    pinCode: '',
    gstin: '',
    preferredStore: '',
    dob: '',
    gender: ''
  })

  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}
    
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required'
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required'
    if (!formData.city.trim()) newErrors.city = 'City is required'
    if (!formData.state.trim()) newErrors.state = 'State is required'
    if (!formData.pinCode.trim()) newErrors.pinCode = 'Pin code is required'
    
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    try {
      // Here you would make an API call to save the customer
      console.log('Saving customer:', formData)
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Redirect to customer list or profile
      router.push('/sales/customers')
    } catch (error) {
      console.error('Error saving customer:', error)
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
            <h1 className="text-xl font-semibold text-[#111827]">Add Customer</h1>
          </div>
        </div>

        {/* Form Container */}
        <div className="max-w-4xl mx-auto p-6">
          <form onSubmit={handleSubmit}>
            {/* Customer Information */}
            <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm mb-6">
              <CardHeader className="border-b border-[#E5E7EB]">
                <CardTitle className="text-lg font-semibold text-[#111827]">Customer Information</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div>
                  <Label htmlFor="fullName" className="text-sm font-medium text-[#374151] mb-2 block">
                    Full Name <span className="text-[#EF4444]">*</span>
                  </Label>
                  <Input
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Raj Kumar"
                    className={`h-11 border-2 rounded-lg ${errors.fullName ? 'border-[#EF4444]' : 'border-[#E5E7EB]'}`}
                  />
                  {errors.fullName && <p className="text-xs text-[#EF4444] mt-1">{errors.fullName}</p>}
                </div>

                <div>
                  <Label htmlFor="phone" className="text-sm font-medium text-[#374151] mb-2 block">
                    Phone Number <span className="text-[#EF4444]">*</span>
                  </Label>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-[#6B7280] px-3">+91</span>
                    <Input
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="9876543210"
                      className={`flex-1 h-11 border-2 rounded-lg ${errors.phone ? 'border-[#EF4444]' : 'border-[#E5E7EB]'}`}
                    />
                  </div>
                  {errors.phone && <p className="text-xs text-[#EF4444] mt-1">{errors.phone}</p>}
                </div>

                <div>
                  <Label htmlFor="email" className="text-sm font-medium text-[#374151] mb-2 block">
                    Email Address
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="raj.kumar@example.com"
                    className={`h-11 border-2 rounded-lg ${errors.email ? 'border-[#EF4444]' : 'border-[#E5E7EB]'}`}
                  />
                  {errors.email && <p className="text-xs text-[#EF4444] mt-1">{errors.email}</p>}
                </div>

                <div>
                  <Label className="text-sm font-medium text-[#374151] mb-2 block">
                    Customer Type <span className="text-[#EF4444]">*</span>
                  </Label>
                  <div className="flex items-center space-x-6">
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="radio"
                        name="customerType"
                        value="Individual"
                        checked={formData.customerType === 'Individual'}
                        onChange={handleChange}
                        className="w-5 h-5 text-[#2563EB]"
                      />
                      <span className="text-sm text-[#111827]">Individual</span>
                    </label>
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="radio"
                        name="customerType"
                        value="Corporate"
                        checked={formData.customerType === 'Corporate'}
                        onChange={handleChange}
                        className="w-5 h-5 text-[#2563EB]"
                      />
                      <span className="text-sm text-[#111827]">Corporate</span>
                    </label>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Address Information */}
            <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm mb-6">
              <CardHeader className="border-b border-[#E5E7EB]">
                <CardTitle className="text-lg font-semibold text-[#111827]">Address Information</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div>
                  <Label htmlFor="streetAddress" className="text-sm font-medium text-[#374151] mb-2 block">
                    Street Address
                  </Label>
                  <Input
                    id="streetAddress"
                    name="streetAddress"
                    value={formData.streetAddress}
                    onChange={handleChange}
                    placeholder="123, Main Street"
                    className="h-11 border-2 border-[#E5E7EB] rounded-lg"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="city" className="text-sm font-medium text-[#374151] mb-2 block">
                      City <span className="text-[#EF4444]">*</span>
                    </Label>
                    <select
                      id="city"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      className={`w-full h-11 border-2 rounded-lg px-4 ${errors.city ? 'border-[#EF4444]' : 'border-[#E5E7EB]'}`}
                    >
                      <option value="">Select City</option>
                      <option value="Mumbai">Mumbai</option>
                      <option value="Delhi">Delhi</option>
                      <option value="Bangalore">Bangalore</option>
                      <option value="Chennai">Chennai</option>
                      <option value="Kolkata">Kolkata</option>
                    </select>
                    {errors.city && <p className="text-xs text-[#EF4444] mt-1">{errors.city}</p>}
                  </div>

                  <div>
                    <Label htmlFor="state" className="text-sm font-medium text-[#374151] mb-2 block">
                      State <span className="text-[#EF4444]">*</span>
                    </Label>
                    <select
                      id="state"
                      name="state"
                      value={formData.state}
                      onChange={handleChange}
                      className={`w-full h-11 border-2 rounded-lg px-4 ${errors.state ? 'border-[#EF4444]' : 'border-[#E5E7EB]'}`}
                    >
                      <option value="">Select State</option>
                      <option value="Maharashtra">Maharashtra</option>
                      <option value="Delhi">Delhi</option>
                      <option value="Karnataka">Karnataka</option>
                      <option value="Tamil Nadu">Tamil Nadu</option>
                      <option value="West Bengal">West Bengal</option>
                    </select>
                    {errors.state && <p className="text-xs text-[#EF4444] mt-1">{errors.state}</p>}
                  </div>
                </div>

                <div>
                  <Label htmlFor="pinCode" className="text-sm font-medium text-[#374151] mb-2 block">
                    Pin Code <span className="text-[#EF4444]">*</span>
                  </Label>
                  <Input
                    id="pinCode"
                    name="pinCode"
                    value={formData.pinCode}
                    onChange={handleChange}
                    placeholder="123456"
                    className={`h-11 border-2 rounded-lg ${errors.pinCode ? 'border-[#EF4444]' : 'border-[#E5E7EB]'}`}
                  />
                  {errors.pinCode && <p className="text-xs text-[#EF4444] mt-1">{errors.pinCode}</p>}
                </div>
              </CardContent>
            </Card>

            {/* Additional Information */}
            <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm mb-6">
              <CardHeader className="border-b border-[#E5E7EB]">
                <CardTitle className="text-lg font-semibold text-[#111827]">Additional Information</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                {formData.customerType === 'Corporate' && (
                  <div>
                    <Label htmlFor="gstin" className="text-sm font-medium text-[#374151] mb-2 block">
                      GSTIN (if Corporate)
                    </Label>
                    <Input
                      id="gstin"
                      name="gstin"
                      value={formData.gstin}
                      onChange={handleChange}
                      placeholder="27ABCDE1234F1Z5"
                      className="h-11 border-2 border-[#E5E7EB] rounded-lg"
                    />
                  </div>
                )}

                <div>
                  <Label htmlFor="preferredStore" className="text-sm font-medium text-[#374151] mb-2 block">
                    Preferred Store
                  </Label>
                  <select
                    id="preferredStore"
                    name="preferredStore"
                    value={formData.preferredStore}
                    onChange={handleChange}
                    className="w-full h-11 border-2 border-[#E5E7EB] rounded-lg px-4"
                  >
                    <option value="">Select Store</option>
                    <option value="Store #1">Store #1</option>
                    <option value="Store #2">Store #2</option>
                    <option value="Store #3">Store #3</option>
                  </select>
                </div>

                <div>
                  <Label htmlFor="dob" className="text-sm font-medium text-[#374151] mb-2 block">
                    Date of Birth
                  </Label>
                  <Input
                    id="dob"
                    name="dob"
                    type="date"
                    value={formData.dob}
                    onChange={handleChange}
                    className="h-11 border-2 border-[#E5E7EB] rounded-lg"
                  />
                </div>

                <div>
                  <Label className="text-sm font-medium text-[#374151] mb-2 block">
                    Gender
                  </Label>
                  <div className="flex items-center space-x-6">
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="radio"
                        name="gender"
                        value="Male"
                        checked={formData.gender === 'Male'}
                        onChange={handleChange}
                        className="w-5 h-5 text-[#2563EB]"
                      />
                      <span className="text-sm text-[#111827]">Male</span>
                    </label>
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="radio"
                        name="gender"
                        value="Female"
                        checked={formData.gender === 'Female'}
                        onChange={handleChange}
                        className="w-5 h-5 text-[#2563EB]"
                      />
                      <span className="text-sm text-[#111827]">Female</span>
                    </label>
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="radio"
                        name="gender"
                        value="Other"
                        checked={formData.gender === 'Other'}
                        onChange={handleChange}
                        className="w-5 h-5 text-[#2563EB]"
                      />
                      <span className="text-sm text-[#111827]">Other</span>
                    </label>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Form Actions */}
            <div className="flex items-center justify-end space-x-3 pt-6 border-t border-[#E5E7EB]">
              <Button
                type="button"
                variant="outline"
                onClick={() => router.back()}
                className="h-11 px-6 border-2 border-[#E5E7EB] rounded-lg"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="h-11 px-6 bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-lg font-semibold"
              >
                <Save className="h-4 w-4 mr-2" />
                Save Customer
              </Button>
            </div>
          </form>
        </div>
      </div>
    </AdminLayout>
  )
}











