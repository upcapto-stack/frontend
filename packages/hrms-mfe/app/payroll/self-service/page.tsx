'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, User, Download, Mail, MessageSquare, FileText, TrendingUp, Calendar, DollarSign, Building, CreditCard, History, Bell, Smartphone, Laptop, Printer } from 'lucide-react'

export default function EmployeeSelfServicePage() {
  const [employeeData, setEmployeeData] = useState({
    name: 'Dr. Priya Sharma',
    employeeId: 'LENSTRACK-OPT-001',
    department: 'Optometry',
    designation: 'Senior Optometrist',
    location: 'Mumbai Central',
    bankAccount: '1234567890',
    bankName: 'HDFC Bank',
    currentMonth: 'January 2024',
    netTakeHome: 49206,
    lastUpdated: '2024-01-31T12:00:00Z'
  })
  const [payslips, setPayslips] = useState([
    {
      id: 'payslip-001',
      month: 'January 2024',
      netSalary: 49206,
      status: 'Paid',
      generated: '2024-01-31',
      actions: ['view', 'email', 'sms', 'download']
    },
    {
      id: 'payslip-002',
      month: 'December 2023',
      netSalary: 48500,
      status: 'Paid',
      generated: '2023-12-31',
      actions: ['view', 'email', 'sms', 'download']
    },
    {
      id: 'payslip-003',
      month: 'November 2023',
      netSalary: 48500,
      status: 'Paid',
      generated: '2023-11-30',
      actions: ['view', 'email', 'sms', 'download']
    },
    {
      id: 'payslip-004',
      month: 'October 2023',
      netSalary: 47800,
      status: 'Paid',
      generated: '2023-10-31',
      actions: ['view', 'email', 'sms', 'download']
    },
    {
      id: 'payslip-005',
      month: 'September 2023',
      netSalary: 47800,
      status: 'Paid',
      generated: '2023-09-30',
      actions: ['view', 'email', 'sms', 'download']
    }
  ])
  const [salaryBreakdown, setSalaryBreakdown] = useState({
    basicSalary: 22500,
    hra: 11250,
    specialAllowance: 11250,
    variablePay: 5000,
    performanceBonus: 2500,
    totalEarnings: 52500,
    epfEmployee: 2700,
    esicEmployee: 394,
    professionalTax: 200,
    tds: 0,
    totalDeductions: 3294,
    netTakeHome: 49206
  })
  const [salaryHistory, setSalaryHistory] = useState([
    {
      period: 'Jan 2024',
      grossSalary: 52500,
      netTakeHome: 49206,
      ctc: 58288,
      change: 2000,
      changePercentage: 4.0
    },
    {
      period: 'Dec 2023',
      grossSalary: 50500,
      netTakeHome: 48500,
      ctc: 56788,
      change: 0,
      changePercentage: 0.0
    },
    {
      period: 'Nov 2023',
      grossSalary: 50500,
      netTakeHome: 48500,
      ctc: 56788,
      change: 0,
      changePercentage: 0.0
    },
    {
      period: 'Oct 2023',
      grossSalary: 49500,
      netTakeHome: 47800,
      ctc: 55788,
      change: 0,
      changePercentage: 0.0
    },
    {
      period: 'Sep 2023',
      grossSalary: 49500,
      netTakeHome: 47800,
      ctc: 55788,
      change: 0,
      changePercentage: 0.0
    }
  ])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const handleDownloadPayslip = (payslipId: string) => {
    alert(`Downloading payslip ${payslipId}...`)
  }

  const handleEmailPayslip = (payslipId: string) => {
    alert(`Emailing payslip ${payslipId}...`)
  }

  const handleSMSPayslip = (payslipId: string) => {
    alert(`Sending SMS for payslip ${payslipId}...`)
  }

  const handleViewPayslip = (payslipId: string) => {
    alert(`Viewing payslip ${payslipId}...`)
  }

  const handleDownloadAll = () => {
    alert('Downloading all payslips...')
  }

  const handleEmailAll = () => {
    alert('Emailing all payslips...')
  }

  const handleSMSAll = () => {
    alert('Sending SMS for all payslips...')
  }

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/payroll">
              'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, User, Download, Mail, MessageSquare, FileText, TrendingUp, Calendar, DollarSign, Building, CreditCard, History, Bell, Smartphone, Laptop, Printer } from 'lucide-react'

export default function EmployeeSelfServicePage() {
  const [employeeData, setEmployeeData] = useState({
    name: 'Dr. Priya Sharma',
    employeeId: 'LENSTRACK-OPT-001',
    department: 'Optometry',
    designation: 'Senior Optometrist',
    location: 'Mumbai Central',
    bankAccount: '1234567890',
    bankName: 'HDFC Bank',
    currentMonth: 'January 2024',
    netTakeHome: 49206,
    lastUpdated: '2024-01-31T12:00:00Z'
  })
  const [payslips, setPayslips] = useState([
    {
      id: 'payslip-001',
      month: 'January 2024',
      netSalary: 49206,
      status: 'Paid',
      generated: '2024-01-31',
      actions: ['view', 'email', 'sms', 'download']
    },
    {
      id: 'payslip-002',
      month: 'December 2023',
      netSalary: 48500,
      status: 'Paid',
      generated: '2023-12-31',
      actions: ['view', 'email', 'sms', 'download']
    },
    {
      id: 'payslip-003',
      month: 'November 2023',
      netSalary: 48500,
      status: 'Paid',
      generated: '2023-11-30',
      actions: ['view', 'email', 'sms', 'download']
    },
    {
      id: 'payslip-004',
      month: 'October 2023',
      netSalary: 47800,
      status: 'Paid',
      generated: '2023-10-31',
      actions: ['view', 'email', 'sms', 'download']
    },
    {
      id: 'payslip-005',
      month: 'September 2023',
      netSalary: 47800,
      status: 'Paid',
      generated: '2023-09-30',
      actions: ['view', 'email', 'sms', 'download']
    }
  ])
  const [salaryBreakdown, setSalaryBreakdown] = useState({
    basicSalary: 22500,
    hra: 11250,
    specialAllowance: 11250,
    variablePay: 5000,
    performanceBonus: 2500,
    totalEarnings: 52500,
    epfEmployee: 2700,
    esicEmployee: 394,
    professionalTax: 200,
    tds: 0,
    totalDeductions: 3294,
    netTakeHome: 49206
  })
  const [salaryHistory, setSalaryHistory] = useState([
    {
      period: 'Jan 2024',
      grossSalary: 52500,
      netTakeHome: 49206,
      ctc: 58288,
      change: 2000,
      changePercentage: 4.0
    },
    {
      period: 'Dec 2023',
      grossSalary: 50500,
      netTakeHome: 48500,
      ctc: 56788,
      change: 0,
      changePercentage: 0.0
    },
    {
      period: 'Nov 2023',
      grossSalary: 50500,
      netTakeHome: 48500,
      ctc: 56788,
      change: 0,
      changePercentage: 0.0
    },
    {
      period: 'Oct 2023',
      grossSalary: 49500,
      netTakeHome: 47800,
      ctc: 55788,
      change: 0,
      changePercentage: 0.0
    },
    {
      period: 'Sep 2023',
      grossSalary: 49500,
      netTakeHome: 47800,
      ctc: 55788,
      change: 0,
      changePercentage: 0.0
    }
  ])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const handleDownloadPayslip = (payslipId: string) => {
    alert(`Downloading payslip ${payslipId}...`)
  }

  const handleEmailPayslip = (payslipId: string) => {
    alert(`Emailing payslip ${payslipId}...`)
  }

  const handleSMSPayslip = (payslipId: string) => {
    alert(`Sending SMS for payslip ${payslipId}...`)
  }

  const handleViewPayslip = (payslipId: string) => {
    alert(`Viewing payslip ${payslipId}...`)
  }

  const handleDownloadAll = () => {
    alert('Downloading all payslips...')
  }

  const handleEmailAll = () => {
    alert('Emailing all payslips...')
  }

  const handleSMSAll = () => {
    alert('Sending SMS for all payslips...')
  }

  
  const handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoPayrollDashboardspanspanclassNamesmhiddenBackspan = () => {
    console.log('<ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Payroll Dashboard</span>
                <span className="sm:hidden">Back</span> clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Payroll Dashboard</span>
                <span className="sm:hidden">Back</span> functionality
  };
return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/payroll">
              <Buttonvariant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base" onClick={handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoPayrollDashboardspanspanclassNamesmhiddenBackspan}>
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Payroll Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <User className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👤 My Payslips - {employeeData.name}</span>
                <span className="sm:hidden">👤 My Payslips</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleDownloadAll}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Download className="w-4 h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Download All</span>
                <span className="sm:hidden">Download</span>
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Access your payslips and salary information
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Payslip Summary */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Payslip Summary
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Current month payslip overview
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <Calendar className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-blue-900 dark:text-blue-100">{employeeData.currentMonth}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Current Month</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <DollarSign className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-green-900 dark:text-green-100">{formatCurrency(employeeData.netTakeHome)}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Net Take Home</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-700">
                  <CardContent className="p-4 text-center">
                    <CreditCard className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-purple-900 dark:text-purple-100">{employeeData.bankAccount}</h3>
                    <p className="text-sm text-purple-700 dark:text-purple-300">{employeeData.bankName}</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border border-orange-200 dark:border-orange-700">
                  <CardContent className="p-4 text-center">
                    <Bell className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-orange-900 dark:text-orange-100">{formatDate(employeeData.lastUpdated)}</h3>
                    <p className="text-sm text-orange-700 dark:text-orange-300">Last Updated</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Recent Payslips */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📄 Recent Payslips
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Your recent payslip history
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              {/* Desktop Table View */}
              <div className="hidden lg:block overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Month</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Net Salary</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Status</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Generated</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {payslips.map((payslip) => (
                      <tr key={payslip.id} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all duration-300">
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <span className="font-medium text-gray-700 dark:text-gray-300 text-sm sm:text-base">{payslip.month}</span>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <span className="font-medium text-gray-700 dark:text-gray-300 text-sm">{formatCurrency(payslip.netSalary)}</span>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">{payslip.status}</Badge>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <span className="text-gray-600 dark:text-gray-400 text-sm">{formatDate(payslip.generated)}</span>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <div className="flex space-x-1 sm:space-x-2">
                            <Button 
                              onClick={() => handleViewPayslip(payslip.id)}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <FileText className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                            <Button 
                              onClick={() => handleEmailPayslip(payslip.id)}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <Mail className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                            <Button 
                              onClick={() => handleSMSPayslip(payslip.id)}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <MessageSquare className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                            <Button 
                              onClick={() => handleDownloadPayslip(payslip.id)}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <Download className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile/Tablet Card View */}
              <div className="lg:hidden space-y-3">
                {payslips.map((payslip) => (
                  <Card key={payslip.id} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-white text-sm">{payslip.month}</h3>
                          <p className="text-xs text-gray-500 dark:text-gray-400">{formatDate(payslip.generated)}</p>
                        </div>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">{payslip.status}</Badge>
                      </div>
                      
                      <div className="mb-3">
                        <span className="text-gray-500 dark:text-gray-400 text-sm">Net Salary:</span>
                        <p className="font-medium text-gray-900 dark:text-white text-lg">{formatCurrency(payslip.netSalary)}</p>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex space-x-2">
                          <Button 
                            onClick={() => handleViewPayslip(payslip.id)}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <FileText className="h-3 w-3" />
                          </Button>
                          <Button 
                            onClick={() => handleEmailPayslip(payslip.id)}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <Mail className="h-3 w-3" />
                          </Button>
                          <Button 
                            onClick={() => handleSMSPayslip(payslip.id)}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <MessageSquare className="h-3 w-3" />
                          </Button>
                          <Button 
                            onClick={() => handleDownloadPayslip(payslip.id)}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <Download className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Salary Breakdown */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Salary Breakdown (January 2024)
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Detailed salary components and deductions
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Earnings</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Basic Salary:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.basicSalary)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">HRA:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.hra)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Special Allowance:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.specialAllowance)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Variable Pay:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.variablePay)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Performance Bonus:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.performanceBonus)}</span>
                    </div>
                    <div className="flex justify-between border-t pt-2">
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">Total Earnings:</span>
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.totalEarnings)}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Deductions</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">EPF Employee:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.epfEmployee)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">ESIC Employee:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.esicEmployee)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Professional Tax:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.professionalTax)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">TDS:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.tds)}</span>
                    </div>
                    <div className="flex justify-between border-t pt-2">
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">Total Deductions:</span>
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.totalDeductions)}</span>
                    </div>
                    <div className="flex justify-between border-t pt-2">
                      <span className="text-lg font-bold text-gray-900 dark:text-white">Net Take Home:</span>
                      <span className="text-lg font-bold text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.netTakeHome)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Salary Trends */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📈 Salary Trends
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Your salary progression over time
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {salaryHistory.map((entry, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                        <span className="text-sm font-semibold text-blue-600 dark:text-blue-300">{entry.period.split(' ')[0]}</span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{entry.period}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Net: {formatCurrency(entry.netTakeHome)}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(entry.grossSalary)}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Gross</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(entry.ctc)}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">CTC</p>
                    </div>
                    <div className="text-right">
                      {entry.change > 0 ? (
                        <span className="text-sm font-medium text-green-600">+{formatCurrency(entry.change)} (+{entry.changePercentage}%)</span>
                      ) : (
                        <span className="text-sm font-medium text-gray-500">No change</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎯 Quick Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Quick access to common operations
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <Button 
                  onClick={handleDownloadAll}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download Current
                </Button>
                <Button 
                  onClick={handleEmailAll}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Email Payslip
                </Button>
                <Button 
                  onClick={handleSMSAll}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <MessageSquare className="w-4 h-4 mr-2" />
                  SMS Payslip
                </Button>
                'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, User, Download, Mail, MessageSquare, FileText, TrendingUp, Calendar, DollarSign, Building, CreditCard, History, Bell, Smartphone, Laptop, Printer } from 'lucide-react'

export default function EmployeeSelfServicePage() {
  const [employeeData, setEmployeeData] = useState({
    name: 'Dr. Priya Sharma',
    employeeId: 'LENSTRACK-OPT-001',
    department: 'Optometry',
    designation: 'Senior Optometrist',
    location: 'Mumbai Central',
    bankAccount: '1234567890',
    bankName: 'HDFC Bank',
    currentMonth: 'January 2024',
    netTakeHome: 49206,
    lastUpdated: '2024-01-31T12:00:00Z'
  })
  const [payslips, setPayslips] = useState([
    {
      id: 'payslip-001',
      month: 'January 2024',
      netSalary: 49206,
      status: 'Paid',
      generated: '2024-01-31',
      actions: ['view', 'email', 'sms', 'download']
    },
    {
      id: 'payslip-002',
      month: 'December 2023',
      netSalary: 48500,
      status: 'Paid',
      generated: '2023-12-31',
      actions: ['view', 'email', 'sms', 'download']
    },
    {
      id: 'payslip-003',
      month: 'November 2023',
      netSalary: 48500,
      status: 'Paid',
      generated: '2023-11-30',
      actions: ['view', 'email', 'sms', 'download']
    },
    {
      id: 'payslip-004',
      month: 'October 2023',
      netSalary: 47800,
      status: 'Paid',
      generated: '2023-10-31',
      actions: ['view', 'email', 'sms', 'download']
    },
    {
      id: 'payslip-005',
      month: 'September 2023',
      netSalary: 47800,
      status: 'Paid',
      generated: '2023-09-30',
      actions: ['view', 'email', 'sms', 'download']
    }
  ])
  const [salaryBreakdown, setSalaryBreakdown] = useState({
    basicSalary: 22500,
    hra: 11250,
    specialAllowance: 11250,
    variablePay: 5000,
    performanceBonus: 2500,
    totalEarnings: 52500,
    epfEmployee: 2700,
    esicEmployee: 394,
    professionalTax: 200,
    tds: 0,
    totalDeductions: 3294,
    netTakeHome: 49206
  })
  const [salaryHistory, setSalaryHistory] = useState([
    {
      period: 'Jan 2024',
      grossSalary: 52500,
      netTakeHome: 49206,
      ctc: 58288,
      change: 2000,
      changePercentage: 4.0
    },
    {
      period: 'Dec 2023',
      grossSalary: 50500,
      netTakeHome: 48500,
      ctc: 56788,
      change: 0,
      changePercentage: 0.0
    },
    {
      period: 'Nov 2023',
      grossSalary: 50500,
      netTakeHome: 48500,
      ctc: 56788,
      change: 0,
      changePercentage: 0.0
    },
    {
      period: 'Oct 2023',
      grossSalary: 49500,
      netTakeHome: 47800,
      ctc: 55788,
      change: 0,
      changePercentage: 0.0
    },
    {
      period: 'Sep 2023',
      grossSalary: 49500,
      netTakeHome: 47800,
      ctc: 55788,
      change: 0,
      changePercentage: 0.0
    }
  ])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const handleDownloadPayslip = (payslipId: string) => {
    alert(`Downloading payslip ${payslipId}...`)
  }

  const handleEmailPayslip = (payslipId: string) => {
    alert(`Emailing payslip ${payslipId}...`)
  }

  const handleSMSPayslip = (payslipId: string) => {
    alert(`Sending SMS for payslip ${payslipId}...`)
  }

  const handleViewPayslip = (payslipId: string) => {
    alert(`Viewing payslip ${payslipId}...`)
  }

  const handleDownloadAll = () => {
    alert('Downloading all payslips...')
  }

  const handleEmailAll = () => {
    alert('Emailing all payslips...')
  }

  const handleSMSAll = () => {
    alert('Sending SMS for all payslips...')
  }

  
  const handleHistoryclassNamew4h4mr2ViewAll = () => {
    console.log('<History className="w-4 h-4 mr-2" />
                  View All clicked');
    // TODO: Implement <History className="w-4 h-4 mr-2" />
                  View All functionality
  };
return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/payroll">
              'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, User, Download, Mail, MessageSquare, FileText, TrendingUp, Calendar, DollarSign, Building, CreditCard, History, Bell, Smartphone, Laptop, Printer } from 'lucide-react'

export default function EmployeeSelfServicePage() {
  const [employeeData, setEmployeeData] = useState({
    name: 'Dr. Priya Sharma',
    employeeId: 'LENSTRACK-OPT-001',
    department: 'Optometry',
    designation: 'Senior Optometrist',
    location: 'Mumbai Central',
    bankAccount: '1234567890',
    bankName: 'HDFC Bank',
    currentMonth: 'January 2024',
    netTakeHome: 49206,
    lastUpdated: '2024-01-31T12:00:00Z'
  })
  const [payslips, setPayslips] = useState([
    {
      id: 'payslip-001',
      month: 'January 2024',
      netSalary: 49206,
      status: 'Paid',
      generated: '2024-01-31',
      actions: ['view', 'email', 'sms', 'download']
    },
    {
      id: 'payslip-002',
      month: 'December 2023',
      netSalary: 48500,
      status: 'Paid',
      generated: '2023-12-31',
      actions: ['view', 'email', 'sms', 'download']
    },
    {
      id: 'payslip-003',
      month: 'November 2023',
      netSalary: 48500,
      status: 'Paid',
      generated: '2023-11-30',
      actions: ['view', 'email', 'sms', 'download']
    },
    {
      id: 'payslip-004',
      month: 'October 2023',
      netSalary: 47800,
      status: 'Paid',
      generated: '2023-10-31',
      actions: ['view', 'email', 'sms', 'download']
    },
    {
      id: 'payslip-005',
      month: 'September 2023',
      netSalary: 47800,
      status: 'Paid',
      generated: '2023-09-30',
      actions: ['view', 'email', 'sms', 'download']
    }
  ])
  const [salaryBreakdown, setSalaryBreakdown] = useState({
    basicSalary: 22500,
    hra: 11250,
    specialAllowance: 11250,
    variablePay: 5000,
    performanceBonus: 2500,
    totalEarnings: 52500,
    epfEmployee: 2700,
    esicEmployee: 394,
    professionalTax: 200,
    tds: 0,
    totalDeductions: 3294,
    netTakeHome: 49206
  })
  const [salaryHistory, setSalaryHistory] = useState([
    {
      period: 'Jan 2024',
      grossSalary: 52500,
      netTakeHome: 49206,
      ctc: 58288,
      change: 2000,
      changePercentage: 4.0
    },
    {
      period: 'Dec 2023',
      grossSalary: 50500,
      netTakeHome: 48500,
      ctc: 56788,
      change: 0,
      changePercentage: 0.0
    },
    {
      period: 'Nov 2023',
      grossSalary: 50500,
      netTakeHome: 48500,
      ctc: 56788,
      change: 0,
      changePercentage: 0.0
    },
    {
      period: 'Oct 2023',
      grossSalary: 49500,
      netTakeHome: 47800,
      ctc: 55788,
      change: 0,
      changePercentage: 0.0
    },
    {
      period: 'Sep 2023',
      grossSalary: 49500,
      netTakeHome: 47800,
      ctc: 55788,
      change: 0,
      changePercentage: 0.0
    }
  ])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const handleDownloadPayslip = (payslipId: string) => {
    alert(`Downloading payslip ${payslipId}...`)
  }

  const handleEmailPayslip = (payslipId: string) => {
    alert(`Emailing payslip ${payslipId}...`)
  }

  const handleSMSPayslip = (payslipId: string) => {
    alert(`Sending SMS for payslip ${payslipId}...`)
  }

  const handleViewPayslip = (payslipId: string) => {
    alert(`Viewing payslip ${payslipId}...`)
  }

  const handleDownloadAll = () => {
    alert('Downloading all payslips...')
  }

  const handleEmailAll = () => {
    alert('Emailing all payslips...')
  }

  const handleSMSAll = () => {
    alert('Sending SMS for all payslips...')
  }

  
  const handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoPayrollDashboardspanspanclassNamesmhiddenBackspan = () => {
    console.log('<ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Payroll Dashboard</span>
                <span className="sm:hidden">Back</span> clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Payroll Dashboard</span>
                <span className="sm:hidden">Back</span> functionality
  };
return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/payroll">
              <Buttonvariant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base" onClick={handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoPayrollDashboardspanspanclassNamesmhiddenBackspan}>
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Payroll Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <User className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👤 My Payslips - {employeeData.name}</span>
                <span className="sm:hidden">👤 My Payslips</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleDownloadAll}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Download className="w-4 h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Download All</span>
                <span className="sm:hidden">Download</span>
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Access your payslips and salary information
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Payslip Summary */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Payslip Summary
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Current month payslip overview
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <Calendar className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-blue-900 dark:text-blue-100">{employeeData.currentMonth}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Current Month</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <DollarSign className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-green-900 dark:text-green-100">{formatCurrency(employeeData.netTakeHome)}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Net Take Home</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-700">
                  <CardContent className="p-4 text-center">
                    <CreditCard className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-purple-900 dark:text-purple-100">{employeeData.bankAccount}</h3>
                    <p className="text-sm text-purple-700 dark:text-purple-300">{employeeData.bankName}</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border border-orange-200 dark:border-orange-700">
                  <CardContent className="p-4 text-center">
                    <Bell className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-orange-900 dark:text-orange-100">{formatDate(employeeData.lastUpdated)}</h3>
                    <p className="text-sm text-orange-700 dark:text-orange-300">Last Updated</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Recent Payslips */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📄 Recent Payslips
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Your recent payslip history
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              {/* Desktop Table View */}
              <div className="hidden lg:block overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Month</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Net Salary</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Status</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Generated</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {payslips.map((payslip) => (
                      <tr key={payslip.id} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all duration-300">
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <span className="font-medium text-gray-700 dark:text-gray-300 text-sm sm:text-base">{payslip.month}</span>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <span className="font-medium text-gray-700 dark:text-gray-300 text-sm">{formatCurrency(payslip.netSalary)}</span>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">{payslip.status}</Badge>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <span className="text-gray-600 dark:text-gray-400 text-sm">{formatDate(payslip.generated)}</span>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <div className="flex space-x-1 sm:space-x-2">
                            <Button 
                              onClick={() => handleViewPayslip(payslip.id)}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <FileText className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                            <Button 
                              onClick={() => handleEmailPayslip(payslip.id)}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <Mail className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                            <Button 
                              onClick={() => handleSMSPayslip(payslip.id)}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <MessageSquare className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                            <Button 
                              onClick={() => handleDownloadPayslip(payslip.id)}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <Download className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile/Tablet Card View */}
              <div className="lg:hidden space-y-3">
                {payslips.map((payslip) => (
                  <Card key={payslip.id} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-white text-sm">{payslip.month}</h3>
                          <p className="text-xs text-gray-500 dark:text-gray-400">{formatDate(payslip.generated)}</p>
                        </div>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">{payslip.status}</Badge>
                      </div>
                      
                      <div className="mb-3">
                        <span className="text-gray-500 dark:text-gray-400 text-sm">Net Salary:</span>
                        <p className="font-medium text-gray-900 dark:text-white text-lg">{formatCurrency(payslip.netSalary)}</p>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex space-x-2">
                          <Button 
                            onClick={() => handleViewPayslip(payslip.id)}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <FileText className="h-3 w-3" />
                          </Button>
                          <Button 
                            onClick={() => handleEmailPayslip(payslip.id)}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <Mail className="h-3 w-3" />
                          </Button>
                          <Button 
                            onClick={() => handleSMSPayslip(payslip.id)}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <MessageSquare className="h-3 w-3" />
                          </Button>
                          <Button 
                            onClick={() => handleDownloadPayslip(payslip.id)}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <Download className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Salary Breakdown */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Salary Breakdown (January 2024)
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Detailed salary components and deductions
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Earnings</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Basic Salary:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.basicSalary)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">HRA:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.hra)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Special Allowance:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.specialAllowance)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Variable Pay:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.variablePay)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Performance Bonus:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.performanceBonus)}</span>
                    </div>
                    <div className="flex justify-between border-t pt-2">
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">Total Earnings:</span>
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.totalEarnings)}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Deductions</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">EPF Employee:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.epfEmployee)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">ESIC Employee:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.esicEmployee)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Professional Tax:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.professionalTax)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">TDS:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.tds)}</span>
                    </div>
                    <div className="flex justify-between border-t pt-2">
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">Total Deductions:</span>
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.totalDeductions)}</span>
                    </div>
                    <div className="flex justify-between border-t pt-2">
                      <span className="text-lg font-bold text-gray-900 dark:text-white">Net Take Home:</span>
                      <span className="text-lg font-bold text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.netTakeHome)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Salary Trends */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📈 Salary Trends
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Your salary progression over time
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {salaryHistory.map((entry, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                        <span className="text-sm font-semibold text-blue-600 dark:text-blue-300">{entry.period.split(' ')[0]}</span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{entry.period}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Net: {formatCurrency(entry.netTakeHome)}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(entry.grossSalary)}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Gross</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(entry.ctc)}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">CTC</p>
                    </div>
                    <div className="text-right">
                      {entry.change > 0 ? (
                        <span className="text-sm font-medium text-green-600">+{formatCurrency(entry.change)} (+{entry.changePercentage}%)</span>
                      ) : (
                        <span className="text-sm font-medium text-gray-500">No change</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎯 Quick Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Quick access to common operations
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <Button 
                  onClick={handleDownloadAll}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download Current
                </Button>
                <Button 
                  onClick={handleEmailAll}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Email Payslip
                </Button>
                <Button 
                  onClick={handleSMSAll}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <MessageSquare className="w-4 h-4 mr-2" />
                  SMS Payslip
                </Button>
                <Buttonvariant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95" onClick={handleHistoryclassNamew4h4mr2ViewAll}>
                  <History className="w-4 h-4 mr-2" />
                  View All
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}

            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <User className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👤 My Payslips - {employeeData.name}</span>
                <span className="sm:hidden">👤 My Payslips</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleDownloadAll}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Download className="w-4 h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Download All</span>
                <span className="sm:hidden">Download</span>
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Access your payslips and salary information
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Payslip Summary */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Payslip Summary
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Current month payslip overview
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <Calendar className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-blue-900 dark:text-blue-100">{employeeData.currentMonth}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Current Month</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <DollarSign className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-green-900 dark:text-green-100">{formatCurrency(employeeData.netTakeHome)}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Net Take Home</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-700">
                  <CardContent className="p-4 text-center">
                    <CreditCard className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-purple-900 dark:text-purple-100">{employeeData.bankAccount}</h3>
                    <p className="text-sm text-purple-700 dark:text-purple-300">{employeeData.bankName}</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border border-orange-200 dark:border-orange-700">
                  <CardContent className="p-4 text-center">
                    <Bell className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-orange-900 dark:text-orange-100">{formatDate(employeeData.lastUpdated)}</h3>
                    <p className="text-sm text-orange-700 dark:text-orange-300">Last Updated</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Recent Payslips */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📄 Recent Payslips
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Your recent payslip history
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              {/* Desktop Table View */}
              <div className="hidden lg:block overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Month</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Net Salary</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Status</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Generated</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {payslips.map((payslip) => (
                      <tr key={payslip.id} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all duration-300">
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <span className="font-medium text-gray-700 dark:text-gray-300 text-sm sm:text-base">{payslip.month}</span>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <span className="font-medium text-gray-700 dark:text-gray-300 text-sm">{formatCurrency(payslip.netSalary)}</span>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">{payslip.status}</Badge>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <span className="text-gray-600 dark:text-gray-400 text-sm">{formatDate(payslip.generated)}</span>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <div className="flex space-x-1 sm:space-x-2">
                            <Button 
                              onClick={() => handleViewPayslip(payslip.id)}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <FileText className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                            <Button 
                              onClick={() => handleEmailPayslip(payslip.id)}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <Mail className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                            <Button 
                              onClick={() => handleSMSPayslip(payslip.id)}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <MessageSquare className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                            <Button 
                              onClick={() => handleDownloadPayslip(payslip.id)}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <Download className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile/Tablet Card View */}
              <div className="lg:hidden space-y-3">
                {payslips.map((payslip) => (
                  <Card key={payslip.id} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-white text-sm">{payslip.month}</h3>
                          <p className="text-xs text-gray-500 dark:text-gray-400">{formatDate(payslip.generated)}</p>
                        </div>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">{payslip.status}</Badge>
                      </div>
                      
                      <div className="mb-3">
                        <span className="text-gray-500 dark:text-gray-400 text-sm">Net Salary:</span>
                        <p className="font-medium text-gray-900 dark:text-white text-lg">{formatCurrency(payslip.netSalary)}</p>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex space-x-2">
                          <Button 
                            onClick={() => handleViewPayslip(payslip.id)}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <FileText className="h-3 w-3" />
                          </Button>
                          <Button 
                            onClick={() => handleEmailPayslip(payslip.id)}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <Mail className="h-3 w-3" />
                          </Button>
                          <Button 
                            onClick={() => handleSMSPayslip(payslip.id)}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <MessageSquare className="h-3 w-3" />
                          </Button>
                          <Button 
                            onClick={() => handleDownloadPayslip(payslip.id)}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <Download className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Salary Breakdown */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Salary Breakdown (January 2024)
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Detailed salary components and deductions
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Earnings</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Basic Salary:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.basicSalary)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">HRA:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.hra)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Special Allowance:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.specialAllowance)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Variable Pay:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.variablePay)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Performance Bonus:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.performanceBonus)}</span>
                    </div>
                    <div className="flex justify-between border-t pt-2">
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">Total Earnings:</span>
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.totalEarnings)}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Deductions</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">EPF Employee:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.epfEmployee)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">ESIC Employee:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.esicEmployee)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Professional Tax:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.professionalTax)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">TDS:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.tds)}</span>
                    </div>
                    <div className="flex justify-between border-t pt-2">
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">Total Deductions:</span>
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.totalDeductions)}</span>
                    </div>
                    <div className="flex justify-between border-t pt-2">
                      <span className="text-lg font-bold text-gray-900 dark:text-white">Net Take Home:</span>
                      <span className="text-lg font-bold text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.netTakeHome)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Salary Trends */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📈 Salary Trends
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Your salary progression over time
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {salaryHistory.map((entry, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                        <span className="text-sm font-semibold text-blue-600 dark:text-blue-300">{entry.period.split(' ')[0]}</span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{entry.period}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Net: {formatCurrency(entry.netTakeHome)}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(entry.grossSalary)}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Gross</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(entry.ctc)}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">CTC</p>
                    </div>
                    <div className="text-right">
                      {entry.change > 0 ? (
                        <span className="text-sm font-medium text-green-600">+{formatCurrency(entry.change)} (+{entry.changePercentage}%)</span>
                      ) : (
                        <span className="text-sm font-medium text-gray-500">No change</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎯 Quick Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Quick access to common operations
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <Button 
                  onClick={handleDownloadAll}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download Current
                </Button>
                <Button 
                  onClick={handleEmailAll}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Email Payslip
                </Button>
                <Button 
                  onClick={handleSMSAll}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <MessageSquare className="w-4 h-4 mr-2" />
                  SMS Payslip
                </Button>
                'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, User, Download, Mail, MessageSquare, FileText, TrendingUp, Calendar, DollarSign, Building, CreditCard, History, Bell, Smartphone, Laptop, Printer } from 'lucide-react'

export default function EmployeeSelfServicePage() {
  const [employeeData, setEmployeeData] = useState({
    name: 'Dr. Priya Sharma',
    employeeId: 'LENSTRACK-OPT-001',
    department: 'Optometry',
    designation: 'Senior Optometrist',
    location: 'Mumbai Central',
    bankAccount: '1234567890',
    bankName: 'HDFC Bank',
    currentMonth: 'January 2024',
    netTakeHome: 49206,
    lastUpdated: '2024-01-31T12:00:00Z'
  })
  const [payslips, setPayslips] = useState([
    {
      id: 'payslip-001',
      month: 'January 2024',
      netSalary: 49206,
      status: 'Paid',
      generated: '2024-01-31',
      actions: ['view', 'email', 'sms', 'download']
    },
    {
      id: 'payslip-002',
      month: 'December 2023',
      netSalary: 48500,
      status: 'Paid',
      generated: '2023-12-31',
      actions: ['view', 'email', 'sms', 'download']
    },
    {
      id: 'payslip-003',
      month: 'November 2023',
      netSalary: 48500,
      status: 'Paid',
      generated: '2023-11-30',
      actions: ['view', 'email', 'sms', 'download']
    },
    {
      id: 'payslip-004',
      month: 'October 2023',
      netSalary: 47800,
      status: 'Paid',
      generated: '2023-10-31',
      actions: ['view', 'email', 'sms', 'download']
    },
    {
      id: 'payslip-005',
      month: 'September 2023',
      netSalary: 47800,
      status: 'Paid',
      generated: '2023-09-30',
      actions: ['view', 'email', 'sms', 'download']
    }
  ])
  const [salaryBreakdown, setSalaryBreakdown] = useState({
    basicSalary: 22500,
    hra: 11250,
    specialAllowance: 11250,
    variablePay: 5000,
    performanceBonus: 2500,
    totalEarnings: 52500,
    epfEmployee: 2700,
    esicEmployee: 394,
    professionalTax: 200,
    tds: 0,
    totalDeductions: 3294,
    netTakeHome: 49206
  })
  const [salaryHistory, setSalaryHistory] = useState([
    {
      period: 'Jan 2024',
      grossSalary: 52500,
      netTakeHome: 49206,
      ctc: 58288,
      change: 2000,
      changePercentage: 4.0
    },
    {
      period: 'Dec 2023',
      grossSalary: 50500,
      netTakeHome: 48500,
      ctc: 56788,
      change: 0,
      changePercentage: 0.0
    },
    {
      period: 'Nov 2023',
      grossSalary: 50500,
      netTakeHome: 48500,
      ctc: 56788,
      change: 0,
      changePercentage: 0.0
    },
    {
      period: 'Oct 2023',
      grossSalary: 49500,
      netTakeHome: 47800,
      ctc: 55788,
      change: 0,
      changePercentage: 0.0
    },
    {
      period: 'Sep 2023',
      grossSalary: 49500,
      netTakeHome: 47800,
      ctc: 55788,
      change: 0,
      changePercentage: 0.0
    }
  ])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const handleDownloadPayslip = (payslipId: string) => {
    alert(`Downloading payslip ${payslipId}...`)
  }

  const handleEmailPayslip = (payslipId: string) => {
    alert(`Emailing payslip ${payslipId}...`)
  }

  const handleSMSPayslip = (payslipId: string) => {
    alert(`Sending SMS for payslip ${payslipId}...`)
  }

  const handleViewPayslip = (payslipId: string) => {
    alert(`Viewing payslip ${payslipId}...`)
  }

  const handleDownloadAll = () => {
    alert('Downloading all payslips...')
  }

  const handleEmailAll = () => {
    alert('Emailing all payslips...')
  }

  const handleSMSAll = () => {
    alert('Sending SMS for all payslips...')
  }

  
  const handleHistoryclassNamew4h4mr2ViewAll = () => {
    console.log('<History className="w-4 h-4 mr-2" />
                  View All clicked');
    // TODO: Implement <History className="w-4 h-4 mr-2" />
                  View All functionality
  };
return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/payroll">
              <Button variant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Payroll Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <User className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👤 My Payslips - {employeeData.name}</span>
                <span className="sm:hidden">👤 My Payslips</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleDownloadAll}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Download className="w-4 h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Download All</span>
                <span className="sm:hidden">Download</span>
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Access your payslips and salary information
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Payslip Summary */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Payslip Summary
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Current month payslip overview
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <Calendar className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-blue-900 dark:text-blue-100">{employeeData.currentMonth}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Current Month</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <DollarSign className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-green-900 dark:text-green-100">{formatCurrency(employeeData.netTakeHome)}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Net Take Home</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-700">
                  <CardContent className="p-4 text-center">
                    <CreditCard className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-purple-900 dark:text-purple-100">{employeeData.bankAccount}</h3>
                    <p className="text-sm text-purple-700 dark:text-purple-300">{employeeData.bankName}</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border border-orange-200 dark:border-orange-700">
                  <CardContent className="p-4 text-center">
                    <Bell className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-orange-900 dark:text-orange-100">{formatDate(employeeData.lastUpdated)}</h3>
                    <p className="text-sm text-orange-700 dark:text-orange-300">Last Updated</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Recent Payslips */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📄 Recent Payslips
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Your recent payslip history
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              {/* Desktop Table View */}
              <div className="hidden lg:block overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Month</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Net Salary</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Status</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Generated</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {payslips.map((payslip) => (
                      <tr key={payslip.id} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all duration-300">
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <span className="font-medium text-gray-700 dark:text-gray-300 text-sm sm:text-base">{payslip.month}</span>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <span className="font-medium text-gray-700 dark:text-gray-300 text-sm">{formatCurrency(payslip.netSalary)}</span>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">{payslip.status}</Badge>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <span className="text-gray-600 dark:text-gray-400 text-sm">{formatDate(payslip.generated)}</span>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <div className="flex space-x-1 sm:space-x-2">
                            <Button 
                              onClick={() => handleViewPayslip(payslip.id)}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <FileText className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                            <Button 
                              onClick={() => handleEmailPayslip(payslip.id)}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <Mail className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                            <Button 
                              onClick={() => handleSMSPayslip(payslip.id)}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <MessageSquare className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                            <Button 
                              onClick={() => handleDownloadPayslip(payslip.id)}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <Download className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile/Tablet Card View */}
              <div className="lg:hidden space-y-3">
                {payslips.map((payslip) => (
                  <Card key={payslip.id} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-white text-sm">{payslip.month}</h3>
                          <p className="text-xs text-gray-500 dark:text-gray-400">{formatDate(payslip.generated)}</p>
                        </div>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">{payslip.status}</Badge>
                      </div>
                      
                      <div className="mb-3">
                        <span className="text-gray-500 dark:text-gray-400 text-sm">Net Salary:</span>
                        <p className="font-medium text-gray-900 dark:text-white text-lg">{formatCurrency(payslip.netSalary)}</p>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex space-x-2">
                          <Button 
                            onClick={() => handleViewPayslip(payslip.id)}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <FileText className="h-3 w-3" />
                          </Button>
                          <Button 
                            onClick={() => handleEmailPayslip(payslip.id)}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <Mail className="h-3 w-3" />
                          </Button>
                          <Button 
                            onClick={() => handleSMSPayslip(payslip.id)}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <MessageSquare className="h-3 w-3" />
                          </Button>
                          <Button 
                            onClick={() => handleDownloadPayslip(payslip.id)}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <Download className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Salary Breakdown */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Salary Breakdown (January 2024)
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Detailed salary components and deductions
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Earnings</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Basic Salary:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.basicSalary)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">HRA:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.hra)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Special Allowance:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.specialAllowance)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Variable Pay:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.variablePay)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Performance Bonus:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.performanceBonus)}</span>
                    </div>
                    <div className="flex justify-between border-t pt-2">
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">Total Earnings:</span>
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.totalEarnings)}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Deductions</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">EPF Employee:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.epfEmployee)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">ESIC Employee:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.esicEmployee)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Professional Tax:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.professionalTax)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">TDS:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.tds)}</span>
                    </div>
                    <div className="flex justify-between border-t pt-2">
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">Total Deductions:</span>
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.totalDeductions)}</span>
                    </div>
                    <div className="flex justify-between border-t pt-2">
                      <span className="text-lg font-bold text-gray-900 dark:text-white">Net Take Home:</span>
                      <span className="text-lg font-bold text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.netTakeHome)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Salary Trends */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📈 Salary Trends
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Your salary progression over time
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {salaryHistory.map((entry, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                        <span className="text-sm font-semibold text-blue-600 dark:text-blue-300">{entry.period.split(' ')[0]}</span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{entry.period}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Net: {formatCurrency(entry.netTakeHome)}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(entry.grossSalary)}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Gross</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(entry.ctc)}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">CTC</p>
                    </div>
                    <div className="text-right">
                      {entry.change > 0 ? (
                        <span className="text-sm font-medium text-green-600">+{formatCurrency(entry.change)} (+{entry.changePercentage}%)</span>
                      ) : (
                        <span className="text-sm font-medium text-gray-500">No change</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎯 Quick Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Quick access to common operations
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <Button 
                  onClick={handleDownloadAll}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download Current
                </Button>
                <Button 
                  onClick={handleEmailAll}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Email Payslip
                </Button>
                <Button 
                  onClick={handleSMSAll}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <MessageSquare className="w-4 h-4 mr-2" />
                  SMS Payslip
                </Button>
                <Buttonvariant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95" onClick={handleHistoryclassNamew4h4mr2ViewAll}>
                  <History className="w-4 h-4 mr-2" />
                  View All
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}

              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}

              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}

            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <User className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👤 My Payslips - {employeeData.name}</span>
                <span className="sm:hidden">👤 My Payslips</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleDownloadAll}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Download className="w-4 h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Download All</span>
                <span className="sm:hidden">Download</span>
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Access your payslips and salary information
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Payslip Summary */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Payslip Summary
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Current month payslip overview
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <Calendar className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-blue-900 dark:text-blue-100">{employeeData.currentMonth}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Current Month</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <DollarSign className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-green-900 dark:text-green-100">{formatCurrency(employeeData.netTakeHome)}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Net Take Home</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-700">
                  <CardContent className="p-4 text-center">
                    <CreditCard className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-purple-900 dark:text-purple-100">{employeeData.bankAccount}</h3>
                    <p className="text-sm text-purple-700 dark:text-purple-300">{employeeData.bankName}</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border border-orange-200 dark:border-orange-700">
                  <CardContent className="p-4 text-center">
                    <Bell className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-orange-900 dark:text-orange-100">{formatDate(employeeData.lastUpdated)}</h3>
                    <p className="text-sm text-orange-700 dark:text-orange-300">Last Updated</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Recent Payslips */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📄 Recent Payslips
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Your recent payslip history
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              {/* Desktop Table View */}
              <div className="hidden lg:block overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Month</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Net Salary</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Status</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Generated</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {payslips.map((payslip) => (
                      <tr key={payslip.id} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all duration-300">
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <span className="font-medium text-gray-700 dark:text-gray-300 text-sm sm:text-base">{payslip.month}</span>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <span className="font-medium text-gray-700 dark:text-gray-300 text-sm">{formatCurrency(payslip.netSalary)}</span>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">{payslip.status}</Badge>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <span className="text-gray-600 dark:text-gray-400 text-sm">{formatDate(payslip.generated)}</span>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <div className="flex space-x-1 sm:space-x-2">
                            <Button 
                              onClick={() => handleViewPayslip(payslip.id)}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <FileText className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                            <Button 
                              onClick={() => handleEmailPayslip(payslip.id)}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <Mail className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                            <Button 
                              onClick={() => handleSMSPayslip(payslip.id)}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <MessageSquare className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                            <Button 
                              onClick={() => handleDownloadPayslip(payslip.id)}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <Download className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile/Tablet Card View */}
              <div className="lg:hidden space-y-3">
                {payslips.map((payslip) => (
                  <Card key={payslip.id} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-white text-sm">{payslip.month}</h3>
                          <p className="text-xs text-gray-500 dark:text-gray-400">{formatDate(payslip.generated)}</p>
                        </div>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">{payslip.status}</Badge>
                      </div>
                      
                      <div className="mb-3">
                        <span className="text-gray-500 dark:text-gray-400 text-sm">Net Salary:</span>
                        <p className="font-medium text-gray-900 dark:text-white text-lg">{formatCurrency(payslip.netSalary)}</p>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex space-x-2">
                          <Button 
                            onClick={() => handleViewPayslip(payslip.id)}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <FileText className="h-3 w-3" />
                          </Button>
                          <Button 
                            onClick={() => handleEmailPayslip(payslip.id)}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <Mail className="h-3 w-3" />
                          </Button>
                          <Button 
                            onClick={() => handleSMSPayslip(payslip.id)}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <MessageSquare className="h-3 w-3" />
                          </Button>
                          <Button 
                            onClick={() => handleDownloadPayslip(payslip.id)}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <Download className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Salary Breakdown */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Salary Breakdown (January 2024)
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Detailed salary components and deductions
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Earnings</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Basic Salary:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.basicSalary)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">HRA:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.hra)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Special Allowance:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.specialAllowance)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Variable Pay:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.variablePay)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Performance Bonus:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.performanceBonus)}</span>
                    </div>
                    <div className="flex justify-between border-t pt-2">
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">Total Earnings:</span>
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.totalEarnings)}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Deductions</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">EPF Employee:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.epfEmployee)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">ESIC Employee:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.esicEmployee)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Professional Tax:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.professionalTax)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">TDS:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.tds)}</span>
                    </div>
                    <div className="flex justify-between border-t pt-2">
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">Total Deductions:</span>
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.totalDeductions)}</span>
                    </div>
                    <div className="flex justify-between border-t pt-2">
                      <span className="text-lg font-bold text-gray-900 dark:text-white">Net Take Home:</span>
                      <span className="text-lg font-bold text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.netTakeHome)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Salary Trends */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📈 Salary Trends
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Your salary progression over time
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {salaryHistory.map((entry, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                        <span className="text-sm font-semibold text-blue-600 dark:text-blue-300">{entry.period.split(' ')[0]}</span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{entry.period}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Net: {formatCurrency(entry.netTakeHome)}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(entry.grossSalary)}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Gross</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(entry.ctc)}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">CTC</p>
                    </div>
                    <div className="text-right">
                      {entry.change > 0 ? (
                        <span className="text-sm font-medium text-green-600">+{formatCurrency(entry.change)} (+{entry.changePercentage}%)</span>
                      ) : (
                        <span className="text-sm font-medium text-gray-500">No change</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎯 Quick Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Quick access to common operations
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <Button 
                  onClick={handleDownloadAll}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download Current
                </Button>
                <Button 
                  onClick={handleEmailAll}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Email Payslip
                </Button>
                <Button 
                  onClick={handleSMSAll}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <MessageSquare className="w-4 h-4 mr-2" />
                  SMS Payslip
                </Button>
                'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, User, Download, Mail, MessageSquare, FileText, TrendingUp, Calendar, DollarSign, Building, CreditCard, History, Bell, Smartphone, Laptop, Printer } from 'lucide-react'

export default function EmployeeSelfServicePage() {
  const [employeeData, setEmployeeData] = useState({
    name: 'Dr. Priya Sharma',
    employeeId: 'LENSTRACK-OPT-001',
    department: 'Optometry',
    designation: 'Senior Optometrist',
    location: 'Mumbai Central',
    bankAccount: '1234567890',
    bankName: 'HDFC Bank',
    currentMonth: 'January 2024',
    netTakeHome: 49206,
    lastUpdated: '2024-01-31T12:00:00Z'
  })
  const [payslips, setPayslips] = useState([
    {
      id: 'payslip-001',
      month: 'January 2024',
      netSalary: 49206,
      status: 'Paid',
      generated: '2024-01-31',
      actions: ['view', 'email', 'sms', 'download']
    },
    {
      id: 'payslip-002',
      month: 'December 2023',
      netSalary: 48500,
      status: 'Paid',
      generated: '2023-12-31',
      actions: ['view', 'email', 'sms', 'download']
    },
    {
      id: 'payslip-003',
      month: 'November 2023',
      netSalary: 48500,
      status: 'Paid',
      generated: '2023-11-30',
      actions: ['view', 'email', 'sms', 'download']
    },
    {
      id: 'payslip-004',
      month: 'October 2023',
      netSalary: 47800,
      status: 'Paid',
      generated: '2023-10-31',
      actions: ['view', 'email', 'sms', 'download']
    },
    {
      id: 'payslip-005',
      month: 'September 2023',
      netSalary: 47800,
      status: 'Paid',
      generated: '2023-09-30',
      actions: ['view', 'email', 'sms', 'download']
    }
  ])
  const [salaryBreakdown, setSalaryBreakdown] = useState({
    basicSalary: 22500,
    hra: 11250,
    specialAllowance: 11250,
    variablePay: 5000,
    performanceBonus: 2500,
    totalEarnings: 52500,
    epfEmployee: 2700,
    esicEmployee: 394,
    professionalTax: 200,
    tds: 0,
    totalDeductions: 3294,
    netTakeHome: 49206
  })
  const [salaryHistory, setSalaryHistory] = useState([
    {
      period: 'Jan 2024',
      grossSalary: 52500,
      netTakeHome: 49206,
      ctc: 58288,
      change: 2000,
      changePercentage: 4.0
    },
    {
      period: 'Dec 2023',
      grossSalary: 50500,
      netTakeHome: 48500,
      ctc: 56788,
      change: 0,
      changePercentage: 0.0
    },
    {
      period: 'Nov 2023',
      grossSalary: 50500,
      netTakeHome: 48500,
      ctc: 56788,
      change: 0,
      changePercentage: 0.0
    },
    {
      period: 'Oct 2023',
      grossSalary: 49500,
      netTakeHome: 47800,
      ctc: 55788,
      change: 0,
      changePercentage: 0.0
    },
    {
      period: 'Sep 2023',
      grossSalary: 49500,
      netTakeHome: 47800,
      ctc: 55788,
      change: 0,
      changePercentage: 0.0
    }
  ])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const handleDownloadPayslip = (payslipId: string) => {
    alert(`Downloading payslip ${payslipId}...`)
  }

  const handleEmailPayslip = (payslipId: string) => {
    alert(`Emailing payslip ${payslipId}...`)
  }

  const handleSMSPayslip = (payslipId: string) => {
    alert(`Sending SMS for payslip ${payslipId}...`)
  }

  const handleViewPayslip = (payslipId: string) => {
    alert(`Viewing payslip ${payslipId}...`)
  }

  const handleDownloadAll = () => {
    alert('Downloading all payslips...')
  }

  const handleEmailAll = () => {
    alert('Emailing all payslips...')
  }

  const handleSMSAll = () => {
    alert('Sending SMS for all payslips...')
  }

  
  const handleHistoryclassNamew4h4mr2ViewAll = () => {
    console.log('<History className="w-4 h-4 mr-2" />
                  View All clicked');
    // TODO: Implement <History className="w-4 h-4 mr-2" />
                  View All functionality
  };
return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/payroll">
              'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, User, Download, Mail, MessageSquare, FileText, TrendingUp, Calendar, DollarSign, Building, CreditCard, History, Bell, Smartphone, Laptop, Printer } from 'lucide-react'

export default function EmployeeSelfServicePage() {
  const [employeeData, setEmployeeData] = useState({
    name: 'Dr. Priya Sharma',
    employeeId: 'LENSTRACK-OPT-001',
    department: 'Optometry',
    designation: 'Senior Optometrist',
    location: 'Mumbai Central',
    bankAccount: '1234567890',
    bankName: 'HDFC Bank',
    currentMonth: 'January 2024',
    netTakeHome: 49206,
    lastUpdated: '2024-01-31T12:00:00Z'
  })
  const [payslips, setPayslips] = useState([
    {
      id: 'payslip-001',
      month: 'January 2024',
      netSalary: 49206,
      status: 'Paid',
      generated: '2024-01-31',
      actions: ['view', 'email', 'sms', 'download']
    },
    {
      id: 'payslip-002',
      month: 'December 2023',
      netSalary: 48500,
      status: 'Paid',
      generated: '2023-12-31',
      actions: ['view', 'email', 'sms', 'download']
    },
    {
      id: 'payslip-003',
      month: 'November 2023',
      netSalary: 48500,
      status: 'Paid',
      generated: '2023-11-30',
      actions: ['view', 'email', 'sms', 'download']
    },
    {
      id: 'payslip-004',
      month: 'October 2023',
      netSalary: 47800,
      status: 'Paid',
      generated: '2023-10-31',
      actions: ['view', 'email', 'sms', 'download']
    },
    {
      id: 'payslip-005',
      month: 'September 2023',
      netSalary: 47800,
      status: 'Paid',
      generated: '2023-09-30',
      actions: ['view', 'email', 'sms', 'download']
    }
  ])
  const [salaryBreakdown, setSalaryBreakdown] = useState({
    basicSalary: 22500,
    hra: 11250,
    specialAllowance: 11250,
    variablePay: 5000,
    performanceBonus: 2500,
    totalEarnings: 52500,
    epfEmployee: 2700,
    esicEmployee: 394,
    professionalTax: 200,
    tds: 0,
    totalDeductions: 3294,
    netTakeHome: 49206
  })
  const [salaryHistory, setSalaryHistory] = useState([
    {
      period: 'Jan 2024',
      grossSalary: 52500,
      netTakeHome: 49206,
      ctc: 58288,
      change: 2000,
      changePercentage: 4.0
    },
    {
      period: 'Dec 2023',
      grossSalary: 50500,
      netTakeHome: 48500,
      ctc: 56788,
      change: 0,
      changePercentage: 0.0
    },
    {
      period: 'Nov 2023',
      grossSalary: 50500,
      netTakeHome: 48500,
      ctc: 56788,
      change: 0,
      changePercentage: 0.0
    },
    {
      period: 'Oct 2023',
      grossSalary: 49500,
      netTakeHome: 47800,
      ctc: 55788,
      change: 0,
      changePercentage: 0.0
    },
    {
      period: 'Sep 2023',
      grossSalary: 49500,
      netTakeHome: 47800,
      ctc: 55788,
      change: 0,
      changePercentage: 0.0
    }
  ])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const handleDownloadPayslip = (payslipId: string) => {
    alert(`Downloading payslip ${payslipId}...`)
  }

  const handleEmailPayslip = (payslipId: string) => {
    alert(`Emailing payslip ${payslipId}...`)
  }

  const handleSMSPayslip = (payslipId: string) => {
    alert(`Sending SMS for payslip ${payslipId}...`)
  }

  const handleViewPayslip = (payslipId: string) => {
    alert(`Viewing payslip ${payslipId}...`)
  }

  const handleDownloadAll = () => {
    alert('Downloading all payslips...')
  }

  const handleEmailAll = () => {
    alert('Emailing all payslips...')
  }

  const handleSMSAll = () => {
    alert('Sending SMS for all payslips...')
  }

  
  const handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoPayrollDashboardspanspanclassNamesmhiddenBackspan = () => {
    console.log('<ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Payroll Dashboard</span>
                <span className="sm:hidden">Back</span> clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Payroll Dashboard</span>
                <span className="sm:hidden">Back</span> functionality
  };
return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/payroll">
              'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, User, Download, Mail, MessageSquare, FileText, TrendingUp, Calendar, DollarSign, Building, CreditCard, History, Bell, Smartphone, Laptop, Printer } from 'lucide-react'

export default function EmployeeSelfServicePage() {
  const [employeeData, setEmployeeData] = useState({
    name: 'Dr. Priya Sharma',
    employeeId: 'LENSTRACK-OPT-001',
    department: 'Optometry',
    designation: 'Senior Optometrist',
    location: 'Mumbai Central',
    bankAccount: '1234567890',
    bankName: 'HDFC Bank',
    currentMonth: 'January 2024',
    netTakeHome: 49206,
    lastUpdated: '2024-01-31T12:00:00Z'
  })
  const [payslips, setPayslips] = useState([
    {
      id: 'payslip-001',
      month: 'January 2024',
      netSalary: 49206,
      status: 'Paid',
      generated: '2024-01-31',
      actions: ['view', 'email', 'sms', 'download']
    },
    {
      id: 'payslip-002',
      month: 'December 2023',
      netSalary: 48500,
      status: 'Paid',
      generated: '2023-12-31',
      actions: ['view', 'email', 'sms', 'download']
    },
    {
      id: 'payslip-003',
      month: 'November 2023',
      netSalary: 48500,
      status: 'Paid',
      generated: '2023-11-30',
      actions: ['view', 'email', 'sms', 'download']
    },
    {
      id: 'payslip-004',
      month: 'October 2023',
      netSalary: 47800,
      status: 'Paid',
      generated: '2023-10-31',
      actions: ['view', 'email', 'sms', 'download']
    },
    {
      id: 'payslip-005',
      month: 'September 2023',
      netSalary: 47800,
      status: 'Paid',
      generated: '2023-09-30',
      actions: ['view', 'email', 'sms', 'download']
    }
  ])
  const [salaryBreakdown, setSalaryBreakdown] = useState({
    basicSalary: 22500,
    hra: 11250,
    specialAllowance: 11250,
    variablePay: 5000,
    performanceBonus: 2500,
    totalEarnings: 52500,
    epfEmployee: 2700,
    esicEmployee: 394,
    professionalTax: 200,
    tds: 0,
    totalDeductions: 3294,
    netTakeHome: 49206
  })
  const [salaryHistory, setSalaryHistory] = useState([
    {
      period: 'Jan 2024',
      grossSalary: 52500,
      netTakeHome: 49206,
      ctc: 58288,
      change: 2000,
      changePercentage: 4.0
    },
    {
      period: 'Dec 2023',
      grossSalary: 50500,
      netTakeHome: 48500,
      ctc: 56788,
      change: 0,
      changePercentage: 0.0
    },
    {
      period: 'Nov 2023',
      grossSalary: 50500,
      netTakeHome: 48500,
      ctc: 56788,
      change: 0,
      changePercentage: 0.0
    },
    {
      period: 'Oct 2023',
      grossSalary: 49500,
      netTakeHome: 47800,
      ctc: 55788,
      change: 0,
      changePercentage: 0.0
    },
    {
      period: 'Sep 2023',
      grossSalary: 49500,
      netTakeHome: 47800,
      ctc: 55788,
      change: 0,
      changePercentage: 0.0
    }
  ])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const handleDownloadPayslip = (payslipId: string) => {
    alert(`Downloading payslip ${payslipId}...`)
  }

  const handleEmailPayslip = (payslipId: string) => {
    alert(`Emailing payslip ${payslipId}...`)
  }

  const handleSMSPayslip = (payslipId: string) => {
    alert(`Sending SMS for payslip ${payslipId}...`)
  }

  const handleViewPayslip = (payslipId: string) => {
    alert(`Viewing payslip ${payslipId}...`)
  }

  const handleDownloadAll = () => {
    alert('Downloading all payslips...')
  }

  const handleEmailAll = () => {
    alert('Emailing all payslips...')
  }

  const handleSMSAll = () => {
    alert('Sending SMS for all payslips...')
  }

  
  const handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoPayrollDashboardspanspanclassNamesmhiddenBackspan = () => {
    console.log('<ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Payroll Dashboard</span>
                <span className="sm:hidden">Back</span> clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Payroll Dashboard</span>
                <span className="sm:hidden">Back</span> functionality
  };
return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/payroll">
              <Buttonvariant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base" onClick={handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoPayrollDashboardspanspanclassNamesmhiddenBackspan}>
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Payroll Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <User className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👤 My Payslips - {employeeData.name}</span>
                <span className="sm:hidden">👤 My Payslips</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleDownloadAll}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Download className="w-4 h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Download All</span>
                <span className="sm:hidden">Download</span>
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Access your payslips and salary information
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Payslip Summary */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Payslip Summary
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Current month payslip overview
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <Calendar className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-blue-900 dark:text-blue-100">{employeeData.currentMonth}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Current Month</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <DollarSign className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-green-900 dark:text-green-100">{formatCurrency(employeeData.netTakeHome)}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Net Take Home</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-700">
                  <CardContent className="p-4 text-center">
                    <CreditCard className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-purple-900 dark:text-purple-100">{employeeData.bankAccount}</h3>
                    <p className="text-sm text-purple-700 dark:text-purple-300">{employeeData.bankName}</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border border-orange-200 dark:border-orange-700">
                  <CardContent className="p-4 text-center">
                    <Bell className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-orange-900 dark:text-orange-100">{formatDate(employeeData.lastUpdated)}</h3>
                    <p className="text-sm text-orange-700 dark:text-orange-300">Last Updated</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Recent Payslips */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📄 Recent Payslips
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Your recent payslip history
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              {/* Desktop Table View */}
              <div className="hidden lg:block overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Month</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Net Salary</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Status</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Generated</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {payslips.map((payslip) => (
                      <tr key={payslip.id} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all duration-300">
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <span className="font-medium text-gray-700 dark:text-gray-300 text-sm sm:text-base">{payslip.month}</span>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <span className="font-medium text-gray-700 dark:text-gray-300 text-sm">{formatCurrency(payslip.netSalary)}</span>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">{payslip.status}</Badge>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <span className="text-gray-600 dark:text-gray-400 text-sm">{formatDate(payslip.generated)}</span>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <div className="flex space-x-1 sm:space-x-2">
                            <Button 
                              onClick={() => handleViewPayslip(payslip.id)}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <FileText className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                            <Button 
                              onClick={() => handleEmailPayslip(payslip.id)}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <Mail className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                            <Button 
                              onClick={() => handleSMSPayslip(payslip.id)}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <MessageSquare className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                            <Button 
                              onClick={() => handleDownloadPayslip(payslip.id)}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <Download className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile/Tablet Card View */}
              <div className="lg:hidden space-y-3">
                {payslips.map((payslip) => (
                  <Card key={payslip.id} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-white text-sm">{payslip.month}</h3>
                          <p className="text-xs text-gray-500 dark:text-gray-400">{formatDate(payslip.generated)}</p>
                        </div>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">{payslip.status}</Badge>
                      </div>
                      
                      <div className="mb-3">
                        <span className="text-gray-500 dark:text-gray-400 text-sm">Net Salary:</span>
                        <p className="font-medium text-gray-900 dark:text-white text-lg">{formatCurrency(payslip.netSalary)}</p>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex space-x-2">
                          <Button 
                            onClick={() => handleViewPayslip(payslip.id)}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <FileText className="h-3 w-3" />
                          </Button>
                          <Button 
                            onClick={() => handleEmailPayslip(payslip.id)}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <Mail className="h-3 w-3" />
                          </Button>
                          <Button 
                            onClick={() => handleSMSPayslip(payslip.id)}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <MessageSquare className="h-3 w-3" />
                          </Button>
                          <Button 
                            onClick={() => handleDownloadPayslip(payslip.id)}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <Download className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Salary Breakdown */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Salary Breakdown (January 2024)
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Detailed salary components and deductions
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Earnings</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Basic Salary:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.basicSalary)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">HRA:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.hra)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Special Allowance:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.specialAllowance)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Variable Pay:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.variablePay)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Performance Bonus:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.performanceBonus)}</span>
                    </div>
                    <div className="flex justify-between border-t pt-2">
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">Total Earnings:</span>
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.totalEarnings)}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Deductions</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">EPF Employee:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.epfEmployee)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">ESIC Employee:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.esicEmployee)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Professional Tax:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.professionalTax)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">TDS:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.tds)}</span>
                    </div>
                    <div className="flex justify-between border-t pt-2">
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">Total Deductions:</span>
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.totalDeductions)}</span>
                    </div>
                    <div className="flex justify-between border-t pt-2">
                      <span className="text-lg font-bold text-gray-900 dark:text-white">Net Take Home:</span>
                      <span className="text-lg font-bold text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.netTakeHome)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Salary Trends */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📈 Salary Trends
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Your salary progression over time
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {salaryHistory.map((entry, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                        <span className="text-sm font-semibold text-blue-600 dark:text-blue-300">{entry.period.split(' ')[0]}</span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{entry.period}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Net: {formatCurrency(entry.netTakeHome)}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(entry.grossSalary)}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Gross</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(entry.ctc)}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">CTC</p>
                    </div>
                    <div className="text-right">
                      {entry.change > 0 ? (
                        <span className="text-sm font-medium text-green-600">+{formatCurrency(entry.change)} (+{entry.changePercentage}%)</span>
                      ) : (
                        <span className="text-sm font-medium text-gray-500">No change</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎯 Quick Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Quick access to common operations
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <Button 
                  onClick={handleDownloadAll}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download Current
                </Button>
                <Button 
                  onClick={handleEmailAll}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Email Payslip
                </Button>
                <Button 
                  onClick={handleSMSAll}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <MessageSquare className="w-4 h-4 mr-2" />
                  SMS Payslip
                </Button>
                <Button 
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <History className="w-4 h-4 mr-2" />
                  View All
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}

            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <User className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👤 My Payslips - {employeeData.name}</span>
                <span className="sm:hidden">👤 My Payslips</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleDownloadAll}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Download className="w-4 h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Download All</span>
                <span className="sm:hidden">Download</span>
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Access your payslips and salary information
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Payslip Summary */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Payslip Summary
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Current month payslip overview
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <Calendar className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-blue-900 dark:text-blue-100">{employeeData.currentMonth}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Current Month</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <DollarSign className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-green-900 dark:text-green-100">{formatCurrency(employeeData.netTakeHome)}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Net Take Home</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-700">
                  <CardContent className="p-4 text-center">
                    <CreditCard className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-purple-900 dark:text-purple-100">{employeeData.bankAccount}</h3>
                    <p className="text-sm text-purple-700 dark:text-purple-300">{employeeData.bankName}</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border border-orange-200 dark:border-orange-700">
                  <CardContent className="p-4 text-center">
                    <Bell className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-orange-900 dark:text-orange-100">{formatDate(employeeData.lastUpdated)}</h3>
                    <p className="text-sm text-orange-700 dark:text-orange-300">Last Updated</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Recent Payslips */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📄 Recent Payslips
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Your recent payslip history
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              {/* Desktop Table View */}
              <div className="hidden lg:block overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Month</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Net Salary</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Status</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Generated</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {payslips.map((payslip) => (
                      <tr key={payslip.id} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all duration-300">
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <span className="font-medium text-gray-700 dark:text-gray-300 text-sm sm:text-base">{payslip.month}</span>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <span className="font-medium text-gray-700 dark:text-gray-300 text-sm">{formatCurrency(payslip.netSalary)}</span>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">{payslip.status}</Badge>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <span className="text-gray-600 dark:text-gray-400 text-sm">{formatDate(payslip.generated)}</span>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <div className="flex space-x-1 sm:space-x-2">
                            <Button 
                              onClick={() => handleViewPayslip(payslip.id)}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <FileText className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                            <Button 
                              onClick={() => handleEmailPayslip(payslip.id)}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <Mail className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                            <Button 
                              onClick={() => handleSMSPayslip(payslip.id)}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <MessageSquare className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                            <Button 
                              onClick={() => handleDownloadPayslip(payslip.id)}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <Download className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile/Tablet Card View */}
              <div className="lg:hidden space-y-3">
                {payslips.map((payslip) => (
                  <Card key={payslip.id} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-white text-sm">{payslip.month}</h3>
                          <p className="text-xs text-gray-500 dark:text-gray-400">{formatDate(payslip.generated)}</p>
                        </div>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">{payslip.status}</Badge>
                      </div>
                      
                      <div className="mb-3">
                        <span className="text-gray-500 dark:text-gray-400 text-sm">Net Salary:</span>
                        <p className="font-medium text-gray-900 dark:text-white text-lg">{formatCurrency(payslip.netSalary)}</p>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex space-x-2">
                          <Button 
                            onClick={() => handleViewPayslip(payslip.id)}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <FileText className="h-3 w-3" />
                          </Button>
                          <Button 
                            onClick={() => handleEmailPayslip(payslip.id)}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <Mail className="h-3 w-3" />
                          </Button>
                          <Button 
                            onClick={() => handleSMSPayslip(payslip.id)}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <MessageSquare className="h-3 w-3" />
                          </Button>
                          <Button 
                            onClick={() => handleDownloadPayslip(payslip.id)}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <Download className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Salary Breakdown */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Salary Breakdown (January 2024)
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Detailed salary components and deductions
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Earnings</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Basic Salary:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.basicSalary)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">HRA:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.hra)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Special Allowance:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.specialAllowance)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Variable Pay:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.variablePay)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Performance Bonus:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.performanceBonus)}</span>
                    </div>
                    <div className="flex justify-between border-t pt-2">
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">Total Earnings:</span>
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.totalEarnings)}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Deductions</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">EPF Employee:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.epfEmployee)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">ESIC Employee:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.esicEmployee)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Professional Tax:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.professionalTax)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">TDS:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.tds)}</span>
                    </div>
                    <div className="flex justify-between border-t pt-2">
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">Total Deductions:</span>
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.totalDeductions)}</span>
                    </div>
                    <div className="flex justify-between border-t pt-2">
                      <span className="text-lg font-bold text-gray-900 dark:text-white">Net Take Home:</span>
                      <span className="text-lg font-bold text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.netTakeHome)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Salary Trends */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📈 Salary Trends
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Your salary progression over time
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {salaryHistory.map((entry, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                        <span className="text-sm font-semibold text-blue-600 dark:text-blue-300">{entry.period.split(' ')[0]}</span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{entry.period}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Net: {formatCurrency(entry.netTakeHome)}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(entry.grossSalary)}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Gross</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(entry.ctc)}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">CTC</p>
                    </div>
                    <div className="text-right">
                      {entry.change > 0 ? (
                        <span className="text-sm font-medium text-green-600">+{formatCurrency(entry.change)} (+{entry.changePercentage}%)</span>
                      ) : (
                        <span className="text-sm font-medium text-gray-500">No change</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎯 Quick Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Quick access to common operations
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <Button 
                  onClick={handleDownloadAll}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download Current
                </Button>
                <Button 
                  onClick={handleEmailAll}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Email Payslip
                </Button>
                <Button 
                  onClick={handleSMSAll}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <MessageSquare className="w-4 h-4 mr-2" />
                  SMS Payslip
                </Button>
                'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, User, Download, Mail, MessageSquare, FileText, TrendingUp, Calendar, DollarSign, Building, CreditCard, History, Bell, Smartphone, Laptop, Printer } from 'lucide-react'

export default function EmployeeSelfServicePage() {
  const [employeeData, setEmployeeData] = useState({
    name: 'Dr. Priya Sharma',
    employeeId: 'LENSTRACK-OPT-001',
    department: 'Optometry',
    designation: 'Senior Optometrist',
    location: 'Mumbai Central',
    bankAccount: '1234567890',
    bankName: 'HDFC Bank',
    currentMonth: 'January 2024',
    netTakeHome: 49206,
    lastUpdated: '2024-01-31T12:00:00Z'
  })
  const [payslips, setPayslips] = useState([
    {
      id: 'payslip-001',
      month: 'January 2024',
      netSalary: 49206,
      status: 'Paid',
      generated: '2024-01-31',
      actions: ['view', 'email', 'sms', 'download']
    },
    {
      id: 'payslip-002',
      month: 'December 2023',
      netSalary: 48500,
      status: 'Paid',
      generated: '2023-12-31',
      actions: ['view', 'email', 'sms', 'download']
    },
    {
      id: 'payslip-003',
      month: 'November 2023',
      netSalary: 48500,
      status: 'Paid',
      generated: '2023-11-30',
      actions: ['view', 'email', 'sms', 'download']
    },
    {
      id: 'payslip-004',
      month: 'October 2023',
      netSalary: 47800,
      status: 'Paid',
      generated: '2023-10-31',
      actions: ['view', 'email', 'sms', 'download']
    },
    {
      id: 'payslip-005',
      month: 'September 2023',
      netSalary: 47800,
      status: 'Paid',
      generated: '2023-09-30',
      actions: ['view', 'email', 'sms', 'download']
    }
  ])
  const [salaryBreakdown, setSalaryBreakdown] = useState({
    basicSalary: 22500,
    hra: 11250,
    specialAllowance: 11250,
    variablePay: 5000,
    performanceBonus: 2500,
    totalEarnings: 52500,
    epfEmployee: 2700,
    esicEmployee: 394,
    professionalTax: 200,
    tds: 0,
    totalDeductions: 3294,
    netTakeHome: 49206
  })
  const [salaryHistory, setSalaryHistory] = useState([
    {
      period: 'Jan 2024',
      grossSalary: 52500,
      netTakeHome: 49206,
      ctc: 58288,
      change: 2000,
      changePercentage: 4.0
    },
    {
      period: 'Dec 2023',
      grossSalary: 50500,
      netTakeHome: 48500,
      ctc: 56788,
      change: 0,
      changePercentage: 0.0
    },
    {
      period: 'Nov 2023',
      grossSalary: 50500,
      netTakeHome: 48500,
      ctc: 56788,
      change: 0,
      changePercentage: 0.0
    },
    {
      period: 'Oct 2023',
      grossSalary: 49500,
      netTakeHome: 47800,
      ctc: 55788,
      change: 0,
      changePercentage: 0.0
    },
    {
      period: 'Sep 2023',
      grossSalary: 49500,
      netTakeHome: 47800,
      ctc: 55788,
      change: 0,
      changePercentage: 0.0
    }
  ])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const handleDownloadPayslip = (payslipId: string) => {
    alert(`Downloading payslip ${payslipId}...`)
  }

  const handleEmailPayslip = (payslipId: string) => {
    alert(`Emailing payslip ${payslipId}...`)
  }

  const handleSMSPayslip = (payslipId: string) => {
    alert(`Sending SMS for payslip ${payslipId}...`)
  }

  const handleViewPayslip = (payslipId: string) => {
    alert(`Viewing payslip ${payslipId}...`)
  }

  const handleDownloadAll = () => {
    alert('Downloading all payslips...')
  }

  const handleEmailAll = () => {
    alert('Emailing all payslips...')
  }

  const handleSMSAll = () => {
    alert('Sending SMS for all payslips...')
  }

  
  const handleHistoryclassNamew4h4mr2ViewAll = () => {
    console.log('<History className="w-4 h-4 mr-2" />
                  View All clicked');
    // TODO: Implement <History className="w-4 h-4 mr-2" />
                  View All functionality
  };
return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/payroll">
              <Buttonvariant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base" onClick={handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoPayrollDashboardspanspanclassNamesmhiddenBackspan}>
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Payroll Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <User className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👤 My Payslips - {employeeData.name}</span>
                <span className="sm:hidden">👤 My Payslips</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleDownloadAll}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Download className="w-4 h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Download All</span>
                <span className="sm:hidden">Download</span>
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Access your payslips and salary information
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Payslip Summary */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Payslip Summary
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Current month payslip overview
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <Calendar className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-blue-900 dark:text-blue-100">{employeeData.currentMonth}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Current Month</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <DollarSign className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-green-900 dark:text-green-100">{formatCurrency(employeeData.netTakeHome)}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Net Take Home</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-700">
                  <CardContent className="p-4 text-center">
                    <CreditCard className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-purple-900 dark:text-purple-100">{employeeData.bankAccount}</h3>
                    <p className="text-sm text-purple-700 dark:text-purple-300">{employeeData.bankName}</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border border-orange-200 dark:border-orange-700">
                  <CardContent className="p-4 text-center">
                    <Bell className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-orange-900 dark:text-orange-100">{formatDate(employeeData.lastUpdated)}</h3>
                    <p className="text-sm text-orange-700 dark:text-orange-300">Last Updated</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Recent Payslips */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📄 Recent Payslips
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Your recent payslip history
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              {/* Desktop Table View */}
              <div className="hidden lg:block overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Month</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Net Salary</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Status</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Generated</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {payslips.map((payslip) => (
                      <tr key={payslip.id} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all duration-300">
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <span className="font-medium text-gray-700 dark:text-gray-300 text-sm sm:text-base">{payslip.month}</span>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <span className="font-medium text-gray-700 dark:text-gray-300 text-sm">{formatCurrency(payslip.netSalary)}</span>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">{payslip.status}</Badge>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <span className="text-gray-600 dark:text-gray-400 text-sm">{formatDate(payslip.generated)}</span>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <div className="flex space-x-1 sm:space-x-2">
                            <Button 
                              onClick={() => handleViewPayslip(payslip.id)}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <FileText className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                            <Button 
                              onClick={() => handleEmailPayslip(payslip.id)}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <Mail className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                            <Button 
                              onClick={() => handleSMSPayslip(payslip.id)}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <MessageSquare className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                            <Button 
                              onClick={() => handleDownloadPayslip(payslip.id)}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <Download className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile/Tablet Card View */}
              <div className="lg:hidden space-y-3">
                {payslips.map((payslip) => (
                  <Card key={payslip.id} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-white text-sm">{payslip.month}</h3>
                          <p className="text-xs text-gray-500 dark:text-gray-400">{formatDate(payslip.generated)}</p>
                        </div>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">{payslip.status}</Badge>
                      </div>
                      
                      <div className="mb-3">
                        <span className="text-gray-500 dark:text-gray-400 text-sm">Net Salary:</span>
                        <p className="font-medium text-gray-900 dark:text-white text-lg">{formatCurrency(payslip.netSalary)}</p>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex space-x-2">
                          <Button 
                            onClick={() => handleViewPayslip(payslip.id)}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <FileText className="h-3 w-3" />
                          </Button>
                          <Button 
                            onClick={() => handleEmailPayslip(payslip.id)}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <Mail className="h-3 w-3" />
                          </Button>
                          <Button 
                            onClick={() => handleSMSPayslip(payslip.id)}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <MessageSquare className="h-3 w-3" />
                          </Button>
                          <Button 
                            onClick={() => handleDownloadPayslip(payslip.id)}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <Download className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Salary Breakdown */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Salary Breakdown (January 2024)
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Detailed salary components and deductions
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Earnings</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Basic Salary:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.basicSalary)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">HRA:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.hra)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Special Allowance:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.specialAllowance)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Variable Pay:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.variablePay)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Performance Bonus:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.performanceBonus)}</span>
                    </div>
                    <div className="flex justify-between border-t pt-2">
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">Total Earnings:</span>
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.totalEarnings)}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Deductions</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">EPF Employee:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.epfEmployee)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">ESIC Employee:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.esicEmployee)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Professional Tax:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.professionalTax)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">TDS:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.tds)}</span>
                    </div>
                    <div className="flex justify-between border-t pt-2">
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">Total Deductions:</span>
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.totalDeductions)}</span>
                    </div>
                    <div className="flex justify-between border-t pt-2">
                      <span className="text-lg font-bold text-gray-900 dark:text-white">Net Take Home:</span>
                      <span className="text-lg font-bold text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.netTakeHome)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Salary Trends */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📈 Salary Trends
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Your salary progression over time
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {salaryHistory.map((entry, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                        <span className="text-sm font-semibold text-blue-600 dark:text-blue-300">{entry.period.split(' ')[0]}</span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{entry.period}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Net: {formatCurrency(entry.netTakeHome)}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(entry.grossSalary)}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Gross</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(entry.ctc)}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">CTC</p>
                    </div>
                    <div className="text-right">
                      {entry.change > 0 ? (
                        <span className="text-sm font-medium text-green-600">+{formatCurrency(entry.change)} (+{entry.changePercentage}%)</span>
                      ) : (
                        <span className="text-sm font-medium text-gray-500">No change</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎯 Quick Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Quick access to common operations
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <Button 
                  onClick={handleDownloadAll}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download Current
                </Button>
                <Button 
                  onClick={handleEmailAll}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Email Payslip
                </Button>
                <Button 
                  onClick={handleSMSAll}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <MessageSquare className="w-4 h-4 mr-2" />
                  SMS Payslip
                </Button>
                <Buttonvariant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95" onClick={handleHistoryclassNamew4h4mr2ViewAll}>
                  <History className="w-4 h-4 mr-2" />
                  View All
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}

              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}

            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <User className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👤 My Payslips - {employeeData.name}</span>
                <span className="sm:hidden">👤 My Payslips</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleDownloadAll}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Download className="w-4 h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Download All</span>
                <span className="sm:hidden">Download</span>
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Access your payslips and salary information
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Payslip Summary */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Payslip Summary
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Current month payslip overview
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <Calendar className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-blue-900 dark:text-blue-100">{employeeData.currentMonth}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Current Month</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <DollarSign className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-green-900 dark:text-green-100">{formatCurrency(employeeData.netTakeHome)}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Net Take Home</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-700">
                  <CardContent className="p-4 text-center">
                    <CreditCard className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-purple-900 dark:text-purple-100">{employeeData.bankAccount}</h3>
                    <p className="text-sm text-purple-700 dark:text-purple-300">{employeeData.bankName}</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border border-orange-200 dark:border-orange-700">
                  <CardContent className="p-4 text-center">
                    <Bell className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-orange-900 dark:text-orange-100">{formatDate(employeeData.lastUpdated)}</h3>
                    <p className="text-sm text-orange-700 dark:text-orange-300">Last Updated</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Recent Payslips */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📄 Recent Payslips
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Your recent payslip history
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              {/* Desktop Table View */}
              <div className="hidden lg:block overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Month</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Net Salary</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Status</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Generated</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {payslips.map((payslip) => (
                      <tr key={payslip.id} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all duration-300">
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <span className="font-medium text-gray-700 dark:text-gray-300 text-sm sm:text-base">{payslip.month}</span>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <span className="font-medium text-gray-700 dark:text-gray-300 text-sm">{formatCurrency(payslip.netSalary)}</span>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">{payslip.status}</Badge>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <span className="text-gray-600 dark:text-gray-400 text-sm">{formatDate(payslip.generated)}</span>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <div className="flex space-x-1 sm:space-x-2">
                            <Button 
                              onClick={() => handleViewPayslip(payslip.id)}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <FileText className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                            <Button 
                              onClick={() => handleEmailPayslip(payslip.id)}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <Mail className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                            <Button 
                              onClick={() => handleSMSPayslip(payslip.id)}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <MessageSquare className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                            <Button 
                              onClick={() => handleDownloadPayslip(payslip.id)}
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                              <Download className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile/Tablet Card View */}
              <div className="lg:hidden space-y-3">
                {payslips.map((payslip) => (
                  <Card key={payslip.id} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-white text-sm">{payslip.month}</h3>
                          <p className="text-xs text-gray-500 dark:text-gray-400">{formatDate(payslip.generated)}</p>
                        </div>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">{payslip.status}</Badge>
                      </div>
                      
                      <div className="mb-3">
                        <span className="text-gray-500 dark:text-gray-400 text-sm">Net Salary:</span>
                        <p className="font-medium text-gray-900 dark:text-white text-lg">{formatCurrency(payslip.netSalary)}</p>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex space-x-2">
                          <Button 
                            onClick={() => handleViewPayslip(payslip.id)}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <FileText className="h-3 w-3" />
                          </Button>
                          <Button 
                            onClick={() => handleEmailPayslip(payslip.id)}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <Mail className="h-3 w-3" />
                          </Button>
                          <Button 
                            onClick={() => handleSMSPayslip(payslip.id)}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <MessageSquare className="h-3 w-3" />
                          </Button>
                          <Button 
                            onClick={() => handleDownloadPayslip(payslip.id)}
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                          >
                            <Download className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Salary Breakdown */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Salary Breakdown (January 2024)
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Detailed salary components and deductions
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Earnings</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Basic Salary:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.basicSalary)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">HRA:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.hra)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Special Allowance:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.specialAllowance)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Variable Pay:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.variablePay)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Performance Bonus:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.performanceBonus)}</span>
                    </div>
                    <div className="flex justify-between border-t pt-2">
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">Total Earnings:</span>
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.totalEarnings)}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Deductions</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">EPF Employee:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.epfEmployee)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">ESIC Employee:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.esicEmployee)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Professional Tax:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.professionalTax)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">TDS:</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.tds)}</span>
                    </div>
                    <div className="flex justify-between border-t pt-2">
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">Total Deductions:</span>
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.totalDeductions)}</span>
                    </div>
                    <div className="flex justify-between border-t pt-2">
                      <span className="text-lg font-bold text-gray-900 dark:text-white">Net Take Home:</span>
                      <span className="text-lg font-bold text-gray-900 dark:text-white">{formatCurrency(salaryBreakdown.netTakeHome)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Salary Trends */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📈 Salary Trends
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Your salary progression over time
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {salaryHistory.map((entry, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                        <span className="text-sm font-semibold text-blue-600 dark:text-blue-300">{entry.period.split(' ')[0]}</span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{entry.period}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Net: {formatCurrency(entry.netTakeHome)}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(entry.grossSalary)}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Gross</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(entry.ctc)}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">CTC</p>
                    </div>
                    <div className="text-right">
                      {entry.change > 0 ? (
                        <span className="text-sm font-medium text-green-600">+{formatCurrency(entry.change)} (+{entry.changePercentage}%)</span>
                      ) : (
                        <span className="text-sm font-medium text-gray-500">No change</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎯 Quick Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Quick access to common operations
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <Button 
                  onClick={handleDownloadAll}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download Current
                </Button>
                <Button 
                  onClick={handleEmailAll}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Email Payslip
                </Button>
                <Button 
                  onClick={handleSMSAll}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <MessageSquare className="w-4 h-4 mr-2" />
                  SMS Payslip
                </Button>
                <Buttonvariant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95" onClick={handleHistoryclassNamew4h4mr2ViewAll}>
                  <History className="w-4 h-4 mr-2" />
                  View All
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}

              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}
