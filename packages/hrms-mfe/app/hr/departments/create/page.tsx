'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { apiClient } from '@etelios/shared'
import { DepartmentService } from '@etelios/shared/services/organization'
import type { Employee } from '@etelios/shared/services/organization'
import { 
  ArrowLeft,
  Save,
  Building2,
  Loader2,
  AlertCircle,
  CheckCircle2,
  User
} from 'lucide-react'

export default function CreateDepartmentPage() {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [loadingEmployees, setLoadingEmployees] = useState(false)
  const [eligibleManagers, setEligibleManagers] = useState<Employee[]>([])
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    managerId: 'none', // Changed from manager (string) to managerId (Employee ID), using 'none' instead of empty string
    location: '',
    phone: '',
    email: '',
    established: new Date().toISOString().split('T')[0],
    description: '',
    budget: '',
    status: 'Active' as 'Active' | 'Inactive'
  })

  // Fetch eligible managers on component mount
  useEffect(() => {
    fetchEligibleManagers()
  }, [])

  const fetchEligibleManagers = async () => {
    try {
      setLoadingEmployees(true)
      // Optimized: Reduced limit for dropdown (200 is sufficient for selection)
      const response = await apiClient.get('/api/hr/employees', {
        params: { status: 'ACTIVE', limit: 200, page: 1 }
      })
      const result = response.data
      
      if (result) {
        const employees: Employee[] = Array.isArray(result) ? result : (result.employees || result.data || [])
        // Get eligible managers using service
        const managers = DepartmentService.getEligibleManagers(null, employees)
        setEligibleManagers(managers)
      }
    } catch (err) {
      console.error('Error fetching employees:', err)
    } finally {
      setLoadingEmployees(false)
    }
  }

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
    // Clear error when user starts typing
    if (error) setError(null)
  }

  const validateForm = () => {
    if (!formData.name.trim()) {
      setError('Department name is required')
      return false
    }
    if (!formData.code.trim()) {
      setError('Department code is required')
      return false
    }
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setError('Please enter a valid email address')
      return false
    }
    if (formData.phone && !/^[\d\s\-\+\(\)]+$/.test(formData.phone)) {
      setError('Please enter a valid phone number')
      return false
    }
    return true
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)
    setError(null)
    setSuccess(false)

    try {
      // Prepare data for API - using managerId instead of manager name
      const departmentData = {
        name: formData.name.trim(),
        code: formData.code.trim().toUpperCase(),
        managerId: formData.managerId && formData.managerId !== 'none' ? formData.managerId : null, // Send Employee ID, not name
        location: formData.location.trim() || null,
        phone: formData.phone.trim() || null,
        email: formData.email.trim() || null,
        established: formData.established || null,
        description: formData.description.trim() || null,
        budget: formData.budget.trim() || null,
        status: formData.status
      }

      const response = await apiClient.post('/api/hr/departments', departmentData)
      const result = response.data

      if (result) {
        setSuccess(true)
        // Redirect after 1.5 seconds
        setTimeout(() => {
          router.push('/hr/departments')
        }, 1500)
      } else {
        setError(result.error || result.message || 'Failed to create department. Please try again.')
      }
    } catch (err: any) {
      console.error('Error creating department:', err)
      setError(err.message || 'An error occurred while creating the department. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center space-x-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => router.push('/hr/departments')}
            className="flex items-center space-x-2"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back</span>
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Create Department</h1>
            <p className="text-gray-600 dark:text-gray-400">Add a new department to your organization</p>
          </div>
        </div>

        {/* Success Message */}
        {success && (
          <Card className="border-green-200 bg-green-50 dark:bg-green-900/20 dark:border-green-800">
            <CardContent className="pt-6">
              <div className="flex items-center space-x-2 text-green-700 dark:text-green-400">
                <CheckCircle2 className="h-5 w-5" />
                <p className="font-medium">Department created successfully! Redirecting...</p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Error Message */}
        {error && (
          <Card className="border-red-200 bg-red-50 dark:bg-red-900/20 dark:border-red-800">
            <CardContent className="pt-6">
              <div className="flex items-center space-x-2 text-red-700 dark:text-red-400">
                <AlertCircle className="h-5 w-5" />
                <p className="font-medium">{error}</p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Building2 className="h-5 w-5" />
                <span>Department Information</span>
              </CardTitle>
              <CardDescription>
                Fill in the details to create a new department
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Basic Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Basic Information</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">
                      Department Name <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      placeholder="e.g., Human Resources"
                      required
                      className="bg-white dark:bg-gray-800"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="code">
                      Department Code <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="code"
                      value={formData.code}
                      onChange={(e) => handleInputChange('code', e.target.value.toUpperCase())}
                      placeholder="e.g., HR"
                      required
                      maxLength={10}
                      className="bg-white dark:bg-gray-800"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="managerId">
                      Department Manager <span className="text-gray-500 text-xs">(Optional)</span>
                    </Label>
                    <Select
                      value={formData.managerId}
                      onValueChange={(value) => handleInputChange('managerId', value)}
                      disabled={loadingEmployees}
                    >
                      <SelectTrigger className="bg-white dark:bg-gray-800">
                        <SelectValue placeholder={loadingEmployees ? "Loading managers..." : "Select Department Manager"} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="none">None (No Manager)</SelectItem>
                        {eligibleManagers.map((manager) => (
                          <SelectItem key={manager.id} value={manager.id}>
                            <div className="flex items-center space-x-2">
                              <User className="h-4 w-4" />
                              <span>{manager.name} - {manager.designation}</span>
                              {manager.departmentId && (
                                <span className="text-xs text-gray-500">
                                  ({manager.departmentId})
                                </span>
                              )}
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <p className="text-xs text-gray-500">
                      Select an employee with manager/head role to assign as department head
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="status">Status</Label>
                    <Select
                      value={formData.status}
                      onValueChange={(value) => handleInputChange('status', value)}
                    >
                      <SelectTrigger className="bg-white dark:bg-gray-800">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Active">Active</SelectItem>
                        <SelectItem value="Inactive">Inactive</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              {/* Contact Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Contact Information</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="location">Location</Label>
                    <Input
                      id="location"
                      value={formData.location}
                      onChange={(e) => handleInputChange('location', e.target.value)}
                      placeholder="e.g., Floor 2, Building A"
                      className="bg-white dark:bg-gray-800"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      placeholder="e.g., +91 98765 43210"
                      className="bg-white dark:bg-gray-800"
                    />
                  </div>

                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      placeholder="e.g., hr@company.com"
                      className="bg-white dark:bg-gray-800"
                    />
                  </div>
                </div>
              </div>

              {/* Additional Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Additional Information</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="established">Established Date</Label>
                    <Input
                      id="established"
                      type="date"
                      value={formData.established}
                      onChange={(e) => handleInputChange('established', e.target.value)}
                      className="bg-white dark:bg-gray-800"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="budget">Budget</Label>
                    <Input
                      id="budget"
                      value={formData.budget}
                      onChange={(e) => handleInputChange('budget', e.target.value)}
                      placeholder="e.g., ₹15,00,000"
                      className="bg-white dark:bg-gray-800"
                    />
                  </div>

                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) => handleInputChange('description', e.target.value)}
                      placeholder="Enter department description..."
                      rows={4}
                      className="bg-white dark:bg-gray-800"
                    />
                  </div>
                </div>
              </div>

              {/* Form Actions */}
              <div className="flex items-center justify-end space-x-4 pt-4 border-t">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => router.push('/hr/departments')}
                  disabled={isSubmitting}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Creating...
                    </>
                  ) : (
                    <>
                      <Save className="h-4 w-4 mr-2" />
                      Create Department
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </form>
      </div>
    </AppLayout>
  )
}

