'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, BarChart3, TrendingUp, Download, Mail, Building, Users, DollarSign, Target, PieChart, Calendar, FileText, Eye, Filter, Gift, CheckCircle, Clock, AlertTriangle } from 'lucide-react'

export default function BenefitsAnalyticsPage() {
  const [analyticsData, setAnalyticsData] = useState({
    totalCost: 1050000,
    averageCost: 7000,
    highestUtilization: 95,
    lowestUtilization: 65,
    departmentBreakdown: [
      { department: 'Sales', employees: 45, totalCost: 315000, averageCost: 7000, percentage: 30 },
      { department: 'Optometry', employees: 25, totalCost: 175000, averageCost: 7000, percentage: 17 },
      { department: 'Management', employees: 15, totalCost: 105000, averageCost: 7000, percentage: 10 },
      { department: 'Lab', employees: 20, totalCost: 140000, averageCost: 7000, percentage: 13 },
      { department: 'Support', employees: 45, totalCost: 315000, averageCost: 7000, percentage: 30 }
    ],
    benefitsUtilization: [
      { name: 'Health Insurance', enrolled: 120, utilized: 115, utilization: 95.8, cost: 60000 },
      { name: 'Life Insurance', enrolled: 115, utilized: 0, utilization: 0, cost: 23000 },
      { name: 'Provident Fund', enrolled: 150, utilized: 150, utilization: 100, cost: 270000 },
      { name: 'ESIC', enrolled: 120, utilized: 25, utilization: 20.8, cost: 47280 },
      { name: 'Gym Membership', enrolled: 45, utilized: 35, utilization: 77.8, cost: 45000 },
      { name: 'Meal Vouchers', enrolled: 80, utilized: 80, utilization: 100, cost: 64000 },
      { name: 'Transport Allowance', enrolled: 60, utilized: 60, utilization: 100, cost: 120000 },
      { name: 'Mobile Reimbursement', enrolled: 90, utilized: 90, utilization: 100, cost: 45000 }
    ],
    costTrends: [
      { month: 'Jan 2024', totalCost: 1050000, change: 5.2, employeeCost: 375000, companyCost: 675000 },
      { month: 'Dec 2023', totalCost: 998000, change: 2.1, employeeCost: 356000, companyCost: 642000 },
      { month: 'Nov 2023', totalCost: 977000, change: 1.8, employeeCost: 349000, companyCost: 628000 },
      { month: 'Oct 2023', totalCost: 960000, change: 0.5, employeeCost: 343000, companyCost: 617000 }
    ]
  })
  const [loading, setLoading] = useState(true)

  // Fetch analytics data from backend
  useEffect(() => {
    const fetchAnalyticsData = async () => {
      try {
        setLoading(true)
        
        const response = await fetch('/api/benefits/analytics')
        const data = await response.json()
        
        if (data.success) {
          setAnalyticsData(data.data)
        }
      } catch (error) {
        console.error('Error fetching benefits analytics:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchAnalyticsData()
  }, [])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const handleExportReport = () => {
    alert('Exporting benefits analytics report...')
  }

  const handleEmailReport = () => {
    alert('Emailing benefits analytics report...')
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
            <Link href="/benefits">
              'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, BarChart3, TrendingUp, Download, Mail, Building, Users, DollarSign, Target, PieChart, Calendar, FileText, Eye, Filter, Gift, CheckCircle, Clock, AlertTriangle } from 'lucide-react'

export default function BenefitsAnalyticsPage() {
  const [analyticsData, setAnalyticsData] = useState({
    totalCost: 1050000,
    averageCost: 7000,
    highestUtilization: 95,
    lowestUtilization: 65,
    departmentBreakdown: [
      { department: 'Sales', employees: 45, totalCost: 315000, averageCost: 7000, percentage: 30 },
      { department: 'Optometry', employees: 25, totalCost: 175000, averageCost: 7000, percentage: 17 },
      { department: 'Management', employees: 15, totalCost: 105000, averageCost: 7000, percentage: 10 },
      { department: 'Lab', employees: 20, totalCost: 140000, averageCost: 7000, percentage: 13 },
      { department: 'Support', employees: 45, totalCost: 315000, averageCost: 7000, percentage: 30 }
    ],
    benefitsUtilization: [
      { name: 'Health Insurance', enrolled: 120, utilized: 115, utilization: 95.8, cost: 60000 },
      { name: 'Life Insurance', enrolled: 115, utilized: 0, utilization: 0, cost: 23000 },
      { name: 'Provident Fund', enrolled: 150, utilized: 150, utilization: 100, cost: 270000 },
      { name: 'ESIC', enrolled: 120, utilized: 25, utilization: 20.8, cost: 47280 },
      { name: 'Gym Membership', enrolled: 45, utilized: 35, utilization: 77.8, cost: 45000 },
      { name: 'Meal Vouchers', enrolled: 80, utilized: 80, utilization: 100, cost: 64000 },
      { name: 'Transport Allowance', enrolled: 60, utilized: 60, utilization: 100, cost: 120000 },
      { name: 'Mobile Reimbursement', enrolled: 90, utilized: 90, utilization: 100, cost: 45000 }
    ],
    costTrends: [
      { month: 'Jan 2024', totalCost: 1050000, change: 5.2, employeeCost: 375000, companyCost: 675000 },
      { month: 'Dec 2023', totalCost: 998000, change: 2.1, employeeCost: 356000, companyCost: 642000 },
      { month: 'Nov 2023', totalCost: 977000, change: 1.8, employeeCost: 349000, companyCost: 628000 },
      { month: 'Oct 2023', totalCost: 960000, change: 0.5, employeeCost: 343000, companyCost: 617000 }
    ]
  })
  const [loading, setLoading] = useState(true)

  // Fetch analytics data from backend
  useEffect(() => {
    const fetchAnalyticsData = async () => {
      try {
        setLoading(true)
        
        const response = await fetch('/api/benefits/analytics')
        const data = await response.json()
        
        if (data.success) {
          setAnalyticsData(data.data)
        }
      } catch (error) {
        console.error('Error fetching benefits analytics:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchAnalyticsData()
  }, [])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const handleExportReport = () => {
    alert('Exporting benefits analytics report...')
  }

  const handleEmailReport = () => {
    alert('Emailing benefits analytics report...')
  }

  const handleViewDetails = () => {
    alert('Viewing detailed analytics...')
  }

  
  const handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoBenefitsDashboardspanspanclassNamesmhiddenBackspan = () => {
    console.log('<ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Benefits Dashboard</span>
                <span className="sm:hidden">Back</span> clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Benefits Dashboard</span>
                <span className="sm:hidden">Back</span> functionality
  };
return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/benefits">
              <Buttonvariant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base" onClick={handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoBenefitsDashboardspanspanclassNamesmhiddenBackspan}>
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Benefits Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <BarChart3 className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">📊 Benefits Analytics Dashboard</span>
                <span className="sm:hidden">📊 Analytics</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleExportReport}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Download className="w-4 h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Export Report</span>
                <span className="sm:hidden">Export</span>
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Comprehensive benefits analytics and insights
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
                Essential benefits performance indicators
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <DollarSign className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{formatCurrency(analyticsData.totalCost)}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Total Benefits Cost</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <BarChart3 className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{formatCurrency(analyticsData.averageCost)}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Average Cost/Employee</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-700">
                  <CardContent className="p-4 text-center">
                    <TrendingUp className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-purple-900 dark:text-purple-100">{analyticsData.highestUtilization}%</h3>
                    <p className="text-sm text-purple-700 dark:text-purple-300">Highest Utilization</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border border-orange-200 dark:border-orange-700">
                  <CardContent className="p-4 text-center">
                    <Target className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-orange-900 dark:text-orange-100">{analyticsData.lowestUtilization}%</h3>
                    <p className="text-sm text-orange-700 dark:text-orange-300">Lowest Utilization</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Benefits Utilization */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Benefits Utilization
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Utilization rates and performance by benefit
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4">
                {analyticsData.benefitsUtilization.map((benefit, index) => (
                  <div key={index} className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                          <Gift className="w-5 h-5 text-blue-600 dark:text-blue-300" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 dark:text-white">{benefit.name}</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{benefit.enrolled} enrolled</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-gray-900 dark:text-white">{formatCurrency(benefit.cost)}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Monthly Cost</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Utilization: {benefit.utilization}%</span>
                      <div className="w-32 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            benefit.utilization >= 80 ? 'bg-green-500' : 
                            benefit.utilization >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${benefit.utilization}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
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
                Benefits cost distribution across departments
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
                        <p className="text-lg font-bold text-gray-900 dark:text-white">{formatCurrency(dept.totalCost)}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{dept.percentage}% of total</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Average: {formatCurrency(dept.averageCost)}/employee</span>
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

          {/* Cost Trends */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📈 Cost Trends
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Monthly benefits cost trends and changes
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {analyticsData.costTrends.map((trend, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                        <Calendar className="w-5 h-5 text-green-600 dark:text-green-300" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{trend.month}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Total: {formatCurrency(trend.totalCost)}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">+{trend.change}%</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Change</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(trend.employeeCost)}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Employee</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(trend.companyCost)}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Company</p>
                    </div>
                  </div>
                ))}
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
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Export Report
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
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, BarChart3, TrendingUp, Download, Mail, Building, Users, DollarSign, Target, PieChart, Calendar, FileText, Eye, Filter, Gift, CheckCircle, Clock, AlertTriangle } from 'lucide-react'

export default function BenefitsAnalyticsPage() {
  const [analyticsData, setAnalyticsData] = useState({
    totalCost: 1050000,
    averageCost: 7000,
    highestUtilization: 95,
    lowestUtilization: 65,
    departmentBreakdown: [
      { department: 'Sales', employees: 45, totalCost: 315000, averageCost: 7000, percentage: 30 },
      { department: 'Optometry', employees: 25, totalCost: 175000, averageCost: 7000, percentage: 17 },
      { department: 'Management', employees: 15, totalCost: 105000, averageCost: 7000, percentage: 10 },
      { department: 'Lab', employees: 20, totalCost: 140000, averageCost: 7000, percentage: 13 },
      { department: 'Support', employees: 45, totalCost: 315000, averageCost: 7000, percentage: 30 }
    ],
    benefitsUtilization: [
      { name: 'Health Insurance', enrolled: 120, utilized: 115, utilization: 95.8, cost: 60000 },
      { name: 'Life Insurance', enrolled: 115, utilized: 0, utilization: 0, cost: 23000 },
      { name: 'Provident Fund', enrolled: 150, utilized: 150, utilization: 100, cost: 270000 },
      { name: 'ESIC', enrolled: 120, utilized: 25, utilization: 20.8, cost: 47280 },
      { name: 'Gym Membership', enrolled: 45, utilized: 35, utilization: 77.8, cost: 45000 },
      { name: 'Meal Vouchers', enrolled: 80, utilized: 80, utilization: 100, cost: 64000 },
      { name: 'Transport Allowance', enrolled: 60, utilized: 60, utilization: 100, cost: 120000 },
      { name: 'Mobile Reimbursement', enrolled: 90, utilized: 90, utilization: 100, cost: 45000 }
    ],
    costTrends: [
      { month: 'Jan 2024', totalCost: 1050000, change: 5.2, employeeCost: 375000, companyCost: 675000 },
      { month: 'Dec 2023', totalCost: 998000, change: 2.1, employeeCost: 356000, companyCost: 642000 },
      { month: 'Nov 2023', totalCost: 977000, change: 1.8, employeeCost: 349000, companyCost: 628000 },
      { month: 'Oct 2023', totalCost: 960000, change: 0.5, employeeCost: 343000, companyCost: 617000 }
    ]
  })
  const [loading, setLoading] = useState(true)

  // Fetch analytics data from backend
  useEffect(() => {
    const fetchAnalyticsData = async () => {
      try {
        setLoading(true)
        
        const response = await fetch('/api/benefits/analytics')
        const data = await response.json()
        
        if (data.success) {
          setAnalyticsData(data.data)
        }
      } catch (error) {
        console.error('Error fetching benefits analytics:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchAnalyticsData()
  }, [])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const handleExportReport = () => {
    alert('Exporting benefits analytics report...')
  }

  const handleEmailReport = () => {
    alert('Emailing benefits analytics report...')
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
            <Link href="/benefits">
              'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, BarChart3, TrendingUp, Download, Mail, Building, Users, DollarSign, Target, PieChart, Calendar, FileText, Eye, Filter, Gift, CheckCircle, Clock, AlertTriangle } from 'lucide-react'

export default function BenefitsAnalyticsPage() {
  const [analyticsData, setAnalyticsData] = useState({
    totalCost: 1050000,
    averageCost: 7000,
    highestUtilization: 95,
    lowestUtilization: 65,
    departmentBreakdown: [
      { department: 'Sales', employees: 45, totalCost: 315000, averageCost: 7000, percentage: 30 },
      { department: 'Optometry', employees: 25, totalCost: 175000, averageCost: 7000, percentage: 17 },
      { department: 'Management', employees: 15, totalCost: 105000, averageCost: 7000, percentage: 10 },
      { department: 'Lab', employees: 20, totalCost: 140000, averageCost: 7000, percentage: 13 },
      { department: 'Support', employees: 45, totalCost: 315000, averageCost: 7000, percentage: 30 }
    ],
    benefitsUtilization: [
      { name: 'Health Insurance', enrolled: 120, utilized: 115, utilization: 95.8, cost: 60000 },
      { name: 'Life Insurance', enrolled: 115, utilized: 0, utilization: 0, cost: 23000 },
      { name: 'Provident Fund', enrolled: 150, utilized: 150, utilization: 100, cost: 270000 },
      { name: 'ESIC', enrolled: 120, utilized: 25, utilization: 20.8, cost: 47280 },
      { name: 'Gym Membership', enrolled: 45, utilized: 35, utilization: 77.8, cost: 45000 },
      { name: 'Meal Vouchers', enrolled: 80, utilized: 80, utilization: 100, cost: 64000 },
      { name: 'Transport Allowance', enrolled: 60, utilized: 60, utilization: 100, cost: 120000 },
      { name: 'Mobile Reimbursement', enrolled: 90, utilized: 90, utilization: 100, cost: 45000 }
    ],
    costTrends: [
      { month: 'Jan 2024', totalCost: 1050000, change: 5.2, employeeCost: 375000, companyCost: 675000 },
      { month: 'Dec 2023', totalCost: 998000, change: 2.1, employeeCost: 356000, companyCost: 642000 },
      { month: 'Nov 2023', totalCost: 977000, change: 1.8, employeeCost: 349000, companyCost: 628000 },
      { month: 'Oct 2023', totalCost: 960000, change: 0.5, employeeCost: 343000, companyCost: 617000 }
    ]
  })
  const [loading, setLoading] = useState(true)

  // Fetch analytics data from backend
  useEffect(() => {
    const fetchAnalyticsData = async () => {
      try {
        setLoading(true)
        
        const response = await fetch('/api/benefits/analytics')
        const data = await response.json()
        
        if (data.success) {
          setAnalyticsData(data.data)
        }
      } catch (error) {
        console.error('Error fetching benefits analytics:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchAnalyticsData()
  }, [])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const handleExportReport = () => {
    alert('Exporting benefits analytics report...')
  }

  const handleEmailReport = () => {
    alert('Emailing benefits analytics report...')
  }

  const handleViewDetails = () => {
    alert('Viewing detailed analytics...')
  }

  
  const handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoBenefitsDashboardspanspanclassNamesmhiddenBackspan = () => {
    console.log('<ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Benefits Dashboard</span>
                <span className="sm:hidden">Back</span> clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Benefits Dashboard</span>
                <span className="sm:hidden">Back</span> functionality
  };
return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/benefits">
              <Buttonvariant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base" onClick={handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoBenefitsDashboardspanspanclassNamesmhiddenBackspan}>
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Benefits Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <BarChart3 className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">📊 Benefits Analytics Dashboard</span>
                <span className="sm:hidden">📊 Analytics</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleExportReport}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Download className="w-4 h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Export Report</span>
                <span className="sm:hidden">Export</span>
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Comprehensive benefits analytics and insights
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
                Essential benefits performance indicators
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <DollarSign className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{formatCurrency(analyticsData.totalCost)}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Total Benefits Cost</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <BarChart3 className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{formatCurrency(analyticsData.averageCost)}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Average Cost/Employee</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-700">
                  <CardContent className="p-4 text-center">
                    <TrendingUp className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-purple-900 dark:text-purple-100">{analyticsData.highestUtilization}%</h3>
                    <p className="text-sm text-purple-700 dark:text-purple-300">Highest Utilization</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border border-orange-200 dark:border-orange-700">
                  <CardContent className="p-4 text-center">
                    <Target className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-orange-900 dark:text-orange-100">{analyticsData.lowestUtilization}%</h3>
                    <p className="text-sm text-orange-700 dark:text-orange-300">Lowest Utilization</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Benefits Utilization */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Benefits Utilization
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Utilization rates and performance by benefit
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4">
                {analyticsData.benefitsUtilization.map((benefit, index) => (
                  <div key={index} className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                          <Gift className="w-5 h-5 text-blue-600 dark:text-blue-300" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 dark:text-white">{benefit.name}</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{benefit.enrolled} enrolled</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-gray-900 dark:text-white">{formatCurrency(benefit.cost)}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Monthly Cost</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Utilization: {benefit.utilization}%</span>
                      <div className="w-32 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            benefit.utilization >= 80 ? 'bg-green-500' : 
                            benefit.utilization >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${benefit.utilization}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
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
                Benefits cost distribution across departments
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
                        <p className="text-lg font-bold text-gray-900 dark:text-white">{formatCurrency(dept.totalCost)}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{dept.percentage}% of total</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Average: {formatCurrency(dept.averageCost)}/employee</span>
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

          {/* Cost Trends */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📈 Cost Trends
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Monthly benefits cost trends and changes
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {analyticsData.costTrends.map((trend, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                        <Calendar className="w-5 h-5 text-green-600 dark:text-green-300" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{trend.month}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Total: {formatCurrency(trend.totalCost)}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">+{trend.change}%</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Change</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(trend.employeeCost)}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Employee</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(trend.companyCost)}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Company</p>
                    </div>
                  </div>
                ))}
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
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Export Report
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
                <span className="hidden sm:inline">📊 Benefits Analytics Dashboard</span>
                <span className="sm:hidden">📊 Analytics</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleExportReport}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Download className="w-4 h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Export Report</span>
                <span className="sm:hidden">Export</span>
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Comprehensive benefits analytics and insights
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
                Essential benefits performance indicators
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <DollarSign className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{formatCurrency(analyticsData.totalCost)}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Total Benefits Cost</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <BarChart3 className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{formatCurrency(analyticsData.averageCost)}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Average Cost/Employee</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-700">
                  <CardContent className="p-4 text-center">
                    <TrendingUp className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-purple-900 dark:text-purple-100">{analyticsData.highestUtilization}%</h3>
                    <p className="text-sm text-purple-700 dark:text-purple-300">Highest Utilization</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border border-orange-200 dark:border-orange-700">
                  <CardContent className="p-4 text-center">
                    <Target className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-orange-900 dark:text-orange-100">{analyticsData.lowestUtilization}%</h3>
                    <p className="text-sm text-orange-700 dark:text-orange-300">Lowest Utilization</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Benefits Utilization */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Benefits Utilization
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Utilization rates and performance by benefit
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4">
                {analyticsData.benefitsUtilization.map((benefit, index) => (
                  <div key={index} className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                          <Gift className="w-5 h-5 text-blue-600 dark:text-blue-300" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 dark:text-white">{benefit.name}</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{benefit.enrolled} enrolled</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-gray-900 dark:text-white">{formatCurrency(benefit.cost)}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Monthly Cost</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Utilization: {benefit.utilization}%</span>
                      <div className="w-32 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            benefit.utilization >= 80 ? 'bg-green-500' : 
                            benefit.utilization >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${benefit.utilization}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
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
                Benefits cost distribution across departments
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
                        <p className="text-lg font-bold text-gray-900 dark:text-white">{formatCurrency(dept.totalCost)}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{dept.percentage}% of total</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Average: {formatCurrency(dept.averageCost)}/employee</span>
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

          {/* Cost Trends */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📈 Cost Trends
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Monthly benefits cost trends and changes
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {analyticsData.costTrends.map((trend, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                        <Calendar className="w-5 h-5 text-green-600 dark:text-green-300" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{trend.month}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Total: {formatCurrency(trend.totalCost)}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">+{trend.change}%</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Change</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(trend.employeeCost)}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Employee</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(trend.companyCost)}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Company</p>
                    </div>
                  </div>
                ))}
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
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Export Report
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
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, BarChart3, TrendingUp, Download, Mail, Building, Users, DollarSign, Target, PieChart, Calendar, FileText, Eye, Filter, Gift, CheckCircle, Clock, AlertTriangle } from 'lucide-react'

export default function BenefitsAnalyticsPage() {
  const [analyticsData, setAnalyticsData] = useState({
    totalCost: 1050000,
    averageCost: 7000,
    highestUtilization: 95,
    lowestUtilization: 65,
    departmentBreakdown: [
      { department: 'Sales', employees: 45, totalCost: 315000, averageCost: 7000, percentage: 30 },
      { department: 'Optometry', employees: 25, totalCost: 175000, averageCost: 7000, percentage: 17 },
      { department: 'Management', employees: 15, totalCost: 105000, averageCost: 7000, percentage: 10 },
      { department: 'Lab', employees: 20, totalCost: 140000, averageCost: 7000, percentage: 13 },
      { department: 'Support', employees: 45, totalCost: 315000, averageCost: 7000, percentage: 30 }
    ],
    benefitsUtilization: [
      { name: 'Health Insurance', enrolled: 120, utilized: 115, utilization: 95.8, cost: 60000 },
      { name: 'Life Insurance', enrolled: 115, utilized: 0, utilization: 0, cost: 23000 },
      { name: 'Provident Fund', enrolled: 150, utilized: 150, utilization: 100, cost: 270000 },
      { name: 'ESIC', enrolled: 120, utilized: 25, utilization: 20.8, cost: 47280 },
      { name: 'Gym Membership', enrolled: 45, utilized: 35, utilization: 77.8, cost: 45000 },
      { name: 'Meal Vouchers', enrolled: 80, utilized: 80, utilization: 100, cost: 64000 },
      { name: 'Transport Allowance', enrolled: 60, utilized: 60, utilization: 100, cost: 120000 },
      { name: 'Mobile Reimbursement', enrolled: 90, utilized: 90, utilization: 100, cost: 45000 }
    ],
    costTrends: [
      { month: 'Jan 2024', totalCost: 1050000, change: 5.2, employeeCost: 375000, companyCost: 675000 },
      { month: 'Dec 2023', totalCost: 998000, change: 2.1, employeeCost: 356000, companyCost: 642000 },
      { month: 'Nov 2023', totalCost: 977000, change: 1.8, employeeCost: 349000, companyCost: 628000 },
      { month: 'Oct 2023', totalCost: 960000, change: 0.5, employeeCost: 343000, companyCost: 617000 }
    ]
  })
  const [loading, setLoading] = useState(true)

  // Fetch analytics data from backend
  useEffect(() => {
    const fetchAnalyticsData = async () => {
      try {
        setLoading(true)
        
        const response = await fetch('/api/benefits/analytics')
        const data = await response.json()
        
        if (data.success) {
          setAnalyticsData(data.data)
        }
      } catch (error) {
        console.error('Error fetching benefits analytics:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchAnalyticsData()
  }, [])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const handleExportReport = () => {
    alert('Exporting benefits analytics report...')
  }

  const handleEmailReport = () => {
    alert('Emailing benefits analytics report...')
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
            <Link href="/benefits">
              <Button variant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Benefits Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <BarChart3 className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">📊 Benefits Analytics Dashboard</span>
                <span className="sm:hidden">📊 Analytics</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleExportReport}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Download className="w-4 h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Export Report</span>
                <span className="sm:hidden">Export</span>
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Comprehensive benefits analytics and insights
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
                Essential benefits performance indicators
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <DollarSign className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{formatCurrency(analyticsData.totalCost)}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Total Benefits Cost</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <BarChart3 className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{formatCurrency(analyticsData.averageCost)}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Average Cost/Employee</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-700">
                  <CardContent className="p-4 text-center">
                    <TrendingUp className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-purple-900 dark:text-purple-100">{analyticsData.highestUtilization}%</h3>
                    <p className="text-sm text-purple-700 dark:text-purple-300">Highest Utilization</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border border-orange-200 dark:border-orange-700">
                  <CardContent className="p-4 text-center">
                    <Target className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-orange-900 dark:text-orange-100">{analyticsData.lowestUtilization}%</h3>
                    <p className="text-sm text-orange-700 dark:text-orange-300">Lowest Utilization</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Benefits Utilization */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Benefits Utilization
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Utilization rates and performance by benefit
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4">
                {analyticsData.benefitsUtilization.map((benefit, index) => (
                  <div key={index} className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                          <Gift className="w-5 h-5 text-blue-600 dark:text-blue-300" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 dark:text-white">{benefit.name}</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{benefit.enrolled} enrolled</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-gray-900 dark:text-white">{formatCurrency(benefit.cost)}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Monthly Cost</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Utilization: {benefit.utilization}%</span>
                      <div className="w-32 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            benefit.utilization >= 80 ? 'bg-green-500' : 
                            benefit.utilization >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${benefit.utilization}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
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
                Benefits cost distribution across departments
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
                        <p className="text-lg font-bold text-gray-900 dark:text-white">{formatCurrency(dept.totalCost)}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{dept.percentage}% of total</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Average: {formatCurrency(dept.averageCost)}/employee</span>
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

          {/* Cost Trends */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📈 Cost Trends
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Monthly benefits cost trends and changes
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {analyticsData.costTrends.map((trend, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                        <Calendar className="w-5 h-5 text-green-600 dark:text-green-300" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{trend.month}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Total: {formatCurrency(trend.totalCost)}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">+{trend.change}%</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Change</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(trend.employeeCost)}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Employee</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(trend.companyCost)}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Company</p>
                    </div>
                  </div>
                ))}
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
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Export Report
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
                <span className="hidden sm:inline">📊 Benefits Analytics Dashboard</span>
                <span className="sm:hidden">📊 Analytics</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleExportReport}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Download className="w-4 h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Export Report</span>
                <span className="sm:hidden">Export</span>
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Comprehensive benefits analytics and insights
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
                Essential benefits performance indicators
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <DollarSign className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{formatCurrency(analyticsData.totalCost)}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Total Benefits Cost</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <BarChart3 className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{formatCurrency(analyticsData.averageCost)}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Average Cost/Employee</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-700">
                  <CardContent className="p-4 text-center">
                    <TrendingUp className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-purple-900 dark:text-purple-100">{analyticsData.highestUtilization}%</h3>
                    <p className="text-sm text-purple-700 dark:text-purple-300">Highest Utilization</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border border-orange-200 dark:border-orange-700">
                  <CardContent className="p-4 text-center">
                    <Target className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-orange-900 dark:text-orange-100">{analyticsData.lowestUtilization}%</h3>
                    <p className="text-sm text-orange-700 dark:text-orange-300">Lowest Utilization</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Benefits Utilization */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Benefits Utilization
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Utilization rates and performance by benefit
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4">
                {analyticsData.benefitsUtilization.map((benefit, index) => (
                  <div key={index} className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                          <Gift className="w-5 h-5 text-blue-600 dark:text-blue-300" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 dark:text-white">{benefit.name}</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{benefit.enrolled} enrolled</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-gray-900 dark:text-white">{formatCurrency(benefit.cost)}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Monthly Cost</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Utilization: {benefit.utilization}%</span>
                      <div className="w-32 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            benefit.utilization >= 80 ? 'bg-green-500' : 
                            benefit.utilization >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${benefit.utilization}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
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
                Benefits cost distribution across departments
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
                        <p className="text-lg font-bold text-gray-900 dark:text-white">{formatCurrency(dept.totalCost)}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{dept.percentage}% of total</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Average: {formatCurrency(dept.averageCost)}/employee</span>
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

          {/* Cost Trends */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📈 Cost Trends
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Monthly benefits cost trends and changes
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {analyticsData.costTrends.map((trend, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                        <Calendar className="w-5 h-5 text-green-600 dark:text-green-300" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{trend.month}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Total: {formatCurrency(trend.totalCost)}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">+{trend.change}%</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Change</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(trend.employeeCost)}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Employee</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(trend.companyCost)}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Company</p>
                    </div>
                  </div>
                ))}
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
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Export Report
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
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, BarChart3, TrendingUp, Download, Mail, Building, Users, DollarSign, Target, PieChart, Calendar, FileText, Eye, Filter, Gift, CheckCircle, Clock, AlertTriangle } from 'lucide-react'

export default function BenefitsAnalyticsPage() {
  const [analyticsData, setAnalyticsData] = useState({
    totalCost: 1050000,
    averageCost: 7000,
    highestUtilization: 95,
    lowestUtilization: 65,
    departmentBreakdown: [
      { department: 'Sales', employees: 45, totalCost: 315000, averageCost: 7000, percentage: 30 },
      { department: 'Optometry', employees: 25, totalCost: 175000, averageCost: 7000, percentage: 17 },
      { department: 'Management', employees: 15, totalCost: 105000, averageCost: 7000, percentage: 10 },
      { department: 'Lab', employees: 20, totalCost: 140000, averageCost: 7000, percentage: 13 },
      { department: 'Support', employees: 45, totalCost: 315000, averageCost: 7000, percentage: 30 }
    ],
    benefitsUtilization: [
      { name: 'Health Insurance', enrolled: 120, utilized: 115, utilization: 95.8, cost: 60000 },
      { name: 'Life Insurance', enrolled: 115, utilized: 0, utilization: 0, cost: 23000 },
      { name: 'Provident Fund', enrolled: 150, utilized: 150, utilization: 100, cost: 270000 },
      { name: 'ESIC', enrolled: 120, utilized: 25, utilization: 20.8, cost: 47280 },
      { name: 'Gym Membership', enrolled: 45, utilized: 35, utilization: 77.8, cost: 45000 },
      { name: 'Meal Vouchers', enrolled: 80, utilized: 80, utilization: 100, cost: 64000 },
      { name: 'Transport Allowance', enrolled: 60, utilized: 60, utilization: 100, cost: 120000 },
      { name: 'Mobile Reimbursement', enrolled: 90, utilized: 90, utilization: 100, cost: 45000 }
    ],
    costTrends: [
      { month: 'Jan 2024', totalCost: 1050000, change: 5.2, employeeCost: 375000, companyCost: 675000 },
      { month: 'Dec 2023', totalCost: 998000, change: 2.1, employeeCost: 356000, companyCost: 642000 },
      { month: 'Nov 2023', totalCost: 977000, change: 1.8, employeeCost: 349000, companyCost: 628000 },
      { month: 'Oct 2023', totalCost: 960000, change: 0.5, employeeCost: 343000, companyCost: 617000 }
    ]
  })
  const [loading, setLoading] = useState(true)

  // Fetch analytics data from backend
  useEffect(() => {
    const fetchAnalyticsData = async () => {
      try {
        setLoading(true)
        
        const response = await fetch('/api/benefits/analytics')
        const data = await response.json()
        
        if (data.success) {
          setAnalyticsData(data.data)
        }
      } catch (error) {
        console.error('Error fetching benefits analytics:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchAnalyticsData()
  }, [])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const handleExportReport = () => {
    alert('Exporting benefits analytics report...')
  }

  const handleEmailReport = () => {
    alert('Emailing benefits analytics report...')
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
            <Link href="/benefits">
              'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, BarChart3, TrendingUp, Download, Mail, Building, Users, DollarSign, Target, PieChart, Calendar, FileText, Eye, Filter, Gift, CheckCircle, Clock, AlertTriangle } from 'lucide-react'

export default function BenefitsAnalyticsPage() {
  const [analyticsData, setAnalyticsData] = useState({
    totalCost: 1050000,
    averageCost: 7000,
    highestUtilization: 95,
    lowestUtilization: 65,
    departmentBreakdown: [
      { department: 'Sales', employees: 45, totalCost: 315000, averageCost: 7000, percentage: 30 },
      { department: 'Optometry', employees: 25, totalCost: 175000, averageCost: 7000, percentage: 17 },
      { department: 'Management', employees: 15, totalCost: 105000, averageCost: 7000, percentage: 10 },
      { department: 'Lab', employees: 20, totalCost: 140000, averageCost: 7000, percentage: 13 },
      { department: 'Support', employees: 45, totalCost: 315000, averageCost: 7000, percentage: 30 }
    ],
    benefitsUtilization: [
      { name: 'Health Insurance', enrolled: 120, utilized: 115, utilization: 95.8, cost: 60000 },
      { name: 'Life Insurance', enrolled: 115, utilized: 0, utilization: 0, cost: 23000 },
      { name: 'Provident Fund', enrolled: 150, utilized: 150, utilization: 100, cost: 270000 },
      { name: 'ESIC', enrolled: 120, utilized: 25, utilization: 20.8, cost: 47280 },
      { name: 'Gym Membership', enrolled: 45, utilized: 35, utilization: 77.8, cost: 45000 },
      { name: 'Meal Vouchers', enrolled: 80, utilized: 80, utilization: 100, cost: 64000 },
      { name: 'Transport Allowance', enrolled: 60, utilized: 60, utilization: 100, cost: 120000 },
      { name: 'Mobile Reimbursement', enrolled: 90, utilized: 90, utilization: 100, cost: 45000 }
    ],
    costTrends: [
      { month: 'Jan 2024', totalCost: 1050000, change: 5.2, employeeCost: 375000, companyCost: 675000 },
      { month: 'Dec 2023', totalCost: 998000, change: 2.1, employeeCost: 356000, companyCost: 642000 },
      { month: 'Nov 2023', totalCost: 977000, change: 1.8, employeeCost: 349000, companyCost: 628000 },
      { month: 'Oct 2023', totalCost: 960000, change: 0.5, employeeCost: 343000, companyCost: 617000 }
    ]
  })
  const [loading, setLoading] = useState(true)

  // Fetch analytics data from backend
  useEffect(() => {
    const fetchAnalyticsData = async () => {
      try {
        setLoading(true)
        
        const response = await fetch('/api/benefits/analytics')
        const data = await response.json()
        
        if (data.success) {
          setAnalyticsData(data.data)
        }
      } catch (error) {
        console.error('Error fetching benefits analytics:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchAnalyticsData()
  }, [])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const handleExportReport = () => {
    alert('Exporting benefits analytics report...')
  }

  const handleEmailReport = () => {
    alert('Emailing benefits analytics report...')
  }

  const handleViewDetails = () => {
    alert('Viewing detailed analytics...')
  }

  
  const handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoBenefitsDashboardspanspanclassNamesmhiddenBackspan = () => {
    console.log('<ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Benefits Dashboard</span>
                <span className="sm:hidden">Back</span> clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Benefits Dashboard</span>
                <span className="sm:hidden">Back</span> functionality
  };
return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/benefits">
              'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, BarChart3, TrendingUp, Download, Mail, Building, Users, DollarSign, Target, PieChart, Calendar, FileText, Eye, Filter, Gift, CheckCircle, Clock, AlertTriangle } from 'lucide-react'

export default function BenefitsAnalyticsPage() {
  const [analyticsData, setAnalyticsData] = useState({
    totalCost: 1050000,
    averageCost: 7000,
    highestUtilization: 95,
    lowestUtilization: 65,
    departmentBreakdown: [
      { department: 'Sales', employees: 45, totalCost: 315000, averageCost: 7000, percentage: 30 },
      { department: 'Optometry', employees: 25, totalCost: 175000, averageCost: 7000, percentage: 17 },
      { department: 'Management', employees: 15, totalCost: 105000, averageCost: 7000, percentage: 10 },
      { department: 'Lab', employees: 20, totalCost: 140000, averageCost: 7000, percentage: 13 },
      { department: 'Support', employees: 45, totalCost: 315000, averageCost: 7000, percentage: 30 }
    ],
    benefitsUtilization: [
      { name: 'Health Insurance', enrolled: 120, utilized: 115, utilization: 95.8, cost: 60000 },
      { name: 'Life Insurance', enrolled: 115, utilized: 0, utilization: 0, cost: 23000 },
      { name: 'Provident Fund', enrolled: 150, utilized: 150, utilization: 100, cost: 270000 },
      { name: 'ESIC', enrolled: 120, utilized: 25, utilization: 20.8, cost: 47280 },
      { name: 'Gym Membership', enrolled: 45, utilized: 35, utilization: 77.8, cost: 45000 },
      { name: 'Meal Vouchers', enrolled: 80, utilized: 80, utilization: 100, cost: 64000 },
      { name: 'Transport Allowance', enrolled: 60, utilized: 60, utilization: 100, cost: 120000 },
      { name: 'Mobile Reimbursement', enrolled: 90, utilized: 90, utilization: 100, cost: 45000 }
    ],
    costTrends: [
      { month: 'Jan 2024', totalCost: 1050000, change: 5.2, employeeCost: 375000, companyCost: 675000 },
      { month: 'Dec 2023', totalCost: 998000, change: 2.1, employeeCost: 356000, companyCost: 642000 },
      { month: 'Nov 2023', totalCost: 977000, change: 1.8, employeeCost: 349000, companyCost: 628000 },
      { month: 'Oct 2023', totalCost: 960000, change: 0.5, employeeCost: 343000, companyCost: 617000 }
    ]
  })
  const [loading, setLoading] = useState(true)

  // Fetch analytics data from backend
  useEffect(() => {
    const fetchAnalyticsData = async () => {
      try {
        setLoading(true)
        
        const response = await fetch('/api/benefits/analytics')
        const data = await response.json()
        
        if (data.success) {
          setAnalyticsData(data.data)
        }
      } catch (error) {
        console.error('Error fetching benefits analytics:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchAnalyticsData()
  }, [])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const handleExportReport = () => {
    alert('Exporting benefits analytics report...')
  }

  const handleEmailReport = () => {
    alert('Emailing benefits analytics report...')
  }

  const handleViewDetails = () => {
    alert('Viewing detailed analytics...')
  }

  
  const handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoBenefitsDashboardspanspanclassNamesmhiddenBackspan = () => {
    console.log('<ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Benefits Dashboard</span>
                <span className="sm:hidden">Back</span> clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Benefits Dashboard</span>
                <span className="sm:hidden">Back</span> functionality
  };
return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/benefits">
              <Buttonvariant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base" onClick={handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoBenefitsDashboardspanspanclassNamesmhiddenBackspan}>
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Benefits Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <BarChart3 className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">📊 Benefits Analytics Dashboard</span>
                <span className="sm:hidden">📊 Analytics</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleExportReport}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Download className="w-4 h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Export Report</span>
                <span className="sm:hidden">Export</span>
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Comprehensive benefits analytics and insights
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
                Essential benefits performance indicators
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <DollarSign className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{formatCurrency(analyticsData.totalCost)}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Total Benefits Cost</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <BarChart3 className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{formatCurrency(analyticsData.averageCost)}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Average Cost/Employee</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-700">
                  <CardContent className="p-4 text-center">
                    <TrendingUp className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-purple-900 dark:text-purple-100">{analyticsData.highestUtilization}%</h3>
                    <p className="text-sm text-purple-700 dark:text-purple-300">Highest Utilization</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border border-orange-200 dark:border-orange-700">
                  <CardContent className="p-4 text-center">
                    <Target className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-orange-900 dark:text-orange-100">{analyticsData.lowestUtilization}%</h3>
                    <p className="text-sm text-orange-700 dark:text-orange-300">Lowest Utilization</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Benefits Utilization */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Benefits Utilization
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Utilization rates and performance by benefit
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4">
                {analyticsData.benefitsUtilization.map((benefit, index) => (
                  <div key={index} className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                          <Gift className="w-5 h-5 text-blue-600 dark:text-blue-300" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 dark:text-white">{benefit.name}</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{benefit.enrolled} enrolled</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-gray-900 dark:text-white">{formatCurrency(benefit.cost)}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Monthly Cost</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Utilization: {benefit.utilization}%</span>
                      <div className="w-32 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            benefit.utilization >= 80 ? 'bg-green-500' : 
                            benefit.utilization >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${benefit.utilization}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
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
                Benefits cost distribution across departments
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
                        <p className="text-lg font-bold text-gray-900 dark:text-white">{formatCurrency(dept.totalCost)}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{dept.percentage}% of total</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Average: {formatCurrency(dept.averageCost)}/employee</span>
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

          {/* Cost Trends */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📈 Cost Trends
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Monthly benefits cost trends and changes
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {analyticsData.costTrends.map((trend, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                        <Calendar className="w-5 h-5 text-green-600 dark:text-green-300" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{trend.month}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Total: {formatCurrency(trend.totalCost)}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">+{trend.change}%</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Change</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(trend.employeeCost)}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Employee</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(trend.companyCost)}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Company</p>
                    </div>
                  </div>
                ))}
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
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Export Report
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
                <span className="hidden sm:inline">📊 Benefits Analytics Dashboard</span>
                <span className="sm:hidden">📊 Analytics</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleExportReport}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Download className="w-4 h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Export Report</span>
                <span className="sm:hidden">Export</span>
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Comprehensive benefits analytics and insights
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
                Essential benefits performance indicators
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <DollarSign className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{formatCurrency(analyticsData.totalCost)}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Total Benefits Cost</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <BarChart3 className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{formatCurrency(analyticsData.averageCost)}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Average Cost/Employee</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-700">
                  <CardContent className="p-4 text-center">
                    <TrendingUp className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-purple-900 dark:text-purple-100">{analyticsData.highestUtilization}%</h3>
                    <p className="text-sm text-purple-700 dark:text-purple-300">Highest Utilization</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border border-orange-200 dark:border-orange-700">
                  <CardContent className="p-4 text-center">
                    <Target className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-orange-900 dark:text-orange-100">{analyticsData.lowestUtilization}%</h3>
                    <p className="text-sm text-orange-700 dark:text-orange-300">Lowest Utilization</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Benefits Utilization */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Benefits Utilization
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Utilization rates and performance by benefit
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4">
                {analyticsData.benefitsUtilization.map((benefit, index) => (
                  <div key={index} className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                          <Gift className="w-5 h-5 text-blue-600 dark:text-blue-300" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 dark:text-white">{benefit.name}</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{benefit.enrolled} enrolled</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-gray-900 dark:text-white">{formatCurrency(benefit.cost)}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Monthly Cost</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Utilization: {benefit.utilization}%</span>
                      <div className="w-32 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            benefit.utilization >= 80 ? 'bg-green-500' : 
                            benefit.utilization >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${benefit.utilization}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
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
                Benefits cost distribution across departments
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
                        <p className="text-lg font-bold text-gray-900 dark:text-white">{formatCurrency(dept.totalCost)}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{dept.percentage}% of total</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Average: {formatCurrency(dept.averageCost)}/employee</span>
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

          {/* Cost Trends */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📈 Cost Trends
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Monthly benefits cost trends and changes
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {analyticsData.costTrends.map((trend, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                        <Calendar className="w-5 h-5 text-green-600 dark:text-green-300" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{trend.month}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Total: {formatCurrency(trend.totalCost)}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">+{trend.change}%</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Change</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(trend.employeeCost)}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Employee</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(trend.companyCost)}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Company</p>
                    </div>
                  </div>
                ))}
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
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Export Report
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
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, BarChart3, TrendingUp, Download, Mail, Building, Users, DollarSign, Target, PieChart, Calendar, FileText, Eye, Filter, Gift, CheckCircle, Clock, AlertTriangle } from 'lucide-react'

export default function BenefitsAnalyticsPage() {
  const [analyticsData, setAnalyticsData] = useState({
    totalCost: 1050000,
    averageCost: 7000,
    highestUtilization: 95,
    lowestUtilization: 65,
    departmentBreakdown: [
      { department: 'Sales', employees: 45, totalCost: 315000, averageCost: 7000, percentage: 30 },
      { department: 'Optometry', employees: 25, totalCost: 175000, averageCost: 7000, percentage: 17 },
      { department: 'Management', employees: 15, totalCost: 105000, averageCost: 7000, percentage: 10 },
      { department: 'Lab', employees: 20, totalCost: 140000, averageCost: 7000, percentage: 13 },
      { department: 'Support', employees: 45, totalCost: 315000, averageCost: 7000, percentage: 30 }
    ],
    benefitsUtilization: [
      { name: 'Health Insurance', enrolled: 120, utilized: 115, utilization: 95.8, cost: 60000 },
      { name: 'Life Insurance', enrolled: 115, utilized: 0, utilization: 0, cost: 23000 },
      { name: 'Provident Fund', enrolled: 150, utilized: 150, utilization: 100, cost: 270000 },
      { name: 'ESIC', enrolled: 120, utilized: 25, utilization: 20.8, cost: 47280 },
      { name: 'Gym Membership', enrolled: 45, utilized: 35, utilization: 77.8, cost: 45000 },
      { name: 'Meal Vouchers', enrolled: 80, utilized: 80, utilization: 100, cost: 64000 },
      { name: 'Transport Allowance', enrolled: 60, utilized: 60, utilization: 100, cost: 120000 },
      { name: 'Mobile Reimbursement', enrolled: 90, utilized: 90, utilization: 100, cost: 45000 }
    ],
    costTrends: [
      { month: 'Jan 2024', totalCost: 1050000, change: 5.2, employeeCost: 375000, companyCost: 675000 },
      { month: 'Dec 2023', totalCost: 998000, change: 2.1, employeeCost: 356000, companyCost: 642000 },
      { month: 'Nov 2023', totalCost: 977000, change: 1.8, employeeCost: 349000, companyCost: 628000 },
      { month: 'Oct 2023', totalCost: 960000, change: 0.5, employeeCost: 343000, companyCost: 617000 }
    ]
  })
  const [loading, setLoading] = useState(true)

  // Fetch analytics data from backend
  useEffect(() => {
    const fetchAnalyticsData = async () => {
      try {
        setLoading(true)
        
        const response = await fetch('/api/benefits/analytics')
        const data = await response.json()
        
        if (data.success) {
          setAnalyticsData(data.data)
        }
      } catch (error) {
        console.error('Error fetching benefits analytics:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchAnalyticsData()
  }, [])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const handleExportReport = () => {
    alert('Exporting benefits analytics report...')
  }

  const handleEmailReport = () => {
    alert('Emailing benefits analytics report...')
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
            <Link href="/benefits">
              <Buttonvariant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base" onClick={handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoBenefitsDashboardspanspanclassNamesmhiddenBackspan}>
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Benefits Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <BarChart3 className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">📊 Benefits Analytics Dashboard</span>
                <span className="sm:hidden">📊 Analytics</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleExportReport}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Download className="w-4 h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Export Report</span>
                <span className="sm:hidden">Export</span>
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Comprehensive benefits analytics and insights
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
                Essential benefits performance indicators
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <DollarSign className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{formatCurrency(analyticsData.totalCost)}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Total Benefits Cost</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <BarChart3 className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{formatCurrency(analyticsData.averageCost)}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Average Cost/Employee</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-700">
                  <CardContent className="p-4 text-center">
                    <TrendingUp className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-purple-900 dark:text-purple-100">{analyticsData.highestUtilization}%</h3>
                    <p className="text-sm text-purple-700 dark:text-purple-300">Highest Utilization</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border border-orange-200 dark:border-orange-700">
                  <CardContent className="p-4 text-center">
                    <Target className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-orange-900 dark:text-orange-100">{analyticsData.lowestUtilization}%</h3>
                    <p className="text-sm text-orange-700 dark:text-orange-300">Lowest Utilization</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Benefits Utilization */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Benefits Utilization
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Utilization rates and performance by benefit
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4">
                {analyticsData.benefitsUtilization.map((benefit, index) => (
                  <div key={index} className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                          <Gift className="w-5 h-5 text-blue-600 dark:text-blue-300" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 dark:text-white">{benefit.name}</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{benefit.enrolled} enrolled</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-gray-900 dark:text-white">{formatCurrency(benefit.cost)}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Monthly Cost</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Utilization: {benefit.utilization}%</span>
                      <div className="w-32 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            benefit.utilization >= 80 ? 'bg-green-500' : 
                            benefit.utilization >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${benefit.utilization}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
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
                Benefits cost distribution across departments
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
                        <p className="text-lg font-bold text-gray-900 dark:text-white">{formatCurrency(dept.totalCost)}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{dept.percentage}% of total</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Average: {formatCurrency(dept.averageCost)}/employee</span>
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

          {/* Cost Trends */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📈 Cost Trends
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Monthly benefits cost trends and changes
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {analyticsData.costTrends.map((trend, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                        <Calendar className="w-5 h-5 text-green-600 dark:text-green-300" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{trend.month}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Total: {formatCurrency(trend.totalCost)}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">+{trend.change}%</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Change</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(trend.employeeCost)}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Employee</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(trend.companyCost)}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Company</p>
                    </div>
                  </div>
                ))}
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
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Export Report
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
                <span className="hidden sm:inline">📊 Benefits Analytics Dashboard</span>
                <span className="sm:hidden">📊 Analytics</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleExportReport}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2"
              >
                <Download className="w-4 h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Export Report</span>
                <span className="sm:hidden">Export</span>
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Comprehensive benefits analytics and insights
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
                Essential benefits performance indicators
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                  <CardContent className="p-4 text-center">
                    <DollarSign className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{formatCurrency(analyticsData.totalCost)}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">Total Benefits Cost</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                  <CardContent className="p-4 text-center">
                    <BarChart3 className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{formatCurrency(analyticsData.averageCost)}</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300">Average Cost/Employee</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-700">
                  <CardContent className="p-4 text-center">
                    <TrendingUp className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-purple-900 dark:text-purple-100">{analyticsData.highestUtilization}%</h3>
                    <p className="text-sm text-purple-700 dark:text-purple-300">Highest Utilization</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border border-orange-200 dark:border-orange-700">
                  <CardContent className="p-4 text-center">
                    <Target className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-orange-900 dark:text-orange-100">{analyticsData.lowestUtilization}%</h3>
                    <p className="text-sm text-orange-700 dark:text-orange-300">Lowest Utilization</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Benefits Utilization */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Benefits Utilization
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Utilization rates and performance by benefit
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4">
                {analyticsData.benefitsUtilization.map((benefit, index) => (
                  <div key={index} className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                          <Gift className="w-5 h-5 text-blue-600 dark:text-blue-300" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 dark:text-white">{benefit.name}</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{benefit.enrolled} enrolled</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-gray-900 dark:text-white">{formatCurrency(benefit.cost)}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Monthly Cost</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Utilization: {benefit.utilization}%</span>
                      <div className="w-32 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            benefit.utilization >= 80 ? 'bg-green-500' : 
                            benefit.utilization >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${benefit.utilization}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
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
                Benefits cost distribution across departments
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
                        <p className="text-lg font-bold text-gray-900 dark:text-white">{formatCurrency(dept.totalCost)}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{dept.percentage}% of total</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Average: {formatCurrency(dept.averageCost)}/employee</span>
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

          {/* Cost Trends */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📈 Cost Trends
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Monthly benefits cost trends and changes
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {analyticsData.costTrends.map((trend, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                        <Calendar className="w-5 h-5 text-green-600 dark:text-green-300" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{trend.month}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Total: {formatCurrency(trend.totalCost)}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">+{trend.change}%</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Change</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(trend.employeeCost)}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Employee</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(trend.companyCost)}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Company</p>
                    </div>
                  </div>
                ))}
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
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Export Report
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
