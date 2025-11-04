'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { ArrowLeft, BarChart3, TrendingUp, TrendingDown, Download, Mail, Building, Users, DollarSign, Target, PieChart, Calendar, FileText, Eye, Filter, Gift, CheckCircle, Clock, AlertTriangle, Loader2 } from 'lucide-react'

interface AnalyticsData {
  totalCost: number
  averageCost: number
  highestUtilization: number
  lowestUtilization: number
  departmentBreakdown: Array<{
    department: string
    employees: number
    totalCost: number
    averageCost: number
    percentage: number
  }>
  benefitsUtilization: Array<{
    name: string
    enrolled: number
    utilized: number
    utilization: number
    cost: number
  }>
  costTrends: Array<{
    month: string
    totalCost: number
    change: number
    employeeCost: number
    companyCost: number
  }>
  costBreakdown?: {
    medical?: { totalCost: number; employeeCost: number; companyCost: number; percentage: number }
    insurance?: { totalCost: number; employeeCost: number; companyCost: number; percentage: number }
    retirement?: { totalCost: number; employeeCost: number; companyCost: number; percentage: number }
    wellness?: { totalCost: number; employeeCost: number; companyCost: number; percentage: number }
    food?: { totalCost: number; employeeCost: number; companyCost: number; percentage: number }
    transport?: { totalCost: number; employeeCost: number; companyCost: number; percentage: number }
    telecom?: { totalCost: number; employeeCost: number; companyCost: number; percentage: number }
    other?: { totalCost: number; employeeCost: number; companyCost: number; percentage: number }
  }
  costProjection?: {
    currentMonth: number
    nextMonth: number
    nextQuarter: number
    nextYear: number
  }
  optimizationOpportunities?: Array<{
    benefit: string
    utilization: number
    recommendation: string
  }>
}

