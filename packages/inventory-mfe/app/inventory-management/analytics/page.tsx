'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  BarChart3, 
  TrendingUp, 
  TrendingDown, 
  Download, 
  RefreshCw, 
  ArrowLeft,
  Filter,
  Calendar,
  PieChart,
  Activity,
  DollarSign,
  Package,
  MapPin,
  Clock
} from 'lucide-react'

export default function InventoryAnalytics() {
  const [activeTab, setActiveTab] = useState('overview')
  const [dateRange, setDateRange] = useState('30days')

  // Mock analytics data
  const analyticsData = {
    overview: {
      totalItems: 1350,
      totalValue: '₹45.2L',
      avgPrice: '₹33.5K',
      categories: 8,
      suppliers: 12,
      warehouses: 3
    },
    stockLevels: {
      inStock: { count: 1250, percentage: 92.6, color: 'bg-green-500' },
      lowStock: { count: 45, percentage: 3.3, color: 'bg-yellow-500' },
      outOfStock: { count: 55, percentage: 4.1, color: 'bg-red-500' }
    },
    categoryDistribution: [
      { name: 'Electronics', count: 650, percentage: 48, color: 'bg-blue-500' },
      { name: 'Furniture', count: 400, percentage: 30, color: 'bg-green-500' },
      { name: 'Stationery', count: 200, percentage: 15, color: 'bg-yellow-500' },
      { name: 'Office Supplies', count: 100, percentage: 7, color: 'bg-purple-500' }
    ],
    topProducts: [
      { name: 'Dell Laptop', sku: 'LAP001', stock: 45, value: '₹29.25L', trend: 'up' },
      { name: 'Office Chair', sku: 'CHR001', stock: 120, value: '₹9.6L', trend: 'up' },
      { name: 'Samsung Monitor', sku: 'MON001', stock: 80, value: '₹20L', trend: 'down' },
      { name: 'HP Printer', sku: 'PRN001', stock: 25, value: '₹3.75L', trend: 'up' }
    ],
    movementTrends: [
      { month: 'Jan', in: 120, out: 80, net: 40 },
      { month: 'Feb', in: 150, out: 90, net: 60 },
      { month: 'Mar', in: 180, out: 120, net: 60 },
      { month: 'Apr', in: 200, out: 150, net: 50 },
      { month: 'May', in: 220, out: 180, net: 40 },
      { month: 'Jun', in: 250, out: 200, net: 50 }
    ]
  }

  const getTrendIcon = (trend: string) => {
    return trend === 'up' ? (
      <TrendingUp className="w-4 h-4 text-green-600" />
    ) : (
      <TrendingDown className="w-4 h-4 text-red-600" />
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-blue-50 to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <h1 className="text-2xl font-bold">Inventory Analytics</h1>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Analytics Content */}
        <Card>
          <CardHeader>
            <CardTitle>Inventory Analytics Dashboard</CardTitle>
            <CardDescription>View inventory performance metrics</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 dark:text-gray-400">Analytics content coming soon...</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}