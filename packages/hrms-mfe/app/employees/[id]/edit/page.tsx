'use client'

import { useState, useEffect, use } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { ArrowLeft, Save, X } from 'lucide-react'
import { apiUtils } from '@etelios/shared'

export default function EmployeeEditPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params)
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [employee, setEmployee] = useState({
    name: '',
    employeeId: '',
    email: '',
    phone: '',
    department: '',
    position: '',
    store: '',
    status: '',
    joinDate: '',
    address: '',
    manager: '',
    salary: '',
    emergencyContact: {
      name: '',
      relationship: '',
      phone: ''
    }
  })

  useEffect(() => {
    // Fetch employee data from API
    const fetchEmployee = async () => {
      try {
        setLoading(true)
        setError(null)
        
        const response = await apiUtils.get(`/api/hr/employees/${resolvedParams.id}`)
        const result = response.data
        
        if (result) {
          // Transform API data to match form expectations
          const apiEmployee = result
          const transformedEmployee = {
            name: apiEmployee.fullName || `${apiEmployee.firstName || ''} ${apiEmployee.lastName || ''}`.trim() || '',
            employeeId: apiEmployee.employeeId || '',
            email: apiEmployee.email || '',
            phone: apiEmployee.phone || '',
            department: apiEmployee.department || '',
            position: apiEmployee.designation || apiEmployee.position || '',
            store: apiEmployee.workLocation?.storeName || apiEmployee.store || '',
            status: apiEmployee.status === 'active' ? 'Active' : 
                    apiEmployee.status === 'inactive' ? 'Inactive' :
                    apiEmployee.status === 'on-leave' ? 'On Leave' :
                    apiEmployee.status === 'terminated' ? 'Terminated' :
                    // Fallback for old uppercase format
                    apiEmployee.status === 'ACTIVE' ? 'Active' : 
                    apiEmployee.status === 'INACTIVE' ? 'Inactive' :
                    apiEmployee.status === 'ON_LEAVE' ? 'On Leave' :
                    apiEmployee.status === 'TERMINATED' ? 'Terminated' : apiEmployee.status || 'Active',
            joinDate: apiEmployee.doj || apiEmployee.joinDate || '',
            address: apiEmployee.currentAddress?.lines || 
                    (apiEmployee.currentAddress ? 
                      `${apiEmployee.currentAddress.city || ''}, ${apiEmployee.currentAddress.state || ''} ${apiEmployee.currentAddress.pincode || ''}`.trim() 
                      : '') || '',
            manager: apiEmployee.reportingManager || '',
            salary: apiEmployee.salary || '',
            emergencyContact: apiEmployee.emergencyContact || {
              name: '',
              relationship: '',
              phone: ''
            }
          }
          setEmployee(transformedEmployee)
        } else {
          setError(result.error || 'Failed to fetch employee details')
        }
      } catch (err) {
        console.error('Error fetching employee:', err)
        setError('Failed to fetch employee details')
      } finally {
        setLoading(false)
      }
    }

    if (resolvedParams.id) {
      fetchEmployee()
    }
  }, [resolvedParams.id])

  const handleInputChange = (field: string, value: string) => {
    if (field.includes('.')) {
      const [parent, child] = field.split('.')
      setEmployee(prev => ({
        ...prev,
        [parent]: {
          ...(prev[parent as keyof typeof prev] as object || {}),
          [child]: value
        }
      }))
    } else {
      setEmployee(prev => ({
        ...prev,
        [field]: value
      }))
    }
  }

  const handleSave = async () => {
    try {
      setSaving(true)
      setError(null)
      
      // Prepare data for API (transform back to API format)
      const updateData = {
        fullName: employee.name,
        email: employee.email,
        phone: employee.phone,
        department: employee.department,
        designation: employee.position,
        status: employee.status === 'Active' ? 'active' :
                employee.status === 'Inactive' ? 'inactive' :
                employee.status === 'On Leave' ? 'on-leave' :
                employee.status === 'Terminated' ? 'terminated' : 
                // Normalize any status to lowercase
                (typeof employee.status === 'string' ? employee.status.toLowerCase().replace(/_/g, '-') : 'active'),
        doj: employee.joinDate,
        reportingManager: employee.manager,
        salary: employee.salary,
        emergencyContact: employee.emergencyContact,
        workLocation: {
          storeName: employee.store
        },
        currentAddress: {
          lines: employee.address
        }
      }
      
      const response = await apiUtils.put(`/api/hr/employees/${resolvedParams.id}`, updateData)
      const result = response.data
      
      if (result) {
        router.push(`/employees/${resolvedParams.id}`)
      } else {
        setError('Failed to update employee')
        setSaving(false)
      }
    } catch (err: any) {
      console.error('Error updating employee:', err)
      setError(err.response?.data?.error || err.response?.data?.message || err.message || 'Failed to update employee')
      setSaving(false)
    }
  }

  const handleCancel = () => {
    router.push(`/employees/${resolvedParams.id}`)
  }

  if (loading) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 dark:text-gray-400">Loading employee data...</p>
          </div>
        </div>
      </AppLayout>
    )
  }

  if (error && !employee.name) {
    return (
      <AppLayout>
        <div className="text-center py-8 sm:py-12 px-4">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-4">Error Loading Employee</h2>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-6">{error}</p>
          <Button onClick={handleCancel} variant="outline" className="w-full sm:w-auto">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Go Back
          </Button>
        </div>
      </AppLayout>
    )
  }

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Button onClick={handleCancel} variant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Back to Employee</span>
              <span className="sm:hidden">Back</span>
            </Button>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">✏️ Edit Employee</span>
                <span className="sm:hidden">✏️ Edit</span>
              </h1>
            </div>
            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2 w-full sm:w-auto">
              <Button onClick={handleCancel} variant="outline" className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
                <X className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">Cancel</span>
                <span className="sm:hidden">Cancel</span>
              </Button>
              <Button onClick={handleSave} disabled={saving} className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
                <Save className="w-4 h-4 mr-2" />
                {saving ? 'Saving...' : 'Save Changes'}
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Update employee information and details
          </p>
          {error && (
            <div className="mt-4 p-3 bg-red-100 dark:bg-red-900/30 border border-red-300 dark:border-red-700 rounded-lg">
              <p className="text-sm text-red-800 dark:text-red-200">{error}</p>
            </div>
          )}
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Basic Information */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📝 Basic Information
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Update employee's basic details
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                <div>
                  <Label htmlFor="name" className="text-sm font-medium text-gray-700 dark:text-gray-300">Full Name</Label>
                  <Input
                    id="name"
                    value={employee.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                  />
                </div>
                <div>
                  <Label htmlFor="employeeId" className="text-sm font-medium text-gray-700 dark:text-gray-300">Employee ID</Label>
                  <Input
                    id="employeeId"
                    value={employee.employeeId}
                    onChange={(e) => handleInputChange('employeeId', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                  />
                </div>
                <div>
                  <Label htmlFor="email" className="text-sm font-medium text-gray-700 dark:text-gray-300">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={employee.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                  />
                </div>
                <div>
                  <Label htmlFor="phone" className="text-sm font-medium text-gray-700 dark:text-gray-300">Phone</Label>
                  <Input
                    id="phone"
                    value={employee.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                  />
                </div>
                <div>
                  <Label htmlFor="department" className="text-sm font-medium text-gray-700 dark:text-gray-300">Department</Label>
                  <Select value={employee.department} onValueChange={(value) => handleInputChange('department', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Sales">Sales</SelectItem>
                      <SelectItem value="HR">HR</SelectItem>
                      <SelectItem value="Finance">Finance</SelectItem>
                      <SelectItem value="IT">IT</SelectItem>
                      <SelectItem value="Marketing">Marketing</SelectItem>
                      <SelectItem value="Operations">Operations</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="position" className="text-sm font-medium text-gray-700 dark:text-gray-300">Position</Label>
                  <Input
                    id="position"
                    value={employee.position}
                    onChange={(e) => handleInputChange('position', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                  />
                </div>
                <div>
                  <Label htmlFor="store" className="text-sm font-medium text-gray-700 dark:text-gray-300">Store</Label>
                  <Select value={employee.store} onValueChange={(value) => handleInputChange('store', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Store A - Mumbai">Store A - Mumbai</SelectItem>
                      <SelectItem value="Store B - Delhi">Store B - Delhi</SelectItem>
                      <SelectItem value="Store C - Bangalore">Store C - Bangalore</SelectItem>
                      <SelectItem value="Store D - Chennai">Store D - Chennai</SelectItem>
                      <SelectItem value="Store E - Kolkata">Store E - Kolkata</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="status" className="text-sm font-medium text-gray-700 dark:text-gray-300">Status</Label>
                  <Select value={employee.status} onValueChange={(value) => handleInputChange('status', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Active">Active</SelectItem>
                      <SelectItem value="Inactive">Inactive</SelectItem>
                      <SelectItem value="On Leave">On Leave</SelectItem>
                      <SelectItem value="Terminated">Terminated</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="joinDate" className="text-sm font-medium text-gray-700 dark:text-gray-300">Join Date</Label>
                  <Input
                    id="joinDate"
                    type="date"
                    value={employee.joinDate}
                    onChange={(e) => handleInputChange('joinDate', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                  />
                </div>
                <div>
                  <Label htmlFor="salary" className="text-sm font-medium text-gray-700 dark:text-gray-300">Salary</Label>
                  <Input
                    id="salary"
                    value={employee.salary}
                    onChange={(e) => handleInputChange('salary', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                  />
                </div>
                <div>
                  <Label htmlFor="manager" className="text-sm font-medium text-gray-700 dark:text-gray-300">Manager</Label>
                  <Input
                    id="manager"
                    value={employee.manager}
                    onChange={(e) => handleInputChange('manager', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                  />
                </div>
              </div>
              <div className="col-span-1 sm:col-span-2 lg:col-span-3">
                <Label htmlFor="address" className="text-sm font-medium text-gray-700 dark:text-gray-300">Address</Label>
                <Textarea
                  id="address"
                  value={employee.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                  className="mt-1 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>

          {/* Emergency Contact */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🚨 Emergency Contact
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Update emergency contact information
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                <div>
                  <Label htmlFor="emergencyName" className="text-sm font-medium text-gray-700 dark:text-gray-300">Contact Name</Label>
                  <Input
                    id="emergencyName"
                    value={employee.emergencyContact.name}
                    onChange={(e) => handleInputChange('emergencyContact.name', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                  />
                </div>
                <div>
                  <Label htmlFor="emergencyRelationship" className="text-sm font-medium text-gray-700 dark:text-gray-300">Relationship</Label>
                  <Select value={employee.emergencyContact.relationship} onValueChange={(value) => handleInputChange('emergencyContact.relationship', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Spouse">Spouse</SelectItem>
                      <SelectItem value="Parent">Parent</SelectItem>
                      <SelectItem value="Sibling">Sibling</SelectItem>
                      <SelectItem value="Friend">Friend</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="emergencyPhone" className="text-sm font-medium text-gray-700 dark:text-gray-300">Phone</Label>
                  <Input
                    id="emergencyPhone"
                    value={employee.emergencyContact.phone}
                    onChange={(e) => handleInputChange('emergencyContact.phone', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-center sm:justify-end space-y-2 sm:space-y-0 sm:space-x-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg rounded-lg p-4 sm:p-6">
            <Button onClick={handleCancel} variant="outline" className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
            <Button onClick={handleSave} disabled={saving} className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
              <Save className="w-4 h-4 mr-2" />
              {saving ? 'Saving...' : 'Save Changes'}
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}