export default function BenefitsAnalyticsPage() {
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData | null>(null)
  const [loading, setLoading] = useState(true)

  // Fetch analytics data from backend
  useEffect(() => {
    const fetchAnalyticsData = async () => {
      try {
        setLoading(true)
        
        const response = await fetch('/api/benefits/analytics')
        
        // Check if response is ok
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }
        
        // Check if response is JSON
        const contentType = response.headers.get('content-type')
        if (!contentType || !contentType.includes('application/json')) {
          const text = await response.text()
          console.error('Expected JSON but got:', text.substring(0, 100))
          throw new Error('Response is not JSON')
        }
        
        const data = await response.json()
        
        if (data.success) {
          setAnalyticsData(data.data)
        } else {
          console.error('API returned unsuccessful response:', data)
        }
      } catch (error) {
        console.error('Error fetching benefits analytics:', error)
        // Set analytics data to null to show error state
        setAnalyticsData(null)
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

  if (loading) {
    return (
      <AppLayout>
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6">
          <div className="flex items-center justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
            <span className="ml-3 text-gray-600 dark:text-gray-300">Loading analytics...</span>
          </div>
        </div>
      </AppLayout>
    )
  }

  if (!analyticsData) {
    return (
      <AppLayout>
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6">
          <div className="text-center py-20">
            <AlertTriangle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 dark:text-gray-300">Failed to load analytics data</p>
          </div>
        </div>
      </AppLayout>
    )
  }

  const maxDepartmentCost = Math.max(...analyticsData.departmentBreakdown.map(d => d.totalCost))
  const maxUtilization = Math.max(...analyticsData.benefitsUtilization.map(b => b.utilization))
  const maxCost = Math.max(...analyticsData.costTrends.map(t => t.totalCost))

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
                <BarChart3 className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
                <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                  Benefits Analytics Dashboard
                </h1>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" onClick={handleExportReport} className="border-gray-300 dark:border-gray-600">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button variant="outline" onClick={handleEmailReport} className="border-gray-300 dark:border-gray-600">
                <Mail className="h-4 w-4 mr-2" />
                Email
              </Button>
            </div>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Total Cost</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{formatCurrency(analyticsData.totalCost)}</p>
                </div>
                <DollarSign className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Average Cost</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{formatCurrency(analyticsData.averageCost)}</p>
                </div>
                <Target className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Highest Utilization</p>
                  <p className="text-2xl font-bold text-blue-600">{analyticsData.highestUtilization}%</p>
                </div>
                <TrendingUp className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Lowest Utilization</p>
                  <p className="text-2xl font-bold text-yellow-600">{analyticsData.lowestUtilization}%</p>
                </div>
                <TrendingDown className="h-8 w-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Department Breakdown */}
        <Card className="mb-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
              <Building className="h-5 w-5 text-blue-600" />
              Department Breakdown
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {analyticsData.departmentBreakdown.map((dept, index) => {
                const barWidth = (dept.totalCost / maxDepartmentCost) * 100
                return (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="font-medium text-gray-900 dark:text-white w-32">{dept.department}</span>
                        <Badge variant="outline" className="border-gray-300 dark:border-gray-600">
                          {dept.employees} employees
                        </Badge>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-gray-900 dark:text-white">{formatCurrency(dept.totalCost)}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{dept.percentage}%</p>
                      </div>
                    </div>
                    <div className="relative">
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                        <div
                          className="bg-blue-600 h-3 rounded-full"
                          style={{ width: `${barWidth}%` }}
                        ></div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-xs text-gray-600 dark:text-gray-400">
                      <span>Avg: {formatCurrency(dept.averageCost)}</span>
                      <span>{dept.percentage}% of total</span>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Benefits Utilization */}
        <Card className="mb-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
              <Gift className="h-5 w-5 text-blue-600" />
              Benefits Utilization
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {analyticsData.benefitsUtilization.map((benefit, index) => (
                <div key={index} className="p-4 bg-gray-50 dark:bg-gray-900/50 rounded border border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-1">{benefit.name}</h3>
                      <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                        <span>Enrolled: {benefit.enrolled}</span>
                        <span>Utilized: {benefit.utilized}</span>
                        <span>Cost: {formatCurrency(benefit.cost)}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`text-2xl font-bold ${benefit.utilization >= 80 ? 'text-green-600' : benefit.utilization >= 50 ? 'text-yellow-600' : 'text-red-600'}`}>
                        {benefit.utilization.toFixed(1)}%
                      </p>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-600 dark:text-gray-400">Utilization Rate</span>
                      <span className="text-gray-600 dark:text-gray-400">{benefit.utilization.toFixed(1)}%</span>
                    </div>
                    <Progress value={benefit.utilization} className="h-2 bg-gray-200 dark:bg-gray-700" />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Cost Trends */}
        <Card className="mb-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-blue-600" />
              Cost Trends
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {analyticsData.costTrends.map((trend, index) => {
                const barWidth = (trend.totalCost / maxCost) * 100
                const isPositive = trend.change > 0
                return (
                  <div key={index} className="p-4 bg-gray-50 dark:bg-gray-900/50 rounded border border-gray-200 dark:border-gray-700">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">{trend.month}</h3>
                        <div className="flex items-center gap-4 mt-1 text-sm text-gray-600 dark:text-gray-400">
                          <span>Total: {formatCurrency(trend.totalCost)}</span>
                          <span>Employee: {formatCurrency(trend.employeeCost)}</span>
                          <span>Company: {formatCurrency(trend.companyCost)}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {isPositive ? (
                          <TrendingUp className="h-4 w-4 text-green-600" />
                        ) : (
                          <TrendingDown className="h-4 w-4 text-red-600" />
                        )}
                        <span className={`font-semibold ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
                          {isPositive ? '+' : ''}{trend.change}%
                        </span>
                      </div>
                    </div>
                    <div className="relative">
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                        <div
                          className="bg-blue-600 h-3 rounded-full"
                          style={{ width: `${barWidth}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Cost Breakdown by Category */}
        {analyticsData.costBreakdown && (
          <Card className="mb-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <PieChart className="h-5 w-5 text-blue-600" />
                Cost Breakdown by Category
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {Object.entries(analyticsData.costBreakdown).map(([category, data]) => (
                  <div key={category} className="p-4 bg-gray-50 dark:bg-gray-900/50 rounded border border-gray-200 dark:border-gray-700">
                    <h3 className="font-semibold text-gray-900 dark:text-white capitalize mb-2">{category}</h3>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Total:</span>
                        <span className="font-medium text-gray-900 dark:text-white">{formatCurrency(data.totalCost)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Employee:</span>
                        <span className="font-medium text-gray-900 dark:text-white">{formatCurrency(data.employeeCost)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Company:</span>
                        <span className="font-medium text-gray-900 dark:text-white">{formatCurrency(data.companyCost)}</span>
                      </div>
                      <div className="mt-2 pt-2 border-t border-gray-200 dark:border-gray-700">
                        <div className="flex justify-between">
                          <span className="text-gray-600 dark:text-gray-400">Percentage:</span>
                          <span className="font-semibold text-blue-600">{data.percentage}%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Cost Projection */}
        {analyticsData.costProjection && (
          <Card className="mb-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <Calendar className="h-5 w-5 text-blue-600" />
                Cost Projection
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded border border-blue-200 dark:border-blue-800">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Current Month</p>
                  <p className="text-2xl font-bold text-blue-600">{formatCurrency(analyticsData.costProjection.currentMonth)}</p>
                </div>
                <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded border border-green-200 dark:border-green-800">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Next Month</p>
                  <p className="text-2xl font-bold text-green-600">{formatCurrency(analyticsData.costProjection.nextMonth)}</p>
                </div>
                <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded border border-purple-200 dark:border-purple-800">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Next Quarter</p>
                  <p className="text-2xl font-bold text-purple-600">{formatCurrency(analyticsData.costProjection.nextQuarter)}</p>
                </div>
                <div className="p-4 bg-orange-50 dark:bg-orange-900/20 rounded border border-orange-200 dark:border-orange-800">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Next Year</p>
                  <p className="text-2xl font-bold text-orange-600">{formatCurrency(analyticsData.costProjection.nextYear)}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Optimization Opportunities */}
        {analyticsData.optimizationOpportunities && analyticsData.optimizationOpportunities.length > 0 && (
          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <Target className="h-5 w-5 text-blue-600" />
                Optimization Opportunities
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {analyticsData.optimizationOpportunities.map((opportunity, index) => (
                  <div key={index} className="p-4 bg-gray-50 dark:bg-gray-900/50 rounded border border-gray-200 dark:border-gray-700">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-1">{opportunity.benefit}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{opportunity.recommendation}</p>
                      </div>
                      <Badge variant="outline" className={`ml-4 ${
                        opportunity.utilization >= 80 ? 'border-green-300 text-green-700 dark:border-green-700 dark:text-green-300' :
                        opportunity.utilization >= 50 ? 'border-yellow-300 text-yellow-700 dark:border-yellow-700 dark:text-yellow-300' :
                        'border-red-300 text-red-700 dark:border-red-700 dark:text-red-300'
                      }`}>
                        {opportunity.utilization}% utilization
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </AppLayout>
  )
}
