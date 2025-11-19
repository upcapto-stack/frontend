'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  Building2, 
  Briefcase,
  Save,
  X
} from 'lucide-react';

interface EmployeeFormProps {
  employee?: Record<string, unknown>;
  onSave: (data: Record<string, unknown>) => void;
  onCancel: () => void;
  loading?: boolean;
}

export function EmployeeForm({ employee, onSave, onCancel, loading = false }: EmployeeFormProps) {
  const [formData, setFormData] = useState({
    // Personal Information
    firstName: employee?.firstName || '',
    lastName: employee?.lastName || '',
    email: employee?.email || '',
    phone: employee?.phone || '',
    dateOfBirth: employee?.dateOfBirth || '',
    gender: employee?.gender || '',
    address: employee?.address || '',
    city: employee?.city || '',
    state: employee?.state || '',
    pincode: employee?.pincode || '',
    
    // Employment Information
    employeeId: employee?.employeeId || '',
    department: employee?.department || '',
    position: employee?.position || '',
    manager: employee?.manager || '',
    hireDate: employee?.hireDate || '',
    employmentType: employee?.employmentType || '',
    workLocation: employee?.workLocation || '',
    
    // Emergency Contact
    emergencyContactName: employee?.emergencyContactName || '',
    emergencyContactPhone: employee?.emergencyContactPhone || '',
    emergencyContactRelation: employee?.emergencyContactRelation || '',
    
    // Bank Information
    bankName: employee?.bankName || '',
    accountNumber: employee?.accountNumber || '',
    ifscCode: employee?.ifscCode || '',
    panNumber: employee?.panNumber || '',
    aadharNumber: employee?.aadharNumber || '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const formatPhone = (value: string) => {
    // Remove all non-digit characters
    const numbers = value.replace(/\D/g, '')
    
    // Handle different input scenarios
    if (numbers.length === 0) return ''
    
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
    
    // For partial input, just return the numbers (for better UX while typing)
    if (numbers.length <= 10) {
      return numbers
    }
    
    // If none of the above, return original value
    return value
  }

  const handleInputChange = (field: string, value: string) => {
    // Special handling for phone number formatting
    if (field === 'phone') {
      setFormData(prev => ({ ...prev, [field]: formatPhone(value) }));
    } else {
      setFormData(prev => ({ ...prev, [field]: value }));
    }
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    // Required fields validation
    if (!formData.firstName) newErrors.firstName = 'First name is required';
    if (!formData.lastName) newErrors.lastName = 'Last name is required';
    if (!formData.email) newErrors.email = 'Email is required';
    if (!formData.phone) newErrors.phone = 'Phone is required';
    if (!formData.employeeId) newErrors.employeeId = 'Employee ID is required';
    if (!formData.department) newErrors.department = 'Department is required';
    if (!formData.position) newErrors.position = 'Position is required';
    if (!formData.hireDate) newErrors.hireDate = 'Hire date is required';

    // Email validation
    if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Phone validation
    if (formData.phone) {
      // Extract only digits from phone number
      const phoneDigits = formData.phone.replace(/\D/g, '')
      
      // Check if it's a valid Indian mobile number
      const isValid10Digit = /^[6-9]\d{9}$/.test(phoneDigits)
      const isValid12Digit = /^91[6-9]\d{9}$/.test(phoneDigits)
      
      if (!isValid10Digit && !isValid12Digit) {
        newErrors.phone = 'Please enter a valid Indian mobile number (10 digits starting with 6-9)'
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      onSave(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Tabs defaultValue="personal" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="personal">Personal</TabsTrigger>
          <TabsTrigger value="employment">Employment</TabsTrigger>
          <TabsTrigger value="emergency">Emergency</TabsTrigger>
          <TabsTrigger value="banking">Banking</TabsTrigger>
        </TabsList>

        {/* Personal Information Tab */}
        <TabsContent value="personal" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Personal Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Input
                    label="First Name *"
                    value={formData.firstName}
                    onChange={(e) => handleInputChange('firstName', e.target.value)}
                    error={errors.firstName}
                    leftIcon={<User className="h-4 w-4" />}
                  />
                </div>
                <div>
                  <Input
                    label="Last Name *"
                    value={formData.lastName}
                    onChange={(e) => handleInputChange('lastName', e.target.value)}
                    error={errors.lastName}
                    leftIcon={<User className="h-4 w-4" />}
                  />
                </div>
                <div>
                  <Input
                    label="Email *"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    error={errors.email}
                    leftIcon={<Mail className="h-4 w-4" />}
                  />
                </div>
                <div>
                  <Input
                    label="Phone *"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    error={errors.phone}
                    leftIcon={<Phone className="h-4 w-4" />}
                  />
                </div>
                <div>
                  <Input
                    label="Date of Birth"
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                    leftIcon={<Calendar className="h-4 w-4" />}
                  />
                </div>
                <div>
                  <select
                    value={formData.gender}
                    onChange={(e) => handleInputChange('gender', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  >
                    <option value="">Select Gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>
              
              <div className="space-y-4">
                <Input
                  label="Address"
                  value={formData.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                  leftIcon={<MapPin className="h-4 w-4" />}
                />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Input
                    label="City"
                    value={formData.city}
                    onChange={(e) => handleInputChange('city', e.target.value)}
                  />
                  <Input
                    label="State"
                    value={formData.state}
                    onChange={(e) => handleInputChange('state', e.target.value)}
                  />
                  <Input
                    label="Pincode"
                    value={formData.pincode}
                    onChange={(e) => handleInputChange('pincode', e.target.value)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Employment Information Tab */}
        <TabsContent value="employment" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Briefcase className="h-5 w-5" />
                Employment Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Input
                    label="Employee ID *"
                    value={formData.employeeId}
                    onChange={(e) => handleInputChange('employeeId', e.target.value)}
                    error={errors.employeeId}
                    leftIcon={<User className="h-4 w-4" />}
                  />
                </div>
                <div>
                  <Input
                    label="Department *"
                    value={formData.department}
                    onChange={(e) => handleInputChange('department', e.target.value)}
                    error={errors.department}
                    leftIcon={<Building2 className="h-4 w-4" />}
                  />
                </div>
                <div>
                  <Input
                    label="Position *"
                    value={formData.position}
                    onChange={(e) => handleInputChange('position', e.target.value)}
                    error={errors.position}
                    leftIcon={<Briefcase className="h-4 w-4" />}
                  />
                </div>
                <div>
                  <Input
                    label="Manager"
                    value={formData.manager}
                    onChange={(e) => handleInputChange('manager', e.target.value)}
                    leftIcon={<User className="h-4 w-4" />}
                  />
                </div>
                <div>
                  <Input
                    label="Hire Date *"
                    type="date"
                    value={formData.hireDate}
                    onChange={(e) => handleInputChange('hireDate', e.target.value)}
                    error={errors.hireDate}
                    leftIcon={<Calendar className="h-4 w-4" />}
                  />
                </div>
                <div>
                  <select
                    value={formData.employmentType}
                    onChange={(e) => handleInputChange('employmentType', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  >
                    <option value="">Select Employment Type</option>
                    <option value="full-time">Full Time</option>
                    <option value="part-time">Part Time</option>
                    <option value="contract">Contract</option>
                    <option value="intern">Intern</option>
                  </select>
                </div>
                <div>
                  <Input
                    label="Work Location"
                    value={formData.workLocation}
                    onChange={(e) => handleInputChange('workLocation', e.target.value)}
                    leftIcon={<MapPin className="h-4 w-4" />}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Emergency Contact Tab */}
        <TabsContent value="emergency" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Emergency Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Input
                    label="Emergency Contact Name"
                    value={formData.emergencyContactName}
                    onChange={(e) => handleInputChange('emergencyContactName', e.target.value)}
                    leftIcon={<User className="h-4 w-4" />}
                  />
                </div>
                <div>
                  <Input
                    label="Emergency Contact Phone"
                    value={formData.emergencyContactPhone}
                    onChange={(e) => handleInputChange('emergencyContactPhone', e.target.value)}
                    leftIcon={<Phone className="h-4 w-4" />}
                  />
                </div>
                <div>
                  <Input
                    label="Relation"
                    value={formData.emergencyContactRelation}
                    onChange={(e) => handleInputChange('emergencyContactRelation', e.target.value)}
                    leftIcon={<User className="h-4 w-4" />}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Banking Information Tab */}
        <TabsContent value="banking" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Banking Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Input
                    label="Bank Name"
                    value={formData.bankName}
                    onChange={(e) => handleInputChange('bankName', e.target.value)}
                  />
                </div>
                <div>
                  <Input
                    label="Account Number"
                    value={formData.accountNumber}
                    onChange={(e) => handleInputChange('accountNumber', e.target.value)}
                  />
                </div>
                <div>
                  <Input
                    label="IFSC Code"
                    value={formData.ifscCode}
                    onChange={(e) => handleInputChange('ifscCode', e.target.value)}
                  />
                </div>
                <div>
                  <Input
                    label="PAN Number"
                    value={formData.panNumber}
                    onChange={(e) => handleInputChange('panNumber', e.target.value)}
                  />
                </div>
                <div>
                  <Input
                    label="Aadhar Number"
                    value={formData.aadharNumber}
                    onChange={(e) => handleInputChange('aadharNumber', e.target.value)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Form Actions */}
      <div className="flex items-center justify-end gap-2 pt-4 border-t">
        <Button type="button" variant="outline" onClick={onCancel}>
          <X className="h-4 w-4 mr-2" />
          Cancel
        </Button>
        <Button type="submit" disabled={loading}>
          <Save className="h-4 w-4 mr-2" />
          {loading ? 'Saving...' : 'Save Employee'}
        </Button>
      </div>
    </form>
  );
}
