'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  BarChart3, 
  PieChart, 
  TrendingUp, 
  TrendingDown,
  ArrowLeft,
  Download,
  RefreshCw,
  Filter,
  Calendar,
  DollarSign,
  Package,
  MapPin,
  Activity
} from 'lucide-react'

export default function InventoryCharts() {
  const [activeChart, setActiveChart] = useState('stock-levels')
  const [timeRange, setTimeRange] = useState('30days')

  // Mock chart data
  const chartData = {
    stockLevels: {
      title: 'Stock Level Distribution',
      data: [
        { name: 'In Stock', value: 1250, percentage: 92.6, color: 'bg-green-500' },
        { name: 'Low Stock', value: 45, percentage: 3.3, color: 'bg-yellow-500' },
        { name: 'Out of Stock', value: 55, percentage: 4.1, color: 'bg-red-500' }
      ]
    },
    categoryDistribution: {
      title: 'Category Distribution',
      data: [
        { name: 'Electronics', value: 650, percentage: 48, color: 'bg-blue-500' },
        { name: 'Furniture', value: 400, percentage: 30, color: 'bg-green-500' },
        { name: 'Stationery', value: 200, percentage: 15, color: 'bg-yellow-500' },
        { name: 'Office Supplies', value: 100, percentage: 7, color: 'bg-purple-500' }
      ]
    },
    movementTrends: {
      title: 'Inventory Movement Trends',
      data: [
        { month: 'Jan', in: 120, out: 80, net: 40 },
        { month: 'Feb', in: 150, out: 90, net: 60 },
        { month: 'Mar', in: 180, out: 120, net: 60 },
        { month: 'Apr', in: 200, out: 150, net: 50 },
        { month: 'May', in: 220, out: 180, net: 40 },
        { month: 'Jun', in: 250, out: 200, net: 50 }
      ]
    },
    valueAnalysis: {
      title: 'Value Analysis',
      data: [
        { category: 'Electronics', value: 28500000, percentage: 63 },
        { category: 'Furniture', value: 12800000, percentage: 28 },
        { category: 'Stationery', value: 2100000, percentage: 5 },
        { category: 'Office Supplies', value: 1800000, percentage: 4 }
      ]
    },
    locationAnalysis: {
      title: 'Location Analysis',
      data: [
        { location: 'Warehouse A', items: 650, value: 22500000, percentage: 50 },
        { location: 'Warehouse B', items: 450, value: 15800000, percentage: 35 },
        { location: 'Main Office', items: 250, value: 6900000, percentage: 15 }
      ]
    }
  }

  const chartTypes = [
    { id: 'stock-levels', label: 'Stock Levels', icon: BarChart3, color: 'text-green-600' },
    { id: 'category-distribution', label: 'Categories', icon: PieChart, color: 'text-blue-600' },
    { id: 'movement-trends', label: 'Movement', icon: Activity, color: 'text-purple-600' },
    { id: 'value-analysis', label: 'Value', icon: DollarSign, color: 'text-orange-600' },
    { id: 'location-analysis', label: 'Location', icon: MapPin, color: 'text-cyan-600' }
  ]

  const renderStockLevelsChart = () => {
    const data = chartData.stockLevels
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {data.data.map((item, index) => (
            <div key={index} className="text-center p-4 bg-gray-50 rounded-lg">
              <div className={`w-4 h-4 ${item.color} rounded-full mx-auto mb-2`}></div>
              <div className="text-2xl font-bold text-gray-900">{item.value}</div>
              <div className="text-sm text-gray-600">{item.name}</div>
              <div className="text-xs text-gray-500">{item.percentage}%</div>
            </div>
          ))}
        </div>
        
        <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
          <div className="text-center">
            <BarChart3 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">Stock level chart visualization</p>
            <p className="text-sm text-gray-400 mt-2">Interactive chart will be displayed here</p>
          </div>
        </div>
      </div>
    )
  }

  const renderCategoryDistributionChart = () => {
    const data = chartData.categoryDistribution
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {data.data.map((item, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className={`w-4 h-4 ${item.color} rounded-full`}></div>
                <span className="font-medium text-gray-900">{item.name}</span>
              </div>
              <div className="text-right">
                <div className="font-bold text-gray-900">{item.value} items</div>
                <div className="text-sm text-gray-600">{item.percentage}%</div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
          <div className="text-center">
            <PieChart className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">Category distribution pie chart</p>
            <p className="text-sm text-gray-400 mt-2">Interactive pie chart will be displayed here</p>
          </div>
        </div>
      </div>
    )
  }

  const renderMovementTrendsChart = () => {
    const data = chartData.movementTrends
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <TrendingUp className="w-8 h-8 text-green-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-green-600">1,200</div>
            <div className="text-sm text-gray-600">Items In (6 months)</div>
          </div>
          <div className="text-center p-4 bg-red-50 rounded-lg">
            <TrendingDown className="w-8 h-8 text-red-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-red-600">820</div>
            <div className="text-sm text-gray-600">Items Out (6 months)</div>
          </div>
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <Activity className="w-8 h-8 text-blue-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-blue-600">380</div>
            <div className="text-sm text-gray-600">Net Growth</div>
          </div>
        </div>
        
        <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
          <div className="text-center">
            <Activity className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">Movement trends line chart</p>
            <p className="text-sm text-gray-400 mt-2">Interactive line chart will be displayed here</p>
          </div>
        </div>
      </div>
    )
  }

  const renderValueAnalysisChart = () => {
    const data = chartData.valueAnalysis
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {data.data.map((item, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className={`w-4 h-4 ${item.color} rounded-full`}></div>
                <span className="font-medium text-gray-900">{item.category}</span>
              </div>
              <div className="text-right">
                <div className="font-bold text-gray-900">₹{(item.value / 100000).toFixed(1)}L</div>
                <div className="text-sm text-gray-600">{item.percentage}%</div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
          <div className="text-center">
            <DollarSign className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">Value analysis bar chart</p>
            <p className="text-sm text-gray-400 mt-2">Interactive bar chart will be displayed here</p>
          </div>
        </div>
      </div>
    )
  }

  const renderLocationAnalysisChart = () => {
    const data = chartData.locationAnalysis
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {data.data.map((item, index) => (
            <div key={index} className="text-center p-4 bg-gray-50 rounded-lg">
              <MapPin className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <div className="font-medium text-gray-900">{item.location}</div>
              <div className="text-2xl font-bold text-gray-900">{item.items}</div>
              <div className="text-sm text-gray-600">items</div>
              <div className="text-xs text-gray-500">₹{(item.value / 100000).toFixed(1)}L value</div>
            </div>
          ))}
        </div>
        
        <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
          <div className="text-center">
            <MapPin className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">Location analysis chart</p>
            <p className="text-sm text-gray-400 mt-2">Interactive location chart will be displayed here</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-fuchsia-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Analytics
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-violet-600 rounded-lg flex items-center justify-center shadow-lg">
                  <BarChart3 className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-violet-600">INVENTORY CHARTS</span>
                  <div className="w-2 h-2 bg-violet-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent"
              >
                <option value="7days">Last 7 Days</option>
                <option value="30days">Last 30 Days</option>
                <option value="90days">Last 90 Days</option>
                <option value="1year">Last Year</option>
              </select>
              <Button variant="outline" size="sm">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </Button>
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
              <Button variant="outline" size="sm">
                <RefreshCw className="w-4 h-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        {/* Chart Type Selection */}
        <div className="flex flex-wrap gap-2 mb-8">
          {chartTypes.map((chart) => (
            <Button
              key={chart.id}
              variant={activeChart === chart.id ? "default" : "outline"}
              className={`flex items-center gap-2 ${
                activeChart === chart.id 
                  ? 'bg-violet-600 hover:bg-violet-700' 
                  : 'hover:bg-gray-50'
              }`}
              onClick={() => setActiveChart(chart.id)}
            >
              <chart.icon className="w-4 h-4" />
              {chart.label}
            </Button>
          ))}
        </div>

        {/* Chart Content */}
        <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {React.createElement(chartTypes.find(c => c.id === activeChart)?.icon || BarChart3, { className: "w-5 h-5" })}
              {chartTypes.find(c => c.id === activeChart)?.label} Chart
            </CardTitle>
            <CardDescription>
              Interactive visualization of {chartTypes.find(c => c.id === activeChart)?.label.toLowerCase()} data
            </CardDescription>
          </CardHeader>
          <CardContent>
            {activeChart === 'stock-levels' && renderStockLevelsChart()}
            {activeChart === 'category-distribution' && renderCategoryDistributionChart()}
            {activeChart === 'movement-trends' && renderMovementTrendsChart()}
            {activeChart === 'value-analysis' && renderValueAnalysisChart()}
            {activeChart === 'location-analysis' && renderLocationAnalysisChart()}
          </CardContent>
        </Card>

        {/* Chart Controls */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="text-base">Chart Settings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Chart Type
                  </label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent">
                    <option value="bar">Bar Chart</option>
                    <option value="line">Line Chart</option>
                    <option value="pie">Pie Chart</option>
                    <option value="area">Area Chart</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Color Scheme
                  </label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent">
                    <option value="default">Default</option>
                    <option value="vibrant">Vibrant</option>
                    <option value="pastel">Pastel</option>
                    <option value="monochrome">Monochrome</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="text-base">Export Options</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <Button variant="outline" className="w-full">
                  <Download className="w-4 h-4 mr-2" />
                  Download PNG
                </Button>
                <Button variant="outline" className="w-full">
                  <Download className="w-4 h-4 mr-2" />
                  Download PDF
                </Button>
                <Button variant="outline" className="w-full">
                  <Download className="w-4 h-4 mr-2" />
                  Download SVG
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="text-base">Chart Info</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex justify-between">
                  <span>Data Points:</span>
                  <span className="font-medium">1,350</span>
                </div>
                <div className="flex justify-between">
                  <span>Last Updated:</span>
                  <span className="font-medium">2 min ago</span>
                </div>
                <div className="flex justify-between">
                  <span>Refresh Rate:</span>
                  <span className="font-medium">Real-time</span>
                </div>
                <div className="flex justify-between">
                  <span>Chart Type:</span>
                  <span className="font-medium">Interactive</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
