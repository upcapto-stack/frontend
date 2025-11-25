'use client'

import React, { useState, useEffect, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  TrendingUp, 
  TrendingDown,
  DollarSign,
  ShoppingCart,
  Users,
  Target,
  BarChart3,
  PieChart as PieChartIcon,
  LineChart,
  Calendar,
  Clock,
  CheckCircle,
  Plus,
  Download,
  Package,
  FileText,
  Search,
  Filter,
  ChevronDown,
  CreditCard,
  Receipt,
  Eye,
  Edit,
  LayoutDashboard,
  ArrowLeft
} from 'lucide-react'
import {
  LineChart as ReLineChart,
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

interface SalesData {
  todaySales: number
  monthSales: number
  totalOrders: number
  avgOrderValue: number
  todayGrowth: number
  monthGrowth: number
  ordersGrowth: number
  avgOrderGrowth: number
}

interface TopProduct {
  id: string
  name: string
  revenue: number
  sales: number
}

interface RecentActivity {
  id: string
  type: 'order' | 'payment' | 'customer' | 'delivery'
  description: string
  amount?: number
  time: string
}

// Helper function to get shell URL with proper fallback
const getShellUrl = (): string => {
  if (typeof window === 'undefined') {
    // Production: require environment variable
    if (process.env.NODE_ENV === 'production') {
      if (!process.env.NEXT_PUBLIC_SHELL_URL) {
        console.error('❌ NEXT_PUBLIC_SHELL_URL is not set. This is required for production.')
      }
      return process.env.NEXT_PUBLIC_SHELL_URL || ''
    }
    // Development fallback
    return process.env.NEXT_PUBLIC_SHELL_URL || 'http://localhost:3000'
  }

  // Check if env variable is set and valid (not a literal string like $(NEXT_PUBLIC_SHELL_URL))
  const envShellUrl = process.env.NEXT_PUBLIC_SHELL_URL
  if (envShellUrl && !envShellUrl.includes('$(') && !envShellUrl.includes('${')) {
    return envShellUrl
  }

  // Try to get shell URL from document.referrer if available
  if (document.referrer) {
    try {
      const referrerUrl = new URL(document.referrer)
      if (referrerUrl.hostname.includes('shell') || referrerUrl.pathname.includes('tenant-admin')) {
        return referrerUrl.origin
      }
    } catch {
      // Invalid referrer, continue
    }
  }

  // For Azure deployments, try to construct shell URL from current hostname
  const currentHost = window.location.hostname
  if (currentHost.includes('azurewebsites.net')) {
    const hostParts = currentHost.split('.')
    if (hostParts.length > 0) {
      const appServiceName = hostParts[0]
      const shellAppServiceName = appServiceName
        .replace(/sales-mfe|sales|crm-mfe|crm|financial-mfe|financial|hrms-mfe|hrms|inventory-mfe|inventory|admin-mfe|admin/, 'shell')
        .replace(/-mfe-appservice/, '-appservice')
        .replace(/-appservice-appservice/, '-appservice')
      
      if (shellAppServiceName !== appServiceName) {
        const region = hostParts.length > 1 ? hostParts[1] : 'centralindia-01'
        return `https://${shellAppServiceName}.${region}.azurewebsites.net`
      }
    }
  }

  if (currentHost.includes('localhost') || currentHost.includes('127.0.0.1')) {
    return window.location.origin.replace(/:\d+$/, ':3000')
  }

  return window.location.origin
}

export default function SalesDashboard() {
  const router = useRouter()
  const [selectedDate, setSelectedDate] = useState('Today')
  
  const [salesData] = useState<SalesData>({
    todaySales: 45230,
    monthSales: 1245000,
    totalOrders: 342,
    avgOrderValue: 1324,
    todayGrowth: 12,
    monthGrowth: 8,
    ordersGrowth: 15,
    avgOrderGrowth: 5
  })

  const [topProducts] = useState<TopProduct[]>([
    { id: '1', name: 'Ray-Ban RB3025', revenue: 45230, sales: 15 },
    { id: '2', name: 'Oakley OO9208', revenue: 38420, sales: 12 },
    { id: '3', name: 'Titan TT1234', revenue: 32150, sales: 10 },
    { id: '4', name: 'Fastrack FT5678', revenue: 28900, sales: 8 },
    { id: '5', name: 'Police PL9012', revenue: 25100, sales: 7 }
  ])

  const [recentActivities] = useState<RecentActivity[]>([
    { id: '1', type: 'order', description: 'Order #1234 created', time: '2 mins ago' },
    { id: '2', type: 'payment', description: 'Payment received ₹5,000', amount: 5000, time: '15 mins ago' },
    { id: '3', type: 'customer', description: 'New customer added', time: '1 hour ago' },
    { id: '4', type: 'delivery', description: 'Order #1235 delivered', time: '2 hours ago' },
    { id: '5', type: 'order', description: 'Order #1236 created', time: '3 hours ago' }
  ])

  const paymentMethods = [
    { name: 'Cash', percentage: 45, color: 'bg-blue-500' },
    { name: 'UPI', percentage: 35, color: 'bg-green-500' },
    { name: 'Card', percentage: 20, color: 'bg-purple-500' }
  ]

  // Generate daily sales data for chart (last 14 days with realistic mock data)
  const dailySalesData = useMemo(() => {
    const data: { day: string; sales: number; date: string }[] = []
    const today = new Date()
    const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
    
    // Generate last 14 days of sales data
    for (let i = 13; i >= 0; i--) {
      const date = new Date(today)
      date.setDate(date.getDate() - i)
      const dayOfWeek = date.getDay()
      const dayName = daysOfWeek[dayOfWeek]
      
      // Base sales with variation
      let baseSales = 40000 + Math.random() * 20000
      
      // Weekend factors (lower sales on weekends)
      if (dayOfWeek === 0 || dayOfWeek === 6) {
        baseSales = baseSales * 0.75
      }
      
      // Add some trend (slightly increasing over time)
      const trendFactor = 1 + (13 - i) * 0.02
      baseSales = baseSales * trendFactor
      
      // Add daily variation
      const variation = 0.8 + Math.random() * 0.4
      const sales = Math.round(baseSales * variation)
      
      data.push({
        day: dayName,
        sales: sales,
        date: date.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })
      })
    }
    
    return data
  }, [])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatCurrencyShort = (amount: number) => {
    if (amount >= 100000) {
      return `₹${(amount / 100000).toFixed(1)}L`
    } else if (amount >= 1000) {
      return `₹${(amount / 1000).toFixed(1)}K`
    }
    return `₹${amount}`
  }

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'order': return <ShoppingCart className="h-4 w-4 text-blue-600 dark:text-blue-400" />
      case 'payment': return <CreditCard className="h-4 w-4 text-green-600 dark:text-green-400" />
      case 'customer': return <Users className="h-4 w-4 text-purple-600 dark:text-purple-400" />
      case 'delivery': return <Package className="h-4 w-4 text-orange-600 dark:text-orange-400" />
      default: return <Clock className="h-4 w-4 text-gray-600 dark:text-gray-400" />
    }
  }

  const stats = [
    {
      title: "Today's Sales",
      value: formatCurrency(salesData.todaySales),
      change: `+${salesData.todayGrowth}%`,
      trend: 'up' as const,
      icon: DollarSign,
      color: 'text-blue-600 dark:text-blue-400',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      title: "Month's Sales",
      value: formatCurrency(salesData.monthSales),
      change: `+${salesData.monthGrowth}%`,
      trend: 'up' as const,
      icon: BarChart3,
      color: 'text-green-600 dark:text-green-400',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      title: 'Total Orders',
      value: salesData.totalOrders.toLocaleString(),
      change: `+${salesData.ordersGrowth}`,
      trend: 'up' as const,
      icon: ShoppingCart,
      color: 'text-purple-600 dark:text-purple-400',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      title: 'Avg Order Value',
      value: formatCurrency(salesData.avgOrderValue),
      change: `+${salesData.avgOrderGrowth}%`,
      trend: 'up' as const,
      icon: Target,
      color: 'text-orange-600 dark:text-orange-400',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  return (
    <AdminLayout>
      <div className="min-h-full bg-gradient-to-br from-blue-50 via-purple-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-purple-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          
          {/* Page Title Section */}
          <div className="mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center space-x-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  // Check sessionStorage for stored referrer
                  const storedReferrer = sessionStorage.getItem('sales_referrer')
                  if (storedReferrer) {
                    sessionStorage.removeItem('sales_referrer')
                    window.location.href = storedReferrer
                    return
                  }
                  
                  // Check document.referrer
                  if (document.referrer) {
                    try {
                      const referrerUrl = new URL(document.referrer)
                      if (referrerUrl.hostname.includes('shell') || referrerUrl.pathname.includes('tenant-admin')) {
                        window.location.href = document.referrer
                        return
                      }
                    } catch {
                      // Invalid referrer, continue
                    }
                  }
                  
                  // Fallback to tenant-admin dashboard
                  try {
                    const SHELL_URL = getShellUrl()
                    if (SHELL_URL && !SHELL_URL.includes('$(') && !SHELL_URL.includes('${')) {
                      const shellUrlObj = new URL(SHELL_URL)
                      window.location.href = `${shellUrlObj.origin}/tenant-admin`
                      return
                    }
                  } catch (error) {
                    console.error('Error constructing shell URL:', error)
                  }

                  // Last resort
                  try {
                    window.location.href = '/tenant-admin'
                  } catch (error) {
                    console.error('Error navigating back to dashboard:', error)
                  }
                }}
                className="mr-2"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">Sales Dashboard</h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">Complete sales overview and analytics</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                onClick={() => window.location.href = dashboardUrl}
                variant="default"
                size="sm"
                className="bg-blue-600 hover:bg-blue-700 text-white border-0"
              >
                <LayoutDashboard className="h-4 w-4 mr-2" />
                Admin Dashboard
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="border-gray-300 dark:border-gray-600"
              >
                <Calendar className="h-4 w-4 mr-2" />
                {selectedDate}
                <ChevronDown className="h-4 w-4 ml-2" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="border-gray-300 dark:border-gray-600"
              >
                <Filter className="h-4 w-4 mr-2" />
                Filter
                <ChevronDown className="h-4 w-4 ml-2" />
              </Button>
            </div>
          </div>

          {/* Stats Cards Row (Height: 140px) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {stats.map((stat, index) => (
              <Card key={index} className={`${stat.bgColor} border-0 shadow-lg hover:shadow-xl transition-all duration-300 h-[140px] flex flex-col justify-between`}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-gray-600 dark:text-gray-400">{stat.title}</p>
                    <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                      <stat.icon className={`h-5 w-5 ${stat.color}`} />
                    </div>
                  </div>
                  <p className={`text-2xl font-bold ${stat.color} mb-2`}>{stat.value}</p>
                  <div className="flex items-center">
                    {stat.trend === 'up' ? (
                      <TrendingUp className="h-4 w-4 text-green-600 dark:text-green-400 mr-1" />
                    ) : (
                      <TrendingDown className="h-4 w-4 text-red-600 dark:text-red-400 mr-1" />
                    )}
                    <span className={`text-sm ${stat.trend === 'up' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                      {stat.change}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Main Content Area (2 Column Layout) */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-6">
            {/* Sales Chart (60% width) */}
            <Card className="lg:col-span-3 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                <CardTitle className="text-gray-900 dark:text-white flex items-center space-x-2">
                  <LineChart className="h-5 w-5 text-blue-600" />
                  <span>Daily Sales Trend Chart</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={dailySalesData}>
                      <defs>
                        <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4}/>
                          <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis 
                        dataKey="date" 
                        stroke="#6b7280"
                        tick={{ fontSize: 11 }}
                        angle={-45}
                        textAnchor="end"
                        height={60}
                      />
                      <YAxis 
                        stroke="#6b7280"
                        tick={{ fontSize: 11 }}
                        tickFormatter={(value) => formatCurrencyShort(value)}
                      />
                      <Tooltip 
                        formatter={(value: number) => formatCurrency(value)}
                        contentStyle={{ 
                          backgroundColor: '#fff', 
                          border: '1px solid #e5e7eb', 
                          borderRadius: '8px',
                          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                        }}
                        labelStyle={{ color: '#374151', fontWeight: 'bold' }}
                      />
                      <Legend />
                      <Area
                        type="monotone"
                        dataKey="sales"
                        fill="url(#colorSales)"
                        fillOpacity={0.3}
                        stroke="none"
                        name="Daily Sales"
                      />
                      <Line
                        type="monotone"
                        dataKey="sales"
                        stroke="#3b82f6"
                        strokeWidth={3}
                        dot={{ r: 4, fill: '#3b82f6' }}
                        activeDot={{ r: 6 }}
                      />
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Top Products (40% width) */}
            <Card className="lg:col-span-2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
              <CardHeader className="bg-gradient-to-r from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20">
                <CardTitle className="text-gray-900 dark:text-white flex items-center space-x-2">
                  <Package className="h-5 w-5 text-green-600" />
                  <span>Top Products</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  {topProducts.map((product, index) => (
                    <div key={product.id} className="flex items-center justify-between p-3 bg-gray-50/50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100/50 dark:hover:bg-gray-600/50 transition-colors">
                      <div className="flex items-center space-x-3 min-w-0 flex-1">
                        <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-semibold text-sm flex-shrink-0">
                          {index + 1}
                        </div>
                        <div className="min-w-0 flex-1">
                          <h3 className="font-semibold text-sm text-gray-900 dark:text-white truncate">{product.name}</h3>
                          <p className="text-xs text-gray-500 dark:text-gray-400">{product.sales} sales</p>
                        </div>
                      </div>
                      <div className="text-right ml-2 flex-shrink-0">
                        <p className="font-medium text-sm text-gray-900 dark:text-white">{formatCurrency(product.revenue)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Second Row (2 Column Layout) */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-6">
            {/* Payment Methods (40% width) */}
            <Card className="lg:col-span-2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
              <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
                <CardTitle className="text-gray-900 dark:text-white flex items-center space-x-2">
                  <PieChartIcon className="h-5 w-5 text-purple-600" />
                  <span>Payment Methods</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="h-48 flex items-center justify-center">
                  {/* Simple Pie Chart Representation */}
                  <div className="relative w-40 h-40">
                    <svg viewBox="0 0 100 100" className="transform -rotate-90">
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        fill="none"
                        stroke="#e5e7eb"
                        strokeWidth="20"
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        fill="none"
                        stroke="#3b82f6"
                        strokeWidth="20"
                        strokeDasharray={`${paymentMethods[0].percentage * 2.513} 251.3`}
                        strokeDashoffset="0"
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        fill="none"
                        stroke="#10b981"
                        strokeWidth="20"
                        strokeDasharray={`${paymentMethods[1].percentage * 2.513} 251.3`}
                        strokeDashoffset={`-${paymentMethods[0].percentage * 2.513}`}
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        fill="none"
                        stroke="#a855f7"
                        strokeWidth="20"
                        strokeDasharray={`${paymentMethods[2].percentage * 2.513} 251.3`}
                        strokeDashoffset={`-${(paymentMethods[0].percentage + paymentMethods[1].percentage) * 2.513}`}
                      />
                    </svg>
                  </div>
                </div>
                <div className="space-y-3 mt-4">
                  {paymentMethods.map((method, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className={`w-4 h-4 rounded-full ${method.color}`}></div>
                        <span className="text-sm text-gray-700 dark:text-gray-300">{method.name}</span>
                      </div>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{method.percentage}%</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity (60% width) */}
            <Card className="lg:col-span-3 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
              <CardHeader className="bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20">
                <CardTitle className="text-gray-900 dark:text-white flex items-center space-x-2">
                  <Clock className="h-5 w-5 text-orange-600" />
                  <span>Recent Activity</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  {recentActivities.map((activity) => (
                    <div key={activity.id} className="flex items-start space-x-3 p-3 hover:bg-gray-50/50 dark:hover:bg-gray-700/50 rounded-lg transition-colors">
                      <div className="mt-0.5 flex-shrink-0">
                        {getActivityIcon(activity.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-gray-900 dark:text-white break-words">{activity.description}</p>
                        {activity.amount && (
                          <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mt-1">{formatCurrency(activity.amount)}</p>
                        )}
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions Bar (Height: 60px) */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardContent className="p-4">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <Button
                  onClick={() => router.push('/sales/orders/create')}
                  variant="outline"
                  className="h-14 sm:h-16 flex flex-col items-center justify-center space-y-1 border-blue-300 dark:border-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-400 dark:hover:border-blue-500 transition-all"
                >
                  <Plus className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  <span className="text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300">New Order</span>
                </Button>
                <Button
                  onClick={() => router.push('/customers')}
                  variant="outline"
                  className="h-14 sm:h-16 flex flex-col items-center justify-center space-y-1 border-green-300 dark:border-green-600 hover:bg-green-50 dark:hover:bg-green-900/20 hover:border-green-400 dark:hover:border-green-500 transition-all"
                >
                  <Search className="h-5 w-5 text-green-600 dark:text-green-400" />
                  <span className="text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300">Search Customer</span>
                </Button>
                <Button
                  onClick={() => router.push('/sales/reports')}
                  variant="outline"
                  className="h-14 sm:h-16 flex flex-col items-center justify-center space-y-1 border-purple-300 dark:border-purple-600 hover:bg-purple-50 dark:hover:bg-purple-900/20 hover:border-purple-400 dark:hover:border-purple-500 transition-all"
                >
                  <FileText className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                  <span className="text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300">View Reports</span>
                </Button>
                <Button
                  onClick={() => router.push('/sales/reports')}
                  variant="outline"
                  className="h-14 sm:h-16 flex flex-col items-center justify-center space-y-1 border-orange-300 dark:border-orange-600 hover:bg-orange-50 dark:hover:bg-orange-900/20 hover:border-orange-400 dark:hover:border-orange-500 transition-all"
                >
                  <Download className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                  <span className="text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300">Generate Report</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}
