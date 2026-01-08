'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Progress } from '@/components/ui/progress'
import { DatePicker } from '@etelios/shared/components/ui'
import { ArrowLeft, ArrowRight, Save, User, MapPin, Phone, Mail, Calendar, Info } from 'lucide-react'
import Link from 'next/link'

export default function OnboardingStep1Page() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    employee_id: '',
    code: '',
    name: '',
    father_name: '',
    date_of_birth: '',
    email: '',
    phone: '',
    aadhar_number: '',
    current_address: {
      address_line_1: '',
      address_line_2: '',
      city: '',
      state: '',
      pincode: '',
      country: 'India'
    },
    emergency_contact: {
      name: '',
      relationship: '',
      phone: ''
    }
  })
  const [employeeIdMode, setEmployeeIdMode] = useState<'auto' | 'manual'>('auto')
  const [codeMode, setCodeMode] = useState<'auto' | 'manual'>('auto')
  const [isSaving, setIsSaving] = useState(false)
  const [errors, setErrors] = useState<{ [key: string]: string }>({})

  useEffect(() => {
    // Load saved data
    const savedData = localStorage.getItem('onboarding-data')
    if (savedData) {
      try {
        const data = JSON.parse(savedData)
        if (data.basicInfo) {
          setFormData(data.basicInfo)
        }
      } catch (e) {
        console.error('Error loading saved data:', e)
      }
    }

    // Auto-generate Employee ID and Code
    if (!formData.employee_id || employeeIdMode === 'auto') {
      const timestamp = Date.now().toString().slice(-6)
      setFormData(prev => ({
        ...prev,
        employee_id: `EMP-${new Date().getFullYear()}-${timestamp.padStart(3, '0')}`
      }))
    }
    if (!formData.code || codeMode === 'auto') {
      const timestamp = Date.now().toString().slice(-6)
      setFormData(prev => ({
        ...prev,
        code: `ETELIOS-SALES-${timestamp.padStart(3, '0')}`
      }))
    }
  }, [])

  const handleInputChange = (field: string, value: string) => {
    if (field.includes('.')) {
      const [parent, child] = field.split('.')
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent as keyof typeof prev] as any,
          [child]: value
        }
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        [field]: value
      }))
    }
    // Clear error on change
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev }
        delete newErrors[field]
        return newErrors
      })
    }
  }

  const validateForm = (): boolean => {
    const newErrors: { [key: string]: string } = {}

    if (!formData.employee_id) newErrors.employee_id = 'Employee ID is required'
    if (!formData.code) newErrors.code = 'Code is required'
    if (!formData.name) newErrors.name = 'Full Name is required'
    if (!formData.email) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format'
    }
    if (!formData.phone) {
      newErrors.phone = 'Phone is required'
    } else {
      // Extract only digits from phone number
      const phoneDigits = formData.phone.replace(/\D/g, '')
      
      // Check if it's a valid Indian mobile number
      // Should be 10 digits starting with 6, 7, 8, or 9
      // OR 12 digits starting with 91 followed by valid 10-digit number
      const isValid10Digit = /^[6-9]\d{9}$/.test(phoneDigits)
      const isValid12Digit = /^91[6-9]\d{9}$/.test(phoneDigits)
      
      if (!isValid10Digit && !isValid12Digit) {
        newErrors.phone = 'Please enter a valid Indian mobile number (10 digits starting with 6-9)'
      }
    }
    if (!formData.date_of_birth) newErrors.date_of_birth = 'Date of Birth is required'
    if (!formData.current_address.address_line_1) newErrors['current_address.address_line_1'] = 'Address Line 1 is required'
    if (!formData.current_address.city) newErrors['current_address.city'] = 'City is required'
    if (!formData.current_address.state) newErrors['current_address.state'] = 'State is required'
    if (!formData.current_address.pincode) {
      newErrors['current_address.pincode'] = 'Pincode is required'
    } else if (!/^\d{6}$/.test(formData.current_address.pincode)) {
      newErrors['current_address.pincode'] = 'Pincode must be 6 digits'
    }

    // Emergency contact validation
    if (!formData.emergency_contact.name) {
      newErrors['emergency_contact.name'] = 'Emergency contact name is required'
    }
    if (!formData.emergency_contact.relationship) {
      newErrors['emergency_contact.relationship'] = 'Relationship is required'
    }
    if (!formData.emergency_contact.phone) {
      newErrors['emergency_contact.phone'] = 'Emergency contact phone is required'
    } else {
      const phoneDigits = formData.emergency_contact.phone.replace(/\D/g, '')
      const isValid10Digit = /^[6-9]\d{9}$/.test(phoneDigits)
      const isValid12Digit = /^91[6-9]\d{9}$/.test(phoneDigits)
      
      if (!isValid10Digit && !isValid12Digit) {
        newErrors['emergency_contact.phone'] = 'Please enter a valid Indian mobile number (10 digits starting with 6-9)'
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSaveDraft = async () => {
    setIsSaving(true)
    try {
      const savedData = JSON.parse(localStorage.getItem('onboarding-data') || '{}')
      savedData.basicInfo = formData
      localStorage.setItem('onboarding-data', JSON.stringify(savedData))
      
      // Save to API
      const { apiClient } = await import('@etelios/shared/lib/api-client')
      const response = await apiClient.post('/api/hr/onboarding/draft', { step: 1, data: formData })
      const result = response.data
      
      if (result) {
        alert('Draft saved successfully!')
      } else {
        throw new Error('Failed to save draft')
      }
    } catch (error) {
      console.error('Error saving draft:', error)
      alert('Failed to save draft. Data saved locally.')
    } finally {
      setIsSaving(false)
    }
  }

  const handleNext = () => {
    if (!validateForm()) {
      return
    }

    // Save to localStorage
    const savedData = JSON.parse(localStorage.getItem('onboarding-data') || '{}')
    savedData.basicInfo = formData
    localStorage.setItem('onboarding-data', JSON.stringify(savedData))

    router.push('/employees/onboarding/step2')
  }

  const formatAadhar = (value: string) => {
    const numbers = value.replace(/\D/g, '')
    if (numbers.length <= 12) {
      return numbers.match(/.{1,4}/g)?.join(' ') || numbers
    }
    return numbers.slice(0, 12).match(/.{1,4}/g)?.join(' ') || numbers.slice(0, 12)
  }

  const formatPhone = (value: string, previousValue?: string) => {
    // Remove all non-digit characters
    const numbers = value.replace(/\D/g, '')
    const prevNumbers = previousValue ? previousValue.replace(/\D/g, '') : ''
    
    // If user is deleting (current length is less than previous), allow deletion
    if (previousValue && numbers.length < prevNumbers.length) {
      // Allow deletion - return the raw numbers without formatting
      return numbers
    }
    
    // Handle different input scenarios
    if (numbers.length === 0) return ''
    
    // For partial input (less than 10 digits), just return the numbers (for better UX while typing)
    if (numbers.length < 10) {
      return numbers
    }
    
    // If starts with 91 and has 12 digits total (91 + 10 digit number)
    if (numbers.startsWith('91') && numbers.length === 12) {
      const phoneNumber = numbers.slice(2)
      return `+91 ${phoneNumber.slice(0, 5)} ${phoneNumber.slice(5)}`
    }
    
    // If it's a 10-digit number (most common case)
    if (numbers.length === 10 && /^[6-9]/.test(numbers)) {
      return `+91 ${numbers.slice(0, 5)} ${numbers.slice(5)}`
    }
    
    // If it's 11 digits and starts with 0 (remove leading 0)
    if (numbers.length === 11 && numbers.startsWith('0')) {
      const phoneNumber = numbers.slice(1)
      if (/^[6-9]/.test(phoneNumber)) {
        return `+91 ${phoneNumber.slice(0, 5)} ${phoneNumber.slice(5)}`
      }
    }
    
    // If more than 10 digits but not 12, truncate to 10
    if (numbers.length > 10 && numbers.length !== 12) {
      const truncated = numbers.slice(0, 10)
      if (/^[6-9]/.test(truncated)) {
        return `+91 ${truncated.slice(0, 5)} ${truncated.slice(5)}`
      }
      return truncated
    }
    
    // If none of the above, return just the numbers (allow user to continue typing)
    return numbers
  }

  const progress = (() => {
    const required = ['employee_id', 'code', 'name', 'email', 'phone', 'date_of_birth', 'current_address']
    const filled = required.filter(field => {
      if (field === 'current_address') {
        return formData.current_address.address_line_1 && formData.current_address.city && 
               formData.current_address.state && formData.current_address.pincode
      }
      return formData[field as keyof typeof formData]
    })
    return Math.round((filled.length / required.length) * 100)
  })()

  const indianStates = [
    'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
    'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand',
    'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
    'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
    'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
    'Uttar Pradesh', 'Uttarakhand', 'West Bengal'
  ]

  return (
    <AppLayout>
      <div className="min-h-screen bg-[#F9FAFB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
          {/* Header */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <Link href="/employees/onboarding">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
              </Link>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#111827] mb-2">Step 1: Basic Information</h1>
            <p className="text-[#6B7280]">Enter personal details and contact information</p>
          </div>

          {/* Progress Bar */}
          <Card className="mb-6 border-[#E5E7EB]">
            <CardContent className="p-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#111827] font-medium">Step 1 Progress</span>
                  <span className="text-[#2563EB] font-semibold">{progress}%</span>
                </div>
                <Progress value={progress} className="h-2" />
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Form */}
            <div className="lg:col-span-2 space-y-6">
              <Card className="border-[#E5E7EB] shadow-sm">
                <CardHeader>
                  <CardTitle className="text-xl text-[#111827]">Personal Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Employee ID */}
                  <div className="space-y-2">
                    <Label htmlFor="employee_id" className="text-[#111827]">
                      Employee ID <span className="text-[#EF4444]">*</span>
                    </Label>
                    <div className="flex gap-2">
                      <div className="flex gap-2 flex-1">
                        <Button
                          type="button"
                          variant={employeeIdMode === 'auto' ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => {
                            setEmployeeIdMode('auto')
                            const timestamp = Date.now().toString().slice(-6)
                            setFormData(prev => ({
                              ...prev,
                              employee_id: `EMP-${new Date().getFullYear()}-${timestamp.padStart(3, '0')}`
                            }))
                          }}
                          className="text-xs"
                        >
                          Auto-Generate
                        </Button>
                        <Button
                          type="button"
                          variant={employeeIdMode === 'manual' ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => setEmployeeIdMode('manual')}
                          className="text-xs"
                        >
                          Manual Entry
                        </Button>
                      </div>
                      <Input
                        id="employee_id"
                        value={formData.employee_id}
                        onChange={(e) => handleInputChange('employee_id', e.target.value)}
                        disabled={employeeIdMode === 'auto'}
                        className={`flex-1 ${errors.employee_id ? 'border-[#EF4444]' : ''}`}
                        placeholder="EMP-2024-001"
                      />
                    </div>
                    {errors.employee_id && <p className="text-sm text-[#EF4444]">{errors.employee_id}</p>}
                  </div>

                  {/* Code */}
                  <div className="space-y-2">
                    <Label htmlFor="code" className="text-[#111827]">
                      Code <span className="text-[#EF4444]">*</span>
                    </Label>
                    <div className="flex gap-2">
                      <Button
                        type="button"
                        variant={codeMode === 'auto' ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => {
                          setCodeMode('auto')
                          const timestamp = Date.now().toString().slice(-6)
                          setFormData(prev => ({
                            ...prev,
                            code: `ETELIOS-SALES-${timestamp.padStart(3, '0')}`
                          }))
                        }}
                        className="text-xs"
                      >
                        Auto-Generate
                      </Button>
                      <Input
                        id="code"
                        value={formData.code}
                        onChange={(e) => handleInputChange('code', e.target.value)}
                        disabled={codeMode === 'auto'}
                        className={`flex-1 ${errors.code ? 'border-[#EF4444]' : ''}`}
                        placeholder="ETELIOS-SALES-001"
                      />
                    </div>
                    {errors.code && <p className="text-sm text-[#EF4444]">{errors.code}</p>}
                  </div>

                  {/* Full Name */}
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-[#111827]">
                      Full Name <span className="text-[#EF4444]">*</span>
                    </Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className={errors.name ? 'border-[#EF4444]' : ''}
                      placeholder="Rajesh Kumar"
                    />
                    {errors.name && <p className="text-sm text-[#EF4444]">{errors.name}</p>}
                  </div>

                  {/* Father Name */}
                  <div className="space-y-2">
                    <Label htmlFor="father_name" className="text-[#111827]">Father Name</Label>
                    <Input
                      id="father_name"
                      value={formData.father_name}
                      onChange={(e) => handleInputChange('father_name', e.target.value)}
                      placeholder="Father's name"
                    />
                  </div>

                  {/* Date of Birth */}
                  <DatePicker
                    label="Date of Birth"
                    value={formData.date_of_birth}
                    onChange={(value) => handleInputChange('date_of_birth', value)}
                    max={new Date().toISOString().split('T')[0]}
                    required
                    error={errors.date_of_birth}
                    className="w-full"
                  />

                  {/* Email */}
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-[#111827]">
                      Email Address <span className="text-[#EF4444]">*</span>
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className={errors.email ? 'border-[#EF4444]' : ''}
                      placeholder="rajesh.kumar@company.com"
                    />
                    {errors.email && <p className="text-sm text-[#EF4444]">{errors.email}</p>}
                  </div>

                  {/* Phone */}
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-[#111827]">
                      Phone Number <span className="text-[#EF4444]">*</span>
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => {
                        const newValue = formatPhone(e.target.value, formData.phone)
                        handleInputChange('phone', newValue)
                      }}
                      onKeyDown={(e) => {
                        // Allow backspace, delete, arrow keys, and other navigation keys
                        if (e.key === 'Backspace' || e.key === 'Delete' || 
                            e.key.startsWith('Arrow') || e.key === 'Home' || e.key === 'End' ||
                            (e.ctrlKey && (e.key === 'a' || e.key === 'c' || e.key === 'v' || e.key === 'x'))) {
                          return // Allow these keys
                        }
                        // Prevent non-numeric input
                        if (!/[0-9]/.test(e.key) && !e.ctrlKey && !e.metaKey) {
                          e.preventDefault()
                        }
                      }}
                      className={errors.phone ? 'border-[#EF4444]' : ''}
                      placeholder="Enter 10-digit mobile number"
                    />
                    {errors.phone && <p className="text-sm text-[#EF4444]">{errors.phone}</p>}
                  </div>

                  {/* Aadhar Number */}
                  <div className="space-y-2">
                    <Label htmlFor="aadhar_number" className="text-[#111827]">Aadhar Number</Label>
                    <Input
                      id="aadhar_number"
                      value={formData.aadhar_number}
                      onChange={(e) => handleInputChange('aadhar_number', formatAadhar(e.target.value))}
                      maxLength={14}
                      placeholder="XXXX XXXX XXXX"
                      className="font-mono"
                    />
                    <p className="text-xs text-[#6B7280]">Format: XXXX XXXX XXXX (12 digits)</p>
                  </div>

                  {/* Current Address */}
                  <div className="space-y-4 pt-4 border-t border-[#E5E7EB]">
                    <h3 className="text-lg font-semibold text-[#111827]">Current Address</h3>
                    
                    <div className="space-y-2">
                      <Label htmlFor="address_line_1" className="text-[#111827]">
                        Address Line 1 <span className="text-[#EF4444]">*</span>
                      </Label>
                      <Input
                        id="address_line_1"
                        value={formData.current_address.address_line_1}
                        onChange={(e) => handleInputChange('current_address.address_line_1', e.target.value)}
                        className={errors['current_address.address_line_1'] ? 'border-[#EF4444]' : ''}
                        placeholder="Street address"
                      />
                      {errors['current_address.address_line_1'] && (
                        <p className="text-sm text-[#EF4444]">{errors['current_address.address_line_1']}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="address_line_2" className="text-[#111827]">Address Line 2</Label>
                      <Input
                        id="address_line_2"
                        value={formData.current_address.address_line_2}
                        onChange={(e) => handleInputChange('current_address.address_line_2', e.target.value)}
                        placeholder="Apt, Building, etc."
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="city" className="text-[#111827]">
                          City <span className="text-[#EF4444]">*</span>
                        </Label>
                        <Input
                          id="city"
                          value={formData.current_address.city}
                          onChange={(e) => handleInputChange('current_address.city', e.target.value)}
                          className={errors['current_address.city'] ? 'border-[#EF4444]' : ''}
                          placeholder="Mumbai"
                        />
                        {errors['current_address.city'] && (
                          <p className="text-sm text-[#EF4444]">{errors['current_address.city']}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="state" className="text-[#111827]">
                          State <span className="text-[#EF4444]">*</span>
                        </Label>
                        <Select
                          value={formData.current_address.state}
                          onValueChange={(value) => handleInputChange('current_address.state', value)}
                        >
                          <SelectTrigger className={errors['current_address.state'] ? 'border-[#EF4444]' : ''}>
                            <SelectValue placeholder="Select State" />
                          </SelectTrigger>
                          <SelectContent>
                            {indianStates.map((state) => (
                              <SelectItem key={state} value={state}>
                                {state}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        {errors['current_address.state'] && (
                          <p className="text-sm text-[#EF4444]">{errors['current_address.state']}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="pincode" className="text-[#111827]">
                          Pincode <span className="text-[#EF4444]">*</span>
                        </Label>
                        <Input
                          id="pincode"
                          value={formData.current_address.pincode}
                          onChange={(e) => handleInputChange('current_address.pincode', e.target.value.replace(/\D/g, '').slice(0, 6))}
                          className={errors['current_address.pincode'] ? 'border-[#EF4444]' : ''}
                          placeholder="400001"
                          maxLength={6}
                        />
                        {errors['current_address.pincode'] && (
                          <p className="text-sm text-[#EF4444]">{errors['current_address.pincode']}</p>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Emergency Contact */}
              <Card className="bg-white/90 border-[#E5E7EB] shadow-sm">
                <CardHeader className="pb-3 border-b border-[#E5E7EB]">
                  <CardTitle className="flex items-center space-x-2 text-lg text-[#111827]">
                    <Phone className="h-5 w-5 text-[#DC2626]" />
                    <span>Emergency Contact</span>
                  </CardTitle>
                  <CardDescription className="text-[#6B7280]">Contact person in case of emergency</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 pt-4">
                  <div className="space-y-2">
                    <Label htmlFor="emergency_contact.name" className="text-[#111827]">
                      Contact Name <span className="text-[#EF4444]">*</span>
                    </Label>
                    <Input
                      id="emergency_contact.name"
                      value={formData.emergency_contact.name}
                      onChange={(e) => handleInputChange('emergency_contact.name', e.target.value)}
                      placeholder="Enter emergency contact name"
                      className={errors['emergency_contact.name'] ? 'border-[#EF4444]' : ''}
                    />
                    {errors['emergency_contact.name'] && (
                      <p className="text-sm text-[#EF4444]">{errors['emergency_contact.name']}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="emergency_contact.relationship" className="text-[#111827]">
                      Relationship <span className="text-[#EF4444]">*</span>
                    </Label>
                    <Select
                      value={formData.emergency_contact.relationship}
                      onValueChange={(value) => handleInputChange('emergency_contact.relationship', value)}
                    >
                      <SelectTrigger className={errors['emergency_contact.relationship'] ? 'border-[#EF4444]' : ''}>
                        <SelectValue placeholder="Select relationship" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Father">Father</SelectItem>
                        <SelectItem value="Mother">Mother</SelectItem>
                        <SelectItem value="Spouse">Spouse</SelectItem>
                        <SelectItem value="Sibling">Sibling</SelectItem>
                        <SelectItem value="Child">Child</SelectItem>
                        <SelectItem value="Friend">Friend</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors['emergency_contact.relationship'] && (
                      <p className="text-sm text-[#EF4444]">{errors['emergency_contact.relationship']}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="emergency_contact.phone" className="text-[#111827]">
                      Contact Number <span className="text-[#EF4444]">*</span>
                    </Label>
                    <Input
                      id="emergency_contact.phone"
                      value={formData.emergency_contact.phone}
                      onChange={(e) => handleInputChange('emergency_contact.phone', e.target.value)}
                      placeholder="Enter 10-digit mobile number"
                      className={errors['emergency_contact.phone'] ? 'border-[#EF4444]' : ''}
                    />
                    {errors['emergency_contact.phone'] && (
                      <p className="text-sm text-[#EF4444]">{errors['emergency_contact.phone']}</p>
                    )}
                    <p className="text-xs text-[#6B7280]">10-digit mobile number starting with 6-9</p>
                  </div>
                </CardContent>
              </Card>

              {/* Navigation Buttons */}
              <div className="flex justify-between gap-4">
                <Button
                  variant="outline"
                  onClick={() => router.push('/employees/onboarding')}
                  className="flex items-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Previous
                </Button>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    onClick={handleSaveDraft}
                    disabled={isSaving}
                    className="flex items-center gap-2"
                  >
                    <Save className="w-4 h-4" />
                    {isSaving ? 'Saving...' : 'Save Draft'}
                  </Button>
                  <Button
                    onClick={handleNext}
                    className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white flex items-center gap-2"
                  >
                    Next
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              {/* Quick Reference */}
              <Card className="border-[#E5E7EB] shadow-sm">
                <CardHeader>
                  <CardTitle className="text-lg text-[#111827] flex items-center gap-2">
                    <Info className="w-5 h-5" />
                    Required Fields
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-[#6B7280]">
                    <li className="flex items-center gap-2">
                      <span className="text-[#EF4444]">•</span>
                      <span>Employee ID</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-[#EF4444]">•</span>
                      <span>Code</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-[#EF4444]">•</span>
                      <span>Full Name</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-[#EF4444]">•</span>
                      <span>Email</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-[#EF4444]">•</span>
                      <span>Phone</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-[#EF4444]">•</span>
                      <span>Date of Birth</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-[#EF4444]">•</span>
                      <span>Address Details</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              {/* Preview */}
              <Card className="border-[#E5E7EB] shadow-sm">
                <CardHeader>
                  <CardTitle className="text-lg text-[#111827]">Preview</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div>
                    <span className="text-[#6B7280]">Employee ID:</span>
                    <p className="text-[#111827] font-medium">{formData.employee_id || 'Not set'}</p>
                  </div>
                  <div>
                    <span className="text-[#6B7280]">Name:</span>
                    <p className="text-[#111827] font-medium">{formData.name || 'Not set'}</p>
                  </div>
                  <div>
                    <span className="text-[#6B7280]">Status:</span>
                    <p className="text-[#111827] font-medium">Draft</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
