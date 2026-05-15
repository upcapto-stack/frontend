'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { safeFetch } from '@/lib/api-utils'
import { apiClient } from '@etelios/shared'
import { ArrowLeft, Loader2, Target, Calendar, Users, TrendingUp, DollarSign, Package, CheckCircle, Award } from 'lucide-react'
import { fetchHrEmployeesResponse } from '@/core/api'


interface Employee {
  id: string
  name: string
  employeeId: string
  department: string
  role: string
}

interface IncentiveTarget {
  id: string
  label: string
  value: string
  unit: string
  achieved: string
}

export default function CreatePerformanceIncentivePage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [employees, setEmployees] = useState<Employee[]>([])
  const [selectedEmployees, setSelectedEmployees] = useState<string[]>([])
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    department: '',
    incentiveType: '',
    incentiveName: '',
    description: '',
    calculationMethod: 'fixed', // fixed, percentage, tiered
    baseAmount: '',
    incentiveRate: '',
    targets: [] as IncentiveTarget[],
    remarks: '',
    integratePayroll: true,
    integratePerformance: true
  })

  const departments = ['Sales', 'Backend', 'IT', 'Support', 'Operations', 'Finance', 'HR', 'Warehouse', 'Store']
  
  const incentiveTypes = [
    { 
      value: 'product_sales', 
      label: 'Product Sales', 
      icon: Package,
      description: 'Incentive based on specific product sales',
      hasTargets: true
    },
    { 
      value: 'overall_sales', 
      label: 'Overall Sales', 
      icon: DollarSign,
      description: 'Incentive based on total sales amount',
      hasTargets: true
    },
    { 
      value: 'tasks_completed', 
      label: 'Tasks Completed', 
      icon: CheckCircle,
      description: 'Incentive for completing tasks',
      hasTargets: true
    },
    { 
      value: 'quality_score', 
      label: 'Quality Score', 
      icon: Award,
      description: 'Incentive based on quality metrics',
      hasTargets: true
    },
    { 
      value: 'productivity', 
      label: 'Productivity', 
      icon: TrendingUp,
      description: 'Incentive based on productivity metrics',
      hasTargets: true
    },
    { 
      value: 'attendance', 
      label: 'Attendance', 
      icon: Calendar,
      description: 'Incentive for good attendance',
      hasTargets: false
    },
    { 
      value: 'customer_satisfaction', 
      label: 'Customer Satisfaction', 
      icon: Users,
      description: 'Incentive based on customer feedback',
      hasTargets: true
    },
    { 
      value: 'project_delivery', 
      label: 'Project Delivery', 
      icon: Target,
      description: 'Incentive for timely project delivery',
      hasTargets: true
    },
    { 
      value: 'custom', 
      label: 'Custom Incentive', 
      icon: Award,
      description: 'Create custom incentive with your own criteria',
      hasTargets: true
    }
  ]

  const calculationMethods = [
    { value: 'fixed', label: 'Fixed Amount', description: 'Fixed incentive amount per target achieved' },
    { value: 'percentage', label: 'Percentage Based', description: 'Percentage of base amount based on achievement' },
    { value: 'tiered', label: 'Tiered Structure', description: 'Different amounts for different achievement levels' }
  ]

  useEffect(() => {
    if (formData.department) {
      fetchEmployees()
    }
  }, [formData.department])

  const fetchEmployees = async () => {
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
    
    // Initialize targets when incentive type changes
    if (field === 'incentiveType') {
      const selectedType = incentiveTypes.find(t => t.value === value)
      if (selectedType?.hasTargets) {
        setFormData(prev => ({
          ...prev,
          targets: [
            { id: '1', label: 'Target 1', value: '', unit: getUnitForType(value), achieved: '' }
          ]
        }))
      } else {
        setFormData(prev => ({ ...prev, targets: [] }))
      }
    }
  }

  const getUnitForType = (type: string) => {
    const unitMap: Record<string, string> = {
      product_sales: 'units',
      overall_sales: '₹',
      tasks_completed: 'tasks',
      quality_score: 'score',
      productivity: 'units',
      customer_satisfaction: 'rating',
      project_delivery: 'projects',
      custom: 'units'
    }
    return unitMap[type] || 'units'
  }

  const addTarget = () => {
    const newTarget: IncentiveTarget = {
      id: Date.now().toString(),
      label: `Target ${formData.targets.length + 1}`,
      value: '',
      unit: getUnitForType(formData.incentiveType),
      achieved: ''
    }
    setFormData(prev => ({
      ...prev,
      targets: [...prev.targets, newTarget]
    }))
  }

  const removeTarget = (id: string) => {
    setFormData(prev => ({
      ...prev,
      targets: prev.targets.filter(t => t.id !== id)
    }))
  }

  const updateTarget = (id: string, field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      targets: prev.targets.map(t => 
        t.id === id ? { ...t, [field]: value } : t
      )
    }))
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
    if (formData.calculationMethod === 'fixed') {
      if (!formData.baseAmount) return 0
      const totalTargets = formData.targets.reduce((sum, t) => {
        if (t.value && t.achieved) {
          const target = parseFloat(t.value)
          const achieved = parseFloat(t.achieved)
          if (achieved >= target) {
            return sum + 1
          }
        }
        return sum
      }, 0)
      return totalTargets * parseFloat(formData.baseAmount)
    } else if (formData.calculationMethod === 'percentage') {
      if (!formData.baseAmount || !formData.incentiveRate) return 0
      const totalAchievement = formData.targets.reduce((sum, t) => {
        if (t.value && t.achieved) {
          const target = parseFloat(t.value)
          const achieved = parseFloat(t.achieved)
          return sum + (achieved / target) * 100
        }
        return sum
      }, 0)
      const avgAchievement = formData.targets.length > 0 ? totalAchievement / formData.targets.length : 0
      return (parseFloat(formData.baseAmount) * parseFloat(formData.incentiveRate) * avgAchievement) / 10000
    } else {
      // Tiered
      if (!formData.baseAmount) return 0
      let totalIncentive = 0
      formData.targets.forEach(t => {
        if (t.value && t.achieved) {
          const target = parseFloat(t.value)
          const achieved = parseFloat(t.achieved)
          const percentage = (achieved / target) * 100
          if (percentage >= 100) {
            totalIncentive += parseFloat(formData.baseAmount) * 1.0
          } else if (percentage >= 80) {
            totalIncentive += parseFloat(formData.baseAmount) * 0.8
          } else if (percentage >= 60) {
            totalIncentive += parseFloat(formData.baseAmount) * 0.6
          }
        }
      })
      return totalIncentive
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.department || !formData.incentiveType || selectedEmployees.length === 0) {
      alert('Please fill all required fields and select at least one employee')
      return
    }

    if (formData.targets.length === 0 && incentiveTypes.find(t => t.value === formData.incentiveType)?.hasTargets) {
      alert('Please add at least one target')
      return
    }

    try {
      setLoading(true)
      
      const incentiveAmount = calculateIncentive()
      
      // Create incentives for each selected employee
      const promises = selectedEmployees.map(employeeId =>
        apiClient.post('/api/hr/incentive/claims', {
          type: 'performance',
          employeeId: employeeId,
          department: formData.department,
          incentiveType: formData.incentiveType,
          incentiveName: formData.incentiveName || incentiveTypes.find(t => t.value === formData.incentiveType)?.label,
          description: formData.description,
          date: formData.date,
          calculationMethod: formData.calculationMethod,
          baseAmount: parseFloat(formData.baseAmount) || 0,
          incentiveRate: parseFloat(formData.incentiveRate) || 0,
          targets: formData.targets.map(t => ({
            label: t.label,
            target: parseFloat(t.value) || 0,
            achieved: parseFloat(t.achieved) || 0,
            unit: t.unit
          })),
          incentiveAmount: incentiveAmount,
          integratePayroll: formData.integratePayroll,
          integratePerformance: formData.integratePerformance,
          remarks: formData.remarks
        })
      )

      const results = await Promise.all(promises)
      const successCount = results.filter((r) => {
        const body = r.data as { success?: boolean }
        return Boolean(body?.success)
      }).length

      if (successCount > 0) {
        alert(`Successfully created ${successCount} incentive(s)!`)
        router.push('/incentive')
      } else {
        alert('Failed to create incentives')
      }
    } catch (error) {
      console.error('Error creating incentives:', error)
      alert('An error occurred while creating incentives')
    } finally {
      setLoading(false)
    }
  }

  const selectedIncentiveType = incentiveTypes.find(t => t.value === formData.incentiveType)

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
              Create Performance Incentive (Daily)
            </h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1">
              Create flexible daily performance-based incentives with customizable targets
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information */}
          <Card>
            <CardHeader>
              <CardTitle>Basic Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Date *</label>
                  <input
                    type="date"
                    required
                    value={formData.date}
                    onChange={(e) => handleInputChange('date', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                  />
                </div>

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
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Incentive Type *</label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {incentiveTypes.map(type => {
                    const Icon = type.icon
                    return (
                      <div
                        key={type.value}
                        onClick={() => handleInputChange('incentiveType', type.value)}
                        className={`p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                          formData.incentiveType === type.value
                            ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                            : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <Icon className="h-5 w-5 text-blue-600" />
                          <div>
                            <p className="font-medium">{type.label}</p>
                            <p className="text-xs text-gray-500">{type.description}</p>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              {formData.incentiveType && (
                <>
                  <div>
                    <label className="block text-sm font-medium mb-2">Incentive Name</label>
                    <input
                      type="text"
                      value={formData.incentiveName}
                      onChange={(e) => handleInputChange('incentiveName', e.target.value)}
                      placeholder={selectedIncentiveType?.label || 'Enter incentive name'}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Description</label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => handleInputChange('description', e.target.value)}
                      rows={3}
                      placeholder="Describe the incentive criteria and objectives..."
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                    />
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          {/* Calculation Method */}
          {formData.incentiveType && (
            <Card>
              <CardHeader>
                <CardTitle>Calculation Method</CardTitle>
                <CardDescription>Choose how the incentive amount will be calculated</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {calculationMethods.map(method => (
                    <div
                      key={method.value}
                      onClick={() => handleInputChange('calculationMethod', method.value)}
                      className={`p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                        formData.calculationMethod === method.value
                          ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                          : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                      }`}
                    >
                      <p className="font-medium mb-1">{method.label}</p>
                      <p className="text-sm text-gray-500">{method.description}</p>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Base Amount (₹) {formData.calculationMethod !== 'percentage' ? '*' : ''}
                    </label>
                    <input
                      type="number"
                      required={formData.calculationMethod !== 'percentage'}
                      step="0.01"
                      value={formData.baseAmount}
                      onChange={(e) => handleInputChange('baseAmount', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                      placeholder="Enter base amount"
                    />
                  </div>

                  {formData.calculationMethod === 'percentage' && (
                    <div>
                      <label className="block text-sm font-medium mb-2">Incentive Rate (%) *</label>
                      <input
                        type="number"
                        required
                        step="0.01"
                        value={formData.incentiveRate}
                        onChange={(e) => handleInputChange('incentiveRate', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                        placeholder="Enter percentage"
                      />
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Targets */}
          {formData.incentiveType && selectedIncentiveType?.hasTargets && (
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Incentive Targets</CardTitle>
                    <CardDescription>Set targets and track achievements</CardDescription>
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={addTarget}
                  >
                    Add Target
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {formData.targets.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    <Target className="h-12 w-12 mx-auto mb-2 text-gray-400" />
                    <p>No targets added. Click "Add Target" to create one.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {formData.targets.map((target, index) => (
                      <div key={target.id} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center space-x-2">
                            <span className="font-medium">Target {index + 1}</span>
                            {target.unit && (
                              <span className="text-sm text-gray-500">({target.unit})</span>
                            )}
                          </div>
                          {formData.targets.length > 1 && (
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              onClick={() => removeTarget(target.id)}
                            >
                              Remove
                            </Button>
                          )}
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                          <div>
                            <label className="block text-sm font-medium mb-2">Label</label>
                            <input
                              type="text"
                              value={target.label}
                              onChange={(e) => updateTarget(target.id, 'label', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                              placeholder="e.g., Product A Sales"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium mb-2">Target Value *</label>
                            <input
                              type="number"
                              required
                              step="0.01"
                              value={target.value}
                              onChange={(e) => updateTarget(target.id, 'value', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                              placeholder="Target"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium mb-2">Achieved Value *</label>
                            <input
                              type="number"
                              required
                              step="0.01"
                              value={target.achieved}
                              onChange={(e) => updateTarget(target.id, 'achieved', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                              placeholder="Achieved"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium mb-2">Unit</label>
                            <input
                              type="text"
                              value={target.unit}
                              onChange={(e) => updateTarget(target.id, 'unit', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                              placeholder="Unit"
                            />
                          </div>
                        </div>
                        {target.value && target.achieved && (
                          <div className="mt-3 p-2 bg-blue-50 dark:bg-blue-900/20 rounded">
                            <div className="flex items-center justify-between text-sm">
                              <span>Achievement:</span>
                              <span className="font-semibold">
                                {((parseFloat(target.achieved) / parseFloat(target.value)) * 100).toFixed(1)}%
                              </span>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {formData.targets.length > 0 && formData.baseAmount && (
                  <div className="mt-6 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">Calculated Incentive Amount:</span>
                      <span className="text-2xl font-bold text-green-600">
                        ₹{calculateIncentive().toLocaleString()}
                      </span>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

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
                            <p className="text-sm text-gray-500">{employee.employeeId} • {employee.role}</p>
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

          {/* Integration Options */}
          <Card>
            <CardHeader>
              <CardTitle>Integration Options</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="integratePayroll"
                  checked={formData.integratePayroll}
                  onChange={(e) => handleInputChange('integratePayroll', e.target.checked)}
                  className="w-4 h-4 text-blue-600"
                />
                <label htmlFor="integratePayroll" className="text-sm font-medium">
                  Integrate with Payroll (will appear in salary)
                </label>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="integratePerformance"
                  checked={formData.integratePerformance}
                  onChange={(e) => handleInputChange('integratePerformance', e.target.checked)}
                  className="w-4 h-4 text-blue-600"
                />
                <label htmlFor="integratePerformance" className="text-sm font-medium">
                  Integrate with Performance Module
                </label>
              </div>
            </CardContent>
          </Card>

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
                `Create Daily Incentive for ${selectedEmployees.length} Employee(s)`
              )}
            </Button>
          </div>
        </form>
      </div>
    </AppLayout>
  )
}
