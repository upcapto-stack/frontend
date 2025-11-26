'use client'

export const dynamic = 'force-dynamic'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Label } from '@/components/ui/label'
import { 
  ArrowLeft, 
  FileText, 
  Send, 
  Download, 
  Printer, 
  Eye,
  Settings,
  CheckCircle,
  XCircle,
  Clock,
  AlertTriangle,
  Pause,
  X,
  Search,
  XCircle as RemoveIcon,
  Calendar
} from 'lucide-react'
import { handleBackToShell } from '@/lib/back-navigation'
import { safeFetch } from '@/lib/api-utils'

// Helper function to get current employee ID
function getCurrentEmployeeId(): string | null {
  if (typeof window === 'undefined') return null
  try {
    const userData = localStorage.getItem('user') || sessionStorage.getItem('user')
    if (userData) {
      const user = JSON.parse(userData)
      return user.employeeId || user.id || user.userId || null
    }
  } catch (e) {
    console.warn('Error getting employee ID:', e)
  }
  return null
}

// Helper function to get user role
function getUserRole(): string | null {
  if (typeof window === 'undefined') return null
  try {
    const userData = localStorage.getItem('user') || sessionStorage.getItem('user')
    if (userData) {
      const user = JSON.parse(userData)
      return user.role || null
    }
  } catch (e) {
    console.warn('Error getting user role:', e)
  }
  return null
}

interface GeneratedPayslip {
  id: string
  employee: string
  period: string
  status: 'ready' | 'failed'
  size: string
  generated: string
}

interface Employee {
  id: string
  employeeId: string
  name: string
  department: string
}

