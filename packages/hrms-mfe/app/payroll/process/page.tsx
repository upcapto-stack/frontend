'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Calculator, Users, CheckCircle, Clock, AlertTriangle, Play, Pause, RotateCcw, Eye, BarChart3, DollarSign, TrendingUp, Building, UserCheck, Calendar, Target } from 'lucide-react'

export default function PayrollProcessingPage() {
  const [processingData, setProcessingData] = useState({
    month: 'January',
    year: '2024',
    payrollDate: '2024-01-31',
    status: 'Ready to Process',
    totalEmployees: 150,
    salesStaff: 45,
    backendStaff: 105,
    newJoiners: 5,
    salaryRevisions: 8,
    totalGrossSalary: 4500000,
    totalDeductions: 350000,
    netPayroll: 4150000,
    employerContributions: 450000,
    totalCTC: 4950000
  })
  const [processingSteps, setProcessingSteps] = useState([
    { step: 1, name: 'Attendance Data Imported', status: 'completed', progress: 100, duration: '2 minutes', records: '150/150 employees' },
    { step: 2, name: 'Salary Components Calculated', status: 'completed', progress: 100, duration: '5 minutes', records: '150/150 employees' },
    { step: 3, name: 'Performance Adjustments Applied', status: 'completed', progress: 100, duration: '3 minutes', records: '45/45 sales staff' },
    { step: 4, name: 'Statutory Deductions Calculated', status: 'completed', progress: 100, duration: '4 minutes', records: '150/150 employees' },
    { step: 5, name: 'Net Salary Calculation', status: 'in-progress', progress: 80, duration: '2 minutes', records: '120/150 employees' },
    { step: 6, name: 'Payslip Generation', status: 'pending', progress: 0, duration: '5 minutes', records: '0/150 employees' },
    { step: 7, name: 'Financial Integration', status: 'pending', progress: 0, duration: '3 minutes', records: '0/150 employees' },
    { step: 8, name: 'Email Distribution', status: 'pending', progress: 0, duration: '2 minutes', records: '0/150 employees' }
  ])
  const [errors, setErrors] = useState([
    '3 employees have missing attendance data',
    '2 employees have salary revision pending approval',
    '1 employee has invalid bank account details'
  ])
  const [loading, setLoading] = useState(false)

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const getStepStatus = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-500" />
      case 'in-progress':
        return <Clock className="w-5 h-5 text-blue-500" />
      case 'pending':
        return <AlertTriangle className="w-5 h-5 text-gray-400" />
      default:
        return <AlertTriangle className="w-5 h-5 text-gray-400" />
    }
  }

  const getStepBadge = (status: string) => {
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

  const handleStartProcessing = () => {
    setLoading(true)
    alert('Starting payroll processing...')
    setTimeout(() => setLoading(false), 2000)
  }

  const handlePauseProcessing = () => {
    alert('Pausing payroll processing...')
  }

  const handleRetryFailed = () => {
    alert('Retrying failed steps...')
  }

  const handleViewDetails = () => {
    alert('Viewing processing details...')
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
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Calculator, Users, CheckCircle, Clock, AlertTriangle, Play, Pause, RotateCcw, Eye, BarChart3, DollarSign, TrendingUp, Building, UserCheck, Calendar, Target } from 'lucide-react'

export default function PayrollProcessingPage() {
  const [processingData, setProcessingData] = useState({
    month: 'January',
    year: '2024',
    payrollDate: '2024-01-31',
    status: 'Ready to Process',
    totalEmployees: 150,
    salesStaff: 45,
    backendStaff: 105,
    newJoiners: 5,
    salaryRevisions: 8,
    totalGrossSalary: 4500000,
    totalDeductions: 350000,
    netPayroll: 4150000,
    employerContributions: 450000,
    totalCTC: 4950000
  })
  const [processingSteps, setProcessingSteps] = useState([
    { step: 1, name: 'Attendance Data Imported', status: 'completed', progress: 100, duration: '2 minutes', records: '150/150 employees' },
    { step: 2, name: 'Salary Components Calculated', status: 'completed', progress: 100, duration: '5 minutes', records: '150/150 employees' },
    { step: 3, name: 'Performance Adjustments Applied', status: 'completed', progress: 100, duration: '3 minutes', records: '45/45 sales staff' },
    { step: 4, name: 'Statutory Deductions Calculated', status: 'completed', progress: 100, duration: '4 minutes', records: '150/150 employees' },
    { step: 5, name: 'Net Salary Calculation', status: 'in-progress', progress: 80, duration: '2 minutes', records: '120/150 employees' },
    { step: 6, name: 'Payslip Generation', status: 'pending', progress: 0, duration: '5 minutes', records: '0/150 employees' },
    { step: 7, name: 'Financial Integration', status: 'pending', progress: 0, duration: '3 minutes', records: '0/150 employees' },
    { step: 8, name: 'Email Distribution', status: 'pending', progress: 0, duration: '2 minutes', records: '0/150 employees' }
  ])
  const [errors, setErrors] = useState([
    '3 employees have missing attendance data',
    '2 employees have salary revision pending approval',
    '1 employee has invalid bank account details'
  ])
  const [loading, setLoading] = useState(false)

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const getStepStatus = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-500" />
      case 'in-progress':
        return <Clock className="w-5 h-5 text-blue-500" />
      case 'pending':
        return <AlertTriangle className="w-5 h-5 text-gray-400" />
      default:
        return <AlertTriangle className="w-5 h-5 text-gray-400" />
    }
  }

  const getStepBadge = (status: string) => {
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

  const handleStartProcessing = () => {
    setLoading(true)
    alert('Starting payroll processing...')
    setTimeout(() => setLoading(false), 2000)
  }

  const handlePauseProcessing = () => {
    alert('Pausing payroll processing...')
  }

  const handleRetryFailed = () => {
    alert('Retrying failed steps...')
  }

  const handleViewDetails = () => {
    alert('Viewing processing details...')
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
              <Calculator className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">💰 Payroll Processing Dashboard</span>
                <span className="sm:hidden">💰 Processing</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleStartProcessing}
                disabled={loading}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Play className="w-4 h-4 mr-1 sm:mr-2" />
                {loading ? 'Processing...' : 'Start Processing'}
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Process monthly payroll with automated calculations
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Payroll Period Selection */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📅 Payroll Period Selection
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Configure payroll period and processing settings
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Month</Label>
                  <Select value={processingData.month} onValueChange={(value) => setProcessingData(prev => ({ ...prev, month: value }))}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select month" />
                    </SelectTrigger>
                    <SelectContent>
                      {['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'].map((month) => (
                        <SelectItem key={month} value={month}>
                          {month}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Year</Label>
                  <Select value={processingData.year} onValueChange={(value) => setProcessingData(prev => ({ ...prev, year: value }))}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select year" />
                    </SelectTrigger>
                    <SelectContent>
                      {['2024', '2023', '2022'].map((year) => (
                        <SelectItem key={year} value={year}>
                          {year}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Payroll Date</Label>
                  <Input
                    type="date"
                    value={processingData.payrollDate}
                    onChange={(e) => setProcessingData(prev => ({ ...prev, payrollDate: e.target.value }))}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                  />
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Processing Status</Label>
                  <Select value={processingData.status} onValueChange={(value) => setProcessingData(prev => ({ ...prev, status: value }))}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      {['Ready to Process', 'In Progress', 'Completed', 'Failed'].map((status) => (
                        <SelectItem key={status} value={status}>
                          {status}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Employee Breakdown */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Employee Breakdown
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Employee distribution and processing statistics
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{processingData.totalEmployees}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Total Employees</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <Target className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{processingData.salesStaff}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Sales Staff (30%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-700">
                  <CardContent className="p-4 text-center">
                    <Building className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-purple-900 dark:text-purple-100">{processingData.backendStaff}</h3>
                    <p className="text-sm text-purple-700 dark:text-purple-300">Backend Staff (70%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border border-orange-200 dark:border-orange-700">
                  <CardContent className="p-4 text-center">
                    <UserCheck className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-orange-900 dark:text-orange-100">{processingData.newJoiners}</h3>
                    <p className="text-sm text-orange-700 dark:text-orange-300">New Joiners</p>
                  </CardContent>
                </Card>
              </div>

              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-teal-50 to-teal-100 dark:from-teal-900/20 dark:to-teal-800/20 border border-teal-200 dark:border-teal-700">
                  <CardContent className="p-4 text-center">
                    <TrendingUp className="w-8 h-8 text-teal-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-teal-900 dark:text-teal-100">{processingData.salaryRevisions}</h3>
                    <p className="text-sm text-teal-700 dark:text-teal-300">Salary Revisions</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Processing Steps */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎯 Processing Steps
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Automated payroll processing workflow
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4">
                {processingSteps.map((step, index) => (
                  <div key={step.step} className="flex items-center space-x-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex-shrink-0">
                      {getStepStatus(step.status)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-sm font-semibold text-gray-900 dark:text-white">
                          Step {step.step}: {step.name}
                        </h4>
                        {getStepBadge(step.status)}
                      </div>
                      <div className="flex items-center space-x-4 text-xs text-gray-600 dark:text-gray-400">
                        <span>Duration: {step.duration}</span>
                        <span>Records: {step.records}</span>
                      </div>
                      <div className="mt-2">
                        <Progress value={step.progress} className="h-2" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Payroll Summary */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📈 Payroll Summary
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Financial overview of the payroll processing
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <DollarSign className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-green-900 dark:text-green-100">{formatCurrency(processingData.totalGrossSalary)}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Total Gross Salary</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 border border-red-200 dark:border-red-700">
                  <CardContent className="p-4 text-center">
                    <TrendingUp className="w-8 h-8 text-red-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-red-900 dark:text-red-100">{formatCurrency(processingData.totalDeductions)}</h3>
                    <p className="text-sm text-red-700 dark:text-red-300">Total Deductions</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <BarChart3 className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-blue-900 dark:text-blue-100">{formatCurrency(processingData.netPayroll)}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Net Payroll</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-700">
                  <CardContent className="p-4 text-center">
                    <Building className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-purple-900 dark:text-purple-100">{formatCurrency(processingData.totalCTC)}</h3>
                    <p className="text-sm text-purple-700 dark:text-purple-300">Total CTC</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Errors & Warnings */}
          {errors.length > 0 && (
            <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
              <CardHeader className="pb-3 sm:pb-4">
                <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                  ⚠️ Errors & Warnings
                </CardTitle>
                <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                  Issues that need attention before processing
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-2">
                  {errors.map((error, index) => (
                    <div key={index} className="flex items-center space-x-2 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                      <AlertTriangle className="w-5 h-5 text-yellow-500" />
                      <span className="text-sm text-yellow-700 dark:text-yellow-300">{error}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Processing Actions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🚀 Processing Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Control payroll processing operations
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <Button 
                  onClick={handleStartProcessing}
                  disabled={loading}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Play className="w-4 h-4 mr-2" />
                  {loading ? 'Processing...' : 'Start Processing'}
                </Button>
                <Button 
                  onClick={handlePauseProcessing}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Pause className="w-4 h-4 mr-2" />
                  Pause
                </Button>
                <Button 
                  onClick={handleRetryFailed}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Retry Failed
                </Button>
                <Button 
                  onClick={handleViewDetails}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Eye className="w-4 h-4 mr-2" />
                  View Details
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
              <Calculator className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">💰 Payroll Processing Dashboard</span>
                <span className="sm:hidden">💰 Processing</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleStartProcessing}
                disabled={loading}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Play className="w-4 h-4 mr-1 sm:mr-2" />
                {loading ? 'Processing...' : 'Start Processing'}
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Process monthly payroll with automated calculations
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Payroll Period Selection */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📅 Payroll Period Selection
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Configure payroll period and processing settings
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Month</Label>
                  <Select value={processingData.month} onValueChange={(value) => setProcessingData(prev => ({ ...prev, month: value }))}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select month" />
                    </SelectTrigger>
                    <SelectContent>
                      {['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'].map((month) => (
                        <SelectItem key={month} value={month}>
                          {month}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Year</Label>
                  <Select value={processingData.year} onValueChange={(value) => setProcessingData(prev => ({ ...prev, year: value }))}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select year" />
                    </SelectTrigger>
                    <SelectContent>
                      {['2024', '2023', '2022'].map((year) => (
                        <SelectItem key={year} value={year}>
                          {year}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Payroll Date</Label>
                  <Input
                    type="date"
                    value={processingData.payrollDate}
                    onChange={(e) => setProcessingData(prev => ({ ...prev, payrollDate: e.target.value }))}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                  />
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Processing Status</Label>
                  <Select value={processingData.status} onValueChange={(value) => setProcessingData(prev => ({ ...prev, status: value }))}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      {['Ready to Process', 'In Progress', 'Completed', 'Failed'].map((status) => (
                        <SelectItem key={status} value={status}>
                          {status}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Employee Breakdown */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Employee Breakdown
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Employee distribution and processing statistics
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{processingData.totalEmployees}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Total Employees</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <Target className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{processingData.salesStaff}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Sales Staff (30%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-700">
                  <CardContent className="p-4 text-center">
                    <Building className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-purple-900 dark:text-purple-100">{processingData.backendStaff}</h3>
                    <p className="text-sm text-purple-700 dark:text-purple-300">Backend Staff (70%)</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border border-orange-200 dark:border-orange-700">
                  <CardContent className="p-4 text-center">
                    <UserCheck className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-orange-900 dark:text-orange-100">{processingData.newJoiners}</h3>
                    <p className="text-sm text-orange-700 dark:text-orange-300">New Joiners</p>
                  </CardContent>
                </Card>
              </div>

              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-teal-50 to-teal-100 dark:from-teal-900/20 dark:to-teal-800/20 border border-teal-200 dark:border-teal-700">
                  <CardContent className="p-4 text-center">
                    <TrendingUp className="w-8 h-8 text-teal-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-teal-900 dark:text-teal-100">{processingData.salaryRevisions}</h3>
                    <p className="text-sm text-teal-700 dark:text-teal-300">Salary Revisions</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Processing Steps */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎯 Processing Steps
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Automated payroll processing workflow
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4">
                {processingSteps.map((step, index) => (
                  <div key={step.step} className="flex items-center space-x-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex-shrink-0">
                      {getStepStatus(step.status)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-sm font-semibold text-gray-900 dark:text-white">
                          Step {step.step}: {step.name}
                        </h4>
                        {getStepBadge(step.status)}
                      </div>
                      <div className="flex items-center space-x-4 text-xs text-gray-600 dark:text-gray-400">
                        <span>Duration: {step.duration}</span>
                        <span>Records: {step.records}</span>
                      </div>
                      <div className="mt-2">
                        <Progress value={step.progress} className="h-2" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Payroll Summary */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📈 Payroll Summary
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Financial overview of the payroll processing
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <DollarSign className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-green-900 dark:text-green-100">{formatCurrency(processingData.totalGrossSalary)}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Total Gross Salary</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 border border-red-200 dark:border-red-700">
                  <CardContent className="p-4 text-center">
                    <TrendingUp className="w-8 h-8 text-red-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-red-900 dark:text-red-100">{formatCurrency(processingData.totalDeductions)}</h3>
                    <p className="text-sm text-red-700 dark:text-red-300">Total Deductions</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <BarChart3 className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-blue-900 dark:text-blue-100">{formatCurrency(processingData.netPayroll)}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Net Payroll</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-700">
                  <CardContent className="p-4 text-center">
                    <Building className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                    <h3 className="text-lg font-bold text-purple-900 dark:text-purple-100">{formatCurrency(processingData.totalCTC)}</h3>
                    <p className="text-sm text-purple-700 dark:text-purple-300">Total CTC</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Errors & Warnings */}
          {errors.length > 0 && (
            <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
              <CardHeader className="pb-3 sm:pb-4">
                <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                  ⚠️ Errors & Warnings
                </CardTitle>
                <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                  Issues that need attention before processing
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-2">
                  {errors.map((error, index) => (
                    <div key={index} className="flex items-center space-x-2 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                      <AlertTriangle className="w-5 h-5 text-yellow-500" />
                      <span className="text-sm text-yellow-700 dark:text-yellow-300">{error}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Processing Actions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🚀 Processing Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Control payroll processing operations
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <Button 
                  onClick={handleStartProcessing}
                  disabled={loading}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Play className="w-4 h-4 mr-2" />
                  {loading ? 'Processing...' : 'Start Processing'}
                </Button>
                <Button 
                  onClick={handlePauseProcessing}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Pause className="w-4 h-4 mr-2" />
                  Pause
                </Button>
                <Button 
                  onClick={handleRetryFailed}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Retry Failed
                </Button>
                <Button 
                  onClick={handleViewDetails}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Eye className="w-4 h-4 mr-2" />
                  View Details
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}
