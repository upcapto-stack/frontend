'use client'

import React, { useState, useMemo } from 'react'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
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
  LineChart as LineChartIcon,
  Activity,
  Star,
  CheckCircle,
  Clock,
  AlertCircle,
  Zap,
  BarChart,
  ArrowLeft
} from 'lucide-react'
import {
  LineChart,
  Line,
  BarChart as ReBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
  ComposedChart
} from 'recharts'

interface DailySalesData {
  date: string
  sales: number
  forecast: number
  trend: 'up' | 'down' | 'stable'
}

interface MonthlyForecast {
  month: string
  actual: number
  forecast: number
  growth: number
  confidence: number
}

interface SalesForecastStats {
  totalSales: number
  forecastedSales: number
  growthRate: number
  avgDailySales: number
  confidence: number
}

interface PeriodForecast {
  period: string
  predictedSales: number
  confidence: number
  trend: 'up' | 'down' | 'stable'
  growthRate: number
}

export default function SalesAnalyticsDashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState('30_days')
  const [isRefreshing, setIsRefreshing] = useState(false)

  // Generate daily sales data for last 30 days and forecast for next 30 days
  const dailySalesData = useMemo(() => {
    const data: DailySalesData[] = []
    const today = new Date()
    
    // Generate past 30 days actual sales
    for (let i = 29; i >= 0; i--) {
      const date = new Date(today)
      date.setDate(date.getDate() - i)
      const baseSales = 85000 + Math.random() * 30000
      const dayOfWeek = date.getDay()
      const weekendFactor = (dayOfWeek === 0 || dayOfWeek === 6) ? 0.7 : 1
      const sales = baseSales * weekendFactor
      
      data.push({
        date: date.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }),
        sales: Math.round(sales),
        forecast: 0,
        trend: Math.random() > 0.5 ? 'up' : Math.random() > 0.5 ? 'down' : 'stable'
      })
    }
    
    // Generate forecast for next 30 days based on trends
    const lastWeekAvg = data.slice(-7).reduce((sum, d) => sum + d.sales, 0) / 7
    const growthRate = 0.08 // 8% growth rate
    
    for (let i = 1; i <= 30; i++) {
      const date = new Date(today)
      date.setDate(date.getDate() + i)
      const dayOfWeek = date.getDay()
      const weekendFactor = (dayOfWeek === 0 || dayOfWeek === 6) ? 0.7 : 1
      const forecast = lastWeekAvg * (1 + growthRate * (i / 30)) * weekendFactor * (0.9 + Math.random() * 0.2)
      
      data.push({
        date: date.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }),
        sales: 0,
        forecast: Math.round(forecast),
        trend: 'up'
      })
    }
    
    return data
  }, [])

  // Generate monthly forecast data
  const monthlyForecast = useMemo(() => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
    const currentMonth = new Date().getMonth()
    const data: MonthlyForecast[] = []
    
    // Past 6 months with actual data
    for (let i = 5; i >= 0; i--) {
      const monthIndex = (currentMonth - i + 12) % 12
      const baseSales = 2500000 + Math.random() * 500000
      data.push({
        month: months[monthIndex],
        actual: Math.round(baseSales),
        forecast: Math.round(baseSales * 1.05),
        growth: Math.round((Math.random() * 20 - 5) * 10) / 10,
        confidence: 95
      })
    }
    
    // Future 6 months forecast
    const lastActual = data[data.length - 1].actual
    for (let i = 1; i <= 6; i++) {
      const monthIndex = (currentMonth + i) % 12
      const growthFactor = 1 + (0.08 * i) + (Math.random() * 0.1 - 0.05)
      const forecast = lastActual * growthFactor
      
      data.push({
        month: months[monthIndex],
        actual: 0,
        forecast: Math.round(forecast),
        growth: Math.round((8 + Math.random() * 4) * 10) / 10,
        confidence: Math.max(70, 95 - i * 3)
      })
    }
    
    return data
  }, [])

  // Calculate statistics
  const stats = useMemo(() => {
    const pastData = dailySalesData.filter(d => d.sales > 0)
    const totalSales = pastData.reduce((sum, d) => sum + d.sales, 0)
    const avgDailySales = totalSales / pastData.length
    const forecastData = dailySalesData.filter(d => d.forecast > 0)
    const forecastedSales = forecastData.reduce((sum, d) => sum + d.forecast, 0)
    const lastWeekAvg = pastData.slice(-7).reduce((sum, d) => sum + d.sales, 0) / 7
    const prevWeekAvg = pastData.slice(-14, -7).reduce((sum, d) => sum + d.sales, 0) / 7
    const growthRate = prevWeekAvg > 0 ? ((lastWeekAvg - prevWeekAvg) / prevWeekAvg) * 100 : 0
    
    return {
      totalSales,
      forecastedSales,
      growthRate: Math.round(growthRate * 10) / 10,
      avgDailySales: Math.round(avgDailySales),
      confidence: 85
    }
  }, [dailySalesData])

  // Period-based forecasts
  const periodForecasts: PeriodForecast[] = [
    {
      period: 'Next Week',
      predictedSales: Math.round(dailySalesData.slice(30, 37).reduce((sum, d) => sum + d.forecast, 0)),
      confidence: 88,
      trend: 'up',
      growthRate: 8.5
    },
    {
      period: 'Next Month',
      predictedSales: Math.round(dailySalesData.slice(30, 60).reduce((sum, d) => sum + d.forecast, 0)),
      confidence: 82,
      trend: 'up',
      growthRate: 9.2
    },
    {
      period: 'Next Quarter',
      predictedSales: Math.round(monthlyForecast.slice(6, 9).reduce((sum, d) => sum + d.forecast, 0)),
      confidence: 75,
      trend: 'up',
      growthRate: 10.1
    }
  ]

  const formatCurrency = (amount: number) => {
    if (amount >= 1000000) {
      return `₹${(amount / 1000000).toFixed(1)}M`
    } else if (amount >= 1000) {
      return `₹${(amount / 1000).toFixed(1)}K`
    }
    return `₹${amount.toFixed(0)}`
  }

  const formatCurrencyFull = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const handleRefresh = () => {
    setIsRefreshing(true)
    setTimeout(() => setIsRefreshing(false), 1000)
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="mb-4">
            <Link href="/sales">
              <Button variant="ghost" size="sm" className="mb-4">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Sales
              </Button>
            </Link>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Sales Forecast Analytics</h1>
              <p className="text-gray-600 dark:text-gray-400">Future sales predictions based on current trends and daily patterns</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={handleRefresh} disabled={isRefreshing}>
                <RefreshCw className={`h-4 w-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
                Refresh
              </Button>
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </div>

        {/* Key Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Sales (Last 30 Days)</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrencyFull(stats.totalSales)}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">+{stats.growthRate}%</span> from previous period
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Forecasted Sales (Next 30 Days)</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrencyFull(stats.forecastedSales)}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-blue-600">{stats.confidence}% confidence</span>
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Average Daily Sales</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrencyFull(stats.avgDailySales)}</div>
              <p className="text-xs text-muted-foreground">
                Based on daily trends
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Growth Rate</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">+{stats.growthRate}%</div>
              <p className="text-xs text-muted-foreground">
                Projected growth trend
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Daily Sales Trends & Forecast */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <LineChartIcon className="h-5 w-5 mr-2" />
              Daily Sales Trends & Forecast (60 Days)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={400}>
              <ComposedChart data={dailySalesData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis 
                  dataKey="date" 
                  stroke="#6b7280"
                  tick={{ fontSize: 12 }}
                  angle={-45}
                  textAnchor="end"
                  height={80}
                />
                <YAxis 
                  stroke="#6b7280"
                  tick={{ fontSize: 12 }}
                  tickFormatter={(value) => formatCurrency(value)}
                />
                <Tooltip 
                  formatter={(value: number | undefined) => formatCurrencyFull(value ?? 0)}
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="sales"
                  fill="#3b82f6"
                  fillOpacity={0.3}
                  stroke="#3b82f6"
                  strokeWidth={2}
                  name="Actual Sales"
                />
                <Area
                  type="monotone"
                  dataKey="forecast"
                  fill="#10b981"
                  fillOpacity={0.2}
                  stroke="#10b981"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  name="Forecast"
                />
                <Line
                  type="monotone"
                  dataKey="sales"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  dot={{ r: 4 }}
                  activeDot={{ r: 6 }}
                />
                <Line
                  type="monotone"
                  dataKey="forecast"
                  stroke="#10b981"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={{ r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Monthly Sales Forecast */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <BarChart className="h-5 w-5 mr-2" />
                Monthly Sales Forecast
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={350}>
                <ReBarChart data={monthlyForecast}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" stroke="#6b7280" tick={{ fontSize: 12 }} />
                  <YAxis 
                    stroke="#6b7280"
                    tick={{ fontSize: 12 }}
                    tickFormatter={(value) => formatCurrency(value)}
                  />
                  <Tooltip 
                    formatter={(value: number | undefined) => formatCurrencyFull(value ?? 0)}
                    contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                  />
                  <Legend />
                  <Bar dataKey="actual" fill="#3b82f6" name="Actual" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="forecast" fill="#10b981" name="Forecast" radius={[4, 4, 0, 0]} />
                </ReBarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <LineChartIcon className="h-5 w-5 mr-2" />
                Actual vs Forecast Comparison
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={350}>
                <LineChart data={monthlyForecast}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" stroke="#6b7280" tick={{ fontSize: 12 }} />
                  <YAxis 
                    stroke="#6b7280"
                    tick={{ fontSize: 12 }}
                    tickFormatter={(value) => formatCurrency(value)}
                  />
                  <Tooltip 
                    formatter={(value: number | undefined) => formatCurrencyFull(value ?? 0)}
                    contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="actual"
                    stroke="#3b82f6"
                    strokeWidth={3}
                    dot={{ r: 5 }}
                    activeDot={{ r: 7 }}
                    name="Actual Sales"
                  />
                  <Line
                    type="monotone"
                    dataKey="forecast"
                    stroke="#10b981"
                    strokeWidth={3}
                    strokeDasharray="5 5"
                    dot={{ r: 5 }}
                    activeDot={{ r: 7 }}
                    name="Forecast"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Period-based Forecasts */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Target className="h-5 w-5 mr-2" />
              Sales Forecast by Period
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {periodForecasts.map((forecast, index) => (
                <div key={index} className="border rounded-lg p-6 bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{forecast.period}</h3>
                    <Badge 
                      variant={forecast.trend === 'up' ? 'default' : 'secondary'}
                      className={forecast.trend === 'up' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' : ''}
                    >
                      {forecast.trend === 'up' ? <TrendingUp className="h-3 w-3 mr-1" /> : <TrendingDown className="h-3 w-3 mr-1" />}
                      {forecast.growthRate}%
                    </Badge>
                  </div>
                  <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                    {formatCurrencyFull(forecast.predictedSales)}
                  </div>
                  <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
                    <span>Confidence: {forecast.confidence}%</span>
                    <Zap className="h-4 w-4 text-yellow-500" />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Growth Trends */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <TrendingUp className="h-5 w-5 mr-2" />
              Sales Growth Trends
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <AreaChart data={monthlyForecast}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" stroke="#6b7280" tick={{ fontSize: 12 }} />
                <YAxis 
                  stroke="#6b7280"
                  tick={{ fontSize: 12 }}
                  tickFormatter={(value) => `${value}%`}
                />
                <Tooltip 
                  formatter={(value: number | undefined) => `${value ?? 0}%`}
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="growth"
                  fill="#8b5cf6"
                  fillOpacity={0.3}
                  stroke="#8b5cf6"
                  strokeWidth={2}
                  name="Growth Rate (%)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}