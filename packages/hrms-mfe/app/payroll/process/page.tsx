'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Label } from '@/components/ui/label'
import { 
  ArrowLeft, 
  Save, 
  Calendar, 
  CheckCircle, 
  Clock, 
  AlertTriangle,
  Eye,
  RotateCcw,
  Download,
  BarChart3,
  Users,
  DollarSign,
  Play,
  Pause,
  Search,
  X
} from 'lucide-react'
import { toDeptValue } from '@/lib/dept-utils'
import { buildPayrollCycleRef, getPayrollCycle } from '@/lib/services/payroll-workflow-api'
import type { PayrollCycleSnapshot } from '@/lib/types/payroll-workflow'
import { apiClient } from '@etelios/shared'

interface Employee {
  id: string
  employeeId: string
  name: string
  department: string
  joiningDate?: string
  lastRevision?: string
}

export default function MonthlyPayrollProcessingPage() {
  const [month, setMonth] = useState('January')
  const [monthNum, setMonthNum] = useState(1)
  const [year, setYear] = useState('2024')
  const [yearNum, setYearNum] = useState(2024)
  const [payrollDate, setPayrollDate] = useState('2024-01-31')
  
  // Update month number when month name changes
  useEffect(() => {
    const monthMap: { [key: string]: number } = {
      'January': 1, 'February': 2, 'March': 3, 'April': 4, 'May': 5, 'June': 6,
      'July': 7, 'August': 8, 'September': 9, 'October': 10, 'November': 11, 'December': 12
    }
    setMonthNum(monthMap[month] || 1)
  }, [month])
  
  useEffect(() => {
    setYearNum(parseInt(year) || new Date().getFullYear())
  }, [year])
  const [processingType, setProcessingType] = useState('all')
  const [selectedEmployees, setSelectedEmployees] = useState<string[]>([])
  const [employeeSearchTerm, setEmployeeSearchTerm] = useState('')
  const [showEmployeeDropdown, setShowEmployeeDropdown] = useState(false)
  const [employees, setEmployees] = useState<Employee[]>([])
  const [employeeBreakdown, setEmployeeBreakdown] = useState({
    total: 0,
    sales: 0,
    backend: 0,
    newJoiners: 0,
    salaryRevisions: 0
  })
  const [steps, setSteps] = useState<any[]>([])
  /** From getPayrollCycle → /api/payroll-workflow/cycle/{ref} (authoritative cycle; not mock steps). */
  const [cycleInfo, setCycleInfo] = useState<{
    status?: string
    cycleRef?: string
    allowedActions?: string[]
  } | null>(null)
  const [payrollSummary, setPayrollSummary] = useState({
    totalGrossSalary: 0,
    totalNetPay: 0,
    totalEmployeeDeductions: 0,
    totalEmployerContributions: 0,
    totalMonthlyCTC: 0,
    breakdown: {
      epfEmployee: 0,
      epfEmployer: 0,
      esicEmployee: 0,
      esicEmployer: 0,
      professionalTax: 0,
      tds: 0,
      gratuity: 0
    }
  })
  const [loadingRealtime, setLoadingRealtime] = useState(false)

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const getStepIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-5 w-5 text-green-600" />
      case 'in-progress':
        return <Clock className="h-5 w-5 text-blue-600 animate-pulse" />
      case 'pending':
        return <AlertTriangle className="h-5 w-5 text-gray-400" />
      default:
        return <AlertTriangle className="h-5 w-5 text-gray-400" />
    }
  }

  const getStepStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">✅ Completed</Badge>
      case 'in-progress':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">⏳ In Progress</Badge>
      case 'pending':
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">⏳ Pending</Badge>
      default:
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">{status}</Badge>
    }
  }

  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
  const years = ['2024', '2023', '2022', '2021', '2020']

  useEffect(() => {
    const fetchRealtimeData = async () => {
      try {
        setLoadingRealtime(true)

        const cycleRef = buildPayrollCycleRef(monthNum, yearNum)
        const [employeeRes, cycleRes, summaryRes] = await Promise.allSettled([
          apiClient.get('/api/hr/employees', { params: { limit: 500, page: 1 } }),
          getPayrollCycle(cycleRef),
          apiClient.get(`/api/payroll/summary/${monthNum}/${yearNum}`),
        ])

        if (employeeRes.status === 'fulfilled') {
          const root = employeeRes.value.data as any
          const rows = Array.isArray(root?.data) ? root.data : Array.isArray(root) ? root : []
          const mapped: Employee[] = rows
            .map((r: any) => ({
              id: String(r.id ?? r._id ?? r.employeeId ?? r.employee_id ?? ''),
              employeeId: String(r.employeeId ?? r.employee_id ?? r.code ?? ''),
              name: String(r.fullName ?? r.full_name ?? r.name ?? ''),
              department: String(r.department ?? ''),
              joiningDate: typeof r.doj === 'string' ? r.doj : undefined,
              lastRevision: typeof r.lastRevision === 'string' ? r.lastRevision : undefined,
            }))
            .filter((e: Employee) => !!e.id && !!e.name)
          setEmployees(mapped)

          const now = Date.now()
          const thirtyDaysAgo = now - 30 * 24 * 60 * 60 * 1000
          const isSales = (d: string) => d.toLowerCase().includes('sales')
          const newJoiners = mapped.filter((e) => {
            if (!e.joiningDate) return false
            const ts = Date.parse(e.joiningDate)
            return Number.isFinite(ts) && ts >= thirtyDaysAgo
          }).length
          const revisions = mapped.filter((e) => {
            if (!e.lastRevision) return false
            const ts = Date.parse(e.lastRevision)
            return Number.isFinite(ts) && ts >= thirtyDaysAgo
          }).length

          const sales = mapped.filter((e) => isSales(e.department)).length
          setEmployeeBreakdown({
            total: mapped.length,
            sales,
            backend: Math.max(mapped.length - sales, 0),
            newJoiners,
            salaryRevisions: revisions,
          })
        }

        if (cycleRes.status === 'fulfilled' && cycleRes.value.success && cycleRes.value.data) {
          const payload = cycleRes.value.data as PayrollCycleSnapshot
          setCycleInfo({
            status: payload?.status,
            cycleRef: (payload?.cycleRef as string | undefined) ?? cycleRef,
            allowedActions: Array.isArray(payload?.allowedActions) ? payload.allowedActions : undefined,
          })
          const rawSteps = (payload as Record<string, unknown>)?.steps
          if (Array.isArray(rawSteps)) {
            setSteps(rawSteps)
          } else {
            setSteps([])
          }
        } else {
          setSteps([])
          setCycleInfo(null)
        }

        if (summaryRes.status === 'fulfilled') {
          const s = summaryRes.value.data as any
          const payload = s?.data ?? s
          const financial = payload?.financial ?? payload?.summary ?? {}
          const deductions = payload?.breakdown ?? {}
          setPayrollSummary({
            totalGrossSalary: Number(financial.totalGross ?? financial.totalGrossSalary ?? 0),
            totalNetPay: Number(financial.totalNetPay ?? financial.netPayroll ?? 0),
            totalEmployeeDeductions: Number(financial.totalDeductions ?? financial.totalEmployeeDeductions ?? 0),
            totalEmployerContributions: Number(
              financial.totalEmployerCost ?? financial.totalEmployerContributions ?? 0
            ),
            totalMonthlyCTC: Number(financial.totalCTC ?? financial.totalMonthlyCTC ?? 0),
            breakdown: {
              epfEmployee: Number(deductions.epfEmployee ?? 0),
              epfEmployer: Number(deductions.epfEmployer ?? 0),
              esicEmployee: Number(deductions.esicEmployee ?? 0),
              esicEmployer: Number(deductions.esicEmployer ?? 0),
              professionalTax: Number(deductions.professionalTax ?? 0),
              tds: Number(deductions.tds ?? 0),
              gratuity: Number(deductions.gratuity ?? 0),
            },
          })
        }
      } catch (error) {
        console.error('Failed to load realtime payroll processing data:', error)
      } finally {
        setLoadingRealtime(false)
      }
    }
    void fetchRealtimeData()
  }, [monthNum, yearNum])

  // Filter employees based on search term
  const filteredEmployees = employees.filter(employee => {
    if (!employeeSearchTerm) return true
    const searchLower = employeeSearchTerm.toLowerCase()
    return (
      employee.name.toLowerCase().includes(searchLower) ||
      employee.employeeId.toLowerCase().includes(searchLower) ||
      toDeptValue(employee.department).toLowerCase().includes(searchLower)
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
                  Process Payroll
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Monthly payroll processing and calculation
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <Button variant="outline" className="w-full sm:w-auto border-gray-300 dark:border-gray-700">
                <Save className="h-4 w-4 mr-2" />
                Save Draft
              </Button>
            </div>
          </div>
        </div>

        {/* Payroll Period Selection */}
        <Card className="mb-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
              <Calendar className="h-5 w-5 text-blue-600" />
              Payroll Period
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                  Month
                </Label>
                <Select value={month} onValueChange={setMonth}>
                  <SelectTrigger className="w-full border-gray-300 dark:border-gray-700">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {months.map((m) => (
                      <SelectItem key={m} value={m}>{m}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                  Year
                </Label>
                <Select value={year} onValueChange={setYear}>
                  <SelectTrigger className="w-full border-gray-300 dark:border-gray-700">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {years.map((y) => (
                      <SelectItem key={y} value={y}>{y}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                  Payroll Date
                </Label>
                <Input
                  type="date"
                  value={payrollDate}
                  onChange={(e) => setPayrollDate(e.target.value)}
                  className="w-full border-gray-300 dark:border-gray-700"
                />
              </div>
            </div>

            <div>
              <Label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3 block">
                Processing Type
              </Label>
              <div className="flex gap-6">
                <div className="flex items-center space-x-2">
                  <input
                    type="radio"
                    id="all"
                    name="processingType"
                    value="all"
                    checked={processingType === 'all'}
                    onChange={(e) => {
                      setProcessingType(e.target.value)
                      setSelectedEmployees([])
                      setShowEmployeeDropdown(false)
                    }}
                    className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                  />
                  <Label htmlFor="all" className="cursor-pointer">● All Employees</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="radio"
                    id="selected"
                    name="processingType"
                    value="selected"
                    checked={processingType === 'selected'}
                    onChange={(e) => {
                      setProcessingType(e.target.value)
                      setSelectedEmployees([])
                      setShowEmployeeDropdown(false)
                    }}
                    className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                  />
                  <Label htmlFor="selected" className="cursor-pointer">○ Selected Employees</Label>
                </div>
              </div>
              
              {/* Employee Selection Dropdown - shown when selected employees option is chosen */}
              {processingType === 'selected' && (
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
                                  {employee.employeeId} • {toDeptValue(employee.department)}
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
            </div>

            <div className="flex flex-wrap gap-3 pt-4">
              <Button
                onClick={async () => {
                  const params = new URLSearchParams({
                    month: monthNum.toString(),
                    year: yearNum.toString(),
                    payrollDate: payrollDate
                  })
                  
                  if (processingType === 'selected' && selectedEmployees.length > 0) {
                    // Pass selected employee IDs
                    const selectedEmps = employees.filter(e => selectedEmployees.includes(e.id))
                    selectedEmps.forEach((emp, idx) => {
                      params.append(`employee${idx}`, emp.employeeId)
                    })
                    params.append('employeeIds', selectedEmployees.join(','))
                  }
                  
                  window.location.href = `/payroll/process/preview?${params.toString()}`
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                <Play className="h-4 w-4 mr-2" />
                Process Payroll
              </Button>
              <Button
                onClick={async () => {
                  const params = new URLSearchParams({
                    month: monthNum.toString(),
                    year: yearNum.toString(),
                    payrollDate: payrollDate
                  })
                  
                  if (processingType === 'selected' && selectedEmployees.length > 0) {
                    const selectedEmps = employees.filter(e => selectedEmployees.includes(e.id))
                    selectedEmps.forEach((emp, idx) => {
                      params.append(`employee${idx}`, emp.employeeId)
                    })
                    params.append('employeeIds', selectedEmployees.join(','))
                  }
                  
                  window.location.href = `/payroll/process/preview?${params.toString()}`
                }}
                variant="outline"
                className="border-gray-300 dark:border-gray-700"
              >
                <Eye className="h-4 w-4 mr-2" />
                Preview Calculation
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Payroll cycle (backend workflow — replaces mock “processing steps” source) */}
        <Card className="mb-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
              Payroll cycle status
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-gray-700 dark:text-gray-300 space-y-2">
            {cycleInfo?.cycleRef && (
              <p>
                <span className="text-gray-500">Ref:</span> {cycleInfo.cycleRef}
              </p>
            )}
            {cycleInfo?.status && (
              <p>
                <span className="text-gray-500">Status:</span>{' '}
                <Badge variant="secondary">{cycleInfo.status}</Badge>
              </p>
            )}
            {cycleInfo?.allowedActions && cycleInfo.allowedActions.length > 0 && (
              <p className="text-xs text-gray-500">
                Allowed: {cycleInfo.allowedActions.join(', ')}
              </p>
            )}
            {!loadingRealtime && !cycleInfo?.status && (
              <p className="text-amber-700 dark:text-amber-300">
                Cycle state unavailable — ensure payroll-workflow service is running or open Workflow page.
              </p>
            )}
            <Link
              href={`/payroll/process/preview?month=${monthNum}&year=${yearNum}&payrollDate=${encodeURIComponent(payrollDate)}`}
            >
              <Button size="sm" variant="outline" className="mt-2">
                Open workflow (gates & approvals)
              </Button>
            </Link>
          </CardContent>
        </Card>

        {/* Employee Breakdown Summary */}
        <Card className="mb-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-blue-600" />
              Employee Breakdown
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
              <div className="text-center p-4 bg-gray-50 dark:bg-gray-900/50 rounded-lg">
                <p className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                  {employeeBreakdown.total}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Total</p>
              </div>
              <div className="text-center p-4 bg-gray-50 dark:bg-gray-900/50 rounded-lg">
                <p className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                  {employeeBreakdown.sales}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Sales Staff</p>
                <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">(30%)</p>
              </div>
              <div className="text-center p-4 bg-gray-50 dark:bg-gray-900/50 rounded-lg">
                <p className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                  {employeeBreakdown.backend}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Backend Staff</p>
                <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">(70%)</p>
              </div>
              <div className="text-center p-4 bg-gray-50 dark:bg-gray-900/50 rounded-lg">
                <p className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                  {employeeBreakdown.newJoiners}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">New Joiners</p>
              </div>
              <div className="text-center p-4 bg-gray-50 dark:bg-gray-900/50 rounded-lg">
                <p className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                  {employeeBreakdown.salaryRevisions}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Salary Revisions</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Processing Steps */}
        <Card className="mb-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
              Processing Steps
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {loadingRealtime && steps.length === 0 && (
                <p className="text-sm text-gray-500 dark:text-gray-400">Loading payroll processing status...</p>
              )}
              {!loadingRealtime && steps.length === 0 && (
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  No active payroll processing run found for selected period.
                </p>
              )}
              {steps.map((step) => (
                <div key={step.id} className="border-l-4 border-blue-200 dark:border-blue-800 pl-4 pb-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      {getStepIcon(step.status)}
                      <div>
                        <h3 className="text-base font-semibold text-gray-900 dark:text-white">
                          Step {step.id}: {step.name}
                        </h3>
                        <div className="flex items-center gap-2 mt-1">
                          {getStepStatusBadge(step.status)}
                          <span className="text-sm text-gray-600 dark:text-gray-400">
                            ({step.employees} employees)
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="ml-8 bg-gray-50 dark:bg-gray-900/50 p-4 rounded-lg space-y-3">
                    {step.status === 'in-progress' && (
                      <div className="mb-3">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-gray-600 dark:text-gray-400">Progress:</span>
                          <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                            {step.progress}%
                          </span>
                        </div>
                        <Progress value={step.progress} className="h-2" />
                      </div>
                    )}

                    {step.id === 1 && (
                      <div className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                        <p>• Total Days: {step.details.totalDays}</p>
                        <p>• Average Present Days: {step.details.avgPresentDays}</p>
                        <p>• Leaves Applied: {step.details.leavesApplied}</p>
                      </div>
                    )}

                    {step.id === 2 && (
                      <div className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                        <p>• Basic Salary calculated</p>
                        <p>• HRA calculated</p>
                        <p>• Special Allowance calculated</p>
                        <p>• Adjusted gross calculated based on attendance</p>
                      </div>
                    )}

                    {step.id === 3 && (
                      <div className="space-y-3">
                        <div className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                          <p>• Sales data imported</p>
                          <p>• Performance status calculated</p>
                          <p>• Deductions/Incentives applied</p>
                        </div>
                        <div className="pt-2 border-t border-gray-200 dark:border-gray-700">
                          <p className="text-sm font-medium text-gray-900 dark:text-white mb-2">
                            Performance Distribution:
                          </p>
                          <div className="space-y-1 text-sm">
                            {(() => {
                              const dist = step.details?.distribution
                              if (!dist) return null
                              return (
                                <>
                                  <div className="flex items-center gap-2">
                                    <span className="text-green-600">🟢</span>
                                    <span>
                                      Excellent: {dist.excellent?.count ?? 0} ({dist.excellent?.percentage ?? 0}%)
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <span className="text-yellow-600">🟡</span>
                                    <span>
                                      Good: {dist.good?.count ?? 0} ({dist.good?.percentage ?? 0}%)
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <span className="text-yellow-600">🟡</span>
                                    <span>
                                      Average: {dist.average?.count ?? 0} ({dist.average?.percentage ?? 0}%)
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <span className="text-red-600">🔴</span>
                                    <span>
                                      Below Average: {dist.belowAverage?.count ?? 0} (
                                      {dist.belowAverage?.percentage ?? 0}%)
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <span className="text-red-600">🔴</span>
                                    <span>
                                      Poor: {dist.poor?.count ?? 0} ({dist.poor?.percentage ?? 0}%)
                                    </span>
                                  </div>
                                </>
                              )
                            })()}
                          </div>
                        </div>
                      </div>
                    )}

                    {step.id === 4 && (
                      <div className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                        <p>• EPF calculated (Employee & Employer)</p>
                        <p>• ESIC calculated (Employee & Employer)</p>
                        <p>• Professional Tax calculated</p>
                        <p>• TDS calculated</p>
                        <p>• Gratuity calculated</p>
                      </div>
                    )}

                    {step.id === 5 && (
                      <div className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                        <p>• Net take home calculated</p>
                        <p>• CTC calculations in progress</p>
                      </div>
                    )}

                    {step.id === 6 && (
                      <div className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                        <p>• Waiting for Step 5 completion</p>
                      </div>
                    )}

                    {step.id === 7 && (
                      <div className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                        <p>• Journal entries creation</p>
                        <p>• Accounting integration</p>
                      </div>
                    )}

                    <div className="flex flex-wrap gap-2 mt-4">
                      <Link href={`/payroll/process/step/${step.id}`}>
                        <Button variant="outline" size="sm" className="border-gray-300 dark:border-gray-700">
                          <Eye className="h-3 w-3 mr-1" />
                          View Details
                        </Button>
                      </Link>
                      {step.status === 'completed' && (
                        <Button variant="outline" size="sm" className="border-gray-300 dark:border-gray-700">
                          <RotateCcw className="h-3 w-3 mr-1" />
                          {step.id === 1 ? 'Re-import' : 'Recalculate'}
                        </Button>
                      )}
                      {step.status === 'in-progress' && (
                        <Button variant="outline" size="sm" className="border-gray-300 dark:border-gray-700">
                          <Pause className="h-3 w-3 mr-1" />
                          Pause
                        </Button>
                      )}
                      {step.status === 'pending' && (
                        <Button variant="outline" size="sm" className="border-gray-300 dark:border-gray-700">
                          Skip
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Payroll Summary Preview */}
        <Card className="mb-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
              <DollarSign className="h-5 w-5 text-blue-600" />
              Payroll Summary
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Total Gross Salary:</span>
                    <span className="text-base font-semibold text-gray-900 dark:text-white">
                      {formatCurrency(payrollSummary.totalGrossSalary)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Total Net Pay:</span>
                    <span className="text-base font-semibold text-green-600 dark:text-green-400">
                      {formatCurrency(payrollSummary.totalNetPay)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Total Employee Deductions:</span>
                    <span className="text-base font-semibold text-red-600 dark:text-red-400">
                      {formatCurrency(payrollSummary.totalEmployeeDeductions)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Total Employer Contributions:</span>
                    <span className="text-base font-semibold text-orange-600 dark:text-orange-400">
                      {formatCurrency(payrollSummary.totalEmployerContributions)}
                    </span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-gray-200 dark:border-gray-700">
                    <span className="text-base font-semibold text-gray-900 dark:text-white">Total Monthly CTC:</span>
                    <span className="text-lg font-bold text-blue-600 dark:text-blue-400">
                      {formatCurrency(payrollSummary.totalMonthlyCTC)}
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  <p className="text-sm font-medium text-gray-900 dark:text-white mb-2">Breakdown:</p>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">• EPF Employee:</span>
                      <span className="font-medium text-gray-900 dark:text-white">
                        {formatCurrency(payrollSummary.breakdown.epfEmployee)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">• EPF Employer:</span>
                      <span className="font-medium text-gray-900 dark:text-white">
                        {formatCurrency(payrollSummary.breakdown.epfEmployer)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">• ESIC Employee:</span>
                      <span className="font-medium text-gray-900 dark:text-white">
                        {formatCurrency(payrollSummary.breakdown.esicEmployee)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">• ESIC Employer:</span>
                      <span className="font-medium text-gray-900 dark:text-white">
                        {formatCurrency(payrollSummary.breakdown.esicEmployer)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">• Professional Tax:</span>
                      <span className="font-medium text-gray-900 dark:text-white">
                        {formatCurrency(payrollSummary.breakdown.professionalTax)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">• TDS:</span>
                      <span className="font-medium text-gray-900 dark:text-white">
                        {formatCurrency(payrollSummary.breakdown.tds)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">• Gratuity:</span>
                      <span className="font-medium text-gray-900 dark:text-white">
                        {formatCurrency(payrollSummary.breakdown.gratuity)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
                <Link href="/payroll/process/summary">
                  <Button variant="outline" className="border-gray-300 dark:border-gray-700">
                    <Eye className="h-4 w-4 mr-2" />
                    View Detailed Summary
                  </Button>
                </Link>
                <Link href="/payroll/process/export">
                  <Button variant="outline" className="border-gray-300 dark:border-gray-700">
                    <Download className="h-4 w-4 mr-2" />
                    Export Summary
                  </Button>
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
          <CardContent className="pt-6">
            <div className="flex flex-wrap gap-3">
              <Link href="/payroll">
                <Button variant="outline" className="border-gray-300 dark:border-gray-700">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Previous
                </Button>
              </Link>
              <Button variant="outline" className="border-gray-300 dark:border-gray-700">
                <Save className="h-4 w-4 mr-2" />
                Save Draft
              </Button>
              <Link
                href={`/payroll/process/preview?month=${monthNum}&year=${yearNum}&payrollDate=${encodeURIComponent(payrollDate)}`}
              >
                <Button variant="outline" className="border-gray-300 dark:border-gray-700">
                  <Eye className="h-4 w-4 mr-2" />
                  Preview All
                </Button>
              </Link>
              <Link href="/payroll/review">
                <Button className="bg-green-600 hover:bg-green-700 text-white">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Submit for Approval
                </Button>
              </Link>
              <Link href="/payroll">
                <Button variant="outline" className="border-red-300 dark:border-red-700 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20">
                  ❌ Cancel
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}
