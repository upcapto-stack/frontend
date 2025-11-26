'use client'

export const dynamic = 'force-dynamic'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { getPayrollStats, getRecentActivity, getPendingTasks } from '@/lib/services/payroll-api'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  DollarSign, 
  Users, 
  FileText, 
  Lock, 
  BarChart3, 
  Settings, 
  Search, 
  FileCheck, 
  Send, 
  Download, 
  TrendingUp,
  AlertTriangle,
  Clock,
  CheckCircle,
  XCircle,
  Eye,
  Edit,
  ArrowRight,
  Bell,
  User,
  ArrowLeft
} from 'lucide-react'
import { handleBackToShell } from '@/lib/back-navigation'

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

function PayrollDashboardContent() {
  const searchParams = useSearchParams()
  const viewParam = searchParams?.get('view')
  const [userRole, setUserRole] = useState<string | null>(null)
  const [employeeId, setEmployeeId] = useState<string | null>(null)
  const [payrollStats, setPayrollStats] = useState({
    totalEmployees: 150,
    processedThisMonth: 120,
    pendingApprovals: 15,
    lockedPayrolls: 8,
    totalGross: 4520000,
    totalNetPay: 3850000,
    employerCost: 875000,
    totalCTC: 5445000
  })
  const [employeePayrollStats, setEmployeePayrollStats] = useState({
    currentMonthNetPay: 0,
    currentMonthGross: 0,
    ytdNetPay: 0,
    ytdGross: 0,
    lastPayslipDate: null as string | null,
    pendingPayslips: 0
  })
  const [loading, setLoading] = useState(true)

  // Force employee view if view=employee query parameter is present
  const isEmployee = viewParam === 'employee' || userRole?.toLowerCase() === 'employee'

  useEffect(() => {
    const role = getUserRole()
    const empId = getCurrentEmployeeId()
    setUserRole(role)
    setEmployeeId(empId)
  }, [])
  const [recentActivity, setRecentActivity] = useState([
    {
      id: 1,
      type: 'process',
      message: 'Payroll processed for January 2024 - 120 employees',
      time: '10:30 AM',
      date: 'Today'
    },
    {
      id: 2,
      type: 'send',
      message: 'Payslips generated and sent to 115 employees',
      time: '11:00 AM',
      date: 'Today'
    },
    {
      id: 3,
      type: 'approval',
      message: 'Salary revision approved for Rajesh Kumar',
      time: '2:00 PM',
      date: 'Today'
    },
    {
      id: 4,
      type: 'lock',
      message: 'Payroll locked for December 2023',
      time: '3:00 PM',
      date: 'Yesterday'
    },
    {
      id: 5,
      type: 'error',
      message: '5 payslips failed to send, retry scheduled',
      time: '4:00 PM',
      date: 'Yesterday'
    }
  ])
  const [pendingTasks, setPendingTasks] = useState([
    {
      id: 1,
      type: 'approval',
      title: '15 employees pending salary approval',
      action: 'Review Now',
      actionLink: '/payroll/approvals'
    },
    {
      id: 2,
      type: 'error',
      title: '8 payslips failed to send via email',
      action: 'Retry Send',
      actionLink: '/payroll/payslips/send'
    },
    {
      id: 3,
      type: 'approval',
      title: '3 salary revisions pending HR approval',
      action: 'Review',
      actionLink: '/payroll/approvals'
    },
    {
      id: 4,
      type: 'reminder',
      title: 'February payroll processing due in 5 days',
      action: 'Schedule',
      actionLink: '/payroll/process'
    }
  ])
  const [payrollStatus, setPayrollStatus] = useState({
    processed: 120,
    pending: 15,
    failed: 5,
    locked: 8
  })

  useEffect(() => {
    const fetchPayrollData = async () => {
      try {
        setLoading(true)
        
        // Fetch payroll stats
        const statsResult = await getPayrollStats()
        if (statsResult.success && statsResult.data) {
          setPayrollStats({
            totalEmployees: statsResult.data.total_employees || 150,
            processedThisMonth: statsResult.data.processed_this_month || 120,
            pendingApprovals: statsResult.data.pending_approvals || 15,
            lockedPayrolls: statsResult.data.locked_payrolls || 8,
            totalGross: statsResult.data.total_gross || 4520000,
            totalNetPay: statsResult.data.total_net_pay || 3850000,
            employerCost: statsResult.data.employer_cost || 875000,
            totalCTC: statsResult.data.total_ctc || 5445000
          })
        }
        
        // Fetch recent activity
        const activityResult = await getRecentActivity()
        if (activityResult.success && activityResult.data) {
          setRecentActivity(activityResult.data.map((item: any, index: number) => ({
            id: index + 1,
            type: item.type || 'process',
            message: item.message || item.description || '',
            time: item.time || new Date(item.created_at).toLocaleTimeString(),
            date: item.date || 'Today'
          })))
        }
        
        // Fetch pending tasks
        const tasksResult = await getPendingTasks()
        if (tasksResult.success && tasksResult.data) {
          setPendingTasks(tasksResult.data.map((task: any, index: number) => ({
            id: index + 1,
            type: task.type || 'approval',
            title: task.title || task.description || '',
            action: task.action || 'Review Now',
            actionLink: task.actionLink || '/payroll/approvals'
          })))
        }
      } catch (error) {
        console.error('Error fetching payroll data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchPayrollData()
  }, [])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'process':
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'send':
        return <Send className="h-4 w-4 text-blue-600" />
      case 'approval':
        return <FileCheck className="h-4 w-4 text-purple-600" />
      case 'lock':
        return <Lock className="h-4 w-4 text-orange-600" />
      case 'error':
        return <XCircle className="h-4 w-4 text-red-600" />
      default:
        return <Clock className="h-4 w-4 text-gray-600" />
    }
  }

  const getTaskIcon = (type: string) => {
    switch (type) {
      case 'approval':
        return <FileCheck className="h-5 w-5 text-yellow-600" />
      case 'error':
        return <XCircle className="h-5 w-5 text-red-600" />
      case 'reminder':
        return <Clock className="h-5 w-5 text-blue-600" />
      default:
        return <AlertTriangle className="h-5 w-5 text-orange-600" />
    }
  }

  // Employee View
  if (isEmployee) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="w-full max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          {/* Page Title */}
          <div className="mb-6 sm:mb-8 pt-2 sm:pt-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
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
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg">
                  <DollarSign className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                    My Payroll
                  </h1>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    View your payslips and payroll information
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto">
                <Link href="/payroll/payslips?view=employee">
                  <Button className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white">
                    <FileText className="h-4 w-4 mr-2" />
                    My Payslips
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          {loading ? (
            <div className="flex justify-center items-center py-12">
              <div className="text-gray-600 dark:text-gray-400">Loading...</div>
            </div>
          ) : (
            <div className="space-y-6 pb-6">
              {/* Employee Payroll Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                        Current Month Net Pay
                      </CardTitle>
                      <DollarSign className="h-6 w-6 sm:h-8 sm:w-8 text-green-600" />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                      {formatCurrency(employeePayrollStats.currentMonthNetPay || 0)}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      {new Date().toLocaleString('en-US', { month: 'long', year: 'numeric' })}
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                        Current Month Gross
                      </CardTitle>
                      <TrendingUp className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                      {formatCurrency(employeePayrollStats.currentMonthGross || 0)}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Before deductions
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                        YTD Net Pay
                      </CardTitle>
                      <BarChart3 className="h-6 w-6 sm:h-8 sm:w-8 text-purple-600" />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                      {formatCurrency(employeePayrollStats.ytdNetPay || 0)}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Year to date
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                        Last Payslip
                      </CardTitle>
                      <FileText className="h-6 w-6 sm:h-8 sm:w-8 text-orange-600" />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                      {employeePayrollStats.lastPayslipDate 
                        ? new Date(employeePayrollStats.lastPayslipDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
                        : 'N/A'}
                    </div>
                    <Link href="/payroll/payslips?view=employee" className="text-xs text-blue-600 hover:underline">
                      View All Payslips
                    </Link>
                  </CardContent>
                </Card>
              </div>

              {/* Quick Actions */}
              <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
                    Quick Actions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    <Link href="/payroll/payslips?view=employee">
                      <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-blue-200 dark:border-blue-700 hover:border-blue-300 dark:hover:border-blue-600 cursor-pointer transition-all duration-200 h-full">
                        <CardContent className="p-6">
                          <div className="flex items-center gap-3">
                            <div className="p-3 bg-blue-200 dark:bg-blue-800/50 rounded-lg">
                              <FileText className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                            </div>
                            <div>
                              <h3 className="font-semibold text-gray-900 dark:text-white">My Payslips</h3>
                              <p className="text-sm text-gray-600 dark:text-gray-400">View and download payslips</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    )
  }

  // Admin/Manager View
  return (
    <AppLayout>
      <div className="w-full max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        {/* Page Title */}
        <div className="mb-6 sm:mb-8 pt-2 sm:pt-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg">
                <DollarSign className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
Payroll Dashboard
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Manage and track employee payroll processing
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto">
              <Link href="/payroll/process">
                <Button className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Process Payroll
                </Button>
              </Link>
              <Link href="/payroll/settings">
                <Button variant="outline" className="w-full sm:w-auto border-gray-300 dark:border-gray-700">
                  <Settings className="h-4 w-4 mr-2" />
                  <span className="hidden sm:inline">Settings</span>
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-12">
            <div className="text-gray-600 dark:text-gray-400">Loading...</div>
          </div>
        ) : (
          <div className="space-y-6 pb-6">
            {/* Overview Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      👥 Total Employees
                    </CardTitle>
                    <Users className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                    {payrollStats.totalEmployees}
                  </div>
                  <Link href="/payroll/salaries" className="text-xs text-blue-600 hover:underline">
                    View All
                  </Link>
                </CardContent>
              </Card>

              <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
This Month Processed
                    </CardTitle>
                    <CheckCircle className="h-6 w-6 sm:h-8 sm:w-8 text-green-600" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                    {payrollStats.processedThisMonth}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {formatCurrency(payrollStats.totalGross)}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      📄 Pending Approvals
                    </CardTitle>
                    <Clock className="h-6 w-6 sm:h-8 sm:w-8 text-yellow-600" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                    {payrollStats.pendingApprovals}
                  </div>
                  <Link href="/payroll/approvals" className="text-xs text-blue-600 hover:underline">
                    View
                  </Link>
                </CardContent>
              </Card>

              <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      🔒 Locked Payrolls
                    </CardTitle>
                    <Lock className="h-6 w-6 sm:h-8 sm:w-8 text-orange-600" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                    {payrollStats.lockedPayrolls}
                  </div>
                  <Link href="/payroll/locked" className="text-xs text-blue-600 hover:underline">
                    View
                  </Link>
                </CardContent>
              </Card>
            </div>

            {/* Current Month Summary */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
                    Payroll Breakdown
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Total Gross:</span>
                    <span className="text-lg font-semibold text-gray-900 dark:text-white">
                      {formatCurrency(payrollStats.totalGross)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Total Net Pay:</span>
                    <span className="text-lg font-semibold text-green-600 dark:text-green-400">
                      {formatCurrency(payrollStats.totalNetPay)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Employer Cost:</span>
                    <span className="text-lg font-semibold text-gray-900 dark:text-white">
                      {formatCurrency(payrollStats.employerCost)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center pt-2 border-t border-gray-200 dark:border-gray-700">
                    <span className="text-base font-medium text-gray-900 dark:text-white">Total CTC:</span>
                    <span className="text-xl font-bold text-blue-600 dark:text-blue-400">
                      {formatCurrency(payrollStats.totalCTC)}
                    </span>
                  </div>
                  <Link href="/payroll/reports">
                    <Button variant="outline" className="w-full mt-4">
                      View Details
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
                    Payroll Status
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600 dark:text-gray-400">✅ Processed:</span>
                    <span className="text-lg font-semibold text-green-600 dark:text-green-400">
                      {payrollStatus.processed}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600 dark:text-gray-400">⏳ Pending:</span>
                    <span className="text-lg font-semibold text-yellow-600 dark:text-yellow-400">
                      {payrollStatus.pending}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600 dark:text-gray-400">❌ Failed:</span>
                    <span className="text-lg font-semibold text-red-600 dark:text-red-400">
                      {payrollStatus.failed}
                    </span>
                  </div>
                  <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                    <p className="text-sm font-medium text-gray-900 dark:text-white mb-3">
                      Status Distribution
                    </p>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-600 dark:text-gray-400">Approved</span>
                        <div className="flex items-center gap-2">
                          <div className="w-32 h-2 bg-gray-200 dark:bg-gray-700 rounded-full">
                            <div className="w-24 h-2 bg-green-600 rounded-full"></div>
                          </div>
                          <span className="text-xs text-gray-600 dark:text-gray-400">80%</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-600 dark:text-gray-400">Pending</span>
                        <div className="flex items-center gap-2">
                          <div className="w-32 h-2 bg-gray-200 dark:bg-gray-700 rounded-full">
                            <div className="w-12 h-2 bg-yellow-600 rounded-full"></div>
                          </div>
                          <span className="text-xs text-gray-600 dark:text-gray-400">10%</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-600 dark:text-gray-400">Failed</span>
                        <div className="flex items-center gap-2">
                          <div className="w-32 h-2 bg-gray-200 dark:bg-gray-700 rounded-full">
                            <div className="w-6 h-2 bg-red-600 rounded-full"></div>
                          </div>
                          <span className="text-xs text-gray-600 dark:text-gray-400">3%</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-600 dark:text-gray-400">Locked</span>
                        <div className="flex items-center gap-2">
                          <div className="w-32 h-2 bg-gray-200 dark:bg-gray-700 rounded-full">
                            <div className="w-8 h-2 bg-orange-600 rounded-full"></div>
                          </div>
                          <span className="text-xs text-gray-600 dark:text-gray-400">7%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions Bar */}
            <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
                  <Link href="/payroll/process">
                    <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                      <DollarSign className="h-4 w-4 mr-2" />
                      <span className="hidden sm:inline">Process</span>
                    </Button>
                  </Link>
                  <Link href="/payroll/payslips">
                    <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                      <FileText className="h-4 w-4 mr-2" />
                      <span className="hidden sm:inline">Payslips</span>
                    </Button>
                  </Link>
                  <Link href="/payroll/reports">
                    <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                      <BarChart3 className="h-4 w-4 mr-2" />
                      <span className="hidden sm:inline">Reports</span>
                    </Button>
                  </Link>
                  <Link href="/payroll/salaries">
                    <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                      <Search className="h-4 w-4 mr-2" />
                      <span className="hidden sm:inline">Search</span>
                    </Button>
                  </Link>
                  <Link href="/payroll/payslips/send">
                    <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                      <Send className="h-4 w-4 mr-2" />
                      <span className="hidden sm:inline">Send</span>
                    </Button>
                  </Link>
                  <Link href="/payroll/analytics">
                    <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                      <TrendingUp className="h-4 w-4 mr-2" />
                      <span className="hidden sm:inline">Analytics</span>
                    </Button>
                  </Link>
                  <Link href="/payroll/settings">
                    <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                      <Settings className="h-4 w-4 mr-2" />
                      <span className="hidden sm:inline">Settings</span>
                    </Button>
                  </Link>
                  <Link href="/payroll/locked">
                    <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                      <Lock className="h-4 w-4 mr-2" />
                      <span className="hidden sm:inline">Lock</span>
                    </Button>
                  </Link>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-3">
                  <Link href="/payroll/export">
                    <Button variant="outline" className="w-full border-gray-300 dark:border-gray-700">
                      <Download className="h-4 w-4 mr-2" />
                      Export Data
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity Feed */}
            <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
                  Recent Activity Feed
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivity.map((activity, index) => (
                    <div key={activity.id}>
                      {index === 0 && (
                        <div className="flex items-center gap-2 mb-3">
                          <span className="text-sm font-medium text-gray-900 dark:text-white">
                            📅 {activity.date}
                          </span>
                        </div>
                      )}
                      {index > 0 && recentActivity[index - 1].date !== activity.date && (
                        <div className="flex items-center gap-2 my-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                          <span className="text-sm font-medium text-gray-900 dark:text-white">
                            📅 {activity.date}
                          </span>
                        </div>
                      )}
                      <div className="flex items-start gap-3 ml-2">
                        {getActivityIcon(activity.type)}
                        <div className="flex-1">
                          <p className="text-sm text-gray-900 dark:text-white">
                            • {activity.message}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                            {activity.time}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                  <Link href="/payroll/activity">
                    <Button variant="ghost" className="w-full mt-4 text-blue-600 hover:text-blue-700">
                      View All Activity
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* Pending Tasks Alert */}
            <Card className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 shadow-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-yellow-600" />
                    Pending Tasks ({pendingTasks.length})
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {pendingTasks.map((task) => (
                    <div key={task.id} className="flex items-start gap-3 p-3 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
                      {getTaskIcon(task.type)}
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900 dark:text-white mb-2">
                          {task.id}. {task.title}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          <Link href={task.actionLink}>
                            <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                              {task.action}
                            </Button>
                          </Link>
                          <Link href={task.actionLink}>
                            <Button size="sm" variant="outline" className="border-gray-300 dark:border-gray-700">
                              View Details
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                  <Button variant="ghost" className="w-full mt-4 text-gray-600 hover:text-gray-900">
                    Dismiss All
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </AppLayout>
  )
}

export default function PayrollDashboardPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
      </div>
    }>
      <PayrollDashboardContent />
    </Suspense>
  )
}
