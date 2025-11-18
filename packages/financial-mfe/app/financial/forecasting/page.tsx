'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { 
  TrendingUp, 
  BarChart3, 
  PieChart,
  Eye,
  Target,
  Calendar,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  CheckCircle,
  ArrowLeft,
  RefreshCw,
  Clock,
  Zap
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'

interface Forecast {
  id: number
  name: string
  type: string
  period: string
  amount: string
  status: string
  accuracy: string
  createdDate: string
  description?: string
  amountValue?: number // For calculations
}

interface ChartData {
  month: string
  revenue: number
  expense: number
  net: number
}

interface ForecastTypeData {
  type: string
  amount: number
  percentage: number
}

interface FutureForecast {
  period: string
  revenue: number
  expense: number
  net: number
  growthRate: number
  prediction: string
}

export default function FinancialForecasting() {
  const router = useRouter()
  const [showViewDialog, setShowViewDialog] = useState(false)
  const [viewingForecast, setViewingForecast] = useState<Forecast | null>(null)
  const [forecasts, setForecasts] = useState<Forecast[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [useMockData, setUseMockData] = useState(false)
  const [chartData, setChartData] = useState<ChartData[]>([])
  const [forecastTypeData, setForecastTypeData] = useState<ForecastTypeData[]>([])
  const [futureForecasts, setFutureForecasts] = useState<FutureForecast[]>([])

  const forecastingStats = [
    {
      title: 'Total Forecasts',
      amount: '₹25,000,000',
      change: '+8.5%',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      borderColor: 'border-blue-200 dark:border-blue-800'
    },
    {
      title: 'Revenue Forecast',
      amount: '₹18,500,000',
      change: '+12.3%',
      trend: 'up',
      icon: ArrowUpRight,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      borderColor: 'border-green-200 dark:border-green-800'
    },
    {
      title: 'Expense Forecast',
      amount: '₹12,200,000',
      change: '+5.1%',
      trend: 'up',
      icon: ArrowDownRight,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20',
      borderColor: 'border-red-200 dark:border-red-800'
    },
    {
      title: 'Net Forecast',
      amount: '₹6,300,000',
      change: '+18.7%',
      trend: 'up',
      icon: Target,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
      borderColor: 'border-purple-200 dark:border-purple-800'
    }
  ]

  const forecastTypes = [
    'Revenue Forecast',
    'Expense Forecast',
    'Cash Flow Forecast',
    'Budget Forecast',
    'Investment Forecast',
    'Growth Forecast'
  ]

  // Mock data for charts when API fails
  const getMockData = () => {
    const mockForecasts: Forecast[] = [
      {
        id: 1,
        name: 'Q1 2024 Revenue Forecast',
        type: 'Revenue Forecast',
        period: 'Quarterly',
        amount: '₹4,500,000',
        amountValue: 4500000,
        status: 'Active',
        accuracy: '92%',
        createdDate: '2024-01-15',
        description: 'Quarterly revenue forecast for Q1 2024 based on historical data and market trends.'
      },
      {
        id: 2,
        name: 'Annual Expense Forecast',
        type: 'Expense Forecast',
        period: 'Yearly',
        amount: '₹12,200,000',
        amountValue: 12200000,
        status: 'Active',
        accuracy: '88%',
        createdDate: '2024-01-10',
        description: 'Annual expense forecast covering all operational costs for 2024.'
      },
      {
        id: 3,
        name: 'Cash Flow Projection',
        type: 'Cash Flow Forecast',
        period: 'Monthly',
        amount: '₹2,800,000',
        amountValue: 2800000,
        status: 'Draft',
        accuracy: '85%',
        createdDate: '2024-01-08',
        description: 'Monthly cash flow projection for better liquidity management.'
      },
      {
        id: 4,
        name: 'Investment Growth Forecast',
        type: 'Investment Forecast',
        period: '5 Years',
        amount: '₹8,500,000',
        amountValue: 8500000,
        status: 'Active',
        accuracy: '95%',
        createdDate: '2024-01-05',
        description: 'Long-term investment growth forecast over 5 years with projected returns.'
      },
      {
        id: 5,
        name: 'Budget Forecast Q2',
        type: 'Budget Forecast',
        period: 'Quarterly',
        amount: '₹5,200,000',
        amountValue: 5200000,
        status: 'Active',
        accuracy: '90%',
        createdDate: '2024-02-01',
        description: 'Q2 budget forecast aligned with business goals.'
      },
      {
        id: 6,
        name: 'Growth Forecast 2024',
        type: 'Growth Forecast',
        period: 'Yearly',
        amount: '₹15,000,000',
        amountValue: 15000000,
        status: 'Active',
        accuracy: '87%',
        createdDate: '2024-01-20',
        description: 'Annual growth forecast for 2024.'
      }
    ]

    const mockChartData: ChartData[] = [
      { month: 'Jan', revenue: 4500, expense: 3200, net: 1300 },
      { month: 'Feb', revenue: 5200, expense: 3800, net: 1400 },
      { month: 'Mar', revenue: 4800, expense: 3500, net: 1300 },
      { month: 'Apr', revenue: 5500, expense: 4000, net: 1500 },
      { month: 'May', revenue: 6000, expense: 4200, net: 1800 },
      { month: 'Jun', revenue: 5800, expense: 4100, net: 1700 }
    ]

    const mockTypeData: ForecastTypeData[] = [
      { type: 'Revenue', amount: 4500000, percentage: 35 },
      { type: 'Expense', amount: 3200000, percentage: 25 },
      { type: 'Cash Flow', amount: 2800000, percentage: 22 },
      { type: 'Investment', amount: 1500000, percentage: 12 },
      { type: 'Budget', amount: 520000, percentage: 4 },
      { type: 'Growth', amount: 180000, percentage: 2 }
    ]

    const mockFutureForecasts: FutureForecast[] = [
      {
        period: 'Next 3 Months',
        revenue: 16500,
        expense: 11500,
        net: 5000,
        growthRate: 12.5,
        prediction: 'Strong revenue growth expected with new product launches and market expansion initiatives.'
      },
      {
        period: 'Next 6 Months',
        revenue: 34000,
        expense: 24000,
        net: 10000,
        growthRate: 15.8,
        prediction: 'Accelerated growth phase with increased customer acquisition and improved operational efficiency.'
      },
      {
        period: 'Next 12 Months',
        revenue: 72000,
        expense: 50000,
        net: 22000,
        growthRate: 18.2,
        prediction: 'Significant market expansion with new service lines and enhanced customer retention strategies.'
      },
      {
        period: 'Next 2 Years',
        revenue: 150000,
        expense: 105000,
        net: 45000,
        growthRate: 22.5,
        prediction: 'Major growth milestone with strategic partnerships and international market entry.'
      },
      {
        period: 'Next 5 Years',
        revenue: 380000,
        expense: 260000,
        net: 120000,
        growthRate: 25.0,
        prediction: 'Long-term sustainable growth with market leadership position and diversified revenue streams.'
      }
    ]

    return { mockForecasts, mockChartData, mockTypeData, mockFutureForecasts }
  }

  // Process forecast data for charts
  const processChartData = (forecastsData: Forecast[]) => {
    // Generate monthly chart data from forecasts
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']
    const processedChartData: ChartData[] = months.map((month, index) => {
      // Calculate revenue and expense based on forecast data
      const revenueForecasts = forecastsData.filter(f => 
        f.type.includes('Revenue') || f.type.includes('Growth') || f.type.includes('Investment')
      )
      const expenseForecasts = forecastsData.filter(f => 
        f.type.includes('Expense') || f.type.includes('Budget')
      )
      
      const baseRevenue = revenueForecasts.length > 0
        ? revenueForecasts.reduce((sum, f) => sum + (f.amountValue || 0), 0) / revenueForecasts.length / 1000
        : 4500 + (index * 200)
      
      const baseExpense = expenseForecasts.length > 0
        ? expenseForecasts.reduce((sum, f) => sum + (f.amountValue || 0), 0) / expenseForecasts.length / 1000
        : 3200 + (index * 150)
      
      const revenue = Math.floor(baseRevenue * (0.9 + Math.random() * 0.2))
      const expense = Math.floor(baseExpense * (0.9 + Math.random() * 0.2))
      const net = revenue - expense
      
      return { month, revenue, expense, net }
    })

    // Process forecast type distribution
    const typeMap = new Map<string, number>()
    forecastsData.forEach(forecast => {
      const amount = forecast.amountValue || parseFloat(String(forecast.amount || '0').replace(/[₹,]/g, '')) || 0
      const existing = typeMap.get(forecast.type) || 0
      typeMap.set(forecast.type, existing + amount)
    })

    const total = Array.from(typeMap.values()).reduce((sum, val) => sum + val, 0)
    const processedTypeData: ForecastTypeData[] = Array.from(typeMap.entries())
      .map(([type, amount]) => ({
        type: type.replace(' Forecast', ''),
        amount,
        percentage: total > 0 ? Math.round((amount / total) * 100) : 0
      }))
      .sort((a, b) => b.amount - a.amount) // Sort by amount descending

    return { processedChartData, processedTypeData }
  }

  // Generate future forecasts based on current data
  const generateFutureForecasts = (forecastsData: Forecast[]) => {
    // Calculate average revenue and expense from current forecasts
    const revenueForecasts = forecastsData.filter(f => 
      f.type.includes('Revenue') || f.type.includes('Growth') || f.type.includes('Investment')
    )
    const expenseForecasts = forecastsData.filter(f => 
      f.type.includes('Expense') || f.type.includes('Budget')
    )
    
    const avgRevenue = revenueForecasts.length > 0
      ? revenueForecasts.reduce((sum, f) => sum + (f.amountValue || 0), 0) / revenueForecasts.length / 1000
      : 5000
    
    const avgExpense = expenseForecasts.length > 0
      ? expenseForecasts.reduce((sum, f) => sum + (f.amountValue || 0), 0) / expenseForecasts.length / 1000
      : 3500

    const futureForecasts: FutureForecast[] = [
      {
        period: 'Next 3 Months',
        revenue: Math.floor(avgRevenue * 3 * 1.1),
        expense: Math.floor(avgExpense * 3 * 1.05),
        net: 0,
        growthRate: 10.5,
        prediction: 'Moderate growth expected with steady revenue increase and controlled expenses.'
      },
      {
        period: 'Next 6 Months',
        revenue: Math.floor(avgRevenue * 6 * 1.15),
        expense: Math.floor(avgExpense * 6 * 1.08),
        net: 0,
        growthRate: 13.2,
        prediction: 'Accelerated growth phase with new initiatives and improved operational metrics.'
      },
      {
        period: 'Next 12 Months',
        revenue: Math.floor(avgRevenue * 12 * 1.2),
        expense: Math.floor(avgExpense * 12 * 1.1),
        net: 0,
        growthRate: 16.8,
        prediction: 'Strong annual growth with market expansion and strategic investments paying off.'
      },
      {
        period: 'Next 2 Years',
        revenue: Math.floor(avgRevenue * 24 * 1.25),
        expense: Math.floor(avgExpense * 24 * 1.12),
        net: 0,
        growthRate: 20.5,
        prediction: 'Significant market share growth with new product lines and enhanced customer base.'
      },
      {
        period: 'Next 5 Years',
        revenue: Math.floor(avgRevenue * 60 * 1.3),
        expense: Math.floor(avgExpense * 60 * 1.15),
        net: 0,
        growthRate: 24.0,
        prediction: 'Long-term sustainable growth trajectory with market leadership and diversified portfolio.'
      }
    ]

    futureForecasts.forEach(forecast => {
      forecast.net = forecast.revenue - forecast.expense
    })

    return futureForecasts
  }

  // Fetch forecasts from backend API
  const fetchForecasts = async () => {
    try {
      setIsRefreshing(true)
      const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.NEXT_PUBLIC_FINANCE_API_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
      const FINANCE_API_URL = process.env.NEXT_PUBLIC_FINANCE_API_URL || `${API_BASE_URL}/api/finance`
      
      const response = await fetch(`${FINANCE_API_URL}/forecasting`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include'
      })

      if (response.ok) {
        const data = await response.json()
        // Transform backend data to match Forecast interface
        const forecastsData = data.data || data.forecasts || data || []
        const processedForecasts = Array.isArray(forecastsData) ? forecastsData.map((f: any) => ({
          ...f,
          amountValue: typeof f.amount === 'number' ? f.amount : parseFloat(String(f.amount || '0').replace(/[₹,]/g, '')) || 0
        })) : []
        
        setForecasts(processedForecasts)
        setUseMockData(false)
        
        // Process chart data
        if (processedForecasts.length > 0) {
          const { processedChartData, processedTypeData } = processChartData(processedForecasts)
          setChartData(processedChartData)
          setForecastTypeData(processedTypeData)
          
          // Generate future forecasts
          const futureData = generateFutureForecasts(processedForecasts)
          setFutureForecasts(futureData)
        } else {
          // Use mock data if no forecasts
          const { mockForecasts, mockChartData, mockTypeData, mockFutureForecasts } = getMockData()
          setForecasts(mockForecasts)
          setChartData(mockChartData)
          setForecastTypeData(mockTypeData)
          setFutureForecasts(mockFutureForecasts)
          setUseMockData(true)
        }
      } else {
        console.error('Failed to fetch forecasts:', response.statusText)
        // Use mock data when API fails
        const { mockForecasts, mockChartData, mockTypeData, mockFutureForecasts } = getMockData()
        setForecasts(mockForecasts)
        setChartData(mockChartData)
        setForecastTypeData(mockTypeData)
        setFutureForecasts(mockFutureForecasts)
        setUseMockData(true)
      }
    } catch (error) {
      console.error('Error fetching forecasts:', error)
      // Use mock data on error
      const { mockForecasts, mockChartData, mockTypeData, mockFutureForecasts } = getMockData()
      setForecasts(mockForecasts)
      setChartData(mockChartData)
      setForecastTypeData(mockTypeData)
      setFutureForecasts(mockFutureForecasts)
      setUseMockData(true)
    } finally {
      setIsLoading(false)
      setIsRefreshing(false)
    }
  }

  useEffect(() => {
    fetchForecasts()
  }, [])

  const handleView = (forecast: Forecast) => {
    setViewingForecast(forecast)
    setShowViewDialog(true)
  }

  const handleRefresh = () => {
    fetchForecasts()
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Active</Badge>
      case 'Draft':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Draft</Badge>
      case 'Completed':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">Completed</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="mb-4">
            <Button 
              variant="outline"
              onClick={() => router.back()}
              className="flex items-center gap-2 border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-blue-500 dark:hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/30 text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-200 shadow-sm dark:shadow-none"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <TrendingUp className="h-8 w-8 text-blue-600" />
                Financial Forecasting
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                View financial forecasts and analytics for better planning
              </p>
            </div>
            <Button 
              onClick={handleRefresh}
              disabled={isRefreshing}
              variant="outline"
              className="flex items-center gap-2"
            >
              <RefreshCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
              {isRefreshing ? 'Refreshing...' : 'Refresh'}
            </Button>
          </div>
        </div>

        {/* Forecasting Statistics */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Forecasting Overview</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {forecastingStats.map((stat, index) => (
              <Card key={index} className={`${stat.bgColor} ${stat.borderColor} border-2 hover:shadow-lg transition-all duration-200`}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {stat.title}
                  </CardTitle>
                  <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                    <stat.icon className={`h-5 w-5 ${stat.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {stat.amount}
                  </div>
                  <div className="flex items-center gap-2">
                    {stat.trend === 'up' ? (
                      <ArrowUpRight className="h-4 w-4 text-green-600" />
                    ) : (
                      <ArrowDownRight className="h-4 w-4 text-red-600" />
                    )}
                    <span className={`text-sm font-medium ${
                      stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {stat.change}
                    </span>
                    <span className="text-gray-500 text-sm">vs last period</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Revenue vs Expense Trend Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-blue-600" />
                Revenue vs Expense Trend
              </CardTitle>
              <CardDescription>
                {useMockData ? 'Mock Data' : 'Real-time Forecast Data'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {chartData.length > 0 ? (
                  <>
                    <div className="space-y-3">
                      {chartData.map((data, index) => {
                        const maxValue = Math.max(...chartData.map(d => Math.max(d.revenue, d.expense)))
                        const revenuePercent = (data.revenue / maxValue) * 100
                        const expensePercent = (data.expense / maxValue) * 100
                        const netPercent = Math.abs((data.net / maxValue) * 100)
                        
                        return (
                          <div key={index} className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                              <span className="font-medium text-gray-700 dark:text-gray-300">{data.month}</span>
                              <div className="flex items-center gap-4 text-xs">
                                <span className="text-green-600 dark:text-green-400">
                                  Rev: ₹{(data.revenue / 1000).toFixed(0)}K
                                </span>
                                <span className="text-red-600 dark:text-red-400">
                                  Exp: ₹{(data.expense / 1000).toFixed(0)}K
                                </span>
                                <span className={`${data.net >= 0 ? 'text-blue-600' : 'text-orange-600'}`}>
                                  Net: ₹{(data.net / 1000).toFixed(0)}K
                                </span>
                              </div>
                            </div>
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <div className="flex-1 h-6 bg-gray-200 dark:bg-gray-700 rounded relative overflow-hidden">
                                  <div 
                                    className="h-full bg-green-500 rounded"
                                    style={{ width: `${revenuePercent}%` }}
                                  />
                                </div>
                                <span className="text-xs text-gray-500 w-12 text-right">Rev</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <div className="flex-1 h-6 bg-gray-200 dark:bg-gray-700 rounded relative overflow-hidden">
                                  <div 
                                    className="h-full bg-red-500 rounded"
                                    style={{ width: `${expensePercent}%` }}
                                  />
                                </div>
                                <span className="text-xs text-gray-500 w-12 text-right">Exp</span>
                              </div>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                    <div className="flex items-center gap-4 mt-4 pt-4 border-t">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-green-500 rounded"></div>
                        <span className="text-xs text-gray-600 dark:text-gray-400">Revenue</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-red-500 rounded"></div>
                        <span className="text-xs text-gray-600 dark:text-gray-400">Expense</span>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    No chart data available
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Forecast Type Distribution */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PieChart className="h-5 w-5 text-purple-600" />
                Forecast Type Distribution
              </CardTitle>
              <CardDescription>
                {useMockData ? 'Mock Data' : 'Real-time Forecast Data'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {forecastTypeData.length > 0 ? (
                  <>
                    <div className="space-y-3">
                      {forecastTypeData.map((type, index) => {
                        const colors = [
                          'bg-blue-500',
                          'bg-green-500',
                          'bg-yellow-500',
                          'bg-purple-500',
                          'bg-pink-500',
                          'bg-indigo-500'
                        ]
                        const color = colors[index % colors.length]
                        
                        return (
                          <div key={index} className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                              <span className="font-medium text-gray-700 dark:text-gray-300">{type.type}</span>
                              <div className="flex items-center gap-2">
                                <span className="text-gray-600 dark:text-gray-400">
                                  ₹{(type.amount / 1000000).toFixed(2)}M
                                </span>
                                <span className="font-semibold text-gray-900 dark:text-white">
                                  {type.percentage}%
                                </span>
                              </div>
                            </div>
                            <div className="w-full h-6 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                              <div 
                                className={`h-full ${color} rounded-full transition-all duration-500`}
                                style={{ width: `${type.percentage}%` }}
                              />
                            </div>
                          </div>
                        )
                      })}
                    </div>
                    <div className="mt-4 pt-4 border-t">
                      <div className="grid grid-cols-2 gap-2">
                        {forecastTypeData.map((type, index) => {
                          const colors = [
                            'bg-blue-500',
                            'bg-green-500',
                            'bg-yellow-500',
                            'bg-purple-500',
                            'bg-pink-500',
                            'bg-indigo-500'
                          ]
                          return (
                            <div key={index} className="flex items-center gap-2 text-xs">
                              <div className={`w-2 h-2 ${colors[index % colors.length]} rounded-full`}></div>
                              <span className="text-gray-600 dark:text-gray-400">{type.type}</span>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    No forecast type data available
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Future Forecasts Section */}
        <Card className="mb-8">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-blue-600" />
                  Future Financial Forecasts
                </CardTitle>
                <CardDescription>
                  Predictions and projections for upcoming periods based on current trends
                </CardDescription>
              </div>
              {useMockData && (
                <Badge variant="outline" className="bg-yellow-50 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400">
                  Mock Data
                </Badge>
              )}
            </div>
          </CardHeader>
          <CardContent>
            {futureForecasts.length > 0 ? (
              <div className="space-y-4">
                {futureForecasts.map((forecast, index) => (
                  <div 
                    key={index} 
                    className="p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-semibold text-lg text-gray-900 dark:text-white flex items-center gap-2">
                          <Zap className="h-4 w-4 text-yellow-500" />
                          {forecast.period}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                          {forecast.prediction}
                        </p>
                      </div>
                      <div className="text-right">
                        <Badge className={`${forecast.growthRate >= 20 ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' : forecast.growthRate >= 15 ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'}`}>
                          +{forecast.growthRate}% Growth
                        </Badge>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                      <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                        <div className="text-xs text-green-600 dark:text-green-400 mb-1">Projected Revenue</div>
                        <div className="text-xl font-bold text-green-700 dark:text-green-300">
                          ₹{(forecast.revenue / 1000).toFixed(0)}K
                        </div>
                      </div>
                      <div className="p-3 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
                        <div className="text-xs text-red-600 dark:text-red-400 mb-1">Projected Expense</div>
                        <div className="text-xl font-bold text-red-700 dark:text-red-300">
                          ₹{(forecast.expense / 1000).toFixed(0)}K
                        </div>
                      </div>
                      <div className={`p-3 rounded-lg border ${forecast.net >= 0 ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800' : 'bg-orange-50 dark:bg-orange-900/20 border-orange-200 dark:border-orange-800'}`}>
                        <div className={`text-xs mb-1 ${forecast.net >= 0 ? 'text-blue-600 dark:text-blue-400' : 'text-orange-600 dark:text-orange-400'}`}>
                          Projected Net
                        </div>
                        <div className={`text-xl font-bold ${forecast.net >= 0 ? 'text-blue-700 dark:text-blue-300' : 'text-orange-700 dark:text-orange-300'}`}>
                          ₹{(forecast.net / 1000).toFixed(0)}K
                        </div>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="mt-4">
                      <div className="flex items-center justify-between text-xs text-gray-600 dark:text-gray-400 mb-2">
                        <span>Revenue Growth Projection</span>
                        <span>{forecast.growthRate}%</span>
                      </div>
                      <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${forecast.growthRate >= 20 ? 'bg-green-500' : forecast.growthRate >= 15 ? 'bg-blue-500' : 'bg-yellow-500'} rounded-full transition-all duration-500`}
                          style={{ width: `${Math.min(forecast.growthRate * 4, 100)}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                No future forecasts available
              </div>
            )}
          </CardContent>
        </Card>

        {/* Forecasts List */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Current Forecasts</CardTitle>
                <CardDescription>
                  {useMockData ? 'Mock Data - API not available' : 'Real-time Forecast Data from System'}
                </CardDescription>
              </div>
              {useMockData && (
                <Badge variant="outline" className="bg-yellow-50 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400">
                  Mock Data
                </Badge>
              )}
            </div>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <div className="text-center">
                  <RefreshCw className="h-8 w-8 animate-spin text-blue-600 mx-auto mb-4" />
                  <p className="text-gray-600 dark:text-gray-400">Loading forecasts...</p>
                </div>
              </div>
            ) : forecasts.length === 0 ? (
              <div className="flex items-center justify-center py-12">
                <div className="text-center">
                  <TrendingUp className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 dark:text-gray-400">No forecasts available</p>
                  <p className="text-sm text-gray-500 mt-2">Forecasts will appear here once they are generated by the system</p>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {forecasts.map((forecast) => (
                  <div key={forecast.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <h3 className="font-semibold text-gray-900 dark:text-white">{forecast.name}</h3>
                        {getStatusBadge(forecast.status)}
                      </div>
                      <div className="mt-2 flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                        <span>{forecast.type}</span>
                        <span>•</span>
                        <span>{forecast.period}</span>
                        <span>•</span>
                        <span>Accuracy: {forecast.accuracy}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="text-lg font-bold text-gray-900 dark:text-white">{forecast.amount}</div>
                        <div className="text-xs text-gray-500">Created: {forecast.createdDate}</div>
                      </div>
                      <div className="flex gap-2">
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => handleView(forecast)}
                          title="View Details"
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* View Forecast Dialog */}
      <Dialog open={showViewDialog} onOpenChange={setShowViewDialog}>
        <DialogContent className="max-w-2xl bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-gray-900 dark:text-white">
              <Eye className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              Forecast Details
            </DialogTitle>
            <DialogDescription className="text-gray-600 dark:text-gray-400">
              View complete information about this forecast
            </DialogDescription>
          </DialogHeader>
          {viewingForecast && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-gray-500 dark:text-gray-400">Forecast Name</Label>
                  <p className="text-lg font-semibold text-gray-900 dark:text-white mt-1">
                    {viewingForecast.name}
                  </p>
                </div>
                <div>
                  <Label className="text-gray-500 dark:text-gray-400">Status</Label>
                  <div className="mt-1">
                    {getStatusBadge(viewingForecast.status)}
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-gray-500 dark:text-gray-400">Type</Label>
                  <p className="text-gray-900 dark:text-white mt-1">
                    {viewingForecast.type}
                  </p>
                </div>
                <div>
                  <Label className="text-gray-500 dark:text-gray-400">Period</Label>
                  <p className="text-gray-900 dark:text-white mt-1">
                    {viewingForecast.period}
                  </p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-gray-500 dark:text-gray-400">Amount</Label>
                  <p className="text-xl font-bold text-gray-900 dark:text-white mt-1">
                    {viewingForecast.amount}
                  </p>
                </div>
                <div>
                  <Label className="text-gray-500 dark:text-gray-400">Accuracy</Label>
                  <p className="text-gray-900 dark:text-white mt-1">
                    {viewingForecast.accuracy}
                  </p>
                </div>
              </div>
              
              <div>
                <Label className="text-gray-500 dark:text-gray-400">Created Date</Label>
                <p className="text-gray-900 dark:text-white mt-1">
                  {new Date(viewingForecast.createdDate).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </p>
              </div>
              
              {viewingForecast.description && (
                <div>
                  <Label className="text-gray-500 dark:text-gray-400">Description</Label>
                  <p className="text-gray-900 dark:text-white mt-1">
                    {viewingForecast.description}
                  </p>
                </div>
              )}
            </div>
          )}
          <DialogFooter>
            <Button 
              onClick={() => setShowViewDialog(false)}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

    </div>
  )
}