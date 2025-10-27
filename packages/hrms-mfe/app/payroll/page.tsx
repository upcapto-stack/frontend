'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { safeFetch, getErrorMessage } from '@/lib/api-utils'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, DollarSign, Users, FileText, Lock, Search, Mail, BarChart3, Settings, AlertTriangle, Clock, CheckCircle, TrendingUp, Download, Eye, Edit, Send, Bell, Calculator, Banknote, Receipt, UserCheck, AlertCircle } from 'lucide-react'

export default function PayrollDashboardPage() {
  const [payrollStats, setPayrollStats] = useState({
    totalEmployees: 150,
    processedThisMonth: 120,
    pendingApprovals: 15,
    lockedPayrolls: 8,
    totalPayroll: 4950000,
    averageSalary: 33000,
    highestSalary: 75000,
    lowestSalary: 18000
  })
  const [loading, setLoading] = useState(true)
  const [recentActivity, setRecentActivity] = useState([])
  const [pendingTasks, setPendingTasks] = useState([])

  // Fetch payroll data from backend
  useEffect(() => {
    const fetchPayrollData = async () => {
      try {
        setLoading(true)
        
        // Fetch payroll statistics
        const statsResult = await safeFetch('/api/payroll/stats')
        
        if (statsResult.success) {
          setPayrollStats(statsResult.data)
        } else {
          console.log('Payroll stats API not available, using mock data:', statsResult.error || statsResult.message)
        }

        // Fetch recent activity
        const activityResult = await safeFetch('/api/payroll/activity')
        
        if (activityResult.success) {
          setRecentActivity(activityResult.data)
        } else {
          console.log('Payroll activity API not available, using mock data:', activityResult.error || activityResult.message)
        }

        // Fetch pending tasks
        const tasksResult = await safeFetch('/api/payroll/pending-tasks')
        
        if (tasksResult.success) {
          setPendingTasks(tasksResult.data)
        } else {
          console.log('Payroll tasks API not available, using mock data:', tasksResult.error || tasksResult.message)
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

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/">
              <Button variant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to HR Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <DollarSign className="h-6 w-6 sm:h-8 sm:w-8 text-green-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">💰 Payroll Management Center</span>
                <span className="sm:hidden">💰 Payroll</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Link href="/payroll/process">
                <Button className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2">
                  <Calculator className="w-4 h-4 mr-1 sm:mr-2" />
                  <span className="hidden sm:inline">Process Payroll</span>
                  <span className="sm:hidden">Process</span>
                </Button>
              </Link>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Complete payroll management and employee compensation system
          </p>
        </div>

        {/* Payroll Overview */}
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg mb-4 sm:mb-6 lg:mb-8">
          <CardHeader className="pb-3 sm:pb-4">
            <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
              📊 Payroll Overview
            </CardTitle>
            <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
              Key payroll metrics and performance indicators
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
              <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                <CardContent className="p-4 text-center">
                  <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                  <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{payrollStats.totalEmployees}</h3>
                  <p className="text-sm text-blue-700 dark:text-blue-300">Total Employees</p>
                  <Link href="/payroll/employees">
                    <Button variant="outline" size="sm" className="mt-2 text-blue-600 hover:text-blue-700 border-blue-300 hover:border-blue-400">
                      View All
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                <CardContent className="p-4 text-center">
                  <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                  <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{payrollStats.processedThisMonth}</h3>
                  <p className="text-sm text-green-700 dark:text-green-300">Processed This Month</p>
                  <Link href="/payroll/processed">
                    <Button variant="outline" size="sm" className="mt-2 text-green-600 hover:text-green-700 border-green-300 hover:border-green-400">
                      View Processed
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 border border-yellow-200 dark:border-yellow-700">
                <CardContent className="p-4 text-center">
                  <Clock className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                  <h3 className="text-2xl font-bold text-yellow-900 dark:text-yellow-100">{payrollStats.pendingApprovals}</h3>
                  <p className="text-sm text-yellow-700 dark:text-yellow-300">Pending Approvals</p>
                  <Link href="/payroll/pending">
                    <Button variant="outline" size="sm" className="mt-2 text-yellow-600 hover:text-yellow-700 border-yellow-300 hover:border-yellow-400">
                      View Pending
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-700">
                <CardContent className="p-4 text-center">
                  <Lock className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                  <h3 className="text-2xl font-bold text-purple-900 dark:text-purple-100">{payrollStats.lockedPayrolls}</h3>
                  <p className="text-sm text-purple-700 dark:text-purple-300">Locked Payrolls</p>
                  <Link href="/payroll/locked">
                    <Button variant="outline" size="sm" className="mt-2 text-purple-600 hover:text-purple-700 border-purple-300 hover:border-purple-400">
                      View Locked
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg mb-4 sm:mb-6 lg:mb-8">
          <CardHeader className="pb-3 sm:pb-4">
            <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
              🚀 Quick Actions
            </CardTitle>
            <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
              Quick access to common payroll operations
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
              <Link href="/payroll/process">
                <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
                  <CardContent className="p-4 text-center">
                    <Calculator className="w-6 h-6 text-green-600 mx-auto mb-2" />
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                      Process Payroll
                    </h3>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Process monthly payroll
                    </p>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/payroll/payslips">
                <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
                  <CardContent className="p-4 text-center">
                    <Receipt className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                      Generate Payslips
                    </h3>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Generate employee payslips
                    </p>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/payroll/reports">
                <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
                  <CardContent className="p-4 text-center">
                    <BarChart3 className="w-6 h-6 text-purple-600 mx-auto mb-2" />
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                      View Reports
                    </h3>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Payroll analytics
                    </p>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/payroll/settings">
                <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
                  <CardContent className="p-4 text-center">
                    <Settings className="w-6 h-6 text-gray-600 mx-auto mb-2" />
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                      Settings
                    </h3>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Payroll settings
                    </p>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/payroll/employees">
                <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
                  <CardContent className="p-4 text-center">
                    <Search className="w-6 h-6 text-orange-600 mx-auto mb-2" />
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                      Search Employee
                    </h3>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Find employee records
                    </p>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/payroll/payslips/send">
                <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
                  <CardContent className="p-4 text-center">
                    <Send className="w-6 h-6 text-teal-600 mx-auto mb-2" />
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                      Send Payslips
                    </h3>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Email payslips to employees
                    </p>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/payroll/analytics">
                <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
                  <CardContent className="p-4 text-center">
                    <TrendingUp className="w-6 h-6 text-pink-600 mx-auto mb-2" />
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                      Analytics
                    </h3>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Payroll analytics
                    </p>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/payroll/lock">
                <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
                  <CardContent className="p-4 text-center">
                    <Lock className="w-6 h-6 text-red-600 mx-auto mb-2" />
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                      Lock Payroll
                    </h3>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Lock monthly payroll
                    </p>
                  </CardContent>
                </Card>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg mb-4 sm:mb-6 lg:mb-8">
          <CardHeader className="pb-3 sm:pb-4">
            <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
              📈 Recent Activity
            </CardTitle>
            <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
              Latest payroll activities and updates
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-3">
              {[
                { activity: 'Payroll processed for January 2024 - 120 employees', time: '2 hours ago', type: 'success' },
                { activity: 'Payslips generated and sent to employees', time: '2 hours ago', type: 'info' },
                { activity: 'Salary revision for John Doe approved', time: '1 day ago', type: 'success' },
                { activity: 'Payroll locked for December 2023', time: '3 days ago', type: 'warning' }
              ].map((item, index) => (
                <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div className={`w-2 h-2 rounded-full ${
                    item.type === 'success' ? 'bg-green-500' : 
                    item.type === 'warning' ? 'bg-yellow-500' : 'bg-blue-500'
                  }`}></div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-700 dark:text-gray-300">{item.activity}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Pending Tasks */}
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
          <CardHeader className="pb-3 sm:pb-4">
            <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
              ⚠️ Pending Tasks
            </CardTitle>
            <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
              Tasks requiring immediate attention
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-3">
              {[
                { task: '15 employees pending salary approval', priority: 'high', action: 'Review' },
                { task: '8 payslips failed to send via email', priority: 'medium', action: 'Retry' },
                { task: '3 salary revisions pending HR approval', priority: 'high', action: 'Approve' },
                { task: 'February payroll processing due in 5 days', priority: 'medium', action: 'Start' }
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <AlertTriangle className={`w-5 h-5 ${
                      item.priority === 'high' ? 'text-red-500' : 'text-yellow-500'
                    }`} />
                    <div>
                      <p className="text-sm text-gray-700 dark:text-gray-300">{item.task}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        Priority: {item.priority}
                      </p>
                    </div>
                  </div>
                  <Button 
                    size="sm" 
                    className={`${
                      item.priority === 'high' ? 'bg-red-600 hover:bg-red-700' : 'bg-yellow-600 hover:bg-yellow-700'
                    } text-white`}
                  >
                    {item.action}
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}