'use client'

import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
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
import { fetchHrDepartmentById, fetchHrDepartmentsList, fetchHrEmployeesResponse } from '@/core/api'
import { 

  ArrowLeft,
  Save,
  Building2,
  Loader2,
  AlertCircle,
  CheckCircle2,
  User
} from 'lucide-react'

export default function EditDepartmentPage() {
  const router = useRouter()
  const params = useParams()
  const deptId = (params?.id ?? '') as string
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [loadingEmployees, setLoadingEmployees] = useState(false)
  const [eligibleManagers, setEligibleManagers] = useState<Employee[]>([])
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    managerId: 'none',
    location: '',
    phone: '',
    email: '',
    description: '',
    budget: 0,
    status: 'active' as 'active' | 'inactive'
  })

  // Fetch department data and eligible managers on component mount
  useEffect(() => {
    if (deptId && deptId !== 'undefined') {
      fetchDepartment()
      fetchEligibleManagers()
    } else {
      setError('Invalid department ID')
      setIsLoading(false)
    }
  }, [deptId])

  const fetchDepartment = async () => {
    try {
      setIsLoading(true)
      
      let dept = null
      
      // Try direct API first
      try {
        const response = ({ data: await fetchHrDepartmentById(String(deptId) as any) } as any)
        dept = response.data
      } catch (error: any) {
        // If 404, try fallback method
        if (error.response?.status === 404) {
          console.warn('⚠️ Department detail endpoint not available, fetching from list')
          
          // Fallback: Fetch all departments and find the one we need
          const listResponse = ({ data: await fetchHrDepartmentsList({ limit: 200 } as any) } as any)
          const departments = listResponse.data.data || listResponse.data || []
          dept = departments.find((d: any) => 
            d.id === deptId || d._id === deptId
          )
          
          if (dept) {
            console.log('✅ Found department from list:', dept.name)
          }
        } else {
          // Re-throw if not 404
          throw error
        }
      }
      
      if (dept) {
        setFormData({
          name: dept.name || '',
          code: dept.code || '',
          managerId: dept.head?.id || dept.head || dept.managerId || dept.manager?.id || 'none',
          location: dept.location || '',
          phone: dept.phone || '',
          email: dept.email || '',
          description: dept.description || '',
          budget: dept.budget ? Number(dept.budget) : 0,
          status: dept.status?.toLowerCase() || 'active'
        })
      } else {
        setError('Department not found')
      }
    } catch (err) {
      console.error('Error fetching department:', err)
      setError('Failed to load department data')
    } finally {
      setIsLoading(false)
    }
  }

  const fetchEligibleManagers = async () => {
    try {
      setLoadingEmployees(true)
      // Optimized: Reduced limit for dropdown (200 is sufficient for selection)
      const response = ({ data: await fetchHrEmployeesResponse({ status: 'ACTIVE', limit: 200, page: 1 } as any) } as any)
      const result = response.data
      
      if (result) {
        const employees: Employee[] = Array.isArray(result) ? result : (result.employees || result.data || [])
        // Get eligible managers using service
        const managers = DepartmentService.getEligibleManagers(deptId, employees)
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
      // Prepare data for API - using head field as per documentation
      const departmentData = {
        name: formData.name.trim(),
        code: formData.code.trim().toUpperCase(),
        head: formData.managerId && formData.managerId !== 'none' ? formData.managerId : null,
        location: formData.location.trim() || null,
        phone: formData.phone.trim() || null,
        email: formData.email.trim() || null,
        description: formData.description.trim() || null,
        budget: formData.budget ? Number(formData.budget) : null,
        status: formData.status
      }

      const response = await apiClient.put(`/api/hr/departments/${deptId}`, departmentData)
      const result = response.data

      if (result) {
        setSuccess(true)
        // Redirect after 1.5 seconds
        setTimeout(() => {
          router.push(`/hr/departments/${deptId}`)
        }, 1500)
      } else {
        setError(result.error || result.message || 'Failed to update department. Please try again.')
      }
    } catch (err: any) {
      console.error('Error updating department:', err)
      setError(err.message || 'An error occurred while updating the department. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isLoading) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center min-h-screen">
          <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
        </div>
      </AppLayout>
    )
  }

  if (error && !formData.name) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <p className="text-gray-500 mb-4">{error}</p>
            <Button onClick={() => router.push('/hr/departments')} className="mt-4">
              Back to Departments
            </Button>
          </div>
        </div>
      </AppLayout>
    )
  }

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center space-x-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => router.push(`/hr/departments/${deptId}`)}
            className="flex items-center space-x-2"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back</span>
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Edit Department</h1>
            <p className="text-gray-600 dark:text-gray-400">Update department information</p>
          </div>
        </div>

        {/* Success Message */}
        {success && (
          <Card className="border-green-200 bg-green-50 dark:bg-green-900/20 dark:border-green-800">
            <CardContent className="pt-6">
              <div className="flex items-center space-x-2 text-green-700 dark:text-green-400">
                <CheckCircle2 className="h-5 w-5" />
                <p className="font-medium">Department updated successfully! Redirecting...</p>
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
                Update the details of the department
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
                        <SelectItem value="active">Active</SelectItem>
                        <SelectItem value="inactive">Inactive</SelectItem>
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
                    <Label htmlFor="budget">Budget</Label>
                    <Input
                      id="budget"
                      type="number"
                      value={formData.budget || ''}
                      onChange={(e) => handleInputChange('budget', e.target.value ? Number(e.target.value) : 0)}
                      placeholder="e.g., 1500000"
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
                  onClick={() => router.push(`/hr/departments/${deptId}`)}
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
                      Updating...
                    </>
                  ) : (
                    <>
                      <Save className="h-4 w-4 mr-2" />
                      Update Department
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

