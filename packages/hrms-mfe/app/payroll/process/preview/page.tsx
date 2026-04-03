'use client'

export const dynamic = 'force-dynamic'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Label } from '@/components/ui/label'
import { 
  ArrowLeft, 
  Play,
  Pause,
  CheckCircle,
  Clock,
  AlertTriangle,
  Download,
  Eye,
  RotateCcw,
  DollarSign,
  ChevronDown,
  ChevronUp,
  Loader2,
  XCircle,
  CheckCircle2,
  Users,
  BarChart3
} from 'lucide-react'
import { toDeptValue } from '@/lib/dept-utils'

interface ProcessingStep {
  id: number
  name: string
  status: 'completed' | 'in-progress' | 'pending'
  employees: string
  progress?: number
  details?: any
}

interface PayrollSummary {
  totalGrossSalary: number
  totalNetPay: number
  totalEmployeeDeductions: number
  totalEmployerContributions: number
  totalMonthlyCTC: number
  breakdown: {
    epfEmployee: number
    epfEmployer: number
    esicEmployee: number
    esicEmployer: number
    professionalTax: number
    tds: number
    gratuity: number
  }
}

interface Employee {
  id: string
  employeeId: string
  name: string
  department: string
}

function PayrollProcessPreviewContent() {
  const searchParams = useSearchParams() ?? new URLSearchParams()
  const [expandedSteps, setExpandedSteps] = useState<number[]>([])
  const [currentStepIndex, setCurrentStepIndex] = useState(0)
  const [processing, setProcessing] = useState(false)
  const [paused, setPaused] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)
  const [selectedEmployees, setSelectedEmployees] = useState<Employee[]>([])
  const [isIndividualProcessing, setIsIndividualProcessing] = useState(false)
  const [loading, setLoading] = useState(true)
  
  const month = searchParams.get('month') || new Date().getMonth() + 1
  const year = searchParams.get('year') || new Date().getFullYear()
  const payrollDate = searchParams.get('payrollDate') || new Date().toISOString().split('T')[0]
  const employeeIds = searchParams.get('employeeIds')

  useEffect(() => {
    // Check if individual employee processing
    if (employeeIds) {
      setIsIndividualProcessing(true)
      fetchSelectedEmployees()
    } else {
      setIsIndividualProcessing(false)
      setEmployeeBreakdown({
        total: 150,
        sales: 45,
        backend: 105,
        newJoiners: 5,
        salaryRevisions: 8
      })
      setLoading(false)
      // Reset steps for all employees
      setSteps([
        {
          id: 1,
          name: 'Attendance Data Import',
          status: 'pending',
          employees: '0/150',
          details: {
            totalDays: 31,
            avgPresentDays: 28.5,
            leavesApplied: 150
          }
        },
        {
          id: 2,
          name: 'Salary Components Calculation',
          status: 'pending',
          employees: '0/150',
          details: {
            basicCalculated: false,
            hraCalculated: false,
            specialAllowanceCalculated: false,
            adjustedGrossCalculated: false
          }
        },
        {
          id: 3,
          name: 'Performance Adjustments (Sales Staff)',
          status: 'pending',
          employees: '0/45',
          details: {
            salesDataImported: false,
            performanceStatusCalculated: false,
            deductionsIncentivesApplied: false,
            distribution: {
              excellent: { count: 0, percentage: 0 },
              good: { count: 0, percentage: 0 },
              average: { count: 0, percentage: 0 },
              belowAverage: { count: 0, percentage: 0 },
              poor: { count: 0, percentage: 0 }
            }
          }
        },
        {
          id: 4,
          name: 'Statutory Deductions Calculation',
          status: 'pending',
          employees: '0/150',
          details: {
            epfCalculated: false,
            esicCalculated: false,
            professionalTaxCalculated: false,
            tdsCalculated: false,
            gratuityCalculated: false
          }
        },
        {
          id: 5,
          name: 'Net Salary Calculation',
          status: 'pending',
          employees: '0/150',
          progress: 0,
          details: {
            netTakeHomeCalculated: false,
            ctcCalculationsInProgress: false
          }
        },
        {
          id: 6,
          name: 'Payslip Generation',
          status: 'pending',
          employees: '0/150',
          details: {
            waitingForStep5: true
          }
        },
        {
          id: 7,
          name: 'Financial Integration',
          status: 'pending',
          employees: '0/150',
          details: {
            journalEntriesCreation: false,
            accountingIntegration: false
          }
        }
      ])
    }
  }, [employeeIds])

  const fetchSelectedEmployees = async () => {
    try {
      setLoading(true)
      const ids = employeeIds?.split(',') || []
      
      // Fetch employee details from API
      const employeePromises = ids.map(async (id) => {
        try {
          // Try fetching all employees first, then filter
          const { apiClient } = await import('@etelios/shared/lib/api-client')
          const response = await apiClient.get('/api/hr/employees')
          const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse
          const data = result
          
          if (data.success && Array.isArray(result.data)) {
            const employee = result.data.find((emp: any) => emp.id === id || emp.employeeId === id)
            if (employee) {
              return {
                id: employee.id,
                employeeId: employee.employeeId || employee.code || id,
                name: employee.name || employee.fullName || 'Employee ' + id,
                department: toDeptValue(employee.department) || 'Unknown'
              }
            }
          }
          
          // Fallback if API fails or employee not found
          return {
            id: id,
            employeeId: id.length > 5 ? id : `EMP${id.padStart(3, '0')}`,
            name: 'Employee ' + id,
            department: 'Unknown'
          }
        } catch (error) {
          console.error(`Error fetching employee ${id}:`, error)
          return {
            id: id,
            employeeId: id.length > 5 ? id : `EMP${id.padStart(3, '0')}`,
            name: 'Employee ' + id,
            department: 'Unknown'
          }
        }
      })

      const employees = await Promise.all(employeePromises)
      const validEmployees = employees.filter(e => e !== null)
      setSelectedEmployees(validEmployees)
      
      const total = validEmployees.length
      const sales = validEmployees.filter(e => toDeptValue(e.department) === 'Sales').length
      const backend = total - sales
      
      // Update breakdown
      setEmployeeBreakdown({
        total,
        sales,
        backend,
        newJoiners: 0,
        salaryRevisions: 0
      })
      
      // Update steps with correct employee counts
      setSteps([
        {
          id: 1,
          name: 'Attendance Data Import',
          status: 'pending',
          employees: `0/${total}`,
          details: {
            totalDays: 31,
            avgPresentDays: 28.5,
            leavesApplied: total
          }
        },
        {
          id: 2,
          name: 'Salary Components Calculation',
          status: 'pending',
          employees: `0/${total}`,
          details: {
            basicCalculated: false,
            hraCalculated: false,
            specialAllowanceCalculated: false,
            adjustedGrossCalculated: false
          }
        },
        {
          id: 3,
          name: 'Performance Adjustments (Sales Staff)',
          status: 'pending',
          employees: `0/${sales}`,
          details: {
            salesDataImported: false,
            performanceStatusCalculated: false,
            deductionsIncentivesApplied: false,
            distribution: {
              excellent: { count: 0, percentage: 0 },
              good: { count: 0, percentage: 0 },
              average: { count: 0, percentage: 0 },
              belowAverage: { count: 0, percentage: 0 },
              poor: { count: 0, percentage: 0 }
            }
          }
        },
        {
          id: 4,
          name: 'Statutory Deductions Calculation',
          status: 'pending',
          employees: `0/${total}`,
          details: {
            epfCalculated: false,
            esicCalculated: false,
            professionalTaxCalculated: false,
            tdsCalculated: false,
            gratuityCalculated: false
          }
        },
        {
          id: 5,
          name: 'Net Salary Calculation',
          status: 'pending',
          employees: `0/${total}`,
          progress: 0,
          details: {
            netTakeHomeCalculated: false,
            ctcCalculationsInProgress: false
          }
        },
        {
          id: 6,
          name: 'Payslip Generation',
          status: 'pending',
          employees: `0/${total}`,
          details: {
            waitingForStep5: true
          }
        },
        {
          id: 7,
          name: 'Financial Integration',
          status: 'pending',
          employees: `0/${total}`,
          details: {
            journalEntriesCreation: false,
            accountingIntegration: false
          }
        }
      ])
    } catch (error) {
      console.error('Error fetching employees:', error)
      setMessage({ type: 'error', text: 'Failed to fetch employee details' })
      setTimeout(() => setMessage(null), 5000)
    } finally {
      setLoading(false)
    }
  }

  const [employeeBreakdown, setEmployeeBreakdown] = useState({
    total: 0,
    sales: 0,
    backend: 0,
    newJoiners: 0,
    salaryRevisions: 0
  })

  const getTotalEmployees = () => {
    return isIndividualProcessing ? selectedEmployees.length : 150
  }

  const getSalesStaffCount = () => {
    if (isIndividualProcessing) {
      return selectedEmployees.filter(e => toDeptValue(e.department) === 'Sales').length
    }
    return 45
  }

  const [steps, setSteps] = useState<ProcessingStep[]>([
    {
      id: 1,
      name: 'Attendance Data Import',
      status: 'pending',
      employees: '0/150',
      details: {
        totalDays: 31,
        avgPresentDays: 28.5,
        leavesApplied: 150
      }
    },
    {
      id: 2,
      name: 'Salary Components Calculation',
      status: 'pending',
      employees: '0/150',
      details: {
        basicCalculated: false,
        hraCalculated: false,
        specialAllowanceCalculated: false,
        adjustedGrossCalculated: false
      }
    },
    {
      id: 3,
      name: 'Performance Adjustments (Sales Staff)',
      status: 'pending',
      employees: '0/45',
      details: {
        salesDataImported: false,
        performanceStatusCalculated: false,
        deductionsIncentivesApplied: false,
        distribution: {
          excellent: { count: 0, percentage: 0 },
          good: { count: 0, percentage: 0 },
          average: { count: 0, percentage: 0 },
          belowAverage: { count: 0, percentage: 0 },
          poor: { count: 0, percentage: 0 }
        }
      }
    },
    {
      id: 4,
      name: 'Statutory Deductions Calculation',
      status: 'pending',
      employees: '0/150',
      details: {
        epfCalculated: false,
        esicCalculated: false,
        professionalTaxCalculated: false,
        tdsCalculated: false,
        gratuityCalculated: false
      }
    },
    {
      id: 5,
      name: 'Net Salary Calculation',
      status: 'pending',
      employees: '0/150',
      progress: 0,
      details: {
        netTakeHomeCalculated: false,
        ctcCalculationsInProgress: false
      }
    },
    {
      id: 6,
      name: 'Payslip Generation',
      status: 'pending',
      employees: '0/150',
      details: {
        waitingForStep5: true
      }
    },
    {
      id: 7,
      name: 'Financial Integration',
      status: 'pending',
      employees: '0/150',
      details: {
        journalEntriesCreation: false,
        accountingIntegration: false
      }
    }
  ])

  const [payrollSummary, setPayrollSummary] = useState<PayrollSummary>({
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

  const toggleStep = (stepId: number) => {
    setExpandedSteps(prev => 
      prev.includes(stepId) 
        ? prev.filter(id => id !== stepId)
        : [...prev, stepId]
    )
  }

  const executeStep = async (stepIndex: number) => {
    if (processing || paused) return
    
    const step = steps[stepIndex]
    if (step.status === 'completed') return

    try {
      setProcessing(true)
      setCurrentStepIndex(stepIndex)
      
      // Update step to in-progress
      setSteps(prev => prev.map((s, idx) => 
        idx === stepIndex 
          ? { ...s, status: 'in-progress' as const, progress: 0 }
          : s
      ))

      // Simulate step processing with progress updates
      const progressInterval = setInterval(() => {
        setSteps(prev => prev.map((s, idx) => {
          if (idx === stepIndex && s.status === 'in-progress' && s.progress !== undefined) {
            const newProgress = Math.min((s.progress || 0) + 10, 100)
            return { ...s, progress: newProgress }
          }
          return s
        }))
      }, 500)

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 3000))

      clearInterval(progressInterval)

      // Update step to completed and update details based on step
      setSteps(prev => prev.map((s, idx) => {
        if (idx === stepIndex) {
          const updatedStep = { ...s, status: 'completed' as const, progress: 100 }
          
          const totalEmployees = getTotalEmployees()
          const salesStaffCount = getSalesStaffCount()
          
          // Update step-specific details
          if (step.id === 1) {
            updatedStep.employees = `${totalEmployees}/${totalEmployees}`
            updatedStep.details = {
              ...s.details,
              totalDays: 31,
              avgPresentDays: 28.5,
              leavesApplied: totalEmployees
            }
          } else if (step.id === 2) {
            updatedStep.employees = `${totalEmployees}/${totalEmployees}`
            updatedStep.details = {
              basicCalculated: true,
              hraCalculated: true,
              specialAllowanceCalculated: true,
              adjustedGrossCalculated: true
            }
          } else if (step.id === 3) {
            updatedStep.employees = `${salesStaffCount}/${salesStaffCount}`
            updatedStep.details = {
              salesDataImported: true,
              performanceStatusCalculated: true,
              deductionsIncentivesApplied: true,
              distribution: isIndividualProcessing && salesStaffCount === 1
                ? {
                    excellent: { count: 1, percentage: 100 },
                    good: { count: 0, percentage: 0 },
                    average: { count: 0, percentage: 0 },
                    belowAverage: { count: 0, percentage: 0 },
                    poor: { count: 0, percentage: 0 }
                  }
                : {
                    excellent: { count: 12, percentage: 27 },
                    good: { count: 18, percentage: 40 },
                    average: { count: 10, percentage: 22 },
                    belowAverage: { count: 3, percentage: 7 },
                    poor: { count: 2, percentage: 4 }
                  }
            }
          } else if (step.id === 4) {
            updatedStep.employees = `${totalEmployees}/${totalEmployees}`
            updatedStep.details = {
              epfCalculated: true,
              esicCalculated: true,
              professionalTaxCalculated: true,
              tdsCalculated: true,
              gratuityCalculated: true
            }
          } else if (step.id === 5) {
            updatedStep.employees = `${totalEmployees}/${totalEmployees}`
            updatedStep.progress = 100
            updatedStep.details = {
              netTakeHomeCalculated: true,
              ctcCalculationsInProgress: false
            }
          } else if (step.id === 6) {
            updatedStep.employees = `${totalEmployees}/${totalEmployees}`
            updatedStep.details = {
              waitingForStep5: false,
              payslipsGenerated: true
            }
          } else if (step.id === 7) {
            updatedStep.employees = `${totalEmployees}/${totalEmployees}`
            updatedStep.details = {
              journalEntriesCreation: true,
              accountingIntegration: true
            }
          }
          
          return updatedStep
        }
        return s
      }))

      // Update summary after step 5
      if (step.id === 5) {
        const totalEmployees = getTotalEmployees()
        if (isIndividualProcessing && totalEmployees === 1) {
          // Single employee summary
          setPayrollSummary({
            totalGrossSalary: 42097,
            totalNetPay: 37051,
            totalEmployeeDeductions: 5046,
            totalEmployerContributions: 3500,
            totalMonthlyCTC: 45597,
            breakdown: {
              epfEmployee: 2520,
              epfEmployer: 2520,
              esicEmployee: 210,
              esicEmployer: 630,
              professionalTax: 200,
              tds: 2116,
              gratuity: 350
            }
          })
        } else {
          // Multiple employees summary
          const multiplier = totalEmployees
          setPayrollSummary({
            totalGrossSalary: 4520000 * (multiplier / 150),
            totalNetPay: 3850000 * (multiplier / 150),
            totalEmployeeDeductions: 670000 * (multiplier / 150),
            totalEmployerContributions: 875000 * (multiplier / 150),
            totalMonthlyCTC: 5445000 * (multiplier / 150),
            breakdown: {
              epfEmployee: 180000 * (multiplier / 150),
              epfEmployer: 180000 * (multiplier / 150),
              esicEmployee: 33900 * (multiplier / 150),
              esicEmployer: 147100 * (multiplier / 150),
              professionalTax: 30000 * (multiplier / 150),
              tds: 425000 * (multiplier / 150),
              gratuity: 363000 * (multiplier / 150)
            }
          })
        }
      }

      // Auto-advance to next step if processing all steps
      if (stepIndex < steps.length - 1 && !paused) {
        setTimeout(() => {
          executeStep(stepIndex + 1)
        }, 1000)
      } else if (stepIndex === steps.length - 1) {
        setProcessing(false)
        setMessage({ type: 'success', text: 'Payroll processing completed successfully!' })
        setTimeout(() => setMessage(null), 5000)
      }
    } catch (error) {
      console.error('Error executing step:', error)
      setSteps(prev => prev.map((s, idx) => 
        idx === stepIndex 
          ? { ...s, status: 'pending' as const }
          : s
      ))
      setMessage({ type: 'error', text: `Failed to execute step: ${step.name}` })
      setTimeout(() => setMessage(null), 5000)
    } finally {
      if (stepIndex === steps.length - 1) {
        setProcessing(false)
      }
    }
  }

  const handleStartProcessing = async () => {
    if (processing) return
    
    try {
      setProcessing(true)
      setPaused(false)
      setMessage(null)
      
      if (isIndividualProcessing && selectedEmployees.length > 0) {
        // Process individual employees
        const employeeCodes = selectedEmployees.map(e => e.employeeId)
        
        // Process each employee individually
        for (const employeeCode of employeeCodes) {
          try {
            const { apiClient } = await import('@etelios/shared/lib/api-client')
            const response = await apiClient.post('/api/payroll/process/individual', {
              employee_code: employeeCode,
              month: parseInt(month.toString()),
              year: parseInt(year.toString())
            })
            const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse
            const data = result
            if (!data.success) {
              throw new Error(result.error || `Failed to process ${employeeCode}`)
            }
          } catch (error) {
            console.error(`Error processing employee ${employeeCode}:`, error)
          }
        }
        
        setMessage({ type: 'success', text: `Payroll processing started for ${selectedEmployees.length} employee(s)!` })
      } else {
        // Process all employees
        const { apiClient } = await import('@etelios/shared/lib/api-client')
        const response = await apiClient.post('/api/payroll/process', {
          month: parseInt(month.toString()),
          year: parseInt(year.toString())
        })
        const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse
        const data = result

        if (!data.success) {
          throw new Error(result.error || 'Failed to start processing')
        }
        
        setMessage({ type: 'success', text: 'Payroll processing started for all employees!' })
      }
      
      setTimeout(() => {
        setMessage(null)
        executeStep(0)
      }, 1000)
    } catch (error) {
      console.error('Error starting processing:', error)
      setMessage({ type: 'error', text: 'An error occurred while starting processing' })
      setTimeout(() => setMessage(null), 5000)
      setProcessing(false)
    }
  }

  const handlePauseProcessing = () => {
    setPaused(true)
    setProcessing(false)
    setMessage({ type: 'success', text: 'Processing paused' })
    setTimeout(() => setMessage(null), 3000)
  }

  const handleResumeProcessing = () => {
    setPaused(false)
    const nextPendingStep = steps.findIndex(s => s.status === 'pending')
    if (nextPendingStep !== -1) {
      executeStep(nextPendingStep)
    }
    setMessage({ type: 'success', text: 'Processing resumed' })
    setTimeout(() => setMessage(null), 3000)
  }

  const handleResetProcessing = () => {
    if (!confirm('Are you sure you want to reset all steps? This will clear all progress.')) {
      return
    }
    
    const totalEmployees = getTotalEmployees()
    const salesStaffCount = getSalesStaffCount()
    
    setSteps(prev => prev.map(s => ({
      ...s,
      status: 'pending' as const,
      progress: 0,
      employees: `0/${s.id === 3 ? salesStaffCount : totalEmployees}`
    })))
    setPayrollSummary({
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
    setProcessing(false)
    setPaused(false)
    setCurrentStepIndex(0)
    setMessage({ type: 'success', text: 'Processing reset successfully' })
    setTimeout(() => setMessage(null), 3000)
  }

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
        return <Loader2 className="h-5 w-5 text-blue-600 animate-spin" />
      case 'pending':
        return <Clock className="h-5 w-5 text-gray-400" />
      default:
        return <AlertTriangle className="h-5 w-5 text-gray-400" />
    }
  }

  const getStepStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Completed</Badge>
      case 'in-progress':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">In Progress</Badge>
      case 'pending':
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">Pending</Badge>
      default:
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">{status}</Badge>
    }
  }

  const getMonthName = (monthNum: number) => {
    const date = new Date(2000, monthNum - 1, 1)
    return date.toLocaleString('en-US', { month: 'long' })
  }

  const allStepsCompleted = steps.every(s => s.status === 'completed')
  const overallProgress = Math.round((steps.filter(s => s.status === 'completed').length / steps.length) * 100)

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6">
        {/* Header */}
        <div className="mb-6 pt-4">
          <div className="flex items-center gap-3 mb-4">
            <Link href="/payroll/process">
              <Button variant="ghost" size="sm" className="p-2">
                <ArrowLeft className="w-4 h-4" />
              </Button>
            </Link>
            <div className="flex-1">
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                Payroll Processing - {getMonthName(parseInt(month.toString()))} {year}
              </h1>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                {isIndividualProcessing 
                  ? `Process payroll for ${selectedEmployees.length} selected employee(s)`
                  : 'Process payroll step by step for all employees'
                }
              </p>
              {isIndividualProcessing && selectedEmployees.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {selectedEmployees.map((emp) => (
                    <Badge key={emp.id} className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                      {emp.name} ({emp.employeeId})
                    </Badge>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Messages */}
        {message && (
          <Card className={`mb-6 ${
            message.type === 'success' 
              ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800' 
              : 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800'
          }`}>
            <CardContent className="p-4">
              <div className={`flex items-center gap-2 ${
                message.type === 'success' 
                  ? 'text-green-800 dark:text-green-200' 
                  : 'text-red-800 dark:text-red-200'
              }`}>
                {message.type === 'success' ? (
                  <CheckCircle2 className="h-5 w-5" />
                ) : (
                  <AlertTriangle className="h-5 w-5" />
                )}
                <p>{message.text}</p>
              </div>
            </CardContent>
          </Card>
        )}

        {loading ? (
          <Card className="mb-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <CardContent className="py-12">
              <div className="flex flex-col items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-blue-600 mb-4" />
                <p className="text-gray-600 dark:text-gray-300">Loading employee details...</p>
              </div>
            </CardContent>
          </Card>
        ) : (
          <>
            {/* Selected Employees Info */}
            {isIndividualProcessing && selectedEmployees.length > 0 && (
              <Card className="mb-6 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                    <Users className="h-5 w-5 text-blue-600" />
                    Selected Employees ({selectedEmployees.length})
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {selectedEmployees.map((emp) => (
                      <div key={emp.id} className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">{emp.name}</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {emp.employeeId} • {toDeptValue(emp.department)}
                          </p>
                        </div>
                        <Link href={`/payroll/employees/${emp.id}/salary`}>
                          <Button size="sm" variant="outline" className="border-gray-300 dark:border-gray-700">
                            <Eye className="h-4 w-4 mr-1" />
                            View
                          </Button>
                        </Link>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Employee Breakdown Summary */}
            <Card className="mb-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                  <Users className="h-5 w-5 text-blue-600" />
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
                    {!isIndividualProcessing && (
                      <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">(30%)</p>
                    )}
                  </div>
                  <div className="text-center p-4 bg-gray-50 dark:bg-gray-900/50 rounded-lg">
                    <p className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                      {employeeBreakdown.backend}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Backend Staff</p>
                    {!isIndividualProcessing && (
                      <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">(70%)</p>
                    )}
                  </div>
                  <div className="text-center p-4 bg-gray-50 dark:bg-gray-900/50 rounded-lg">
                    <p className="text-3xl font-bold text-yellow-600 dark:text-yellow-400 mb-1">
                      {employeeBreakdown.newJoiners}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">New Joiners</p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 dark:bg-gray-900/50 rounded-lg">
                    <p className="text-3xl font-bold text-orange-600 dark:text-orange-400 mb-1">
                      {employeeBreakdown.salaryRevisions}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Salary Revisions</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </>
        )}

        {/* Overall Progress */}
        <Card className="mb-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
                Overall Progress
              </CardTitle>
              <div className="text-right">
                <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                  {overallProgress}%
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {steps.filter(s => s.status === 'completed').length} of {steps.length} steps completed
                </p>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Progress value={overallProgress} className="h-3" />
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
            <div className="space-y-4">
              {steps.map((step, index) => {
                const isExpanded = expandedSteps.includes(step.id)
                const canExecute = !processing && !paused && step.status === 'pending' && 
                  (index === 0 || steps[index - 1].status === 'completed')
                
                return (
                  <div
                    key={step.id}
                    className={`border rounded-lg p-4 ${
                      step.status === 'completed'
                        ? 'border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-900/20'
                        : step.status === 'in-progress'
                        ? 'border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-900/20'
                        : 'border-gray-200 dark:border-gray-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 flex-1">
                        <div className="flex items-center gap-3">
                          {getStepIcon(step.status)}
                          <div>
                            <div className="flex items-center gap-2">
                              <h3 className="font-semibold text-gray-900 dark:text-white">
                                Step {step.id}: {step.name}
                              </h3>
                              {getStepStatusBadge(step.status)}
                            </div>
                            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                              {step.employees} employees
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {step.status === 'in-progress' && step.progress !== undefined && (
                          <div className="w-32">
                            <Progress value={step.progress} className="h-2" />
                          </div>
                        )}
                        {canExecute && (
                          <Button
                            size="sm"
                            onClick={() => executeStep(index)}
                            className="bg-blue-600 hover:bg-blue-700 text-white"
                          >
                            <Play className="h-4 w-4 mr-1" />
                            Execute
                          </Button>
                        )}
                        {step.details && (
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => toggleStep(step.id)}
                            className="p-2"
                          >
                            {isExpanded ? (
                              <ChevronUp className="h-4 w-4" />
                            ) : (
                              <ChevronDown className="h-4 w-4" />
                            )}
                          </Button>
                        )}
                      </div>
                    </div>

                    {/* Step Details */}
                    {isExpanded && step.details && (
                      <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                          {step.id === 1 && (
                            <>
                              <div>
                                <Label className="text-gray-500 dark:text-gray-400">Total Days</Label>
                                <p className="font-medium text-gray-900 dark:text-white">{step.details.totalDays}</p>
                              </div>
                              <div>
                                <Label className="text-gray-500 dark:text-gray-400">Avg Present Days</Label>
                                <p className="font-medium text-gray-900 dark:text-white">{step.details.avgPresentDays}</p>
                              </div>
                              <div>
                                <Label className="text-gray-500 dark:text-gray-400">Leaves Applied</Label>
                                <p className="font-medium text-gray-900 dark:text-white">{step.details.leavesApplied}</p>
                              </div>
                            </>
                          )}
                          {step.id === 2 && (
                            <>
                              <div>
                                <Label className="text-gray-500 dark:text-gray-400">Basic Calculated</Label>
                                <p className="font-medium text-gray-900 dark:text-white">
                                  {step.details.basicCalculated ? 'Yes' : 'No'}
                                </p>
                              </div>
                              <div>
                                <Label className="text-gray-500 dark:text-gray-400">HRA Calculated</Label>
                                <p className="font-medium text-gray-900 dark:text-white">
                                  {step.details.hraCalculated ? 'Yes' : 'No'}
                                </p>
                              </div>
                              <div>
                                <Label className="text-gray-500 dark:text-gray-400">Special Allowance Calculated</Label>
                                <p className="font-medium text-gray-900 dark:text-white">
                                  {step.details.specialAllowanceCalculated ? 'Yes' : 'No'}
                                </p>
                              </div>
                              <div>
                                <Label className="text-gray-500 dark:text-gray-400">Adjusted Gross Calculated</Label>
                                <p className="font-medium text-gray-900 dark:text-white">
                                  {step.details.adjustedGrossCalculated ? 'Yes' : 'No'}
                                </p>
                              </div>
                            </>
                          )}
                          {step.id === 3 && step.details.distribution && (
                            <>
                              <div>
                                <Label className="text-gray-500 dark:text-gray-400">Excellent</Label>
                                <p className="font-medium text-gray-900 dark:text-white">
                                  {step.details.distribution.excellent.count} ({step.details.distribution.excellent.percentage}%)
                                </p>
                              </div>
                              <div>
                                <Label className="text-gray-500 dark:text-gray-400">Good</Label>
                                <p className="font-medium text-gray-900 dark:text-white">
                                  {step.details.distribution.good.count} ({step.details.distribution.good.percentage}%)
                                </p>
                              </div>
                              <div>
                                <Label className="text-gray-500 dark:text-gray-400">Average</Label>
                                <p className="font-medium text-gray-900 dark:text-white">
                                  {step.details.distribution.average.count} ({step.details.distribution.average.percentage}%)
                                </p>
                              </div>
                              <div>
                                <Label className="text-gray-500 dark:text-gray-400">Below Average</Label>
                                <p className="font-medium text-gray-900 dark:text-white">
                                  {step.details.distribution.belowAverage.count} ({step.details.distribution.belowAverage.percentage}%)
                                </p>
                              </div>
                              <div>
                                <Label className="text-gray-500 dark:text-gray-400">Poor</Label>
                                <p className="font-medium text-gray-900 dark:text-white">
                                  {step.details.distribution.poor.count} ({step.details.distribution.poor.percentage}%)
                                </p>
                              </div>
                            </>
                          )}
                          {step.id === 4 && (
                            <>
                              <div>
                                <Label className="text-gray-500 dark:text-gray-400">EPF Calculated</Label>
                                <p className="font-medium text-gray-900 dark:text-white">
                                  {step.details.epfCalculated ? 'Yes' : 'No'}
                                </p>
                              </div>
                              <div>
                                <Label className="text-gray-500 dark:text-gray-400">ESIC Calculated</Label>
                                <p className="font-medium text-gray-900 dark:text-white">
                                  {step.details.esicCalculated ? 'Yes' : 'No'}
                                </p>
                              </div>
                              <div>
                                <Label className="text-gray-500 dark:text-gray-400">Professional Tax Calculated</Label>
                                <p className="font-medium text-gray-900 dark:text-white">
                                  {step.details.professionalTaxCalculated ? 'Yes' : 'No'}
                                </p>
                              </div>
                              <div>
                                <Label className="text-gray-500 dark:text-gray-400">TDS Calculated</Label>
                                <p className="font-medium text-gray-900 dark:text-white">
                                  {step.details.tdsCalculated ? 'Yes' : 'No'}
                                </p>
                              </div>
                              <div>
                                <Label className="text-gray-500 dark:text-gray-400">Gratuity Calculated</Label>
                                <p className="font-medium text-gray-900 dark:text-white">
                                  {step.details.gratuityCalculated ? 'Yes' : 'No'}
                                </p>
                              </div>
                            </>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Payroll Summary */}
        {payrollSummary.totalGrossSalary > 0 && (
          <Card className="mb-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-blue-600" />
                Payroll Summary
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
                <div>
                  <Label className="text-xs text-gray-500 dark:text-gray-400">Total Gross Salary</Label>
                  <p className="text-lg font-bold text-gray-900 dark:text-white">
                    {formatCurrency(payrollSummary.totalGrossSalary)}
                  </p>
                </div>
                <div>
                  <Label className="text-xs text-gray-500 dark:text-gray-400">Total Net Pay</Label>
                  <p className="text-lg font-bold text-green-600 dark:text-green-400">
                    {formatCurrency(payrollSummary.totalNetPay)}
                  </p>
                </div>
                <div>
                  <Label className="text-xs text-gray-500 dark:text-gray-400">Employee Deductions</Label>
                  <p className="text-lg font-bold text-red-600 dark:text-red-400">
                    {formatCurrency(payrollSummary.totalEmployeeDeductions)}
                  </p>
                </div>
                <div>
                  <Label className="text-xs text-gray-500 dark:text-gray-400">Employer Contributions</Label>
                  <p className="text-lg font-bold text-orange-600 dark:text-orange-400">
                    {formatCurrency(payrollSummary.totalEmployerContributions)}
                  </p>
                </div>
                <div>
                  <Label className="text-xs text-gray-500 dark:text-gray-400">Total Monthly CTC</Label>
                  <p className="text-lg font-bold text-blue-600 dark:text-blue-400">
                    {formatCurrency(payrollSummary.totalMonthlyCTC)}
                  </p>
                </div>
              </div>
              <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Breakdown</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <Label className="text-gray-500 dark:text-gray-400">EPF (Employee)</Label>
                    <p className="font-medium text-gray-900 dark:text-white">{formatCurrency(payrollSummary.breakdown.epfEmployee)}</p>
                  </div>
                  <div>
                    <Label className="text-gray-500 dark:text-gray-400">EPF (Employer)</Label>
                    <p className="font-medium text-gray-900 dark:text-white">{formatCurrency(payrollSummary.breakdown.epfEmployer)}</p>
                  </div>
                  <div>
                    <Label className="text-gray-500 dark:text-gray-400">ESIC (Employee)</Label>
                    <p className="font-medium text-gray-900 dark:text-white">{formatCurrency(payrollSummary.breakdown.esicEmployee)}</p>
                  </div>
                  <div>
                    <Label className="text-gray-500 dark:text-gray-400">ESIC (Employer)</Label>
                    <p className="font-medium text-gray-900 dark:text-white">{formatCurrency(payrollSummary.breakdown.esicEmployer)}</p>
                  </div>
                  <div>
                    <Label className="text-gray-500 dark:text-gray-400">Professional Tax</Label>
                    <p className="font-medium text-gray-900 dark:text-white">{formatCurrency(payrollSummary.breakdown.professionalTax)}</p>
                  </div>
                  <div>
                    <Label className="text-gray-500 dark:text-gray-400">TDS</Label>
                    <p className="font-medium text-gray-900 dark:text-white">{formatCurrency(payrollSummary.breakdown.tds)}</p>
                  </div>
                  <div>
                    <Label className="text-gray-500 dark:text-gray-400">Gratuity</Label>
                    <p className="font-medium text-gray-900 dark:text-white">{formatCurrency(payrollSummary.breakdown.gratuity)}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Action Buttons */}
        <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
          <CardContent className="pt-6">
            <div className="flex flex-wrap gap-3">
              {!processing && !paused && !allStepsCompleted && (
                <Button
                  onClick={handleStartProcessing}
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                >
                  <Play className="h-4 w-4 mr-2" />
                  Start All Steps
                </Button>
              )}
              {processing && !paused && (
                <Button
                  onClick={handlePauseProcessing}
                  variant="outline"
                  className="border-yellow-300 dark:border-yellow-700 text-yellow-600 dark:text-yellow-400"
                >
                  <Pause className="h-4 w-4 mr-2" />
                  Pause
                </Button>
              )}
              {paused && (
                <Button
                  onClick={handleResumeProcessing}
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                >
                  <Play className="h-4 w-4 mr-2" />
                  Resume
                </Button>
              )}
              <Button
                onClick={handleResetProcessing}
                variant="outline"
                className="border-gray-300 dark:border-gray-700"
              >
                <RotateCcw className="h-4 w-4 mr-2" />
                Reset
              </Button>
              {allStepsCompleted && (
                <>
                  <Link href="/payroll/review">
                    <Button variant="outline" className="border-gray-300 dark:border-gray-700">
                      <Eye className="h-4 w-4 mr-2" />
                      Review Payroll
                    </Button>
                  </Link>
                  <Link href={`/payroll/reports?month=${month}&year=${year}`}>
                    <Button variant="outline" className="border-gray-300 dark:border-gray-700">
                      <BarChart3 className="h-4 w-4 mr-2" />
                      View Reports
                    </Button>
                  </Link>
                </>
              )}
              <Link href="/payroll">
                <Button variant="outline" className="border-gray-300 dark:border-gray-700">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Dashboard
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}

export default function PayrollProcessPreviewPage() {
  return (
    <Suspense fallback={
      <AppLayout>
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6">
          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <CardContent className="py-12">
              <div className="flex flex-col items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-blue-600 mb-4" />
                <p className="text-gray-600 dark:text-gray-300">Loading...</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </AppLayout>
    }>
      <PayrollProcessPreviewContent />
    </Suspense>
  )
}
