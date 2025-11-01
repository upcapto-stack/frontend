'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  Building2, 
  Save, 
  ArrowLeft,
  Plus,
  CheckCircle,
  AlertTriangle
} from 'lucide-react'

export default function AddNewEmployee() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    department: '',
    position: '',
    startDate: '',
    salary: '',
    emergencyContact: '',
    emergencyPhone: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errors, setErrors] = useState({})

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const validateForm = () => {
    const newErrors: any = {}
    
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required'
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required'
    if (!formData.email.trim()) newErrors.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid'
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required'
    if (!formData.department.trim()) newErrors.department = 'Department is required'
    if (!formData.position.trim()) newErrors.position = 'Position is required'
    if (!formData.startDate) newErrors.startDate = 'Start date is required'
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }
    
    setIsSubmitting(true)
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Show success message
      alert('Employee added successfully!')
      
      // Reset form
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        address: '',
        department: '',
        position: '',
        startDate: '',
        salary: '',
        emergencyContact: '',
        emergencyPhone: ''
      })
      
      // Redirect to employees list
      router.push('/admin/employees')
    } catch (error) {
      alert('Error adding employee. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button 
              variant="outline" 
              onClick={() => router.back()}
              className="flex items-center space-x-2"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back</span>
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-white">Add New Employee</h1>
              <p className="text-gray-200">Create a new employee profile for your organization</p>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="relative">
          {/* 3D Background Effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-purple-600/20 to-pink-600/20 rounded-3xl blur-xl"></div>
          <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/10 via-blue-500/10 to-indigo-500/10 rounded-3xl blur-2xl"></div>
          
          <Card className="relative bg-gradient-to-br from-white/20 via-white/10 to-white/5 backdrop-blur-xl border border-white/30 shadow-2xl rounded-3xl overflow-hidden">
            {/* Animated Background Pattern */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-pink-500/5 animate-pulse"></div>
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>
            
            <CardHeader className="relative z-10 bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-sm border-b border-white/20">
              <CardTitle className="flex items-center space-x-3 text-white text-2xl font-bold">
                <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl shadow-lg">
                  <User className="h-6 w-6 text-white" />
                </div>
                <span>Employee Information</span>
              </CardTitle>
              <CardDescription className="text-gray-200 text-lg mt-2">
                Fill in the details to create a new employee profile
              </CardDescription>
            </CardHeader>
            <CardContent className="relative z-10 p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Personal Information */}
              <div className="space-y-6 p-6 bg-gradient-to-br from-white/10 to-white/5 rounded-2xl border border-white/20 shadow-lg">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center shadow-lg">
                    <User className="h-4 w-4 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white">Personal Information</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="firstName" className="text-white font-semibold text-sm flex items-center space-x-2">
                      <span>First Name</span>
                      <span className="text-red-400">*</span>
                    </Label>
                    <div className="relative">
                      <Input
                        id="firstName"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 bg-gradient-to-r from-white/20 to-white/10 border-2 border-white/30 text-white placeholder-gray-300 rounded-xl shadow-lg backdrop-blur-sm transition-all duration-300 hover:from-white/30 hover:to-white/20 hover:border-white/50 focus:from-white/30 focus:to-white/20 focus:border-blue-400 focus:shadow-blue-500/25 focus:shadow-xl ${errors.firstName ? 'border-red-400 shadow-red-500/25' : ''}`}
                        placeholder="Enter first name"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-xl pointer-events-none"></div>
                    </div>
                    {errors.firstName && (
                      <p className="text-sm text-red-400 mt-1 flex items-center space-x-1">
                        <AlertTriangle className="h-3 w-3" />
                        <span>{errors.firstName}</span>
                      </p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName" className="text-white font-semibold text-sm flex items-center space-x-2">
                      <span>Last Name</span>
                      <span className="text-red-400">*</span>
                    </Label>
                    <div className="relative">
                      <Input
                        id="lastName"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 bg-gradient-to-r from-white/20 to-white/10 border-2 border-white/30 text-white placeholder-gray-300 rounded-xl shadow-lg backdrop-blur-sm transition-all duration-300 hover:from-white/30 hover:to-white/20 hover:border-white/50 focus:from-white/30 focus:to-white/20 focus:border-blue-400 focus:shadow-blue-500/25 focus:shadow-xl ${errors.lastName ? 'border-red-400 shadow-red-500/25' : ''}`}
                        placeholder="Enter last name"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-xl pointer-events-none"></div>
                    </div>
                    {errors.lastName && (
                      <p className="text-sm text-red-400 mt-1 flex items-center space-x-1">
                        <AlertTriangle className="h-3 w-3" />
                        <span>{errors.lastName}</span>
                      </p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="email" className="text-white font-semibold text-sm flex items-center space-x-2">
                      <span>Email Address</span>
                      <span className="text-red-400">*</span>
                    </Label>
                    <div className="relative">
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 bg-gradient-to-r from-white/20 to-white/10 border-2 border-white/30 text-white placeholder-gray-300 rounded-xl shadow-lg backdrop-blur-sm transition-all duration-300 hover:from-white/30 hover:to-white/20 hover:border-white/50 focus:from-white/30 focus:to-white/20 focus:border-blue-400 focus:shadow-blue-500/25 focus:shadow-xl ${errors.email ? 'border-red-400 shadow-red-500/25' : ''}`}
                        placeholder="Enter email address"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-xl pointer-events-none"></div>
                    </div>
                    {errors.email && (
                      <p className="text-sm text-red-400 mt-1 flex items-center space-x-1">
                        <AlertTriangle className="h-3 w-3" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="phone" className="text-white font-semibold text-sm flex items-center space-x-2">
                      <span>Phone Number</span>
                      <span className="text-red-400">*</span>
                    </Label>
                    <div className="relative">
                      <Input
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 bg-gradient-to-r from-white/20 to-white/10 border-2 border-white/30 text-white placeholder-gray-300 rounded-xl shadow-lg backdrop-blur-sm transition-all duration-300 hover:from-white/30 hover:to-white/20 hover:border-white/50 focus:from-white/30 focus:to-white/20 focus:border-blue-400 focus:shadow-blue-500/25 focus:shadow-xl ${errors.phone ? 'border-red-400 shadow-red-500/25' : ''}`}
                        placeholder="Enter phone number"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-xl pointer-events-none"></div>
                    </div>
                    {errors.phone && (
                      <p className="text-sm text-red-400 mt-1 flex items-center space-x-1">
                        <AlertTriangle className="h-3 w-3" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                  <div className="md:col-span-2">
                    <Label htmlFor="address" className="text-white font-semibold text-sm">Address</Label>
                    <Input
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>
              </div>

              {/* Work Information */}
              <div className="space-y-6 p-6 bg-gradient-to-br from-white/10 to-white/5 rounded-2xl border border-white/20 shadow-lg">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg flex items-center justify-center shadow-lg">
                    <Building2 className="h-4 w-4 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white">Work Information</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="department" className="text-white font-semibold text-sm flex items-center space-x-2">
                      <span>Department</span>
                      <span className="text-red-400">*</span>
                    </Label>
                    <Input
                      id="department"
                      name="department"
                      value={formData.department}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 bg-gradient-to-r from-white/20 to-white/10 border-2 border-white/30 text-white placeholder-gray-300 rounded-xl shadow-lg backdrop-blur-sm transition-all duration-300 hover:from-white/30 hover:to-white/20 hover:border-white/50 focus:from-white/30 focus:to-white/20 focus:border-blue-400 focus:shadow-blue-500/25 focus:shadow-xl ${errors.department ? 'border-red-500' : ''}`}
                    />
                    {errors.department && (
                      <p className="text-sm text-red-400 mt-1 flex items-center space-x-1">
                        <AlertTriangle className="h-3 w-3" />
                        <span>{errors.department}</span>
                      </p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="position" className="text-white font-semibold text-sm flex items-center space-x-2">
                      <span>Position</span>
                      <span className="text-red-400">*</span>
                    </Label>
                    <Input
                      id="position"
                      name="position"
                      value={formData.position}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 bg-gradient-to-r from-white/20 to-white/10 border-2 border-white/30 text-white placeholder-gray-300 rounded-xl shadow-lg backdrop-blur-sm transition-all duration-300 hover:from-white/30 hover:to-white/20 hover:border-white/50 focus:from-white/30 focus:to-white/20 focus:border-blue-400 focus:shadow-blue-500/25 focus:shadow-xl ${errors.position ? 'border-red-500' : ''}`}
                    />
                    {errors.position && (
                      <p className="text-sm text-red-400 mt-1 flex items-center space-x-1">
                        <AlertTriangle className="h-3 w-3" />
                        <span>{errors.position}</span>
                      </p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="startDate" className="text-white font-semibold text-sm flex items-center space-x-2">
                      <span>Start Date</span>
                      <span className="text-red-400">*</span>
                    </Label>
                    <Input
                      id="startDate"
                      name="startDate"
                      type="date"
                      value={formData.startDate}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 bg-gradient-to-r from-white/20 to-white/10 border-2 border-white/30 text-white placeholder-gray-300 rounded-xl shadow-lg backdrop-blur-sm transition-all duration-300 hover:from-white/30 hover:to-white/20 hover:border-white/50 focus:from-white/30 focus:to-white/20 focus:border-blue-400 focus:shadow-blue-500/25 focus:shadow-xl ${errors.startDate ? 'border-red-500' : ''}`}
                    />
                    {errors.startDate && (
                      <p className="text-sm text-red-400 mt-1 flex items-center space-x-1">
                        <AlertTriangle className="h-3 w-3" />
                        <span>{errors.startDate}</span>
                      </p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="salary" className="text-white font-semibold text-sm">Salary</Label>
                    <div className="relative">
                      <Input
                        id="salary"
                        name="salary"
                        type="number"
                        value={formData.salary}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-gradient-to-r from-white/20 to-white/10 border-2 border-white/30 text-white placeholder-gray-300 rounded-xl shadow-lg backdrop-blur-sm transition-all duration-300 hover:from-white/30 hover:to-white/20 hover:border-white/50 focus:from-white/30 focus:to-white/20 focus:border-blue-400 focus:shadow-blue-500/25 focus:shadow-xl"
                        placeholder="Enter salary amount"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/10 to-orange-500/10 rounded-xl pointer-events-none"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Emergency Contact */}
              <div className="space-y-6 p-6 bg-gradient-to-br from-white/10 to-white/5 rounded-2xl border border-white/20 shadow-lg">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg flex items-center justify-center shadow-lg">
                    <Phone className="h-4 w-4 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white">Emergency Contact</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="emergencyContact" className="text-white font-semibold text-sm">Emergency Contact Name</Label>
                    <div className="relative">
                      <Input
                        id="emergencyContact"
                        name="emergencyContact"
                        value={formData.emergencyContact}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-gradient-to-r from-white/20 to-white/10 border-2 border-white/30 text-white placeholder-gray-300 rounded-xl shadow-lg backdrop-blur-sm transition-all duration-300 hover:from-white/30 hover:to-white/20 hover:border-white/50 focus:from-white/30 focus:to-white/20 focus:border-blue-400 focus:shadow-blue-500/25 focus:shadow-xl"
                        placeholder="Enter emergency contact name"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-red-500/10 to-pink-500/10 rounded-xl pointer-events-none"></div>
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="emergencyPhone" className="text-white font-semibold text-sm">Emergency Contact Phone</Label>
                    <div className="relative">
                      <Input
                        id="emergencyPhone"
                        name="emergencyPhone"
                        value={formData.emergencyPhone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-gradient-to-r from-white/20 to-white/10 border-2 border-white/30 text-white placeholder-gray-300 rounded-xl shadow-lg backdrop-blur-sm transition-all duration-300 hover:from-white/30 hover:to-white/20 hover:border-white/50 focus:from-white/30 focus:to-white/20 focus:border-blue-400 focus:shadow-blue-500/25 focus:shadow-xl"
                        placeholder="Enter emergency contact phone"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-pink-500/10 to-purple-500/10 rounded-xl pointer-events-none"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <div className="flex items-center justify-end space-x-6 pt-8 border-t border-white/20">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => router.back()}
                  disabled={isSubmitting}
                  className="px-8 py-3 bg-gradient-to-r from-gray-500/20 to-gray-600/20 border-2 border-white/30 text-white hover:from-gray-600/30 hover:to-gray-700/30 hover:border-white/50 rounded-xl shadow-lg backdrop-blur-sm transition-all duration-300 font-semibold"
                >
                  Cancel
                </Button>
                'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  Building2, 
  Save, 
  ArrowLeft,
  Plus,
  CheckCircle,
  AlertTriangle
} from 'lucide-react'

export default function AddNewEmployee() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    department: '',
    position: '',
    startDate: '',
    salary: '',
    emergencyContact: '',
    emergencyPhone: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errors, setErrors] = useState({})

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const validateForm = () => {
    const newErrors: any = {}
    
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required'
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required'
    if (!formData.email.trim()) newErrors.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid'
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required'
    if (!formData.department.trim()) newErrors.department = 'Department is required'
    if (!formData.position.trim()) newErrors.position = 'Position is required'
    if (!formData.startDate) newErrors.startDate = 'Start date is required'
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }
    
    setIsSubmitting(true)
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Show success message
      alert('Employee added successfully!')
      
      // Reset form
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        address: '',
        department: '',
        position: '',
        startDate: '',
        salary: '',
        emergencyContact: '',
        emergencyPhone: ''
      })
      
      // Redirect to employees list
      router.push('/admin/employees')
    } catch (error) {
      alert('Error adding employee. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  
  const handleIsSubmittingdivclassNameanimatespinroundedfullh5w5borderb2borderwhitemr3divAddingEmployeeSaveclassNameh5w5mr3AddEmployee = () => {
    console.log('{isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                      Adding Employee...
                    </>
                  ) : (
                    <>
                      <Save className="h-5 w-5 mr-3" />
                      Add Employee
                    </>
                  )} clicked');
    // TODO: Implement {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                      Adding Employee...
                    </>
                  ) : (
                    <>
                      <Save className="h-5 w-5 mr-3" />
                      Add Employee
                    </>
                  )} functionality
  };
return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button 
              variant="outline" 
              onClick={() => router.back()}
              className="flex items-center space-x-2"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back</span>
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-white">Add New Employee</h1>
              <p className="text-gray-200">Create a new employee profile for your organization</p>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="relative">
          {/* 3D Background Effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-purple-600/20 to-pink-600/20 rounded-3xl blur-xl"></div>
          <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/10 via-blue-500/10 to-indigo-500/10 rounded-3xl blur-2xl"></div>
          
          <Card className="relative bg-gradient-to-br from-white/20 via-white/10 to-white/5 backdrop-blur-xl border border-white/30 shadow-2xl rounded-3xl overflow-hidden">
            {/* Animated Background Pattern */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-pink-500/5 animate-pulse"></div>
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>
            
            <CardHeader className="relative z-10 bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-sm border-b border-white/20">
              <CardTitle className="flex items-center space-x-3 text-white text-2xl font-bold">
                <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl shadow-lg">
                  <User className="h-6 w-6 text-white" />
                </div>
                <span>Employee Information</span>
              </CardTitle>
              <CardDescription className="text-gray-200 text-lg mt-2">
                Fill in the details to create a new employee profile
              </CardDescription>
            </CardHeader>
            <CardContent className="relative z-10 p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Personal Information */}
              <div className="space-y-6 p-6 bg-gradient-to-br from-white/10 to-white/5 rounded-2xl border border-white/20 shadow-lg">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center shadow-lg">
                    <User className="h-4 w-4 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white">Personal Information</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="firstName" className="text-white font-semibold text-sm flex items-center space-x-2">
                      <span>First Name</span>
                      <span className="text-red-400">*</span>
                    </Label>
                    <div className="relative">
                      <Input
                        id="firstName"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 bg-gradient-to-r from-white/20 to-white/10 border-2 border-white/30 text-white placeholder-gray-300 rounded-xl shadow-lg backdrop-blur-sm transition-all duration-300 hover:from-white/30 hover:to-white/20 hover:border-white/50 focus:from-white/30 focus:to-white/20 focus:border-blue-400 focus:shadow-blue-500/25 focus:shadow-xl ${errors.firstName ? 'border-red-400 shadow-red-500/25' : ''}`}
                        placeholder="Enter first name"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-xl pointer-events-none"></div>
                    </div>
                    {errors.firstName && (
                      <p className="text-sm text-red-400 mt-1 flex items-center space-x-1">
                        <AlertTriangle className="h-3 w-3" />
                        <span>{errors.firstName}</span>
                      </p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName" className="text-white font-semibold text-sm flex items-center space-x-2">
                      <span>Last Name</span>
                      <span className="text-red-400">*</span>
                    </Label>
                    <div className="relative">
                      <Input
                        id="lastName"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 bg-gradient-to-r from-white/20 to-white/10 border-2 border-white/30 text-white placeholder-gray-300 rounded-xl shadow-lg backdrop-blur-sm transition-all duration-300 hover:from-white/30 hover:to-white/20 hover:border-white/50 focus:from-white/30 focus:to-white/20 focus:border-blue-400 focus:shadow-blue-500/25 focus:shadow-xl ${errors.lastName ? 'border-red-400 shadow-red-500/25' : ''}`}
                        placeholder="Enter last name"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-xl pointer-events-none"></div>
                    </div>
                    {errors.lastName && (
                      <p className="text-sm text-red-400 mt-1 flex items-center space-x-1">
                        <AlertTriangle className="h-3 w-3" />
                        <span>{errors.lastName}</span>
                      </p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="email" className="text-white font-semibold text-sm flex items-center space-x-2">
                      <span>Email Address</span>
                      <span className="text-red-400">*</span>
                    </Label>
                    <div className="relative">
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 bg-gradient-to-r from-white/20 to-white/10 border-2 border-white/30 text-white placeholder-gray-300 rounded-xl shadow-lg backdrop-blur-sm transition-all duration-300 hover:from-white/30 hover:to-white/20 hover:border-white/50 focus:from-white/30 focus:to-white/20 focus:border-blue-400 focus:shadow-blue-500/25 focus:shadow-xl ${errors.email ? 'border-red-400 shadow-red-500/25' : ''}`}
                        placeholder="Enter email address"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-xl pointer-events-none"></div>
                    </div>
                    {errors.email && (
                      <p className="text-sm text-red-400 mt-1 flex items-center space-x-1">
                        <AlertTriangle className="h-3 w-3" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="phone" className="text-white font-semibold text-sm flex items-center space-x-2">
                      <span>Phone Number</span>
                      <span className="text-red-400">*</span>
                    </Label>
                    <div className="relative">
                      <Input
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 bg-gradient-to-r from-white/20 to-white/10 border-2 border-white/30 text-white placeholder-gray-300 rounded-xl shadow-lg backdrop-blur-sm transition-all duration-300 hover:from-white/30 hover:to-white/20 hover:border-white/50 focus:from-white/30 focus:to-white/20 focus:border-blue-400 focus:shadow-blue-500/25 focus:shadow-xl ${errors.phone ? 'border-red-400 shadow-red-500/25' : ''}`}
                        placeholder="Enter phone number"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-xl pointer-events-none"></div>
                    </div>
                    {errors.phone && (
                      <p className="text-sm text-red-400 mt-1 flex items-center space-x-1">
                        <AlertTriangle className="h-3 w-3" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                  <div className="md:col-span-2">
                    <Label htmlFor="address" className="text-white font-semibold text-sm">Address</Label>
                    <Input
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>
              </div>

              {/* Work Information */}
              <div className="space-y-6 p-6 bg-gradient-to-br from-white/10 to-white/5 rounded-2xl border border-white/20 shadow-lg">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg flex items-center justify-center shadow-lg">
                    <Building2 className="h-4 w-4 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white">Work Information</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="department" className="text-white font-semibold text-sm flex items-center space-x-2">
                      <span>Department</span>
                      <span className="text-red-400">*</span>
                    </Label>
                    <Input
                      id="department"
                      name="department"
                      value={formData.department}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 bg-gradient-to-r from-white/20 to-white/10 border-2 border-white/30 text-white placeholder-gray-300 rounded-xl shadow-lg backdrop-blur-sm transition-all duration-300 hover:from-white/30 hover:to-white/20 hover:border-white/50 focus:from-white/30 focus:to-white/20 focus:border-blue-400 focus:shadow-blue-500/25 focus:shadow-xl ${errors.department ? 'border-red-500' : ''}`}
                    />
                    {errors.department && (
                      <p className="text-sm text-red-400 mt-1 flex items-center space-x-1">
                        <AlertTriangle className="h-3 w-3" />
                        <span>{errors.department}</span>
                      </p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="position" className="text-white font-semibold text-sm flex items-center space-x-2">
                      <span>Position</span>
                      <span className="text-red-400">*</span>
                    </Label>
                    <Input
                      id="position"
                      name="position"
                      value={formData.position}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 bg-gradient-to-r from-white/20 to-white/10 border-2 border-white/30 text-white placeholder-gray-300 rounded-xl shadow-lg backdrop-blur-sm transition-all duration-300 hover:from-white/30 hover:to-white/20 hover:border-white/50 focus:from-white/30 focus:to-white/20 focus:border-blue-400 focus:shadow-blue-500/25 focus:shadow-xl ${errors.position ? 'border-red-500' : ''}`}
                    />
                    {errors.position && (
                      <p className="text-sm text-red-400 mt-1 flex items-center space-x-1">
                        <AlertTriangle className="h-3 w-3" />
                        <span>{errors.position}</span>
                      </p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="startDate" className="text-white font-semibold text-sm flex items-center space-x-2">
                      <span>Start Date</span>
                      <span className="text-red-400">*</span>
                    </Label>
                    <Input
                      id="startDate"
                      name="startDate"
                      type="date"
                      value={formData.startDate}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 bg-gradient-to-r from-white/20 to-white/10 border-2 border-white/30 text-white placeholder-gray-300 rounded-xl shadow-lg backdrop-blur-sm transition-all duration-300 hover:from-white/30 hover:to-white/20 hover:border-white/50 focus:from-white/30 focus:to-white/20 focus:border-blue-400 focus:shadow-blue-500/25 focus:shadow-xl ${errors.startDate ? 'border-red-500' : ''}`}
                    />
                    {errors.startDate && (
                      <p className="text-sm text-red-400 mt-1 flex items-center space-x-1">
                        <AlertTriangle className="h-3 w-3" />
                        <span>{errors.startDate}</span>
                      </p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="salary" className="text-white font-semibold text-sm">Salary</Label>
                    <div className="relative">
                      <Input
                        id="salary"
                        name="salary"
                        type="number"
                        value={formData.salary}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-gradient-to-r from-white/20 to-white/10 border-2 border-white/30 text-white placeholder-gray-300 rounded-xl shadow-lg backdrop-blur-sm transition-all duration-300 hover:from-white/30 hover:to-white/20 hover:border-white/50 focus:from-white/30 focus:to-white/20 focus:border-blue-400 focus:shadow-blue-500/25 focus:shadow-xl"
                        placeholder="Enter salary amount"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/10 to-orange-500/10 rounded-xl pointer-events-none"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Emergency Contact */}
              <div className="space-y-6 p-6 bg-gradient-to-br from-white/10 to-white/5 rounded-2xl border border-white/20 shadow-lg">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg flex items-center justify-center shadow-lg">
                    <Phone className="h-4 w-4 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white">Emergency Contact</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="emergencyContact" className="text-white font-semibold text-sm">Emergency Contact Name</Label>
                    <div className="relative">
                      <Input
                        id="emergencyContact"
                        name="emergencyContact"
                        value={formData.emergencyContact}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-gradient-to-r from-white/20 to-white/10 border-2 border-white/30 text-white placeholder-gray-300 rounded-xl shadow-lg backdrop-blur-sm transition-all duration-300 hover:from-white/30 hover:to-white/20 hover:border-white/50 focus:from-white/30 focus:to-white/20 focus:border-blue-400 focus:shadow-blue-500/25 focus:shadow-xl"
                        placeholder="Enter emergency contact name"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-red-500/10 to-pink-500/10 rounded-xl pointer-events-none"></div>
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="emergencyPhone" className="text-white font-semibold text-sm">Emergency Contact Phone</Label>
                    <div className="relative">
                      <Input
                        id="emergencyPhone"
                        name="emergencyPhone"
                        value={formData.emergencyPhone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-gradient-to-r from-white/20 to-white/10 border-2 border-white/30 text-white placeholder-gray-300 rounded-xl shadow-lg backdrop-blur-sm transition-all duration-300 hover:from-white/30 hover:to-white/20 hover:border-white/50 focus:from-white/30 focus:to-white/20 focus:border-blue-400 focus:shadow-blue-500/25 focus:shadow-xl"
                        placeholder="Enter emergency contact phone"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-pink-500/10 to-purple-500/10 rounded-xl pointer-events-none"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <div className="flex items-center justify-end space-x-6 pt-8 border-t border-white/20">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => router.back()}
                  disabled={isSubmitting}
                  className="px-8 py-3 bg-gradient-to-r from-gray-500/20 to-gray-600/20 border-2 border-white/30 text-white hover:from-gray-600/30 hover:to-gray-700/30 hover:border-white/50 rounded-xl shadow-lg backdrop-blur-sm transition-all duration-300 font-semibold"
                >
                  Cancel
                </Button>
                <Buttontype="submit"
                  disabled={isSubmitting}
                  className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 font-semibold transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none" onClick={handleIsSubmittingdivclassNameanimatespinroundedfullh5w5borderb2borderwhitemr3divAddingEmployeeSaveclassNameh5w5mr3AddEmployee}>
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                      Adding Employee...
                    </>
                  ) : (
                    <>
                      <Save className="h-5 w-5 mr-3" />
                      Add Employee
                    </>
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
        </div>
      </div>
    </AdminLayout>
  )
}

              </div>
            </form>
          </CardContent>
        </Card>
        </div>
      </div>
    </AdminLayout>
  )
}
