'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Users, Gift, Search, Plus, Eye, CheckCircle, Clock, AlertTriangle, Building, User, DollarSign, Calendar, FileText, Upload, Download, Loader2 } from 'lucide-react'
import { toDeptValue } from '@/lib/dept-utils'
import { fetchBenefitsEnrollment, fetchBenefitsListPage, fetchHrEmployeesResponse } from '@/core/api'


interface Benefit {
  id: string
  name: string
  category: string
  type: string
  cost: number
  status: string
  description?: string
  provider?: string
  coverage?: string
}

interface Employee {
  id: string
  employeeId: string
  fullName: string
  department: string
  designation: string
  status: string
}

export default function EmployeeBenefitsEnrollmentPage() {
  const [enrollmentData, setEnrollmentData] = useState({
    totalEmployees: 0,
    enrolled: 0,
    pending: 0,
    notEligible: 0
  })
  const [availableBenefits, setAvailableBenefits] = useState<Benefit[]>([])
  const [employees, setEmployees] = useState<Employee[]>([])
  const [searchEmployee, setSearchEmployee] = useState('')
  const [selectedEmployee, setSelectedEmployee] = useState('')
  const [selectedBenefits, setSelectedBenefits] = useState<string[]>([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')
  const [errorMessage, setErrorMessage] = useState('')

  // Fetch enrollment data and available benefits
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        
        const { safeFetch } = await import('@/lib/api-utils')
        
        // Fetch enrollment stats and benefits
        const { apiClient } = await import('@etelios/shared/lib/api-client')
        const enrollmentResponse = ({ data: await fetchBenefitsEnrollment() } as any)
        const enrollmentResult = { success: true, data: enrollmentResponse.data } as import('@/lib/api-utils').ApiResponse
        
        if (enrollmentResult.success && enrollmentResult.data) {
          setEnrollmentData(enrollmentResult.data || {
            totalEmployees: 0,
            enrolled: 0,
            pending: 0,
            notEligible: 0
          })
          setAvailableBenefits(enrollmentResult.data?.benefits || [])
        }

        // Fetch available benefits list
        const benefitsResponse = ({ data: await fetchBenefitsListPage({ status: 'Active', limit: 100 } as any) } as any)
        const benefitsResult = { success: true, data: benefitsResponse.data } as import('@/lib/api-utils').ApiResponse
        
        if (benefitsResult.success && benefitsResult.data) {
          setAvailableBenefits(Array.isArray(benefitsResult.data) ? benefitsResult.data : [])
        }
      } catch (error) {
        console.error('Error fetching enrollment data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  // Fetch employees when search term changes
  useEffect(() => {
    const fetchEmployees = async () => {
      if (searchEmployee.length < 2) {
        setEmployees([])
        return
      }

      try {
        const params = new URLSearchParams({
          search: searchEmployee,
          limit: '10',
          status: 'ACTIVE'
        })
        
        const { apiClient } = await import('@etelios/shared/lib/api-client')
        const response = ({ data: await fetchHrEmployeesResponse(Object.fromEntries(params) as any) } as any)
        const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse
        
        if (result.success && result.data) {
          setEmployees(Array.isArray(result.data) ? result.data : [])
        }
      } catch (error) {
        console.error('Error fetching employees:', error)
      }
    }

    const debounceTimer = setTimeout(fetchEmployees, 300)
    return () => clearTimeout(debounceTimer)
  }, [searchEmployee])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const handleSelectBenefit = (benefitId: string) => {
    if (selectedBenefits.includes(benefitId)) {
      setSelectedBenefits(selectedBenefits.filter(id => id !== benefitId))
    } else {
      setSelectedBenefits([...selectedBenefits, benefitId])
    }
  }

  const getEmployeeId = () => {
    if (!selectedEmployee) return ''
    const employee = employees.find(emp => emp.id === selectedEmployee || emp.employeeId === selectedEmployee)
    return employee?.employeeId || employee?.id || selectedEmployee
  }

  const handleEnrollEmployee = async () => {
    if (!selectedEmployee) {
      setErrorMessage('Please select an employee')
      setTimeout(() => setErrorMessage(''), 3000)
      return
    }
    if (selectedBenefits.length === 0) {
      setErrorMessage('Please select at least one benefit')
      setTimeout(() => setErrorMessage(''), 3000)
      return
    }

    try {
      setSubmitting(true)
      setErrorMessage('')
      setSuccessMessage('')

      const { apiClient } = await import('@etelios/shared/lib/api-client')
      const response = await apiClient.post('/api/benefits/enrollment', {
        employeeId: getEmployeeId(),
        benefits: selectedBenefits
      })
      const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse

      if (result.success) {
        setSuccessMessage(`Employee successfully enrolled in ${selectedBenefits.length} benefit(s)`)
        setSelectedEmployee('')
        setSelectedBenefits([])
        setSearchEmployee('')
        
        // Refresh enrollment data
        const enrollmentResponse = ({ data: await fetchBenefitsEnrollment() } as any)
        const enrollmentResult = { success: true, data: enrollmentResponse.data } as import('@/lib/api-utils').ApiResponse
        if (enrollmentResult.success && enrollmentResult.data) {
          setEnrollmentData(enrollmentResult.data || enrollmentData)
        }

        setTimeout(() => setSuccessMessage(''), 5000)
      } else {
        setErrorMessage(
          (response.data as { message?: string } | undefined)?.message || 'Failed to enroll employee'
        )
        setTimeout(() => setErrorMessage(''), 5000)
      }
    } catch (error) {
      console.error('Error enrolling employee:', error)
      setErrorMessage('An error occurred while enrolling the employee')
      setTimeout(() => setErrorMessage(''), 5000)
    } finally {
      setSubmitting(false)
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Active</Badge>
      case 'Inactive':
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">Inactive</Badge>
      case 'Pending':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Pending</Badge>
      default:
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">{status}</Badge>
    }
  }

  const getTypeBadge = (type: string) => {
    switch (type) {
      case 'Mandatory':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">Mandatory</Badge>
      case 'Optional':
        return <Badge className="bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200">Optional</Badge>
      default:
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">{type}</Badge>
    }
  }

  const selectedEmployeeData = employees.find(emp => emp.id === selectedEmployee || emp.employeeId === selectedEmployee)
  const mandatoryBenefits = availableBenefits.filter(b => b.type === 'Mandatory')
  const optionalBenefits = availableBenefits.filter(b => b.type === 'Optional')
  const totalCost = selectedBenefits.reduce((sum, benefitId) => {
    const benefit = availableBenefits.find(b => b.id === benefitId)
    return sum + (benefit?.cost || 0)
  }, 0)

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8 pt-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <div className="flex items-center gap-3">
              <Link href="/benefits">
                <Button variant="ghost" size="sm" className="p-2">
                  <ArrowLeft className="w-4 h-4" />
                </Button>
              </Link>
              <div className="flex items-center space-x-2 sm:space-x-3">
                <Users className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
                <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                  Employee Benefits Enrollment
                </h1>
              </div>
            </div>
          </div>
        </div>

        {/* Enrollment Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Total Employees</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{enrollmentData.totalEmployees}</p>
                </div>
                <Users className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Enrolled</p>
                  <p className="text-2xl font-bold text-green-600">{enrollmentData.enrolled}</p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Pending</p>
                  <p className="text-2xl font-bold text-yellow-600">{enrollmentData.pending}</p>
                </div>
                <Clock className="h-8 w-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Not Eligible</p>
                  <p className="text-2xl font-bold text-red-600">{enrollmentData.notEligible}</p>
                </div>
                <AlertTriangle className="h-8 w-8 text-red-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Messages */}
        {successMessage && (
          <Card className="mb-6 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 text-green-800 dark:text-green-200">
                <CheckCircle className="h-5 w-5" />
                <p>{successMessage}</p>
              </div>
            </CardContent>
          </Card>
        )}

        {errorMessage && (
          <Card className="mb-6 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 text-red-800 dark:text-red-200">
                <AlertTriangle className="h-5 w-5" />
                <p>{errorMessage}</p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Enrollment Form */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Employee Selection */}
          <Card className="lg:col-span-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <User className="h-5 w-5 text-blue-600" />
                Select Employee
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="search-employee" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Search Employee
                  </Label>
                  <div className="relative mt-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      id="search-employee"
                      value={searchEmployee}
                      onChange={(e) => setSearchEmployee(e.target.value)}
                      placeholder="Search by name or ID..."
                      className="pl-10 h-10 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600"
                    />
                  </div>
                </div>

                {selectedEmployeeData && (
                  <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded border border-blue-200 dark:border-blue-800">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <p className="font-semibold text-gray-900 dark:text-white">{selectedEmployeeData.fullName}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{selectedEmployeeData.employeeId}</p>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setSelectedEmployee('')
                          setSearchEmployee('')
                        }}
                      >
                        ×
                      </Button>
                    </div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">
                      <p>{selectedEmployeeData.designation} • {toDeptValue(selectedEmployeeData.department)}</p>
                    </div>
                  </div>
                )}

                {searchEmployee && !selectedEmployeeData && employees.length > 0 && (
                  <div className="max-h-60 overflow-y-auto border border-gray-200 dark:border-gray-700 rounded">
                    {employees.map((employee) => (
                      <div
                        key={employee.id}
                        onClick={() => {
                          setSelectedEmployee(employee.id)
                          setSearchEmployee('')
                        }}
                        className="p-3 hover:bg-gray-50 dark:hover:bg-gray-900 cursor-pointer border-b border-gray-100 dark:border-gray-800 last:border-0"
                      >
                        <p className="font-medium text-gray-900 dark:text-white">{employee.fullName}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{employee.employeeId} • {toDeptValue(employee.department)}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Benefits Selection */}
          <Card className="lg:col-span-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <Gift className="h-5 w-5 text-blue-600" />
                Select Benefits
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                {selectedBenefits.length > 0 && `Selected ${selectedBenefits.length} benefit(s) • Total Cost: ${formatCurrency(totalCost)}`}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
                  <span className="ml-3 text-gray-600 dark:text-gray-300">Loading benefits...</span>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Mandatory Benefits */}
                  {mandatoryBenefits.length > 0 && (
                    <div>
                      <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3 flex items-center gap-2">
                        <AlertTriangle className="h-4 w-4 text-blue-600" />
                        Mandatory Benefits
                      </h3>
                      <div className="space-y-2">
                        {mandatoryBenefits.map((benefit) => (
                          <div
                            key={benefit.id}
                            className={`p-4 rounded border ${
                              selectedBenefits.includes(benefit.id)
                                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                                : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900'
                            }`}
                          >
                            <div className="flex items-start gap-3">
                              <Checkbox
                                checked={selectedBenefits.includes(benefit.id)}
                                onCheckedChange={() => handleSelectBenefit(benefit.id)}
                                className="mt-1"
                              />
                              <div className="flex-1">
                                <div className="flex items-center justify-between mb-1">
                                  <div className="flex items-center gap-2">
                                    <span className="font-semibold text-gray-900 dark:text-white">{benefit.name}</span>
                                    {getTypeBadge(benefit.type)}
                                    {getStatusBadge(benefit.status)}
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <DollarSign className="h-4 w-4 text-gray-400" />
                                    <span className="font-medium text-gray-900 dark:text-white">{formatCurrency(benefit.cost)}</span>
                                  </div>
                                </div>
                                <div className="flex items-center gap-2 mb-2">
                                  <Badge variant="outline" className="border-gray-300 dark:border-gray-600">
                                    {benefit.category}
                                  </Badge>
                                </div>
                                {benefit.description && (
                                  <p className="text-sm text-gray-600 dark:text-gray-400">{benefit.description}</p>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Optional Benefits */}
                  {optionalBenefits.length > 0 && (
                    <div>
                      <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3 flex items-center gap-2">
                        <Gift className="h-4 w-4 text-purple-600" />
                        Optional Benefits
                      </h3>
                      <div className="space-y-2">
                        {optionalBenefits.map((benefit) => (
                          <div
                            key={benefit.id}
                            className={`p-4 rounded border ${
                              selectedBenefits.includes(benefit.id)
                                ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/20'
                                : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900'
                            }`}
                          >
                            <div className="flex items-start gap-3">
                              <Checkbox
                                checked={selectedBenefits.includes(benefit.id)}
                                onCheckedChange={() => handleSelectBenefit(benefit.id)}
                                className="mt-1"
                              />
                              <div className="flex-1">
                                <div className="flex items-center justify-between mb-1">
                                  <div className="flex items-center gap-2">
                                    <span className="font-semibold text-gray-900 dark:text-white">{benefit.name}</span>
                                    {getTypeBadge(benefit.type)}
                                    {getStatusBadge(benefit.status)}
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <DollarSign className="h-4 w-4 text-gray-400" />
                                    <span className="font-medium text-gray-900 dark:text-white">{formatCurrency(benefit.cost)}</span>
                                  </div>
                                </div>
                                <div className="flex items-center gap-2 mb-2">
                                  <Badge variant="outline" className="border-gray-300 dark:border-gray-600">
                                    {benefit.category}
                                  </Badge>
                                </div>
                                {benefit.description && (
                                  <p className="text-sm text-gray-600 dark:text-gray-400">{benefit.description}</p>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {availableBenefits.length === 0 && (
                    <div className="text-center py-12">
                      <Gift className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-600 dark:text-gray-300">No benefits available</p>
                    </div>
                  )}

                  {/* Submit Button */}
                  <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                    <Button
                      onClick={handleEnrollEmployee}
                      disabled={!selectedEmployee || selectedBenefits.length === 0 || submitting}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                      size="lg"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                          Enrolling...
                        </>
                      ) : (
                        <>
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Enroll Employee
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}
