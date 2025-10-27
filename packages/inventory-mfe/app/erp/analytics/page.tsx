'use client'

import { useState, useEffect } from 'react'
import { TrendingUp, BarChart3, PieChart, Activity, DollarSign, MapPin, Clock, ArrowUp, ArrowDown, RefreshCw } from 'lucide-react'

interface AnalyticsData {
  stockMovement: {
    fastMoving: number
    slowMoving: number
    deadStock: number
    total: number
  }
  productPerformance: {
    high: number
    medium: number
    low: number
    total: number
  }
  valueAnalysis: {
    totalValue: number
    averageValue: number
    topCategory: string
    topCategoryValue: number
  }
  locationAnalytics: {
    location: string
    products: number
    value: number
    percentage: number
  }[]
  timeBasedTrends: {
    month: string
    products: number
    value: number
    trend: 'up' | 'down' | 'stable'
  }[]
}

export default function ERPAnalytics() {
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData | null>(null)
  const [selectedMetric, setSelectedMetric] = useState('stockMovement')
  const [timeRange, setTimeRange] = useState('30')
  const [isLoading, setIsLoading] = useState(false)

  // Mock data
  useEffect(() => {
    const mockData: AnalyticsData = {
      stockMovement: {
        fastMoving: 890,
        slowMoving: 280,
        deadStock: 80,
        total: 1250
      },
      productPerformance: {
        high: 562,
        medium: 438,
        low: 250,
        total: 1250
      },
      valueAnalysis: {
        totalValue: 15000000,
        averageValue: 12000,
        topCategory: 'IT Equipment',
        topCategoryValue: 9000000
      },
      locationAnalytics: [
        { location: 'Head Office', products: 450, value: 6000000, percentage: 40 },
        { location: 'Branch Office 1', products: 300, value: 4000000, percentage: 27 },
        { location: 'Branch Office 2', products: 250, value: 3000000, percentage: 20 },
        { location: 'Warehouse 1', products: 200, value: 1500000, percentage: 10 },
        { location: 'Warehouse 2', products: 50, value: 500000, percentage: 3 }
      ],
      timeBasedTrends: [
        { month: 'Jan 2024', products: 15, value: 2500000, trend: 'up' },
        { month: 'Feb 2024', products: 12, value: 1800000, trend: 'down' },
        { month: 'Mar 2024', products: 18, value: 3200000, trend: 'up' },
        { month: 'Apr 2024', products: 8, value: 1200000, trend: 'down' },
        { month: 'May 2024', products: 22, value: 3800000, trend: 'up' },
        { month: 'Jun 2024', products: 16, value: 2800000, trend: 'stable' }
      ]
    }
    setAnalyticsData(mockData)
  }, [])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <ArrowUp className="w-4 h-4 text-green-600" />
      case 'down': return <ArrowDown className="w-4 h-4 text-red-600" />
      case 'stable': return <Activity className="w-4 h-4 text-blue-600" />
      default: return <Activity className="w-4 h-4 text-gray-600" />
    }
  }

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'up': return 'text-green-600'
      case 'down': return 'text-red-600'
      case 'stable': return 'text-blue-600'
      default: return 'text-gray-600'
    }
  }

  const handleRefresh = async () => {
    setIsLoading(true)
    // Simulate data refresh
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsLoading(false)
  }

  const metrics = [
    { id: 'stockMovement', name: 'Stock Movement Trends', icon: BarChart3 },
    { id: 'productPerformance', name: 'Product Performance', icon: TrendingUp },
    { id: 'valueAnalysis', name: 'Value Analysis', icon: DollarSign },
    { id: 'locationAnalytics', name: 'Location Analytics', icon: MapPin },
    { id: 'timeBasedTrends', name: 'Time-based Reports', icon: Clock }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg">
                  <span className="text-white text-xl">📈</span>
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">ERP Analytics</h1>
                  <p className="text-sm text-gray-600">Advanced analytics and insights</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="7">Last 7 Days</option>
                <option value="30">Last 30 Days</option>
                <option value="90">Last 90 Days</option>
                <option value="365">Last Year</option>
              </select>
              <button
                onClick={handleRefresh}
                disabled={isLoading}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
                {isLoading ? 'Refreshing...' : 'Refresh'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Analytics Overview */}
        <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-6 shadow-lg mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Analytics Overview</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {metrics.map((metric) => {
              const Icon = metric.icon
              return (
                <button
                  key={metric.id}
                  onClick={() => setSelectedMetric(metric.id)}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    selectedMetric === metric.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-5 h-5 text-blue-600" />
                    <div className="text-left">
                      <div className="font-medium text-gray-900 text-sm">{metric.name}</div>
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Analytics Content */}
        {analyticsData && (
          <div className="space-y-6">
            {/* Stock Movement Trends */}
            {selectedMetric === 'stockMovement' && (
              <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-6 shadow-lg">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Stock Movement Trends</h3>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="text-md font-semibold text-gray-900 mb-4">Movement Distribution</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-3 h-3 bg-green-500 rounded-full" />
                          <span className="text-sm font-medium text-gray-900">Fast Moving Products</span>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium text-gray-900">{analyticsData.stockMovement.fastMoving}</div>
                          <div className="text-xs text-gray-600">{Math.round(analyticsData.stockMovement.fastMoving / analyticsData.stockMovement.total * 100)}%</div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                          <span className="text-sm font-medium text-gray-900">Slow Moving Products</span>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium text-gray-900">{analyticsData.stockMovement.slowMoving}</div>
                          <div className="text-xs text-gray-600">{Math.round(analyticsData.stockMovement.slowMoving / analyticsData.stockMovement.total * 100)}%</div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-3 h-3 bg-red-500 rounded-full" />
                          <span className="text-sm font-medium text-gray-900">Dead Stock</span>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium text-gray-900">{analyticsData.stockMovement.deadStock}</div>
                          <div className="text-xs text-gray-600">{Math.round(analyticsData.stockMovement.deadStock / analyticsData.stockMovement.total * 100)}%</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="text-md font-semibold text-gray-900 mb-4">Visual Chart</h4>
                    <div className="text-center py-8">
                      <BarChart3 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-600">Interactive chart visualization would be displayed here</p>
                      <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                        View Detailed Chart
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Product Performance */}
            {selectedMetric === 'productPerformance' && (
              <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-6 shadow-lg">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Product Performance</h3>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="text-md font-semibold text-gray-900 mb-4">Performance Distribution</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-3 h-3 bg-green-500 rounded-full" />
                          <span className="text-sm font-medium text-gray-900">High Performance</span>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium text-gray-900">{analyticsData.productPerformance.high}</div>
                          <div className="text-xs text-gray-600">{Math.round(analyticsData.productPerformance.high / analyticsData.productPerformance.total * 100)}%</div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                          <span className="text-sm font-medium text-gray-900">Medium Performance</span>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium text-gray-900">{analyticsData.productPerformance.medium}</div>
                          <div className="text-xs text-gray-600">{Math.round(analyticsData.productPerformance.medium / analyticsData.productPerformance.total * 100)}%</div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-3 h-3 bg-red-500 rounded-full" />
                          <span className="text-sm font-medium text-gray-900">Low Performance</span>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium text-gray-900">{analyticsData.productPerformance.low}</div>
                          <div className="text-xs text-gray-600">{Math.round(analyticsData.productPerformance.low / analyticsData.productPerformance.total * 100)}%</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="text-md font-semibold text-gray-900 mb-4">Performance Chart</h4>
                    <div className="text-center py-8">
                      <PieChart className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-600">Performance distribution chart would be displayed here</p>
                      <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                        View Performance Details
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Value Analysis */}
            {selectedMetric === 'valueAnalysis' && (
              <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-6 shadow-lg">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Value Analysis</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="bg-blue-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-sm font-medium text-blue-900">Total Value</h4>
                      <DollarSign className="w-5 h-5 text-blue-600" />
                    </div>
                    <div className="text-2xl font-bold text-blue-900">{formatCurrency(analyticsData.valueAnalysis.totalValue)}</div>
                  </div>
                  <div className="bg-green-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-sm font-medium text-green-900">Average Value</h4>
                      <TrendingUp className="w-5 h-5 text-green-600" />
                    </div>
                    <div className="text-2xl font-bold text-green-900">{formatCurrency(analyticsData.valueAnalysis.averageValue)}</div>
                  </div>
                  <div className="bg-purple-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-sm font-medium text-purple-900">Top Category</h4>
                      <BarChart3 className="w-5 h-5 text-purple-600" />
                    </div>
                    <div className="text-lg font-bold text-purple-900">{analyticsData.valueAnalysis.topCategory}</div>
                    <div className="text-sm text-purple-700">{formatCurrency(analyticsData.valueAnalysis.topCategoryValue)}</div>
                  </div>
                  <div className="bg-orange-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-sm font-medium text-orange-900">Category Share</h4>
                      <PieChart className="w-5 h-5 text-orange-600" />
                    </div>
                    <div className="text-2xl font-bold text-orange-900">
                      {Math.round(analyticsData.valueAnalysis.topCategoryValue / analyticsData.valueAnalysis.totalValue * 100)}%
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Location Analytics */}
            {selectedMetric === 'locationAnalytics' && (
              <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-6 shadow-lg">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Location Analytics</h3>
                <div className="space-y-4">
                  {analyticsData.locationAnalytics.map((location, index) => (
                    <div key={index} className="bg-gray-50 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <MapPin className="w-5 h-5 text-blue-600" />
                          <span className="font-medium text-gray-900">{location.location}</span>
                        </div>
                        <span className="text-sm text-gray-600">{location.percentage}%</span>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm text-gray-600">Products</p>
                          <p className="text-lg font-semibold text-gray-900">{location.products}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Value</p>
                          <p className="text-lg font-semibold text-gray-900">{formatCurrency(location.value)}</p>
                        </div>
                      </div>
                      <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full"
                          style={{ width: `${location.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Time-based Trends */}
            {selectedMetric === 'timeBasedTrends' && (
              <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-6 shadow-lg">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Time-based Trends</h3>
                <div className="space-y-4">
                  {analyticsData.timeBasedTrends.map((trend, index) => (
                    <div key={index} className="bg-gray-50 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <Clock className="w-5 h-5 text-blue-600" />
                          <span className="font-medium text-gray-900">{trend.month}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          {getTrendIcon(trend.trend)}
                          <span className={`text-sm font-medium ${getTrendColor(trend.trend)}`}>
                            {trend.trend}
                          </span>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm text-gray-600">Products</p>
                          <p className="text-lg font-semibold text-gray-900">{trend.products}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Value</p>
                          <p className="text-lg font-semibold text-gray-900">{formatCurrency(trend.value)}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