function PayslipGenerationContent() {
  const searchParams = useSearchParams()
  const viewParam = searchParams?.get('view')
  const [userRole, setUserRole] = useState<string | null>(null)
  const [employeeId, setEmployeeId] = useState<string | null>(null)
  const [payslips, setPayslips] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [payrollPeriod, setPayrollPeriod] = useState('January 2024')
  const [generationType, setGenerationType] = useState('all')
  const [selectedDepartment, setSelectedDepartment] = useState('')
  const [selectedStore, setSelectedStore] = useState('')
  const [selectedEmployees, setSelectedEmployees] = useState<string[]>([])
  const [employeeSearchTerm, setEmployeeSearchTerm] = useState('')
  const [showEmployeeDropdown, setShowEmployeeDropdown] = useState(false)
  const [template, setTemplate] = useState('Standard Payslip Template')
  const [format, setFormat] = useState('pdf')

  // Force employee view if view=employee query parameter is present
  const isEmployee = viewParam === 'employee' || userRole?.toLowerCase() === 'employee'

  useEffect(() => {
    const role = getUserRole()
    const empId = getCurrentEmployeeId()
    setUserRole(role)
    setEmployeeId(empId)
    
    if (isEmployee && empId) {
      fetchEmployeePayslips(empId)
    }
  }, [isEmployee, employeeId])

  const fetchEmployeePayslips = async (empId: string) => {
    setLoading(true)
    try {
      const result = await safeFetch(`/api/payroll/payslips?employeeId=${empId}`)
      if (result.success) {
        setPayslips(result.data || [])
      }
    } catch (error) {
      console.error('Error fetching payslips:', error)
    } finally {
      setLoading(false)
    }
  }
  
  // Sample employee data
  const employees: Employee[] = [
    { id: '1', employeeId: 'EMP001', name: 'Rajesh Kumar', department: 'Sales' },
    { id: '2', employeeId: 'EMP002', name: 'Priya Sharma', department: 'Medical' },
    { id: '3', employeeId: 'EMP003', name: 'Vikram Singh', department: 'Technical' },
    { id: '4', employeeId: 'EMP004', name: 'Anjali Patel', department: 'Sales' },
    { id: '5', employeeId: 'EMP005', name: 'Meera Reddy', department: 'HR' },
    { id: '6', employeeId: 'EMP006', name: 'Amit Kumar', department: 'IT' },
    { id: '7', employeeId: 'EMP007', name: 'Sneha Desai', department: 'Finance' },
    { id: '8', employeeId: 'EMP008', name: 'Rohit Sharma', department: 'Sales' },
    { id: '9', employeeId: 'EMP009', name: 'Kavita Joshi', department: 'Medical' },
    { id: '10', employeeId: 'EMP010', name: 'Neha Gupta', department: 'Technical' },
  ]
  const [options, setOptions] = useState({
    includeLogo: true,
    includeSignature: true,
    includeQRCode: true,
    includePerformanceSummary: true,
    includeTaxStatement: false,
    watermark: false
  })
  const [isGenerating, setIsGenerating] = useState(false)
  const [progress, setProgress] = useState(85)
  const [generated, setGenerated] = useState(128)
  const [failed, setFailed] = useState(2)
  const [total, setTotal] = useState(150)
  const [currentProcessing, setCurrentProcessing] = useState('Rajesh Kumar (SALES-001)')
  const [selectedRecords, setSelectedRecords] = useState<string[]>([])
  const [selectAll, setSelectAll] = useState(false)

  const [generatedPayslips, setGeneratedPayslips] = useState<GeneratedPayslip[]>([
    { id: '1', employee: 'Rajesh K.', period: 'Jan 2024', status: 'ready', size: '245 KB', generated: '10:30 AM' },
    { id: '2', employee: 'Priya S.', period: 'Jan 2024', status: 'ready', size: '238 KB', generated: '10:31 AM' },
    { id: '3', employee: 'Vikram S.', period: 'Jan 2024', status: 'ready', size: '241 KB', generated: '10:32 AM' },
    { id: '4', employee: 'Anjali P.', period: 'Jan 2024', status: 'failed', size: '-', generated: '-' },
  ])

  const [generationLog, setGenerationLog] = useState([
    { status: 'success', message: 'Priya Sharma - Payslip generated successfully' },
    { status: 'success', message: 'Vikram Singh - Payslip generated successfully' },
    { status: 'error', message: 'Anjali Patel - Failed (Error: Missing attendance data)' },
    { status: 'success', message: 'Meera Reddy - Payslip generated successfully' },
  ])

  const handleSelectRecord = (recordId: string) => {
    if (selectedRecords.includes(recordId)) {
      setSelectedRecords(selectedRecords.filter(id => id !== recordId))
    } else {
      setSelectedRecords([...selectedRecords, recordId])
    }
    setSelectAll(false)
  }

  const handleSelectAll = () => {
    if (selectAll) {
      setSelectedRecords([])
      setSelectAll(false)
    } else {
      setSelectedRecords(generatedPayslips.filter(p => p.status === 'ready').map(p => p.id))
      setSelectAll(true)
    }
  }

  const handleGenerate = () => {
    setIsGenerating(true)
    setProgress(0)
    setGenerated(0)
    setFailed(0)
    // Simulate generation
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsGenerating(false)
          return 100
        }
        return prev + 5
      })
      setGenerated(prev => prev + 1)
    }, 500)
  }

  const handlePause = () => {
    setIsGenerating(false)
  }

  const handleCancel = () => {
    setIsGenerating(false)
    setProgress(0)
    setGenerated(0)
  }

  // Filter employees based on search term
  const filteredEmployees = employees.filter(employee => {
    if (!employeeSearchTerm) return true
    const searchLower = employeeSearchTerm.toLowerCase()
    return (
      employee.name.toLowerCase().includes(searchLower) ||
      employee.employeeId.toLowerCase().includes(searchLower) ||
      employee.department.toLowerCase().includes(searchLower)
    )
  })

  // Filter out already selected employees from dropdown
  const availableEmployees = filteredEmployees.filter(
    emp => !selectedEmployees.includes(emp.id)
  )

  const handleAddEmployee = (employeeId: string) => {
    if (!selectedEmployees.includes(employeeId)) {
      setSelectedEmployees([...selectedEmployees, employeeId])
      setEmployeeSearchTerm('')
      setShowEmployeeDropdown(false)
    }
  }

  const handleRemoveEmployee = (employeeId: string) => {
    setSelectedEmployees(selectedEmployees.filter(id => id !== employeeId))
  }

  // Employee View
  if (isEmployee) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="w-full max-w-7xl mx-auto px-3 sm:px-4 md:px-6">
          {/* Header */}
          <div className="mb-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => handleBackToShell('hrms_referrer')}
                  className="flex items-center space-x-2"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back to Dashboard</span>
                </Button>
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                    My Payslips
                  </h1>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    View and download your payslips
                  </p>
                </div>
              </div>
            </div>
          </div>

          {loading ? (
            <div className="flex justify-center items-center py-12">
              <div className="text-gray-600 dark:text-gray-400">Loading payslips...</div>
            </div>
          ) : payslips.length === 0 ? (
            <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
              <CardContent className="p-12 text-center">
                <FileText className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No Payslips Found</h3>
                <p className="text-gray-600 dark:text-gray-400">You don't have any payslips yet.</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {payslips.map((payslip) => (
                <Card key={payslip.id} className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                  <CardContent className="p-6">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                            <FileText className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                              {payslip.month} {payslip.year}
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              Generated: {new Date(payslip.generatedAt || payslip.payrollDate).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4">
                          <div>
                            <p className="text-xs text-gray-500 dark:text-gray-400">Gross Salary</p>
                            <p className="text-sm font-semibold text-gray-900 dark:text-white">
                              ₹{payslip.grossSalary?.toLocaleString('en-IN') || '0'}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500 dark:text-gray-400">Net Salary</p>
                            <p className="text-sm font-semibold text-green-600 dark:text-green-400">
                              ₹{payslip.netSalary?.toLocaleString('en-IN') || '0'}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500 dark:text-gray-400">Status</p>
                            <Badge className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                              {payslip.status || 'Generated'}
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Link href={`/payroll/payslips/${payslip.id}/preview`}>
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4 mr-2" />
                            View
                          </Button>
                        </Link>
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4 mr-2" />
                          Download
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    )
  }

  // Admin/Manager View
  return (
    <AppLayout>
      <div className="w-full max-w-7xl mx-auto px-3 sm:px-4 md:px-6">
        {/* Header */}
        <div className="mb-6 pt-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
            <div className="flex items-center gap-3">
            <Link href="/payroll">
                <Button variant="outline" size="sm" className="border-gray-300 dark:border-gray-700">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                  Generate Payslips
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Generate and manage employee payslips
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <Link href="/payroll/payslips/export">
                <Button variant="outline" className="w-full sm:w-auto border-gray-300 dark:border-gray-700">
                  <Download className="h-4 w-4 mr-2" />
                  <span className="hidden sm:inline">Export</span>
                </Button>
              </Link>
              <Link href="/payroll/payslips/send">
                <Button className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white">
                  <Send className="h-4 w-4 mr-2" />
                  <span className="hidden sm:inline">Send</span>
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Payslip Generation Options */}
        <Card className="mb-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
              <FileText className="h-5 w-5 text-blue-600" />
              Payslip Generation
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                Payroll Period:
              </Label>
              <Select value={payrollPeriod} onValueChange={setPayrollPeriod}>
                <SelectTrigger className="w-full border-gray-300 dark:border-gray-700">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="January 2024">January 2024</SelectItem>
                  <SelectItem value="December 2023">December 2023</SelectItem>
                  <SelectItem value="November 2023">November 2023</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3 block">
                Generation Type:
              </Label>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <input
                    type="radio"
                    id="all"
                    name="generationType"
                    value="all"
                    checked={generationType === 'all'}
                    onChange={(e) => {
                      setGenerationType(e.target.value)
                      setSelectedDepartment('')
                      setSelectedStore('')
                      setSelectedEmployees([])
                      setShowEmployeeDropdown(false)
                    }}
                    className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                  />
                  <Label htmlFor="all" className="cursor-pointer">● Generate for All Employees</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="radio"
                    id="selected"
                    name="generationType"
                    value="selected"
                    checked={generationType === 'selected'}
                    onChange={(e) => {
                      setGenerationType(e.target.value)
                      setSelectedDepartment('')
                      setSelectedStore('')
                      setSelectedEmployees([])
                      setShowEmployeeDropdown(false)
                    }}
                    className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                  />
                  <Label htmlFor="selected" className="cursor-pointer">○ Generate for Selected Employees</Label>
                </div>
                
                {/* Employee Selection Dropdown - shown when selected employees option is chosen */}
                {generationType === 'selected' && (
                  <div className="ml-6 mt-3 space-y-3">
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                      Select Employees:
                    </Label>
                    
                    {/* Search Input */}
                    <div className="relative">
                      <Input
                        type="text"
                        placeholder="Search by name or employee ID..."
                        value={employeeSearchTerm}
                        onChange={(e) => {
                          setEmployeeSearchTerm(e.target.value)
                          setShowEmployeeDropdown(true)
                        }}
                        onFocus={() => setShowEmployeeDropdown(true)}
                        className="w-full border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 pr-10"
                      />
                      <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      
                      {/* Dropdown */}
                      {showEmployeeDropdown && availableEmployees.length > 0 && (
                        <div className="absolute z-[60] w-full mt-1 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-md shadow-lg max-h-60 overflow-y-auto">
                          {availableEmployees.map((employee) => (
                            <div
                              key={employee.id}
                              onClick={() => handleAddEmployee(employee.id)}
                              className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer border-b border-gray-200 dark:border-gray-700 last:border-b-0"
                            >
                              <div className="flex items-center justify-between">
                                <div>
                                  <div className="font-medium text-gray-900 dark:text-white">
                                    {employee.name}
                                  </div>
                                  <div className="text-xs text-gray-500 dark:text-gray-400">
                                    {employee.employeeId} • {employee.department}
                                  </div>
                                </div>
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  className="h-6 w-6 p-0"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    handleAddEmployee(employee.id)
                                  }}
                                >
                                  <CheckCircle className="h-4 w-4 text-blue-600" />
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    
                    {/* Selected Employees List */}
                    {selectedEmployees.length > 0 && (
                      <div className="space-y-2">
                        <Label className="text-xs font-medium text-gray-600 dark:text-gray-400">
                          Selected Employees ({selectedEmployees.length}):
                        </Label>
                        <div className="flex flex-wrap gap-2">
                          {selectedEmployees.map((empId) => {
                            const emp = employees.find(e => e.id === empId)
                            if (!emp) return null
                            return (
                              <Badge
                                key={empId}
                                className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 px-3 py-1 flex items-center gap-2"
                              >
                                <span>{emp.name} ({emp.employeeId})</span>
                                <button
                                  onClick={() => handleRemoveEmployee(empId)}
                                  className="hover:bg-blue-200 dark:hover:bg-blue-800 rounded-full p-0.5"
                                >
                                  <X className="h-3 w-3" />
                                </button>
                              </Badge>
                            )
                          })}
                        </div>
                      </div>
                    )}
                    
                    {/* Show message if no employees found */}
                    {showEmployeeDropdown && availableEmployees.length === 0 && employeeSearchTerm && (
                      <div className="absolute z-[60] w-full mt-1 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-md shadow-lg p-4 text-center text-sm text-gray-500 dark:text-gray-400">
                        No employees found matching "{employeeSearchTerm}"
                      </div>
                    )}
                    
                    {/* Close dropdown when clicking outside */}
                    {showEmployeeDropdown && (
                      <div
                        className="fixed inset-0 z-[50]"
                        onClick={() => {
                          setShowEmployeeDropdown(false)
                          setEmployeeSearchTerm('')
                        }}
                      />
                    )}
                  </div>
                )}
                <div className="flex items-center space-x-2">
                  <input
                    type="radio"
                    id="department"
                    name="generationType"
                    value="department"
                    checked={generationType === 'department'}
                    onChange={(e) => {
                      setGenerationType(e.target.value)
                      setSelectedStore('')
                      setSelectedEmployees([])
                      setShowEmployeeDropdown(false)
                    }}
                    className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                  />
                  <Label htmlFor="department" className="cursor-pointer">○ Generate for Specific Department</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="radio"
                    id="store"
                    name="generationType"
                    value="store"
                    checked={generationType === 'store'}
                    onChange={(e) => {
                      setGenerationType(e.target.value)
                      setSelectedDepartment('')
                      setSelectedEmployees([])
                      setShowEmployeeDropdown(false)
                    }}
                    className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                  />
                  <Label htmlFor="store" className="cursor-pointer">○ Generate for Specific Store</Label>
                </div>
              </div>
            </div>

            {/* Department Dropdown - shown when department is selected */}
            {generationType === 'department' && (
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                  Select Department:
                </Label>
                <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                  <SelectTrigger className="w-full border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800">
                    <SelectValue placeholder="Select Department" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Sales">Sales</SelectItem>
                    <SelectItem value="Medical">Medical</SelectItem>
                    <SelectItem value="Technical">Technical</SelectItem>
                    <SelectItem value="Human Resources">Human Resources</SelectItem>
                    <SelectItem value="Information Technology">Information Technology</SelectItem>
                    <SelectItem value="Finance">Finance</SelectItem>
                    <SelectItem value="Marketing">Marketing</SelectItem>
                    <SelectItem value="Operations">Operations</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}

            {/* Store Dropdown - shown when store is selected */}
            {generationType === 'store' && (
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                  Select Store:
                </Label>
                <Select value={selectedStore} onValueChange={setSelectedStore}>
                  <SelectTrigger className="w-full border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800">
                    <SelectValue placeholder="Select Store" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Mumbai Central">Mumbai Central</SelectItem>
                    <SelectItem value="Delhi NCR">Delhi NCR</SelectItem>
                    <SelectItem value="Bangalore Central">Bangalore Central</SelectItem>
                    <SelectItem value="Pune Office">Pune Office</SelectItem>
                    <SelectItem value="Chennai South">Chennai South</SelectItem>
                    <SelectItem value="Kolkata East">Kolkata East</SelectItem>
                    <SelectItem value="Hyderabad West">Hyderabad West</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                  Template:
                </Label>
                <Select value={template} onValueChange={setTemplate}>
                  <SelectTrigger className="w-full border-gray-300 dark:border-gray-700">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Standard Payslip Template">Standard Payslip Template</SelectItem>
                    <SelectItem value="Detailed Payslip Template">Detailed Payslip Template</SelectItem>
                    <SelectItem value="Simple Payslip Template">Simple Payslip Template</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3 block">
                  Format:
                </Label>
                <div className="flex gap-4">
                  <div className="flex items-center space-x-2">
                    <input
                      type="radio"
                      id="pdf"
                      name="format"
                      value="pdf"
                      checked={format === 'pdf'}
                      onChange={(e) => setFormat(e.target.value)}
                      className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                    />
                    <Label htmlFor="pdf" className="cursor-pointer">● PDF</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input
                      type="radio"
                      id="html"
                      name="format"
                      value="html"
                      checked={format === 'html'}
                      onChange={(e) => setFormat(e.target.value)}
                      className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                    />
                    <Label htmlFor="html" className="cursor-pointer">○ HTML</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input
                      type="radio"
                      id="email"
                      name="format"
                      value="email"
                      checked={format === 'email'}
                      onChange={(e) => setFormat(e.target.value)}
                      className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                    />
                    <Label htmlFor="email" className="cursor-pointer">○ Email Template</Label>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <Label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3 block">
                Options:
              </Label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="logo"
                    checked={options.includeLogo}
                    onCheckedChange={(checked) => setOptions({ ...options, includeLogo: !!checked })}
                    className="border-gray-300 dark:border-gray-600"
                  />
                  <Label htmlFor="logo" className="cursor-pointer text-sm">☑ Include Company Logo</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="signature"
                    checked={options.includeSignature}
                    onCheckedChange={(checked) => setOptions({ ...options, includeSignature: !!checked })}
                    className="border-gray-300 dark:border-gray-600"
                  />
                  <Label htmlFor="signature" className="cursor-pointer text-sm">☑ Include Signature</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="qrcode"
                    checked={options.includeQRCode}
                    onCheckedChange={(checked) => setOptions({ ...options, includeQRCode: !!checked })}
                    className="border-gray-300 dark:border-gray-600"
                  />
                  <Label htmlFor="qrcode" className="cursor-pointer text-sm">☑ Include QR Code</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="performance"
                    checked={options.includePerformanceSummary}
                    onCheckedChange={(checked) => setOptions({ ...options, includePerformanceSummary: !!checked })}
                    className="border-gray-300 dark:border-gray-600"
                  />
                  <Label htmlFor="performance" className="cursor-pointer text-sm">☑ Include Performance Summary (Sales staff)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="tax"
                    checked={options.includeTaxStatement}
                    onCheckedChange={(checked) => setOptions({ ...options, includeTaxStatement: !!checked })}
                    className="border-gray-300 dark:border-gray-600"
                  />
                  <Label htmlFor="tax" className="cursor-pointer text-sm">☐ Include Tax Statement</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="watermark"
                    checked={options.watermark}
                    onCheckedChange={(checked) => setOptions({ ...options, watermark: !!checked })}
                    className="border-gray-300 dark:border-gray-600"
                  />
                  <Label htmlFor="watermark" className="cursor-pointer text-sm">☐ Watermark (Draft)</Label>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-4">
              <Link href="/payroll/payslips/preview">
                <Button variant="outline" className="border-gray-300 dark:border-gray-700">
                  <Eye className="h-4 w-4 mr-2" />
                  Preview Template
                </Button>
              </Link>
              <Button 
                className="bg-blue-600 hover:bg-blue-700 text-white"
                onClick={handleGenerate}
                disabled={isGenerating}
              >
                <FileText className="h-4 w-4 mr-2" />
                Generate Payslips
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Generation Progress */}
        {isGenerating && (
          <Card className="mb-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <Clock className="h-5 w-5 text-blue-600 animate-pulse" />
                Generating Payslips...
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-gray-50 dark:bg-gray-900/50 p-4 rounded-lg">
                <div className="mb-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Progress:</span>
                    <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                      {progress}%
                    </span>
                  </div>
                  <Progress value={progress} className="h-2" />
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600 dark:text-gray-400">Generated:</span>
                    <span className="ml-2 font-semibold text-gray-900 dark:text-white">
                      {generated}/{total}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-600 dark:text-gray-400">Failed:</span>
                    <span className="ml-2 font-semibold text-red-600 dark:text-red-400">
                      {failed}
                    </span>
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    Currently Processing:
                  </span>
                  <span className="ml-2 text-sm font-medium text-gray-900 dark:text-white">
                    {currentProcessing}
                  </span>
                </div>
                <div className="flex gap-2 mt-4">
                  <Button variant="outline" size="sm" onClick={handlePause} className="border-gray-300 dark:border-gray-700">
                    <Pause className="h-4 w-4 mr-1" />
                    Pause
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleCancel} className="border-red-300 dark:border-red-700 text-red-600 dark:text-red-400">
                    <X className="h-4 w-4 mr-1" />
                    Cancel
                  </Button>
                </div>
              </div>

              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white mb-3">
                  Generation Log:
                </p>
                <div className="bg-gray-50 dark:bg-gray-900/50 p-4 rounded-lg space-y-2 max-h-48 overflow-y-auto">
                  {generationLog.map((log, index) => (
                    <div key={index} className="flex items-start gap-2 text-sm">
                      {log.status === 'success' ? (
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                      ) : (
                        <XCircle className="h-4 w-4 text-red-600 mt-0.5" />
                      )}
                      <span className={log.status === 'success' ? 'text-gray-900 dark:text-white' : 'text-red-600 dark:text-red-400'}>
                        {log.status === 'success' ? '✅' : '❌'} {log.message}
                      </span>
                    </div>
                  ))}
                </div>
                <Link href="/payroll/payslips/log">
                  <Button variant="ghost" className="w-full mt-3 text-blue-600 hover:text-blue-700">
                    View Full Log
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Generated Payslips List */}
        <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
              <FileText className="h-5 w-5 text-blue-600" />
              Generated Payslips
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 dark:bg-gray-900/50 border-b-2 border-gray-200 dark:border-gray-700">
                  <tr>
                    <th className="px-4 py-3 text-left">
                      <Checkbox
                        checked={selectAll}
                        onCheckedChange={handleSelectAll}
                        className="border-gray-300 dark:border-gray-600"
                      />
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                      Employee
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                      Period
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                      Size
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                      Generated
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  {generatedPayslips.map((payslip) => (
                    <tr
                      key={payslip.id}
                      className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                    >
                      <td className="px-4 py-4">
                        {payslip.status === 'ready' && (
                          <Checkbox
                            checked={selectedRecords.includes(payslip.id)}
                            onCheckedChange={() => handleSelectRecord(payslip.id)}
                            className="border-gray-300 dark:border-gray-600"
                          />
                        )}
                      </td>
                      <td className="px-4 py-4 text-sm font-medium text-gray-900 dark:text-white">
                        {payslip.employee}
                      </td>
                      <td className="px-4 py-4 text-sm text-gray-600 dark:text-gray-400">
                        {payslip.period}
                      </td>
                      <td className="px-4 py-4">
                        {payslip.status === 'ready' ? (
                          <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                            ✅ Ready
                          </Badge>
                        ) : (
                          <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">
                            ❌ Failed
                          </Badge>
                        )}
                      </td>
                      <td className="px-4 py-4 text-sm text-gray-600 dark:text-gray-400">
                        {payslip.size}
                      </td>
                      <td className="px-4 py-4 text-sm text-gray-600 dark:text-gray-400">
                        {payslip.generated}
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-2">
                          {payslip.status === 'ready' ? (
                            <>
                              <Link href={`/payroll/payslips/${payslip.id}/preview`}>
                                <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-gray-100 dark:hover:bg-gray-700">
                                  <Eye className="h-4 w-4 text-blue-600" />
                                </Button>
                              </Link>
                              <Link href={`/payroll/payslips/${payslip.id}/send`}>
                                <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-gray-100 dark:hover:bg-gray-700">
                                  <Send className="h-4 w-4 text-green-600" />
                                </Button>
                              </Link>
                              <Link href={`/payroll/payslips/${payslip.id}/download`}>
                                <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-gray-100 dark:hover:bg-gray-700">
                                  <Download className="h-4 w-4 text-purple-600" />
                                </Button>
                              </Link>
                            </>
                          ) : (
                            <>
                              <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-gray-100 dark:hover:bg-gray-700">
                                <Settings className="h-4 w-4 text-orange-600" />
                              </Button>
                              <Link href={`/payroll/payslips/${payslip.id}/download`}>
                                <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-gray-100 dark:hover:bg-gray-700">
                                  <Download className="h-4 w-4 text-purple-600" />
                                </Button>
                              </Link>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Selected Records Actions */}
            {selectedRecords.length > 0 && (
              <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50 p-4 rounded-lg">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    Selected: {selectedRecords.length} payslips
                  </span>
                  <div className="flex flex-wrap gap-2">
                    <Link href="/payroll/payslips/send">
                      <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                        <Send className="h-4 w-4 mr-2" />
                        Send Selected
                      </Button>
                    </Link>
                    <Link href="/payroll/payslips/download">
                      <Button variant="outline" size="sm" className="border-gray-300 dark:border-gray-700">
                        <Download className="h-4 w-4 mr-2" />
                        Download Selected
                      </Button>
                    </Link>
                    <Link href="/payroll/payslips/print">
                      <Button variant="outline" size="sm" className="border-gray-300 dark:border-gray-700">
                        <Printer className="h-4 w-4 mr-2" />
                        Print Selected
                      </Button>
                    </Link>
                    <Button variant="outline" size="sm" className="border-red-300 dark:border-red-700 text-red-600 dark:text-red-400">
                      <X className="h-4 w-4 mr-2" />
                      Delete Selected
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {/* Bulk Actions */}
            <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
              <div className="flex flex-wrap gap-2">
                <Link href="/payroll/payslips/send/all">
                  <Button variant="outline" className="border-gray-300 dark:border-gray-700">
                    <Send className="h-4 w-4 mr-2" />
                    Send All
                  </Button>
                </Link>
                <Link href="/payroll/payslips/download/all">
                  <Button variant="outline" className="border-gray-300 dark:border-gray-700">
                    <Download className="h-4 w-4 mr-2" />
                    Download All
                  </Button>
                </Link>
                <Link href="/payroll/payslips/print/all">
                  <Button variant="outline" className="border-gray-300 dark:border-gray-700">
                    <Printer className="h-4 w-4 mr-2" />
                    Print All
                  </Button>
                </Link>
                <Link href="/payroll/payslips/regenerate">
                  <Button variant="outline" className="border-gray-300 dark:border-gray-700">
                    <FileText className="h-4 w-4 mr-2" />
                    Regenerate Failed
                  </Button>
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}

export default function PayslipGenerationPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
      </div>
    }>
      <PayslipGenerationContent />
    </Suspense>
  )
}
