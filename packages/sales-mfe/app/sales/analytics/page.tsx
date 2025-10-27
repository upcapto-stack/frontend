'use client'

import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { 
  BarChart3, 
  TrendingUp,
  TrendingDown,
  DollarSign,
  Users,
  ShoppingCart,
  Package,
  Target,
  Calendar,
  Download,
  RefreshCw,
  ArrowLeft,
  Eye,
  FileText,
  PieChart,
  LineChart,
  Activity,
  Star,
  CheckCircle,
  Clock,
  AlertCircle
} from 'lucide-react'

interface AnalyticsData {
  salesVelocity: number
  pipelineValue: number
  winRate: number
  avgDealSize: number
  salesVelocityGrowth: number
  pipelineGrowth: number
  winRateGrowth: number
  avgDealSizeGrowth: number
}

interface TopCustomer {
  id: string
  name: string
  company: string
  orders: number
  totalValue: number
  growth: number
  avgOrderValue: number
}

interface SalesFunnel {
  stage: string
  count: number
  percentage: number
  conversionRate: string
}

interface RevenueForecast {
  month: string
  actual: number
  forecast: number
  growth: number
}

export default function SalesAnalyticsDashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState('last_30_days')
  const [selectedMetric, setSelectedMetric] = useState('revenue')
  const [selectedChart, setSelectedChart] = useState('line')

  const [analyticsData] = useState<AnalyticsData>({
    salesVelocity: 45678,
    pipelineValue: 1234567,
    winRate: 67.8,
    avgDealSize: 123456,
    salesVelocityGrowth: 15.2,
    pipelineGrowth: 8.7,
    winRateGrowth: 3.4,
    avgDealSizeGrowth: 12.1
  })

  const [topCustomers] = useState<TopCustomer[]>([
    { id: '1', name: 'ABC Corp', company: 'ABC Corporation', orders: 45, totalValue: 1250000, growth: 12.5, avgOrderValue: 27778 },
    { id: '2', name: 'Tech Solutions', company: 'Tech Solutions Inc', orders: 38, totalValue: 985000, growth: 8.3, avgOrderValue: 25921 },
    { id: '3', name: 'Mega Corp', company: 'Mega Corporation', orders: 32, totalValue: 872000, growth: 15.7, avgOrderValue: 27250 },
    { id: '4', name: 'Global Inc', company: 'Global Inc Ltd', orders: 28, totalValue: 768000, growth: 5.2, avgOrderValue: 27429 },
    { id: '5', name: 'Local Co', company: 'Local Company Ltd', orders: 25, totalValue: 654000, growth: 3.8, avgOrderValue: 26160 }
  ])

  const [salesFunnel] = useState<SalesFunnel[]>([
    { stage: 'Leads', count: 100, percentage: 100, conversionRate: '100%' },
    { stage: 'Prospects', count: 75, percentage: 75, conversionRate: '75%' },
    { stage: 'Quotes', count: 50, percentage: 50, conversionRate: '66.7%' },
    { stage: 'Orders', count: 25, percentage: 25, conversionRate: '50%' },
    { stage: 'Sales', count: 20, percentage: 20, conversionRate: '80%' }
  ])

  const [revenueForecast] = useState<RevenueForecast[]>([
    { month: 'Jul', actual: 2500000, forecast: 2600000, growth: 4.0 },
    { month: 'Aug', actual: 2800000, forecast: 2750000, growth: 12.0 },
    { month: 'Sep', actual: 3200000, forecast: 2900000, growth: 14.3 },
    { month: 'Oct', actual: 0, forecast: 3100000, growth: 0 },
    { month: 'Nov', actual: 0, forecast: 3300000, growth: 0 },
    { month: 'Dec', actual: 0, forecast: 3500000, growth: 0 }
  ])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const getGrowthColor = (growth: number) => {
    return growth >= 0 ? 'text-green-600' : 'text-red-600'
  }

  const getGrowthIcon = (growth: number) => {
    return growth >= 0 ? <TrendingUp className="h-4 w-4 text-green-600" /> : <TrendingDown className="h-4 w-4 text-red-600" />
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-4 mb-2">
                <Button 
                  variant="outline" 
                  className="flex items-center gap-2"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </Button>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                  <BarChart3 className="h-8 w-8 text-blue-600" />
                  Sales Analytics Dashboard
                </h1>
              </div>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                📊 Sales Management &gt; 📈 Analytics & Reports
              </p>
            </div>
            <div className="flex gap-2 items-center">
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
              <Button variant="outline">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>
        </div>

        {/* Analytics Controls */}
        <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm mb-6">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="w-48">
                <Label htmlFor="period">Period</Label>
                <select
                  id="period"
                  value={selectedPeriod}
                  onChange={(e) => setSelectedPeriod(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  <option value="last_7_days">Last 7 Days</option>
                  <option value="last_30_days">Last 30 Days</option>
                  <option value="last_90_days">Last 90 Days</option>
                  <option value="last_year">Last Year</option>
                </select>
              </div>
              <div className="w-48">
                <Label htmlFor="metric">Metric</Label>
                <select
                  id="metric"
                  value={selectedMetric}
                  onChange={(e) => setSelectedMetric(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  <option value="revenue">Revenue</option>
                  <option value="orders">Orders</option>
                  <option value="customers">Customers</option>
                  <option value="conversion">Conversion Rate</option>
                </select>
              </div>
              <div className="w-48">
                <Label htmlFor="chart">Chart Type</Label>
                <select
                  id="chart"
                  value={selectedChart}
                  onChange={(e) => setSelectedChart(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  <option value="line">Line Chart</option>
                  <option value="bar">Bar Chart</option>
                  <option value="pie">Pie Chart</option>
                  <option value="area">Area Chart</option>
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Key Performance Indicators */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Sales Velocity</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{formatCurrency(analyticsData.salesVelocity)}/day</p>
                  <div className="flex items-center gap-1 mt-1">
                    {getGrowthIcon(analyticsData.salesVelocityGrowth)}
                    <span className={`text-sm ${getGrowthColor(analyticsData.salesVelocityGrowth)}`}>
                      +{analyticsData.salesVelocityGrowth}%
                    </span>
                  </div>
                </div>
                <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-full">
                  <TrendingUp className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Pipeline Value</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{formatCurrency(analyticsData.pipelineValue)}</p>
                  <div className="flex items-center gap-1 mt-1">
                    {getGrowthIcon(analyticsData.pipelineGrowth)}
                    <span className={`text-sm ${getGrowthColor(analyticsData.pipelineGrowth)}`}>
                      +{analyticsData.pipelineGrowth}%
                    </span>
                  </div>
                </div>
                <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-full">
                  <Target className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Win Rate</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{analyticsData.winRate}%</p>
                  <div className="flex items-center gap-1 mt-1">
                    {getGrowthIcon(analyticsData.winRateGrowth)}
                    <span className={`text-sm ${getGrowthColor(analyticsData.winRateGrowth)}`}>
                      +{analyticsData.winRateGrowth}%
                    </span>
                  </div>
                </div>
                <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-full">
                  <CheckCircle className="h-6 w-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Avg Deal Size</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{formatCurrency(analyticsData.avgDealSize)}</p>
                  <div className="flex items-center gap-1 mt-1">
                    {getGrowthIcon(analyticsData.avgDealSizeGrowth)}
                    <span className={`text-sm ${getGrowthColor(analyticsData.avgDealSizeGrowth)}`}>
                      +{analyticsData.avgDealSizeGrowth}%
                    </span>
                  </div>
                </div>
                <div className="p-3 bg-orange-100 dark:bg-orange-900/20 rounded-full">
                  <DollarSign className="h-6 w-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Revenue Forecast Chart */}
        <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <LineChart className="h-5 w-5 text-blue-600" />
              Revenue Forecast (Next 3 Months)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 bg-gray-50 dark:bg-gray-700 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <LineChart className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-500 dark:text-gray-400">Revenue Forecast Chart</p>
                <p className="text-sm text-gray-400">Chart visualization would be implemented here</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Sales Funnel Analysis */}
        <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PieChart className="h-5 w-5 text-green-600" />
              Sales Funnel Analysis
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {salesFunnel.map((stage, index) => (
                <div key={stage.stage} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center">
                      <span className="text-sm font-bold text-blue-600">{index + 1}</span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">{stage.stage}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{stage.count} leads</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-32 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full" 
                        style={{ width: `${stage.percentage}%` }}
                      ></div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-gray-900 dark:text-white">{stage.percentage}%</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{stage.conversionRate}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Top Customers & Revenue Forecast */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Star className="h-5 w-5 text-yellow-600" />
                Top Customers (Revenue)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topCustomers.map((customer, index) => (
                  <div key={customer.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-yellow-100 dark:bg-yellow-900/20 rounded-full flex items-center justify-center">
                        <span className="text-sm font-bold text-yellow-600">{index + 1}</span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">{customer.name}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{customer.company}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-gray-900 dark:text-white">{formatCurrency(customer.totalValue)}</p>
                      <div className="flex items-center gap-1">
                        <TrendingUp className="h-3 w-3 text-green-600" />
                        <span className="text-sm text-green-600">+{customer.growth}%</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5 text-blue-600" />
                Revenue Forecast
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {revenueForecast.map((forecast) => (
                  <div key={forecast.month} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">{forecast.month}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {forecast.actual > 0 ? 'Actual' : 'Forecast'}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-gray-900 dark:text-white">
                        {formatCurrency(forecast.actual > 0 ? forecast.actual : forecast.forecast)}
                      </p>
                      {forecast.growth > 0 && (
                        <div className="flex items-center gap-1">
                          <TrendingUp className="h-3 w-3 text-green-600" />
                          <span className="text-sm text-green-600">+{forecast.growth}%</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Reports */}
        <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-blue-600" />
              Quick Reports
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Button className="h-20 flex flex-col items-center justify-center gap-2 bg-blue-50 hover:bg-blue-100 dark:bg-blue-900/20 dark:hover:bg-blue-900/30 text-blue-700 dark:text-blue-300">
                <BarChart3 className="h-6 w-6" />
                <span className="font-medium">Order Summary</span>
              </Button>
              <Button className="h-20 flex flex-col items-center justify-center gap-2 bg-green-50 hover:bg-green-100 dark:bg-green-900/20 dark:hover:bg-green-900/30 text-green-700 dark:text-green-300">
                <TrendingUp className="h-6 w-6" />
                <span className="font-medium">Sales Analysis</span>
              </Button>
              <Button className="h-20 flex flex-col items-center justify-center gap-2 bg-purple-50 hover:bg-purple-100 dark:bg-purple-900/20 dark:hover:bg-purple-900/30 text-purple-700 dark:text-purple-300">
                <DollarSign className="h-6 w-6" />
                <span className="font-medium">Revenue Report</span>
              </Button>
              <Button className="h-20 flex flex-col items-center justify-center gap-2 bg-orange-50 hover:bg-orange-100 dark:bg-orange-900/20 dark:hover:bg-orange-900/30 text-orange-700 dark:text-orange-300">
                <Users className="h-6 w-6" />
                <span className="font-medium">Customer Report</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}