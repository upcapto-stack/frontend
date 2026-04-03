'use client'

import React, { useState } from 'react'
import AdminLayout from '@/components/layout/AdminLayout'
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
        { category: 'Electronics', value: 28500000, percentage: 63, color: 'bg-blue-500' },
        { category: 'Furniture', value: 12800000, percentage: 28, color: 'bg-green-500' },
        { category: 'Stationery', value: 2100000, percentage: 5, color: 'bg-yellow-500' },
        { category: 'Office Supplies', value: 1800000, percentage: 4, color: 'bg-purple-500' }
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

  const renderChart = () => {
    switch (activeChart) {
      case 'stock-levels':
        return renderStockLevelsChart()
      case 'category-distribution':
        return renderCategoryDistributionChart()
      case 'movement-trends':
        return renderMovementTrendsChart()
      case 'value-analysis':
        return renderValueAnalysisChart()
      case 'location-analysis':
        return renderLocationAnalysisChart()
      default:
        return renderStockLevelsChart()
    }
  }

  return (
    <AdminLayout>
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Inventory Charts</h1>
            <p className="text-gray-600 mt-2">Visualize inventory data and trends</p>
          </div>
          <div className="flex items-center gap-4">
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="px-4 py-2 border rounded-lg"
            >
              <option value="7days">Last 7 Days</option>
              <option value="30days">Last 30 Days</option>
              <option value="90days">Last 90 Days</option>
              <option value="1year">Last Year</option>
            </select>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-5 gap-2">
          {chartTypes.map((type) => (
            <button
              key={type.id}
              onClick={() => setActiveChart(type.id)}
              className={`p-4 rounded-lg border-2 transition-all ${
                activeChart === type.id
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <type.icon className={`w-6 h-6 mx-auto mb-2 ${type.color}`} />
              <div className="text-sm font-medium">{type.label}</div>
            </button>
          ))}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>{chartTypes.find(t => t.id === activeChart)?.label} Chart</CardTitle>
          </CardHeader>
          <CardContent>
            {renderChart()}
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}