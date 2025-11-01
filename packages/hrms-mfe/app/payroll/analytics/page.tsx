'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowLeft, BarChart3, TrendingUp, Download, Mail, Building, Users, DollarSign, Target, PieChart, Calendar, FileText, Eye, Filter } from 'lucide-react'

export default function PayrollAnalyticsPage() {
  const [analyticsData, setAnalyticsData] = useState({
    totalPayroll: 4950000,
    averageSalary: 33000,
    highestSalary: 75000,
    lowestSalary: 18000,
    departmentBreakdown: [
      { department: 'Sales', employees: 45, totalPayroll: 1800000, averageSalary: 40000, percentage: 36.4 },
      { department: 'Optometry', employees: 25, totalPayroll: 1250000, averageSalary: 50000, percentage: 25.3 },
      { department: 'Management', employees: 15, totalPayroll: 900000, averageSalary: 60000, percentage: 18.2 },
      { department: 'Lab', employees: 20, totalPayroll: 600000, averageSalary: 30000, percentage: 12.1 },
      { department: 'Support', employees: 45, totalPayroll: 400000, averageSalary: 22000, percentage: 8.1 }
    ],
    salaryTrends: [
      { month: 'Jan 2024', totalPayroll: 4950000, change: 2.5, averageSalary: 33000, changeAmount: 500 },
      { month: 'Dec 2023', totalPayroll: 4825000, change: 1.2, averageSalary: 32500, changeAmount: 200 },
      { month: 'Nov 2023', totalPayroll: 4770000, change: 0.8, averageSalary: 32300, changeAmount: 100 },
      { month: 'Oct 2023', totalPayroll: 4730000, change: 0.5, averageSalary: 32200, changeAmount: 50 }
    ],
    performanceImpact: {
      highPerformers: { count: 30, averageSalary: 45000, percentage: 20 },
      averagePerformers: { count: 90, averageSalary: 38000, percentage: 60 },
      lowPerformers: { count: 30, averageSalary: 32000, percentage: 20 },
      performanceBonuses: 250000,
      variablePay: 500000
    }
  })
  const [loading, setLoading] = useState(false)

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const handleExportReport = () => {
    setLoading(true)
    alert('Exporting payroll analytics report...')
    setTimeout(() => setLoading(false), 2000)
  }

  const handleEmailReport = () => {
    alert('Emailing payroll analytics report...')
  }

  const handleViewDetails = () => {
    alert('Viewing detailed analytics...')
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
import { ArrowLeft, BarChart3, TrendingUp, Download, Mail, Building, Users, DollarSign, Target, PieChart, Calendar, FileText, Eye, Filter } from 'lucide-react'

export default function PayrollAnalyticsPage() {
  const [analyticsData, setAnalyticsData] = useState({
    totalPayroll: 4950000,
    averageSalary: 33000,
    highestSalary: 75000,
    lowestSalary: 18000,
    departmentBreakdown: [
      { department: 'Sales', employees: 45, totalPayroll: 1800000, averageSalary: 40000, percentage: 36.4 },
      { department: 'Optometry', employees: 25, totalPayroll: 1250000, averageSalary: 50000, percentage: 25.3 },
      { department: 'Management', employees: 15, totalPayroll: 900000, averageSalary: 60000, percentage: 18.2 },
      { department: 'Lab', employees: 20, totalPayroll: 600000, averageSalary: 30000, percentage: 12.1 },
      { department: 'Support', employees: 45, totalPayroll: 400000, averageSalary: 22000, percentage: 8.1 }
    ],
    salaryTrends: [
      { month: 'Jan 2024', totalPayroll: 4950000, change: 2.5, averageSalary: 33000, changeAmount: 500 },
      { month: 'Dec 2023', totalPayroll: 4825000, change: 1.2, averageSalary: 32500, changeAmount: 200 },
      { month: 'Nov 2023', totalPayroll: 4770000, change: 0.8, averageSalary: 32300, changeAmount: 100 },
      { month: 'Oct 2023', totalPayroll: 4730000, change: 0.5, averageSalary: 32200, changeAmount: 50 }
    ],
    performanceImpact: {
      highPerformers: { count: 30, averageSalary: 45000, percentage: 20 },
      averagePerformers: { count: 90, averageSalary: 38000, percentage: 60 },
      lowPerformers: { count: 30, averageSalary: 32000, percentage: 20 },
      performanceBonuses: 250000,
      variablePay: 500000
    }
  })
  const [loading, setLoading] = useState(false)

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const handleExportReport = () => {
    setLoading(true)
    alert('Exporting payroll analytics report...')
    setTimeout(() => setLoading(false), 2000)
  }

  const handleEmailReport = () => {
    alert('Emailing payroll analytics report...')
  }

  const handleViewDetails = () => {
    alert('Viewing detailed analytics...')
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
              <BarChart3 className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">📊 Payroll Analytics Dashboard</span>
                <span className="sm:hidden">📊 Analytics</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleExportReport}
                disabled={loading}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Download className="w-4 h-4 mr-1 sm:mr-2" />
                {loading ? 'Exporting...' : 'Export Report'}
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Comprehensive payroll analytics and insights
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Key Metrics */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📈 Key Metrics
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Essential payroll performance indicators
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <DollarSign className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{formatCurrency(analyticsData.totalPayroll)}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Total Payroll</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <BarChart3 className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{formatCurrency(analyticsData.averageSalary)}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Average Salary</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-700">
                  <CardContent className="p-4 text-center">
                    <TrendingUp className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-purple-900 dark:text-purple-100">{formatCurrency(analyticsData.highestSalary)}</h3>
                    <p className="text-sm text-purple-700 dark:text-purple-300">Highest Salary</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border border-orange-200 dark:border-orange-700">
                  <CardContent className="p-4 text-center">
                    <Target className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-orange-900 dark:text-orange-100">{formatCurrency(analyticsData.lowestSalary)}</h3>
                    <p className="text-sm text-orange-700 dark:text-orange-300">Lowest Salary</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Department Breakdown */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🏢 Department Breakdown
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Payroll distribution across departments
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4">
                {analyticsData.departmentBreakdown.map((dept, index) => (
                  <div key={index} className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                          <Building className="w-5 h-5 text-blue-600 dark:text-blue-300" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 dark:text-white">{dept.department}</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{dept.employees} employees</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-gray-900 dark:text-white">{formatCurrency(dept.totalPayroll)}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{dept.percentage}% of total</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Average Salary: {formatCurrency(dept.averageSalary)}</span>
                      <div className="w-32 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full" 
                          style={{ width: `${dept.percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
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
                Monthly payroll trends and changes
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {analyticsData.salaryTrends.map((trend, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                        <Calendar className="w-5 h-5 text-green-600 dark:text-green-300" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{trend.month}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Average: {formatCurrency(trend.averageSalary)}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(trend.totalPayroll)}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Total Payroll</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">+{trend.change}%</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Change</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">+{formatCurrency(trend.changeAmount)}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Amount</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Performance Impact */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎯 Performance Impact
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                How performance affects compensation
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <Target className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{analyticsData.performanceImpact.highPerformers.count}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">High Performers</p>
                    <p className="text-xs text-green-600 dark:text-green-400">{formatCurrency(analyticsData.performanceImpact.highPerformers.averageSalary)} avg</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{analyticsData.performanceImpact.averagePerformers.count}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Average Performers</p>
                    <p className="text-xs text-blue-600 dark:text-blue-400">{formatCurrency(analyticsData.performanceImpact.averagePerformers.averageSalary)} avg</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border border-orange-200 dark:border-orange-700">
                  <CardContent className="p-4 text-center">
                    <TrendingUp className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-orange-900 dark:text-orange-100">{formatCurrency(analyticsData.performanceImpact.performanceBonuses)}</h3>
                    <p className="text-sm text-orange-700 dark:text-orange-300">Performance Bonuses</p>
                    <p className="text-xs text-orange-600 dark:text-orange-400">Distributed</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-700">
                  <CardContent className="p-4 text-center">
                    <DollarSign className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-purple-900 dark:text-purple-100">{formatCurrency(analyticsData.performanceImpact.variablePay)}</h3>
                    <p className="text-sm text-purple-700 dark:text-purple-300">Variable Pay</p>
                    <p className="text-xs text-purple-600 dark:text-purple-400">Distributed</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Analytics Actions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🚀 Analytics Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Generate reports and detailed analytics
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <Button 
                  onClick={handleExportReport}
                  disabled={loading}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Download className="w-4 h-4 mr-2" />
                  {loading ? 'Exporting...' : 'Export Report'}
                </Button>
                <Button 
                  onClick={handleEmailReport}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Email Report
                </Button>
                <Button 
                  onClick={handleViewDetails}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Eye className="w-4 h-4 mr-2" />
                  View Details
                </Button>
                'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowLeft, BarChart3, TrendingUp, Download, Mail, Building, Users, DollarSign, Target, PieChart, Calendar, FileText, Eye, Filter } from 'lucide-react'

export default function PayrollAnalyticsPage() {
  const [analyticsData, setAnalyticsData] = useState({
    totalPayroll: 4950000,
    averageSalary: 33000,
    highestSalary: 75000,
    lowestSalary: 18000,
    departmentBreakdown: [
      { department: 'Sales', employees: 45, totalPayroll: 1800000, averageSalary: 40000, percentage: 36.4 },
      { department: 'Optometry', employees: 25, totalPayroll: 1250000, averageSalary: 50000, percentage: 25.3 },
      { department: 'Management', employees: 15, totalPayroll: 900000, averageSalary: 60000, percentage: 18.2 },
      { department: 'Lab', employees: 20, totalPayroll: 600000, averageSalary: 30000, percentage: 12.1 },
      { department: 'Support', employees: 45, totalPayroll: 400000, averageSalary: 22000, percentage: 8.1 }
    ],
    salaryTrends: [
      { month: 'Jan 2024', totalPayroll: 4950000, change: 2.5, averageSalary: 33000, changeAmount: 500 },
      { month: 'Dec 2023', totalPayroll: 4825000, change: 1.2, averageSalary: 32500, changeAmount: 200 },
      { month: 'Nov 2023', totalPayroll: 4770000, change: 0.8, averageSalary: 32300, changeAmount: 100 },
      { month: 'Oct 2023', totalPayroll: 4730000, change: 0.5, averageSalary: 32200, changeAmount: 50 }
    ],
    performanceImpact: {
      highPerformers: { count: 30, averageSalary: 45000, percentage: 20 },
      averagePerformers: { count: 90, averageSalary: 38000, percentage: 60 },
      lowPerformers: { count: 30, averageSalary: 32000, percentage: 20 },
      performanceBonuses: 250000,
      variablePay: 500000
    }
  })
  const [loading, setLoading] = useState(false)

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const handleExportReport = () => {
    setLoading(true)
    alert('Exporting payroll analytics report...')
    setTimeout(() => setLoading(false), 2000)
  }

  const handleEmailReport = () => {
    alert('Emailing payroll analytics report...')
  }

  const handleViewDetails = () => {
    alert('Viewing detailed analytics...')
  }

  
  const handleFilterclassNamew4h4mr2FilterData = () => {
    console.log('<Filter className="w-4 h-4 mr-2" />
                  Filter Data clicked');
    // TODO: Implement <Filter className="w-4 h-4 mr-2" />
                  Filter Data functionality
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
import { ArrowLeft, BarChart3, TrendingUp, Download, Mail, Building, Users, DollarSign, Target, PieChart, Calendar, FileText, Eye, Filter } from 'lucide-react'

export default function PayrollAnalyticsPage() {
  const [analyticsData, setAnalyticsData] = useState({
    totalPayroll: 4950000,
    averageSalary: 33000,
    highestSalary: 75000,
    lowestSalary: 18000,
    departmentBreakdown: [
      { department: 'Sales', employees: 45, totalPayroll: 1800000, averageSalary: 40000, percentage: 36.4 },
      { department: 'Optometry', employees: 25, totalPayroll: 1250000, averageSalary: 50000, percentage: 25.3 },
      { department: 'Management', employees: 15, totalPayroll: 900000, averageSalary: 60000, percentage: 18.2 },
      { department: 'Lab', employees: 20, totalPayroll: 600000, averageSalary: 30000, percentage: 12.1 },
      { department: 'Support', employees: 45, totalPayroll: 400000, averageSalary: 22000, percentage: 8.1 }
    ],
    salaryTrends: [
      { month: 'Jan 2024', totalPayroll: 4950000, change: 2.5, averageSalary: 33000, changeAmount: 500 },
      { month: 'Dec 2023', totalPayroll: 4825000, change: 1.2, averageSalary: 32500, changeAmount: 200 },
      { month: 'Nov 2023', totalPayroll: 4770000, change: 0.8, averageSalary: 32300, changeAmount: 100 },
      { month: 'Oct 2023', totalPayroll: 4730000, change: 0.5, averageSalary: 32200, changeAmount: 50 }
    ],
    performanceImpact: {
      highPerformers: { count: 30, averageSalary: 45000, percentage: 20 },
      averagePerformers: { count: 90, averageSalary: 38000, percentage: 60 },
      lowPerformers: { count: 30, averageSalary: 32000, percentage: 20 },
      performanceBonuses: 250000,
      variablePay: 500000
    }
  })
  const [loading, setLoading] = useState(false)

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const handleExportReport = () => {
    setLoading(true)
    alert('Exporting payroll analytics report...')
    setTimeout(() => setLoading(false), 2000)
  }

  const handleEmailReport = () => {
    alert('Emailing payroll analytics report...')
  }

  const handleViewDetails = () => {
    alert('Viewing detailed analytics...')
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
              <BarChart3 className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">📊 Payroll Analytics Dashboard</span>
                <span className="sm:hidden">📊 Analytics</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleExportReport}
                disabled={loading}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Download className="w-4 h-4 mr-1 sm:mr-2" />
                {loading ? 'Exporting...' : 'Export Report'}
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Comprehensive payroll analytics and insights
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Key Metrics */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📈 Key Metrics
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Essential payroll performance indicators
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <DollarSign className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{formatCurrency(analyticsData.totalPayroll)}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Total Payroll</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <BarChart3 className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{formatCurrency(analyticsData.averageSalary)}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Average Salary</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-700">
                  <CardContent className="p-4 text-center">
                    <TrendingUp className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-purple-900 dark:text-purple-100">{formatCurrency(analyticsData.highestSalary)}</h3>
                    <p className="text-sm text-purple-700 dark:text-purple-300">Highest Salary</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border border-orange-200 dark:border-orange-700">
                  <CardContent className="p-4 text-center">
                    <Target className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-orange-900 dark:text-orange-100">{formatCurrency(analyticsData.lowestSalary)}</h3>
                    <p className="text-sm text-orange-700 dark:text-orange-300">Lowest Salary</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Department Breakdown */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🏢 Department Breakdown
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Payroll distribution across departments
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4">
                {analyticsData.departmentBreakdown.map((dept, index) => (
                  <div key={index} className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                          <Building className="w-5 h-5 text-blue-600 dark:text-blue-300" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 dark:text-white">{dept.department}</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{dept.employees} employees</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-gray-900 dark:text-white">{formatCurrency(dept.totalPayroll)}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{dept.percentage}% of total</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Average Salary: {formatCurrency(dept.averageSalary)}</span>
                      <div className="w-32 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full" 
                          style={{ width: `${dept.percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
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
                Monthly payroll trends and changes
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {analyticsData.salaryTrends.map((trend, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                        <Calendar className="w-5 h-5 text-green-600 dark:text-green-300" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{trend.month}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Average: {formatCurrency(trend.averageSalary)}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(trend.totalPayroll)}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Total Payroll</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">+{trend.change}%</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Change</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">+{formatCurrency(trend.changeAmount)}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Amount</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Performance Impact */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎯 Performance Impact
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                How performance affects compensation
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <Target className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{analyticsData.performanceImpact.highPerformers.count}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">High Performers</p>
                    <p className="text-xs text-green-600 dark:text-green-400">{formatCurrency(analyticsData.performanceImpact.highPerformers.averageSalary)} avg</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{analyticsData.performanceImpact.averagePerformers.count}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Average Performers</p>
                    <p className="text-xs text-blue-600 dark:text-blue-400">{formatCurrency(analyticsData.performanceImpact.averagePerformers.averageSalary)} avg</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border border-orange-200 dark:border-orange-700">
                  <CardContent className="p-4 text-center">
                    <TrendingUp className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-orange-900 dark:text-orange-100">{formatCurrency(analyticsData.performanceImpact.performanceBonuses)}</h3>
                    <p className="text-sm text-orange-700 dark:text-orange-300">Performance Bonuses</p>
                    <p className="text-xs text-orange-600 dark:text-orange-400">Distributed</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-700">
                  <CardContent className="p-4 text-center">
                    <DollarSign className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-purple-900 dark:text-purple-100">{formatCurrency(analyticsData.performanceImpact.variablePay)}</h3>
                    <p className="text-sm text-purple-700 dark:text-purple-300">Variable Pay</p>
                    <p className="text-xs text-purple-600 dark:text-purple-400">Distributed</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Analytics Actions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🚀 Analytics Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Generate reports and detailed analytics
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <Button 
                  onClick={handleExportReport}
                  disabled={loading}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Download className="w-4 h-4 mr-2" />
                  {loading ? 'Exporting...' : 'Export Report'}
                </Button>
                <Button 
                  onClick={handleEmailReport}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Email Report
                </Button>
                <Button 
                  onClick={handleViewDetails}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Eye className="w-4 h-4 mr-2" />
                  View Details
                </Button>
                <Buttonvariant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95" onClick={handleFilterclassNamew4h4mr2FilterData}>
                  <Filter className="w-4 h-4 mr-2" />
                  Filter Data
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
              <BarChart3 className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">📊 Payroll Analytics Dashboard</span>
                <span className="sm:hidden">📊 Analytics</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleExportReport}
                disabled={loading}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Download className="w-4 h-4 mr-1 sm:mr-2" />
                {loading ? 'Exporting...' : 'Export Report'}
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Comprehensive payroll analytics and insights
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Key Metrics */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📈 Key Metrics
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Essential payroll performance indicators
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <DollarSign className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{formatCurrency(analyticsData.totalPayroll)}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Total Payroll</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <BarChart3 className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{formatCurrency(analyticsData.averageSalary)}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Average Salary</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-700">
                  <CardContent className="p-4 text-center">
                    <TrendingUp className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-purple-900 dark:text-purple-100">{formatCurrency(analyticsData.highestSalary)}</h3>
                    <p className="text-sm text-purple-700 dark:text-purple-300">Highest Salary</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border border-orange-200 dark:border-orange-700">
                  <CardContent className="p-4 text-center">
                    <Target className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-orange-900 dark:text-orange-100">{formatCurrency(analyticsData.lowestSalary)}</h3>
                    <p className="text-sm text-orange-700 dark:text-orange-300">Lowest Salary</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Department Breakdown */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🏢 Department Breakdown
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Payroll distribution across departments
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4">
                {analyticsData.departmentBreakdown.map((dept, index) => (
                  <div key={index} className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                          <Building className="w-5 h-5 text-blue-600 dark:text-blue-300" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 dark:text-white">{dept.department}</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{dept.employees} employees</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-gray-900 dark:text-white">{formatCurrency(dept.totalPayroll)}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{dept.percentage}% of total</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Average Salary: {formatCurrency(dept.averageSalary)}</span>
                      <div className="w-32 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full" 
                          style={{ width: `${dept.percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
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
                Monthly payroll trends and changes
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {analyticsData.salaryTrends.map((trend, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                        <Calendar className="w-5 h-5 text-green-600 dark:text-green-300" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{trend.month}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Average: {formatCurrency(trend.averageSalary)}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(trend.totalPayroll)}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Total Payroll</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">+{trend.change}%</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Change</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">+{formatCurrency(trend.changeAmount)}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Amount</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Performance Impact */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎯 Performance Impact
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                How performance affects compensation
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <Target className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{analyticsData.performanceImpact.highPerformers.count}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">High Performers</p>
                    <p className="text-xs text-green-600 dark:text-green-400">{formatCurrency(analyticsData.performanceImpact.highPerformers.averageSalary)} avg</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{analyticsData.performanceImpact.averagePerformers.count}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Average Performers</p>
                    <p className="text-xs text-blue-600 dark:text-blue-400">{formatCurrency(analyticsData.performanceImpact.averagePerformers.averageSalary)} avg</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border border-orange-200 dark:border-orange-700">
                  <CardContent className="p-4 text-center">
                    <TrendingUp className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-orange-900 dark:text-orange-100">{formatCurrency(analyticsData.performanceImpact.performanceBonuses)}</h3>
                    <p className="text-sm text-orange-700 dark:text-orange-300">Performance Bonuses</p>
                    <p className="text-xs text-orange-600 dark:text-orange-400">Distributed</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-700">
                  <CardContent className="p-4 text-center">
                    <DollarSign className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-purple-900 dark:text-purple-100">{formatCurrency(analyticsData.performanceImpact.variablePay)}</h3>
                    <p className="text-sm text-purple-700 dark:text-purple-300">Variable Pay</p>
                    <p className="text-xs text-purple-600 dark:text-purple-400">Distributed</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Analytics Actions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🚀 Analytics Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Generate reports and detailed analytics
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <Button 
                  onClick={handleExportReport}
                  disabled={loading}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Download className="w-4 h-4 mr-2" />
                  {loading ? 'Exporting...' : 'Export Report'}
                </Button>
                <Button 
                  onClick={handleEmailReport}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Email Report
                </Button>
                <Button 
                  onClick={handleViewDetails}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Eye className="w-4 h-4 mr-2" />
                  View Details
                </Button>
                'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowLeft, BarChart3, TrendingUp, Download, Mail, Building, Users, DollarSign, Target, PieChart, Calendar, FileText, Eye, Filter } from 'lucide-react'

export default function PayrollAnalyticsPage() {
  const [analyticsData, setAnalyticsData] = useState({
    totalPayroll: 4950000,
    averageSalary: 33000,
    highestSalary: 75000,
    lowestSalary: 18000,
    departmentBreakdown: [
      { department: 'Sales', employees: 45, totalPayroll: 1800000, averageSalary: 40000, percentage: 36.4 },
      { department: 'Optometry', employees: 25, totalPayroll: 1250000, averageSalary: 50000, percentage: 25.3 },
      { department: 'Management', employees: 15, totalPayroll: 900000, averageSalary: 60000, percentage: 18.2 },
      { department: 'Lab', employees: 20, totalPayroll: 600000, averageSalary: 30000, percentage: 12.1 },
      { department: 'Support', employees: 45, totalPayroll: 400000, averageSalary: 22000, percentage: 8.1 }
    ],
    salaryTrends: [
      { month: 'Jan 2024', totalPayroll: 4950000, change: 2.5, averageSalary: 33000, changeAmount: 500 },
      { month: 'Dec 2023', totalPayroll: 4825000, change: 1.2, averageSalary: 32500, changeAmount: 200 },
      { month: 'Nov 2023', totalPayroll: 4770000, change: 0.8, averageSalary: 32300, changeAmount: 100 },
      { month: 'Oct 2023', totalPayroll: 4730000, change: 0.5, averageSalary: 32200, changeAmount: 50 }
    ],
    performanceImpact: {
      highPerformers: { count: 30, averageSalary: 45000, percentage: 20 },
      averagePerformers: { count: 90, averageSalary: 38000, percentage: 60 },
      lowPerformers: { count: 30, averageSalary: 32000, percentage: 20 },
      performanceBonuses: 250000,
      variablePay: 500000
    }
  })
  const [loading, setLoading] = useState(false)

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const handleExportReport = () => {
    setLoading(true)
    alert('Exporting payroll analytics report...')
    setTimeout(() => setLoading(false), 2000)
  }

  const handleEmailReport = () => {
    alert('Emailing payroll analytics report...')
  }

  const handleViewDetails = () => {
    alert('Viewing detailed analytics...')
  }

  
  const handleFilterclassNamew4h4mr2FilterData = () => {
    console.log('<Filter className="w-4 h-4 mr-2" />
                  Filter Data clicked');
    // TODO: Implement <Filter className="w-4 h-4 mr-2" />
                  Filter Data functionality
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
              <BarChart3 className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">📊 Payroll Analytics Dashboard</span>
                <span className="sm:hidden">📊 Analytics</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleExportReport}
                disabled={loading}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Download className="w-4 h-4 mr-1 sm:mr-2" />
                {loading ? 'Exporting...' : 'Export Report'}
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Comprehensive payroll analytics and insights
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Key Metrics */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📈 Key Metrics
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Essential payroll performance indicators
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <DollarSign className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{formatCurrency(analyticsData.totalPayroll)}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Total Payroll</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <BarChart3 className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{formatCurrency(analyticsData.averageSalary)}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Average Salary</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-700">
                  <CardContent className="p-4 text-center">
                    <TrendingUp className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-purple-900 dark:text-purple-100">{formatCurrency(analyticsData.highestSalary)}</h3>
                    <p className="text-sm text-purple-700 dark:text-purple-300">Highest Salary</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border border-orange-200 dark:border-orange-700">
                  <CardContent className="p-4 text-center">
                    <Target className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-orange-900 dark:text-orange-100">{formatCurrency(analyticsData.lowestSalary)}</h3>
                    <p className="text-sm text-orange-700 dark:text-orange-300">Lowest Salary</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Department Breakdown */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🏢 Department Breakdown
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Payroll distribution across departments
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4">
                {analyticsData.departmentBreakdown.map((dept, index) => (
                  <div key={index} className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                          <Building className="w-5 h-5 text-blue-600 dark:text-blue-300" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 dark:text-white">{dept.department}</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{dept.employees} employees</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-gray-900 dark:text-white">{formatCurrency(dept.totalPayroll)}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{dept.percentage}% of total</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Average Salary: {formatCurrency(dept.averageSalary)}</span>
                      <div className="w-32 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full" 
                          style={{ width: `${dept.percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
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
                Monthly payroll trends and changes
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {analyticsData.salaryTrends.map((trend, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                        <Calendar className="w-5 h-5 text-green-600 dark:text-green-300" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{trend.month}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Average: {formatCurrency(trend.averageSalary)}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(trend.totalPayroll)}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Total Payroll</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">+{trend.change}%</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Change</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">+{formatCurrency(trend.changeAmount)}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Amount</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Performance Impact */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎯 Performance Impact
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                How performance affects compensation
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <Target className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{analyticsData.performanceImpact.highPerformers.count}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">High Performers</p>
                    <p className="text-xs text-green-600 dark:text-green-400">{formatCurrency(analyticsData.performanceImpact.highPerformers.averageSalary)} avg</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{analyticsData.performanceImpact.averagePerformers.count}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Average Performers</p>
                    <p className="text-xs text-blue-600 dark:text-blue-400">{formatCurrency(analyticsData.performanceImpact.averagePerformers.averageSalary)} avg</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border border-orange-200 dark:border-orange-700">
                  <CardContent className="p-4 text-center">
                    <TrendingUp className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-orange-900 dark:text-orange-100">{formatCurrency(analyticsData.performanceImpact.performanceBonuses)}</h3>
                    <p className="text-sm text-orange-700 dark:text-orange-300">Performance Bonuses</p>
                    <p className="text-xs text-orange-600 dark:text-orange-400">Distributed</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-700">
                  <CardContent className="p-4 text-center">
                    <DollarSign className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-purple-900 dark:text-purple-100">{formatCurrency(analyticsData.performanceImpact.variablePay)}</h3>
                    <p className="text-sm text-purple-700 dark:text-purple-300">Variable Pay</p>
                    <p className="text-xs text-purple-600 dark:text-purple-400">Distributed</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Analytics Actions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🚀 Analytics Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Generate reports and detailed analytics
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <Button 
                  onClick={handleExportReport}
                  disabled={loading}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Download className="w-4 h-4 mr-2" />
                  {loading ? 'Exporting...' : 'Export Report'}
                </Button>
                <Button 
                  onClick={handleEmailReport}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Email Report
                </Button>
                <Button 
                  onClick={handleViewDetails}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Eye className="w-4 h-4 mr-2" />
                  View Details
                </Button>
                <Buttonvariant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95" onClick={handleFilterclassNamew4h4mr2FilterData}>
                  <Filter className="w-4 h-4 mr-2" />
                  Filter Data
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
              <BarChart3 className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">📊 Payroll Analytics Dashboard</span>
                <span className="sm:hidden">📊 Analytics</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleExportReport}
                disabled={loading}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Download className="w-4 h-4 mr-1 sm:mr-2" />
                {loading ? 'Exporting...' : 'Export Report'}
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Comprehensive payroll analytics and insights
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Key Metrics */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📈 Key Metrics
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Essential payroll performance indicators
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <DollarSign className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{formatCurrency(analyticsData.totalPayroll)}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Total Payroll</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <BarChart3 className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{formatCurrency(analyticsData.averageSalary)}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Average Salary</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-700">
                  <CardContent className="p-4 text-center">
                    <TrendingUp className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-purple-900 dark:text-purple-100">{formatCurrency(analyticsData.highestSalary)}</h3>
                    <p className="text-sm text-purple-700 dark:text-purple-300">Highest Salary</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border border-orange-200 dark:border-orange-700">
                  <CardContent className="p-4 text-center">
                    <Target className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-orange-900 dark:text-orange-100">{formatCurrency(analyticsData.lowestSalary)}</h3>
                    <p className="text-sm text-orange-700 dark:text-orange-300">Lowest Salary</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Department Breakdown */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🏢 Department Breakdown
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Payroll distribution across departments
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4">
                {analyticsData.departmentBreakdown.map((dept, index) => (
                  <div key={index} className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                          <Building className="w-5 h-5 text-blue-600 dark:text-blue-300" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 dark:text-white">{dept.department}</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{dept.employees} employees</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-gray-900 dark:text-white">{formatCurrency(dept.totalPayroll)}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{dept.percentage}% of total</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Average Salary: {formatCurrency(dept.averageSalary)}</span>
                      <div className="w-32 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full" 
                          style={{ width: `${dept.percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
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
                Monthly payroll trends and changes
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {analyticsData.salaryTrends.map((trend, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                        <Calendar className="w-5 h-5 text-green-600 dark:text-green-300" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{trend.month}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Average: {formatCurrency(trend.averageSalary)}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(trend.totalPayroll)}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Total Payroll</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">+{trend.change}%</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Change</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">+{formatCurrency(trend.changeAmount)}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Amount</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Performance Impact */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎯 Performance Impact
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                How performance affects compensation
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <Target className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{analyticsData.performanceImpact.highPerformers.count}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">High Performers</p>
                    <p className="text-xs text-green-600 dark:text-green-400">{formatCurrency(analyticsData.performanceImpact.highPerformers.averageSalary)} avg</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{analyticsData.performanceImpact.averagePerformers.count}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Average Performers</p>
                    <p className="text-xs text-blue-600 dark:text-blue-400">{formatCurrency(analyticsData.performanceImpact.averagePerformers.averageSalary)} avg</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border border-orange-200 dark:border-orange-700">
                  <CardContent className="p-4 text-center">
                    <TrendingUp className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-orange-900 dark:text-orange-100">{formatCurrency(analyticsData.performanceImpact.performanceBonuses)}</h3>
                    <p className="text-sm text-orange-700 dark:text-orange-300">Performance Bonuses</p>
                    <p className="text-xs text-orange-600 dark:text-orange-400">Distributed</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-700">
                  <CardContent className="p-4 text-center">
                    <DollarSign className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-purple-900 dark:text-purple-100">{formatCurrency(analyticsData.performanceImpact.variablePay)}</h3>
                    <p className="text-sm text-purple-700 dark:text-purple-300">Variable Pay</p>
                    <p className="text-xs text-purple-600 dark:text-purple-400">Distributed</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Analytics Actions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🚀 Analytics Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Generate reports and detailed analytics
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <Button 
                  onClick={handleExportReport}
                  disabled={loading}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Download className="w-4 h-4 mr-2" />
                  {loading ? 'Exporting...' : 'Export Report'}
                </Button>
                <Button 
                  onClick={handleEmailReport}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Email Report
                </Button>
                <Button 
                  onClick={handleViewDetails}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Eye className="w-4 h-4 mr-2" />
                  View Details
                </Button>
                'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowLeft, BarChart3, TrendingUp, Download, Mail, Building, Users, DollarSign, Target, PieChart, Calendar, FileText, Eye, Filter } from 'lucide-react'

export default function PayrollAnalyticsPage() {
  const [analyticsData, setAnalyticsData] = useState({
    totalPayroll: 4950000,
    averageSalary: 33000,
    highestSalary: 75000,
    lowestSalary: 18000,
    departmentBreakdown: [
      { department: 'Sales', employees: 45, totalPayroll: 1800000, averageSalary: 40000, percentage: 36.4 },
      { department: 'Optometry', employees: 25, totalPayroll: 1250000, averageSalary: 50000, percentage: 25.3 },
      { department: 'Management', employees: 15, totalPayroll: 900000, averageSalary: 60000, percentage: 18.2 },
      { department: 'Lab', employees: 20, totalPayroll: 600000, averageSalary: 30000, percentage: 12.1 },
      { department: 'Support', employees: 45, totalPayroll: 400000, averageSalary: 22000, percentage: 8.1 }
    ],
    salaryTrends: [
      { month: 'Jan 2024', totalPayroll: 4950000, change: 2.5, averageSalary: 33000, changeAmount: 500 },
      { month: 'Dec 2023', totalPayroll: 4825000, change: 1.2, averageSalary: 32500, changeAmount: 200 },
      { month: 'Nov 2023', totalPayroll: 4770000, change: 0.8, averageSalary: 32300, changeAmount: 100 },
      { month: 'Oct 2023', totalPayroll: 4730000, change: 0.5, averageSalary: 32200, changeAmount: 50 }
    ],
    performanceImpact: {
      highPerformers: { count: 30, averageSalary: 45000, percentage: 20 },
      averagePerformers: { count: 90, averageSalary: 38000, percentage: 60 },
      lowPerformers: { count: 30, averageSalary: 32000, percentage: 20 },
      performanceBonuses: 250000,
      variablePay: 500000
    }
  })
  const [loading, setLoading] = useState(false)

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const handleExportReport = () => {
    setLoading(true)
    alert('Exporting payroll analytics report...')
    setTimeout(() => setLoading(false), 2000)
  }

  const handleEmailReport = () => {
    alert('Emailing payroll analytics report...')
  }

  const handleViewDetails = () => {
    alert('Viewing detailed analytics...')
  }

  
  const handleFilterclassNamew4h4mr2FilterData = () => {
    console.log('<Filter className="w-4 h-4 mr-2" />
                  Filter Data clicked');
    // TODO: Implement <Filter className="w-4 h-4 mr-2" />
                  Filter Data functionality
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
import { ArrowLeft, BarChart3, TrendingUp, Download, Mail, Building, Users, DollarSign, Target, PieChart, Calendar, FileText, Eye, Filter } from 'lucide-react'

export default function PayrollAnalyticsPage() {
  const [analyticsData, setAnalyticsData] = useState({
    totalPayroll: 4950000,
    averageSalary: 33000,
    highestSalary: 75000,
    lowestSalary: 18000,
    departmentBreakdown: [
      { department: 'Sales', employees: 45, totalPayroll: 1800000, averageSalary: 40000, percentage: 36.4 },
      { department: 'Optometry', employees: 25, totalPayroll: 1250000, averageSalary: 50000, percentage: 25.3 },
      { department: 'Management', employees: 15, totalPayroll: 900000, averageSalary: 60000, percentage: 18.2 },
      { department: 'Lab', employees: 20, totalPayroll: 600000, averageSalary: 30000, percentage: 12.1 },
      { department: 'Support', employees: 45, totalPayroll: 400000, averageSalary: 22000, percentage: 8.1 }
    ],
    salaryTrends: [
      { month: 'Jan 2024', totalPayroll: 4950000, change: 2.5, averageSalary: 33000, changeAmount: 500 },
      { month: 'Dec 2023', totalPayroll: 4825000, change: 1.2, averageSalary: 32500, changeAmount: 200 },
      { month: 'Nov 2023', totalPayroll: 4770000, change: 0.8, averageSalary: 32300, changeAmount: 100 },
      { month: 'Oct 2023', totalPayroll: 4730000, change: 0.5, averageSalary: 32200, changeAmount: 50 }
    ],
    performanceImpact: {
      highPerformers: { count: 30, averageSalary: 45000, percentage: 20 },
      averagePerformers: { count: 90, averageSalary: 38000, percentage: 60 },
      lowPerformers: { count: 30, averageSalary: 32000, percentage: 20 },
      performanceBonuses: 250000,
      variablePay: 500000
    }
  })
  const [loading, setLoading] = useState(false)

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const handleExportReport = () => {
    setLoading(true)
    alert('Exporting payroll analytics report...')
    setTimeout(() => setLoading(false), 2000)
  }

  const handleEmailReport = () => {
    alert('Emailing payroll analytics report...')
  }

  const handleViewDetails = () => {
    alert('Viewing detailed analytics...')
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
import { ArrowLeft, BarChart3, TrendingUp, Download, Mail, Building, Users, DollarSign, Target, PieChart, Calendar, FileText, Eye, Filter } from 'lucide-react'

export default function PayrollAnalyticsPage() {
  const [analyticsData, setAnalyticsData] = useState({
    totalPayroll: 4950000,
    averageSalary: 33000,
    highestSalary: 75000,
    lowestSalary: 18000,
    departmentBreakdown: [
      { department: 'Sales', employees: 45, totalPayroll: 1800000, averageSalary: 40000, percentage: 36.4 },
      { department: 'Optometry', employees: 25, totalPayroll: 1250000, averageSalary: 50000, percentage: 25.3 },
      { department: 'Management', employees: 15, totalPayroll: 900000, averageSalary: 60000, percentage: 18.2 },
      { department: 'Lab', employees: 20, totalPayroll: 600000, averageSalary: 30000, percentage: 12.1 },
      { department: 'Support', employees: 45, totalPayroll: 400000, averageSalary: 22000, percentage: 8.1 }
    ],
    salaryTrends: [
      { month: 'Jan 2024', totalPayroll: 4950000, change: 2.5, averageSalary: 33000, changeAmount: 500 },
      { month: 'Dec 2023', totalPayroll: 4825000, change: 1.2, averageSalary: 32500, changeAmount: 200 },
      { month: 'Nov 2023', totalPayroll: 4770000, change: 0.8, averageSalary: 32300, changeAmount: 100 },
      { month: 'Oct 2023', totalPayroll: 4730000, change: 0.5, averageSalary: 32200, changeAmount: 50 }
    ],
    performanceImpact: {
      highPerformers: { count: 30, averageSalary: 45000, percentage: 20 },
      averagePerformers: { count: 90, averageSalary: 38000, percentage: 60 },
      lowPerformers: { count: 30, averageSalary: 32000, percentage: 20 },
      performanceBonuses: 250000,
      variablePay: 500000
    }
  })
  const [loading, setLoading] = useState(false)

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const handleExportReport = () => {
    setLoading(true)
    alert('Exporting payroll analytics report...')
    setTimeout(() => setLoading(false), 2000)
  }

  const handleEmailReport = () => {
    alert('Emailing payroll analytics report...')
  }

  const handleViewDetails = () => {
    alert('Viewing detailed analytics...')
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
              <BarChart3 className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">📊 Payroll Analytics Dashboard</span>
                <span className="sm:hidden">📊 Analytics</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleExportReport}
                disabled={loading}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Download className="w-4 h-4 mr-1 sm:mr-2" />
                {loading ? 'Exporting...' : 'Export Report'}
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Comprehensive payroll analytics and insights
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Key Metrics */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📈 Key Metrics
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Essential payroll performance indicators
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <DollarSign className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{formatCurrency(analyticsData.totalPayroll)}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Total Payroll</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <BarChart3 className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{formatCurrency(analyticsData.averageSalary)}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Average Salary</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-700">
                  <CardContent className="p-4 text-center">
                    <TrendingUp className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-purple-900 dark:text-purple-100">{formatCurrency(analyticsData.highestSalary)}</h3>
                    <p className="text-sm text-purple-700 dark:text-purple-300">Highest Salary</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border border-orange-200 dark:border-orange-700">
                  <CardContent className="p-4 text-center">
                    <Target className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-orange-900 dark:text-orange-100">{formatCurrency(analyticsData.lowestSalary)}</h3>
                    <p className="text-sm text-orange-700 dark:text-orange-300">Lowest Salary</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Department Breakdown */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🏢 Department Breakdown
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Payroll distribution across departments
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4">
                {analyticsData.departmentBreakdown.map((dept, index) => (
                  <div key={index} className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                          <Building className="w-5 h-5 text-blue-600 dark:text-blue-300" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 dark:text-white">{dept.department}</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{dept.employees} employees</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-gray-900 dark:text-white">{formatCurrency(dept.totalPayroll)}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{dept.percentage}% of total</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Average Salary: {formatCurrency(dept.averageSalary)}</span>
                      <div className="w-32 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full" 
                          style={{ width: `${dept.percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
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
                Monthly payroll trends and changes
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {analyticsData.salaryTrends.map((trend, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                        <Calendar className="w-5 h-5 text-green-600 dark:text-green-300" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{trend.month}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Average: {formatCurrency(trend.averageSalary)}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(trend.totalPayroll)}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Total Payroll</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">+{trend.change}%</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Change</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">+{formatCurrency(trend.changeAmount)}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Amount</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Performance Impact */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎯 Performance Impact
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                How performance affects compensation
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <Target className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{analyticsData.performanceImpact.highPerformers.count}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">High Performers</p>
                    <p className="text-xs text-green-600 dark:text-green-400">{formatCurrency(analyticsData.performanceImpact.highPerformers.averageSalary)} avg</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{analyticsData.performanceImpact.averagePerformers.count}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Average Performers</p>
                    <p className="text-xs text-blue-600 dark:text-blue-400">{formatCurrency(analyticsData.performanceImpact.averagePerformers.averageSalary)} avg</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border border-orange-200 dark:border-orange-700">
                  <CardContent className="p-4 text-center">
                    <TrendingUp className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-orange-900 dark:text-orange-100">{formatCurrency(analyticsData.performanceImpact.performanceBonuses)}</h3>
                    <p className="text-sm text-orange-700 dark:text-orange-300">Performance Bonuses</p>
                    <p className="text-xs text-orange-600 dark:text-orange-400">Distributed</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-700">
                  <CardContent className="p-4 text-center">
                    <DollarSign className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-purple-900 dark:text-purple-100">{formatCurrency(analyticsData.performanceImpact.variablePay)}</h3>
                    <p className="text-sm text-purple-700 dark:text-purple-300">Variable Pay</p>
                    <p className="text-xs text-purple-600 dark:text-purple-400">Distributed</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Analytics Actions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🚀 Analytics Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Generate reports and detailed analytics
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <Button 
                  onClick={handleExportReport}
                  disabled={loading}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Download className="w-4 h-4 mr-2" />
                  {loading ? 'Exporting...' : 'Export Report'}
                </Button>
                <Button 
                  onClick={handleEmailReport}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Email Report
                </Button>
                <Button 
                  onClick={handleViewDetails}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Eye className="w-4 h-4 mr-2" />
                  View Details
                </Button>
                <Button 
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Filter className="w-4 h-4 mr-2" />
                  Filter Data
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
              <BarChart3 className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">📊 Payroll Analytics Dashboard</span>
                <span className="sm:hidden">📊 Analytics</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleExportReport}
                disabled={loading}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Download className="w-4 h-4 mr-1 sm:mr-2" />
                {loading ? 'Exporting...' : 'Export Report'}
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Comprehensive payroll analytics and insights
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Key Metrics */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📈 Key Metrics
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Essential payroll performance indicators
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <DollarSign className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{formatCurrency(analyticsData.totalPayroll)}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Total Payroll</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <BarChart3 className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{formatCurrency(analyticsData.averageSalary)}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Average Salary</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-700">
                  <CardContent className="p-4 text-center">
                    <TrendingUp className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-purple-900 dark:text-purple-100">{formatCurrency(analyticsData.highestSalary)}</h3>
                    <p className="text-sm text-purple-700 dark:text-purple-300">Highest Salary</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border border-orange-200 dark:border-orange-700">
                  <CardContent className="p-4 text-center">
                    <Target className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-orange-900 dark:text-orange-100">{formatCurrency(analyticsData.lowestSalary)}</h3>
                    <p className="text-sm text-orange-700 dark:text-orange-300">Lowest Salary</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Department Breakdown */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🏢 Department Breakdown
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Payroll distribution across departments
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4">
                {analyticsData.departmentBreakdown.map((dept, index) => (
                  <div key={index} className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                          <Building className="w-5 h-5 text-blue-600 dark:text-blue-300" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 dark:text-white">{dept.department}</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{dept.employees} employees</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-gray-900 dark:text-white">{formatCurrency(dept.totalPayroll)}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{dept.percentage}% of total</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Average Salary: {formatCurrency(dept.averageSalary)}</span>
                      <div className="w-32 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full" 
                          style={{ width: `${dept.percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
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
                Monthly payroll trends and changes
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {analyticsData.salaryTrends.map((trend, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                        <Calendar className="w-5 h-5 text-green-600 dark:text-green-300" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{trend.month}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Average: {formatCurrency(trend.averageSalary)}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(trend.totalPayroll)}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Total Payroll</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">+{trend.change}%</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Change</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">+{formatCurrency(trend.changeAmount)}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Amount</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Performance Impact */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎯 Performance Impact
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                How performance affects compensation
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <Target className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{analyticsData.performanceImpact.highPerformers.count}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">High Performers</p>
                    <p className="text-xs text-green-600 dark:text-green-400">{formatCurrency(analyticsData.performanceImpact.highPerformers.averageSalary)} avg</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{analyticsData.performanceImpact.averagePerformers.count}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Average Performers</p>
                    <p className="text-xs text-blue-600 dark:text-blue-400">{formatCurrency(analyticsData.performanceImpact.averagePerformers.averageSalary)} avg</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border border-orange-200 dark:border-orange-700">
                  <CardContent className="p-4 text-center">
                    <TrendingUp className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-orange-900 dark:text-orange-100">{formatCurrency(analyticsData.performanceImpact.performanceBonuses)}</h3>
                    <p className="text-sm text-orange-700 dark:text-orange-300">Performance Bonuses</p>
                    <p className="text-xs text-orange-600 dark:text-orange-400">Distributed</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-700">
                  <CardContent className="p-4 text-center">
                    <DollarSign className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-purple-900 dark:text-purple-100">{formatCurrency(analyticsData.performanceImpact.variablePay)}</h3>
                    <p className="text-sm text-purple-700 dark:text-purple-300">Variable Pay</p>
                    <p className="text-xs text-purple-600 dark:text-purple-400">Distributed</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Analytics Actions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🚀 Analytics Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Generate reports and detailed analytics
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <Button 
                  onClick={handleExportReport}
                  disabled={loading}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Download className="w-4 h-4 mr-2" />
                  {loading ? 'Exporting...' : 'Export Report'}
                </Button>
                <Button 
                  onClick={handleEmailReport}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Email Report
                </Button>
                <Button 
                  onClick={handleViewDetails}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Eye className="w-4 h-4 mr-2" />
                  View Details
                </Button>
                'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowLeft, BarChart3, TrendingUp, Download, Mail, Building, Users, DollarSign, Target, PieChart, Calendar, FileText, Eye, Filter } from 'lucide-react'

export default function PayrollAnalyticsPage() {
  const [analyticsData, setAnalyticsData] = useState({
    totalPayroll: 4950000,
    averageSalary: 33000,
    highestSalary: 75000,
    lowestSalary: 18000,
    departmentBreakdown: [
      { department: 'Sales', employees: 45, totalPayroll: 1800000, averageSalary: 40000, percentage: 36.4 },
      { department: 'Optometry', employees: 25, totalPayroll: 1250000, averageSalary: 50000, percentage: 25.3 },
      { department: 'Management', employees: 15, totalPayroll: 900000, averageSalary: 60000, percentage: 18.2 },
      { department: 'Lab', employees: 20, totalPayroll: 600000, averageSalary: 30000, percentage: 12.1 },
      { department: 'Support', employees: 45, totalPayroll: 400000, averageSalary: 22000, percentage: 8.1 }
    ],
    salaryTrends: [
      { month: 'Jan 2024', totalPayroll: 4950000, change: 2.5, averageSalary: 33000, changeAmount: 500 },
      { month: 'Dec 2023', totalPayroll: 4825000, change: 1.2, averageSalary: 32500, changeAmount: 200 },
      { month: 'Nov 2023', totalPayroll: 4770000, change: 0.8, averageSalary: 32300, changeAmount: 100 },
      { month: 'Oct 2023', totalPayroll: 4730000, change: 0.5, averageSalary: 32200, changeAmount: 50 }
    ],
    performanceImpact: {
      highPerformers: { count: 30, averageSalary: 45000, percentage: 20 },
      averagePerformers: { count: 90, averageSalary: 38000, percentage: 60 },
      lowPerformers: { count: 30, averageSalary: 32000, percentage: 20 },
      performanceBonuses: 250000,
      variablePay: 500000
    }
  })
  const [loading, setLoading] = useState(false)

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const handleExportReport = () => {
    setLoading(true)
    alert('Exporting payroll analytics report...')
    setTimeout(() => setLoading(false), 2000)
  }

  const handleEmailReport = () => {
    alert('Emailing payroll analytics report...')
  }

  const handleViewDetails = () => {
    alert('Viewing detailed analytics...')
  }

  
  const handleFilterclassNamew4h4mr2FilterData = () => {
    console.log('<Filter className="w-4 h-4 mr-2" />
                  Filter Data clicked');
    // TODO: Implement <Filter className="w-4 h-4 mr-2" />
                  Filter Data functionality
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
              <BarChart3 className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">📊 Payroll Analytics Dashboard</span>
                <span className="sm:hidden">📊 Analytics</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleExportReport}
                disabled={loading}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Download className="w-4 h-4 mr-1 sm:mr-2" />
                {loading ? 'Exporting...' : 'Export Report'}
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Comprehensive payroll analytics and insights
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Key Metrics */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📈 Key Metrics
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Essential payroll performance indicators
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <DollarSign className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{formatCurrency(analyticsData.totalPayroll)}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Total Payroll</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <BarChart3 className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{formatCurrency(analyticsData.averageSalary)}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Average Salary</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-700">
                  <CardContent className="p-4 text-center">
                    <TrendingUp className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-purple-900 dark:text-purple-100">{formatCurrency(analyticsData.highestSalary)}</h3>
                    <p className="text-sm text-purple-700 dark:text-purple-300">Highest Salary</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border border-orange-200 dark:border-orange-700">
                  <CardContent className="p-4 text-center">
                    <Target className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-orange-900 dark:text-orange-100">{formatCurrency(analyticsData.lowestSalary)}</h3>
                    <p className="text-sm text-orange-700 dark:text-orange-300">Lowest Salary</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Department Breakdown */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🏢 Department Breakdown
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Payroll distribution across departments
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4">
                {analyticsData.departmentBreakdown.map((dept, index) => (
                  <div key={index} className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                          <Building className="w-5 h-5 text-blue-600 dark:text-blue-300" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 dark:text-white">{dept.department}</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{dept.employees} employees</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-gray-900 dark:text-white">{formatCurrency(dept.totalPayroll)}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{dept.percentage}% of total</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Average Salary: {formatCurrency(dept.averageSalary)}</span>
                      <div className="w-32 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full" 
                          style={{ width: `${dept.percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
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
                Monthly payroll trends and changes
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {analyticsData.salaryTrends.map((trend, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                        <Calendar className="w-5 h-5 text-green-600 dark:text-green-300" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{trend.month}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Average: {formatCurrency(trend.averageSalary)}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(trend.totalPayroll)}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Total Payroll</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">+{trend.change}%</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Change</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">+{formatCurrency(trend.changeAmount)}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Amount</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Performance Impact */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎯 Performance Impact
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                How performance affects compensation
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <Target className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{analyticsData.performanceImpact.highPerformers.count}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">High Performers</p>
                    <p className="text-xs text-green-600 dark:text-green-400">{formatCurrency(analyticsData.performanceImpact.highPerformers.averageSalary)} avg</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{analyticsData.performanceImpact.averagePerformers.count}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Average Performers</p>
                    <p className="text-xs text-blue-600 dark:text-blue-400">{formatCurrency(analyticsData.performanceImpact.averagePerformers.averageSalary)} avg</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border border-orange-200 dark:border-orange-700">
                  <CardContent className="p-4 text-center">
                    <TrendingUp className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-orange-900 dark:text-orange-100">{formatCurrency(analyticsData.performanceImpact.performanceBonuses)}</h3>
                    <p className="text-sm text-orange-700 dark:text-orange-300">Performance Bonuses</p>
                    <p className="text-xs text-orange-600 dark:text-orange-400">Distributed</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-700">
                  <CardContent className="p-4 text-center">
                    <DollarSign className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-purple-900 dark:text-purple-100">{formatCurrency(analyticsData.performanceImpact.variablePay)}</h3>
                    <p className="text-sm text-purple-700 dark:text-purple-300">Variable Pay</p>
                    <p className="text-xs text-purple-600 dark:text-purple-400">Distributed</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Analytics Actions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🚀 Analytics Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Generate reports and detailed analytics
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <Button 
                  onClick={handleExportReport}
                  disabled={loading}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Download className="w-4 h-4 mr-2" />
                  {loading ? 'Exporting...' : 'Export Report'}
                </Button>
                <Button 
                  onClick={handleEmailReport}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Email Report
                </Button>
                <Button 
                  onClick={handleViewDetails}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Eye className="w-4 h-4 mr-2" />
                  View Details
                </Button>
                <Buttonvariant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95" onClick={handleFilterclassNamew4h4mr2FilterData}>
                  <Filter className="w-4 h-4 mr-2" />
                  Filter Data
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
              <BarChart3 className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">📊 Payroll Analytics Dashboard</span>
                <span className="sm:hidden">📊 Analytics</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleExportReport}
                disabled={loading}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Download className="w-4 h-4 mr-1 sm:mr-2" />
                {loading ? 'Exporting...' : 'Export Report'}
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Comprehensive payroll analytics and insights
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Key Metrics */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📈 Key Metrics
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Essential payroll performance indicators
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <DollarSign className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{formatCurrency(analyticsData.totalPayroll)}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Total Payroll</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <BarChart3 className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{formatCurrency(analyticsData.averageSalary)}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Average Salary</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-700">
                  <CardContent className="p-4 text-center">
                    <TrendingUp className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-purple-900 dark:text-purple-100">{formatCurrency(analyticsData.highestSalary)}</h3>
                    <p className="text-sm text-purple-700 dark:text-purple-300">Highest Salary</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border border-orange-200 dark:border-orange-700">
                  <CardContent className="p-4 text-center">
                    <Target className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-orange-900 dark:text-orange-100">{formatCurrency(analyticsData.lowestSalary)}</h3>
                    <p className="text-sm text-orange-700 dark:text-orange-300">Lowest Salary</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Department Breakdown */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🏢 Department Breakdown
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Payroll distribution across departments
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4">
                {analyticsData.departmentBreakdown.map((dept, index) => (
                  <div key={index} className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                          <Building className="w-5 h-5 text-blue-600 dark:text-blue-300" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 dark:text-white">{dept.department}</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{dept.employees} employees</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-gray-900 dark:text-white">{formatCurrency(dept.totalPayroll)}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{dept.percentage}% of total</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Average Salary: {formatCurrency(dept.averageSalary)}</span>
                      <div className="w-32 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full" 
                          style={{ width: `${dept.percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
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
                Monthly payroll trends and changes
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {analyticsData.salaryTrends.map((trend, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                        <Calendar className="w-5 h-5 text-green-600 dark:text-green-300" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{trend.month}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Average: {formatCurrency(trend.averageSalary)}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(trend.totalPayroll)}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Total Payroll</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">+{trend.change}%</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Change</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">+{formatCurrency(trend.changeAmount)}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Amount</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Performance Impact */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🎯 Performance Impact
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                How performance affects compensation
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <Target className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{analyticsData.performanceImpact.highPerformers.count}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">High Performers</p>
                    <p className="text-xs text-green-600 dark:text-green-400">{formatCurrency(analyticsData.performanceImpact.highPerformers.averageSalary)} avg</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{analyticsData.performanceImpact.averagePerformers.count}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Average Performers</p>
                    <p className="text-xs text-blue-600 dark:text-blue-400">{formatCurrency(analyticsData.performanceImpact.averagePerformers.averageSalary)} avg</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border border-orange-200 dark:border-orange-700">
                  <CardContent className="p-4 text-center">
                    <TrendingUp className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-orange-900 dark:text-orange-100">{formatCurrency(analyticsData.performanceImpact.performanceBonuses)}</h3>
                    <p className="text-sm text-orange-700 dark:text-orange-300">Performance Bonuses</p>
                    <p className="text-xs text-orange-600 dark:text-orange-400">Distributed</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-700">
                  <CardContent className="p-4 text-center">
                    <DollarSign className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-purple-900 dark:text-purple-100">{formatCurrency(analyticsData.performanceImpact.variablePay)}</h3>
                    <p className="text-sm text-purple-700 dark:text-purple-300">Variable Pay</p>
                    <p className="text-xs text-purple-600 dark:text-purple-400">Distributed</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Analytics Actions */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🚀 Analytics Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Generate reports and detailed analytics
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <Button 
                  onClick={handleExportReport}
                  disabled={loading}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Download className="w-4 h-4 mr-2" />
                  {loading ? 'Exporting...' : 'Export Report'}
                </Button>
                <Button 
                  onClick={handleEmailReport}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Email Report
                </Button>
                <Button 
                  onClick={handleViewDetails}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Eye className="w-4 h-4 mr-2" />
                  View Details
                </Button>
                <Buttonvariant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95" onClick={handleFilterclassNamew4h4mr2FilterData}>
                  <Filter className="w-4 h-4 mr-2" />
                  Filter Data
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
