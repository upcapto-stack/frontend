'use client'

import { useState, useEffect } from 'react'
import { Link, BarChart3, TrendingUp, TrendingDown, Package, DollarSign, AlertTriangle, CheckCircle, Download, RefreshCw, Filter, Calendar, ArrowRight, PieChart, LineChart, Activity, ShoppingCart, Users, Building, Star } from 'lucide-react'

interface AnalyticsData {
  stockLevels: {
    inStock: number
    lowStock: number
    outOfStock: number
    total: number
  }
  categoryDistribution: Array<{
    category: string
    count: number
    percentage: number
    value: number
  }>
  movementTrends: Array<{
    month: string
    incoming: number
    outgoing: number
    net: number
  }>
  valueAnalysis: {
    totalValue: number
    averageValue: number
    topValueItems: number
    valueGrowth: number
  }
  locationAnalysis: Array<{
    location: string
    items: number
    value: number
    utilization: number
  }>
  supplierPerformance: Array<{
    supplier: string
    items: number
    value: number
    rating: number
    lastDelivery: string
  }>
}

export default function InventoryAnalytics() {
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData>({
    stockLevels: {
      inStock: 1250,
      lowStock: 45,
      outOfStock: 55,
      total: 1350
    },
    categoryDistribution: [
      { category: 'Electronics', count: 650, percentage: 48, value: 25000000 },
      { category: 'Furniture', count: 400, percentage: 30, value: 12000000 },
      { category: 'Stationery', count: 200, percentage: 15, value: 5000000 },
      { category: 'Office Supplies', count: 100, percentage: 7, value: 2000000 }
    ],
    movementTrends: [
      { month: 'Jan', incoming: 150, outgoing: 120, net: 30 },
      { month: 'Feb', incoming: 180, outgoing: 140, net: 40 },
      { month: 'Mar', incoming: 200, outgoing: 160, net: 40 },
      { month: 'Apr', incoming: 170, outgoing: 180, net: -10 },
      { month: 'May', incoming: 190, outgoing: 170, net: 20 },
      { month: 'Jun', incoming: 220, outgoing: 200, net: 20 }
    ],
    valueAnalysis: {
      totalValue: 45200000,
      averageValue: 33500,
      topValueItems: 25,
      valueGrowth: 12.5
    },
    locationAnalysis: [
      { location: 'Warehouse A', items: 800, value: 25000000, utilization: 85 },
      { location: 'Warehouse B', items: 400, value: 15000000, utilization: 70 },
      { location: 'Store Front', items: 150, value: 5200000, utilization: 60 }
    ],
    supplierPerformance: [
      { supplier: 'Tech Solutions Ltd', items: 300, value: 15000000, rating: 4.8, lastDelivery: '2024-01-15' },
      { supplier: 'Office Depot', items: 250, value: 8000000, rating: 4.5, lastDelivery: '2024-01-14' },
      { supplier: 'Global Electronics', items: 200, value: 12000000, rating: 4.2, lastDelivery: '2024-01-13' }
    ]
  })
  const [activeTab, setActiveTab] = useState('overview')
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [dateRange, setDateRange] = useState('last-30-days')

  const handleRefresh = async () => {
    setIsRefreshing(true)
    // Simulate refresh
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsRefreshing(false)
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('en-IN').format(num)
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      {/* Page Header - No duplicate header as layout already has one */}
      <div className="px-4 sm:px-6 py-4 sm:py-6 mb-4 sm:mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-indigo-600 dark:bg-indigo-500 rounded-lg flex items-center justify-center shadow-lg flex-shrink-0">
              <BarChart3 className="w-4 h-4 sm:w-6 sm:h-6 text-white" />
            </div>
            <div className="min-w-0">
              <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 dark:text-white truncate">Inventory Analytics</h1>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 hidden sm:block">Comprehensive inventory insights and trends</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="px-2 sm:px-3 py-2 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full sm:w-auto"
            >
              <option value="last-7-days">Last 7 Days</option>
              <option value="last-30-days">Last 30 Days</option>
              <option value="last-90-days">Last 90 Days</option>
              <option value="last-year">Last Year</option>
            </select>
            <button
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="flex items-center gap-1 sm:gap-2 px-3 sm:px-4 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
            >
              <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">{isRefreshing ? 'Refreshing...' : 'Refresh'}</span>
            </button>
            <button className="flex items-center gap-1 sm:gap-2 px-3 sm:px-4 py-2 bg-green-600 dark:bg-green-500 text-white rounded-lg hover:bg-green-700 dark:hover:bg-green-600 transition-colors text-sm sm:text-base">
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">Export</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-4 sm:px-6 pb-4 sm:pb-6 space-y-4 sm:space-y-6">
        {/* Analytics Tabs */}
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm overflow-x-auto">
          <div className="px-3 sm:px-4 lg:px-6 py-3 sm:py-4 border-b border-gray-200 dark:border-gray-700">
            <div className="flex space-x-1 min-w-max">
              <button
                onClick={() => setActiveTab('overview')}
                className={`px-2 sm:px-3 md:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                  activeTab === 'overview' 
                    ? 'bg-blue-600 dark:bg-blue-500 text-white' 
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                Overview
              </button>
              <button
                onClick={() => setActiveTab('stock-levels')}
                className={`px-2 sm:px-3 md:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                  activeTab === 'stock-levels' 
                    ? 'bg-blue-600 dark:bg-blue-500 text-white' 
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <span className="hidden sm:inline">Stock Levels</span>
                <span className="sm:hidden">Stock</span>
              </button>
              <button
                onClick={() => setActiveTab('movement-trends')}
                className={`px-2 sm:px-3 md:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                  activeTab === 'movement-trends' 
                    ? 'bg-blue-600 dark:bg-blue-500 text-white' 
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <span className="hidden sm:inline">Movement Trends</span>
                <span className="sm:hidden">Movement</span>
              </button>
              <button
                onClick={() => setActiveTab('value-analysis')}
                className={`px-2 sm:px-3 md:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                  activeTab === 'value-analysis' 
                    ? 'bg-blue-600 dark:bg-blue-500 text-white' 
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <span className="hidden sm:inline">Value Analysis</span>
                <span className="sm:hidden">Value</span>
              </button>
              <button
                onClick={() => setActiveTab('location')}
                className={`px-2 sm:px-3 md:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                  activeTab === 'location' 
                    ? 'bg-blue-600 dark:bg-blue-500 text-white' 
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                Location
              </button>
              <button
                onClick={() => setActiveTab('suppliers')}
                className={`px-2 sm:px-3 md:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                  activeTab === 'suppliers' 
                    ? 'bg-blue-600 dark:bg-blue-500 text-white' 
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                Suppliers
              </button>
            </div>
          </div>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Key Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 sm:p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Items</p>
                    <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">{formatNumber(analyticsData.stockLevels.total)}</p>
                  </div>
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-500 dark:bg-blue-600 rounded-lg flex items-center justify-center">
                    <Package className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </div>
                </div>
              </div>
              
              <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 sm:p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Value</p>
                    <p className="text-xl sm:text-2xl font-bold text-green-600 dark:text-green-400">{formatCurrency(analyticsData.valueAnalysis.totalValue)}</p>
                  </div>
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-500 dark:bg-green-600 rounded-lg flex items-center justify-center">
                    <DollarSign className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </div>
                </div>
              </div>
              
              <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 sm:p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Low Stock Items</p>
                    <p className="text-xl sm:text-2xl font-bold text-yellow-600 dark:text-yellow-400">{analyticsData.stockLevels.lowStock}</p>
                  </div>
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-yellow-500 dark:bg-yellow-600 rounded-lg flex items-center justify-center">
                    <AlertTriangle className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </div>
                </div>
              </div>
              
              <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 sm:p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Value Growth</p>
                    <p className="text-xl sm:text-2xl font-bold text-purple-600 dark:text-purple-400">+{analyticsData.valueAnalysis.valueGrowth}%</p>
                  </div>
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-500 dark:bg-purple-600 rounded-lg flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </div>
                </div>
              </div>
            </div>

            {/* Stock Level Analysis */}
            <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm p-4 sm:p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Stock Level Analysis</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
                <div className="text-center">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-10 h-10 sm:w-12 sm:h-12 text-green-600 dark:text-green-400" />
                  </div>
                  <h4 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">In Stock</h4>
                  <p className="text-xl sm:text-2xl font-bold text-green-600 dark:text-green-400">{analyticsData.stockLevels.inStock}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{(analyticsData.stockLevels.inStock / analyticsData.stockLevels.total * 100).toFixed(1)}%</p>
                </div>
                <div className="text-center">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 bg-yellow-100 dark:bg-yellow-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                    <AlertTriangle className="w-10 h-10 sm:w-12 sm:h-12 text-yellow-600 dark:text-yellow-400" />
                  </div>
                  <h4 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">Low Stock</h4>
                  <p className="text-xl sm:text-2xl font-bold text-yellow-600 dark:text-yellow-400">{analyticsData.stockLevels.lowStock}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{(analyticsData.stockLevels.lowStock / analyticsData.stockLevels.total * 100).toFixed(1)}%</p>
                </div>
                <div className="text-center">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                    <AlertTriangle className="w-10 h-10 sm:w-12 sm:h-12 text-red-600 dark:text-red-400" />
                  </div>
                  <h4 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">Out of Stock</h4>
                  <p className="text-xl sm:text-2xl font-bold text-red-600 dark:text-red-400">{analyticsData.stockLevels.outOfStock}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{(analyticsData.stockLevels.outOfStock / analyticsData.stockLevels.total * 100).toFixed(1)}%</p>
                </div>
              </div>
            </div>

            {/* Category Distribution */}
            <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm p-4 sm:p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Category Distribution</h3>
              <div className="space-y-3 sm:space-y-4">
                {analyticsData.categoryDistribution.map((category, index) => (
                  <div key={index} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 bg-blue-500 dark:bg-blue-400 rounded-full"></div>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{category.category}</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 sm:gap-4 ml-7 sm:ml-0">
                      <span className="text-sm text-gray-600 dark:text-gray-400">{category.count} items</span>
                      <span className="text-sm text-gray-600 dark:text-gray-400">{category.percentage}%</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(category.value)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Stock Levels Tab */}
        {activeTab === 'stock-levels' && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm p-4 sm:p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Stock Level Chart</h3>
              <div className="h-64 bg-gray-50 dark:bg-gray-900/50 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <BarChart3 className="w-16 h-16 text-gray-400 dark:text-gray-600 mx-auto mb-4" />
                  <p className="text-gray-600 dark:text-gray-400">Stock level chart would be displayed here</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Movement Trends Tab */}
        {activeTab === 'movement-trends' && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm p-4 sm:p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Movement Trends</h3>
              <div className="h-64 bg-gray-50 dark:bg-gray-900/50 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <LineChart className="w-16 h-16 text-gray-400 dark:text-gray-600 mx-auto mb-4" />
                  <p className="text-gray-600 dark:text-gray-400">Movement trends chart would be displayed here</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Value Analysis Tab */}
        {activeTab === 'value-analysis' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
              <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 sm:p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Value Analysis</h3>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Total Value</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(analyticsData.valueAnalysis.totalValue)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Average Value</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(analyticsData.valueAnalysis.averageValue)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Top Value Items</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{analyticsData.valueAnalysis.topValueItems}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Value Growth</span>
                    <span className="text-sm font-medium text-green-600 dark:text-green-400">+{analyticsData.valueAnalysis.valueGrowth}%</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 sm:p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Value Distribution</h3>
                <div className="h-48 bg-gray-50 dark:bg-gray-900/50 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <PieChart className="w-12 h-12 text-gray-400 dark:text-gray-600 mx-auto mb-2" />
                    <p className="text-gray-600 dark:text-gray-400 text-sm">Value distribution chart</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Location Tab */}
        {activeTab === 'location' && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm p-4 sm:p-6 overflow-x-auto">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Location Analysis</h3>
              <div className="overflow-x-auto -mx-4 sm:mx-0">
                <div className="inline-block min-w-full align-middle px-4 sm:px-0">
                  <div className="overflow-hidden">
                    <table className="w-full min-w-[640px] divide-y divide-gray-200 dark:divide-gray-700">
                  <thead className="bg-gray-50 dark:bg-gray-900/50">
                    <tr>
                      <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Location</th>
                      <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Items</th>
                      <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Value</th>
                      <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Utilization</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                    {analyticsData.locationAnalysis.map((location, index) => (
                      <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                        <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">{location.location}</td>
                        <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{location.items}</td>
                        <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{formatCurrency(location.value)}</td>
                        <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{location.utilization}%</td>
                      </tr>
                    ))}
                  </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Suppliers Tab */}
        {activeTab === 'suppliers' && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm p-4 sm:p-6 overflow-x-auto">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Supplier Performance</h3>
              <div className="overflow-x-auto -mx-4 sm:mx-0">
                <div className="inline-block min-w-full align-middle px-4 sm:px-0">
                  <div className="overflow-hidden">
                    <table className="w-full min-w-[640px] divide-y divide-gray-200 dark:divide-gray-700">
                  <thead className="bg-gray-50 dark:bg-gray-900/50">
                    <tr>
                      <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Supplier</th>
                      <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Items</th>
                      <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Value</th>
                      <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Rating</th>
                      <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Last Delivery</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                    {analyticsData.supplierPerformance.map((supplier, index) => (
                      <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                        <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">{supplier.supplier}</td>
                        <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{supplier.items}</td>
                        <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{formatCurrency(supplier.value)}</td>
                        <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 text-yellow-400 dark:text-yellow-500 fill-current" />
                            <span>{supplier.rating}</span>
                          </div>
                        </td>
                        <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{supplier.lastDelivery}</td>
                      </tr>
                    ))}
                  </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
