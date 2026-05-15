'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { safeFetch } from '@/lib/api-utils'
import { apiClient } from '@etelios/shared'
import { ArrowLeft, Loader2, Users, Building2 } from 'lucide-react'
import { fetchHrEmployeesResponse } from '@/core/api'


interface Employee {
  id: string
  name: string
  employeeId: string
  department: string
}

export default function CreateDepartmentIncentivePage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [employees, setEmployees] = useState<Employee[]>([])
  const [selectedEmployees, setSelectedEmployees] = useState<string[]>([])
  const [formData, setFormData] = useState({
    department: '',
    incentiveType: '',
    period: '',
    targetValue: '',
    achievedValue: '',
    incentiveRate: '',
    remarks: ''
  })

  const departments = ['Sales', 'Backend', 'Support', 'Operations', 'IT', 'Finance', 'HR']
  
  const incentiveTypes = [
    { value: 'sales', label: 'Sales' },
    { value: 'ticket_size', label: 'Ticket Size' },
    { value: 'order_size', label: 'Order Size' },
    { value: 'cx_conversion', label: 'No. Cx Conversion' },
    { value: 'calling_feedback', label: 'Calling & Feedback' },
    { value: 'task', label: 'Task' }
  ]

  useEffect(() => {
    fetchEmployees()
  }, [formData.department])

  const fetchEmployees = async () => {
    if (!formData.department) return
    
    try {
      const response = ({ data: await fetchHrEmployeesResponse({ department: formData.department } as any) } as any)
      const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse
      if (result.success && result.data) {
        const empData = Array.isArray(result.data) ? result.data : []
        setEmployees(empData)
      }
    } catch (error) {
      console.error('Error fetching employees:', error)
    }
  }

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleEmployeeSelect = (employeeId: string) => {
    setSelectedEmployees(prev => 
      prev.includes(employeeId) 
        ? prev.filter(id => id !== employeeId)
        : [...prev, employeeId]
    )
  }

  const handleSelectAll = () => {
    if (selectedEmployees.length === employees.length) {
      setSelectedEmployees([])
    } else {
      setSelectedEmployees(employees.map(emp => emp.id))
    }
  }

  const calculateIncentive = () => {
    if (!formData.targetValue || !formData.achievedValue || !formData.incentiveRate) return 0
    const achievement = (parseFloat(formData.achievedValue) / parseFloat(formData.targetValue)) * 100
    const baseIncentive = (parseFloat(formData.achievedValue) * parseFloat(formData.incentiveRate)) / 100
    return baseIncentive
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.department || !formData.incentiveType || selectedEmployees.length === 0) {
      alert('Please fill all required fields and select at least one employee')
      return
    }

    try {
      setLoading(true)
      
      const incentiveAmount = calculateIncentive()
      
      const response = await apiClient.post('/api/hr/incentive/claims', {
        type: 'department',
        department: formData.department,
        incentiveType: formData.incentiveType,
        period: formData.period,
        targetValue: parseFloat(formData.targetValue) || 0,
        achievedValue: parseFloat(formData.achievedValue) || 0,
        incentiveRate: parseFloat(formData.incentiveRate) || 0,
        incentiveAmount: incentiveAmount,
        employeeIds: selectedEmployees,
        remarks: formData.remarks
      })
      const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse

      if (result.success) {
        alert('Incentive created successfully!')
        router.push('/incentive')
      } else {
        alert(result.error || 'Failed to create incentive')
      }
    } catch (error) {
      console.error('Error creating incentive:', error)
      alert('An error occurred while creating incentive')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => router.back()}
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Create Department Incentive
            </h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1">
              Create incentives for department employees based on performance metrics
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Department & Type Selection */}
          <Card>
            <CardHeader>
              <CardTitle>Department & Incentive Type</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Department *</label>
                  <select
                    value={formData.department}
                    onChange={(e) => handleInputChange('department', e.target.value)}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                  >
                    <option value="">Select Department</option>
                    {departments.map(dept => (
                      <option key={dept} value={dept}>{dept}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Incentive Type *</label>
                  <select
                    value={formData.incentiveType}
                    onChange={(e) => handleInputChange('incentiveType', e.target.value)}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                  >
                    <option value="">Select Type</option>
                    {incentiveTypes.map(type => (
                      <option key={type.value} value={type.value}>{type.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Period (YYYY-MM) *</label>
                <input
                  type="text"
                  required
                  placeholder="2024-03"
                  value={formData.period}
                  onChange={(e) => handleInputChange('period', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                />
              </div>
            </CardContent>
          </Card>

          {/* Performance Metrics */}
          <Card>
            <CardHeader>
              <CardTitle>Performance Metrics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Target Value *</label>
                  <input
                    type="number"
                    required
                    step="0.01"
                    value={formData.targetValue}
                    onChange={(e) => handleInputChange('targetValue', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                    placeholder="Target"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Achieved Value *</label>
                  <input
                    type="number"
                    required
                    step="0.01"
                    value={formData.achievedValue}
                    onChange={(e) => handleInputChange('achievedValue', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                    placeholder="Achieved"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Incentive Rate (%) *</label>
                  <input
                    type="number"
                    required
                    step="0.01"
                    value={formData.incentiveRate}
                    onChange={(e) => handleInputChange('incentiveRate', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                    placeholder="Rate %"
                  />
                </div>
              </div>

              {formData.targetValue && formData.achievedValue && formData.incentiveRate && (
                <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">Calculated Incentive Amount:</span>
                    <span className="text-2xl font-bold text-blue-600">
                      ₹{calculateIncentive().toLocaleString()}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                    This amount will be distributed among selected employees
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Employee Selection */}
          {formData.department && (
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Select Employees</CardTitle>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handleSelectAll}
                  >
                    {selectedEmployees.length === employees.length ? 'Deselect All' : 'Select All'}
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {employees.length === 0 ? (
                  <p className="text-gray-500 text-center py-4">No employees found in this department</p>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 max-h-96 overflow-y-auto">
                    {employees.map((employee) => (
                      <div
                        key={employee.id}
                        onClick={() => handleEmployeeSelect(employee.id)}
                        className={`p-3 border-2 rounded-lg cursor-pointer transition-colors ${
                          selectedEmployees.includes(employee.id)
                            ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                            : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                        }`}
                      >
                        <div className="flex items-center space-x-2">
                          <input
                            type="checkbox"
                            checked={selectedEmployees.includes(employee.id)}
                            onChange={() => handleEmployeeSelect(employee.id)}
                            className="w-4 h-4 text-blue-600"
                          />
                          <div>
                            <p className="font-medium">{employee.name}</p>
                            <p className="text-sm text-gray-500">{employee.employeeId}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                {selectedEmployees.length > 0 && (
                  <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
                    {selectedEmployees.length} employee(s) selected
                  </p>
                )}
              </CardContent>
            </Card>
          )}

          {/* Remarks */}
          <Card>
            <CardHeader>
              <CardTitle>Additional Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div>
                <label className="block text-sm font-medium mb-2">Remarks</label>
                <textarea
                  value={formData.remarks}
                  onChange={(e) => handleInputChange('remarks', e.target.value)}
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                  placeholder="Add any additional notes or remarks..."
                />
              </div>
            </CardContent>
          </Card>

          {/* Submit */}
          <div className="flex justify-end space-x-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => router.back()}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={loading || selectedEmployees.length === 0}>
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Creating...
                </>
              ) : (
                `Create Incentive for ${selectedEmployees.length} Employee(s)`
              )}
            </Button>
          </div>
        </form>
      </div>
    </AppLayout>
  )
}

