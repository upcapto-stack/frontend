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
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg">
                  <span className="text-white text-xl">📈</span>
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">Inventory Analytics</h1>
                  <p className="text-sm text-gray-600">Comprehensive inventory insights and trends</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="last-7-days">Last 7 Days</option>
                <option value="last-30-days">Last 30 Days</option>
                <option value="last-90-days">Last 90 Days</option>
                <option value="last-year">Last Year</option>
              </select>
              <button
                onClick={handleRefresh}
                disabled={isRefreshing}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
                {isRefreshing ? 'Refreshing...' : 'Refresh'}
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                <Download className="w-4 h-4" />
                Export
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Analytics Tabs */}
        <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl shadow-lg mb-6">
          <div className="px-6 py-4 border-b border-gray-200/20">
            <div className="flex space-x-1">
              <button
                onClick={() => setActiveTab('overview')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === 'overview' 
                    ? 'bg-blue-600 text-white' 
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                Overview
              </button>
              <button
                onClick={() => setActiveTab('stock-levels')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === 'stock-levels' 
                    ? 'bg-blue-600 text-white' 
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                Stock Levels
              </button>
              <button
                onClick={() => setActiveTab('movement-trends')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === 'movement-trends' 
                    ? 'bg-blue-600 text-white' 
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                Movement Trends
              </button>
              <button
                onClick={() => setActiveTab('value-analysis')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === 'value-analysis' 
                    ? 'bg-blue-600 text-white' 
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                Value Analysis
              </button>
              <button
                onClick={() => setActiveTab('location')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === 'location' 
                    ? 'bg-blue-600 text-white' 
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                Location
              </button>
              <button
                onClick={() => setActiveTab('suppliers')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === 'suppliers' 
                    ? 'bg-blue-600 text-white' 
                    : 'text-gray-600 hover:bg-gray-100'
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
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-6 shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Total Items</p>
                    <p className="text-2xl font-bold text-gray-900">{formatNumber(analyticsData.stockLevels.total)}</p>
                  </div>
                  <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
                    <Package className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>
              
              <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-6 shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Total Value</p>
                    <p className="text-2xl font-bold text-green-600">{formatCurrency(analyticsData.valueAnalysis.totalValue)}</p>
                  </div>
                  <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
                    <DollarSign className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>
              
              <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-6 shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Low Stock Items</p>
                    <p className="text-2xl font-bold text-yellow-600">{analyticsData.stockLevels.lowStock}</p>
                  </div>
                  <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center">
                    <AlertTriangle className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>
              
              <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-6 shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Value Growth</p>
                    <p className="text-2xl font-bold text-purple-600">+{analyticsData.valueAnalysis.valueGrowth}%</p>
                  </div>
                  <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>
            </div>

            {/* Stock Level Analysis */}
            <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Stock Level Analysis</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-12 h-12 text-green-600" />
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900">In Stock</h4>
                  <p className="text-2xl font-bold text-green-600">{analyticsData.stockLevels.inStock}</p>
                  <p className="text-sm text-gray-600">{(analyticsData.stockLevels.inStock / analyticsData.stockLevels.total * 100).toFixed(1)}%</p>
                </div>
                <div className="text-center">
                  <div className="w-24 h-24 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <AlertTriangle className="w-12 h-12 text-yellow-600" />
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900">Low Stock</h4>
                  <p className="text-2xl font-bold text-yellow-600">{analyticsData.stockLevels.lowStock}</p>
                  <p className="text-sm text-gray-600">{(analyticsData.stockLevels.lowStock / analyticsData.stockLevels.total * 100).toFixed(1)}%</p>
                </div>
                <div className="text-center">
                  <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <AlertTriangle className="w-12 h-12 text-red-600" />
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900">Out of Stock</h4>
                  <p className="text-2xl font-bold text-red-600">{analyticsData.stockLevels.outOfStock}</p>
                  <p className="text-sm text-gray-600">{(analyticsData.stockLevels.outOfStock / analyticsData.stockLevels.total * 100).toFixed(1)}%</p>
                </div>
              </div>
            </div>

            {/* Category Distribution */}
            <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Category Distribution</h3>
              <div className="space-y-4">
                {analyticsData.categoryDistribution.map((category, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                      <span className="text-sm font-medium text-gray-900">{category.category}</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-sm text-gray-600">{category.count} items</span>
                      <span className="text-sm text-gray-600">{category.percentage}%</span>
                      <span className="text-sm font-medium text-gray-900">{formatCurrency(category.value)}</span>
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
            <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Stock Level Chart</h3>
              <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <BarChart3 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">Stock level chart would be displayed here</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Movement Trends Tab */}
        {activeTab === 'movement-trends' && (
          <div className="space-y-6">
            <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Movement Trends</h3>
              <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <LineChart className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">Movement trends chart would be displayed here</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Value Analysis Tab */}
        {activeTab === 'value-analysis' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Value Analysis</h3>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Total Value</span>
                    <span className="text-sm font-medium text-gray-900">{formatCurrency(analyticsData.valueAnalysis.totalValue)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Average Value</span>
                    <span className="text-sm font-medium text-gray-900">{formatCurrency(analyticsData.valueAnalysis.averageValue)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Top Value Items</span>
                    <span className="text-sm font-medium text-gray-900">{analyticsData.valueAnalysis.topValueItems}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Value Growth</span>
                    <span className="text-sm font-medium text-green-600">+{analyticsData.valueAnalysis.valueGrowth}%</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Value Distribution</h3>
                <div className="h-48 bg-gray-50 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <PieChart className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-600 text-sm">Value distribution chart</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Location Tab */}
        {activeTab === 'location' && (
          <div className="space-y-6">
            <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Location Analysis</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50/50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Items</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Value</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Utilization</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200/20">
                    {analyticsData.locationAnalysis.map((location, index) => (
                      <tr key={index} className="hover:bg-gray-50/50 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{location.location}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{location.items}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{formatCurrency(location.value)}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{location.utilization}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Suppliers Tab */}
        {activeTab === 'suppliers' && (
          <div className="space-y-6">
            <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Supplier Performance</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50/50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Supplier</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Items</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Value</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rating</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Last Delivery</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200/20">
                    {analyticsData.supplierPerformance.map((supplier, index) => (
                      <tr key={index} className="hover:bg-gray-50/50 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{supplier.supplier}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{supplier.items}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{formatCurrency(supplier.value)}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 text-yellow-400 fill-current" />
                            <span>{supplier.rating}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{supplier.lastDelivery}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
