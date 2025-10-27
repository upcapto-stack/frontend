'use client'

import { useState } from 'react'
import { TrendingUp, TrendingDown, Users, DollarSign, ShoppingCart, Package, Eye, Star, ArrowUpRight, ArrowDownRight, Activity, Zap, Target, Award, User, Eye as EyeIcon, User as UserIcon, Users as UsersIcon, Package as PackageIcon, ShoppingCart as ShoppingCartIcon, DollarSign as DollarIcon, Activity as ActivityIcon, Target as TargetIcon, Zap as ZapIcon, Star as StarIcon, Award as AwardIcon } from 'lucide-react'
import { cn } from '../../utils/cn'

interface KPICard {
  title: string
  value: string
  change: string
  changeType: 'positive' | 'negative' | 'neutral'
  icon: React.ComponentType<any>
  color: string
  description: string
}

interface ChartData {
  name: string
  value: number
  color: string
}

export default function ExecutiveDashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState('7d')

  // Enterprise KPI cards
  const kpiCards: KPICard[] = [
    {
      title: 'Total Revenue',
      value: '₹2.4 Cr',
      change: '+18.2%',
      changeType: 'positive',
      icon: DollarSign,
      color: 'text-green-400',
      description: 'vs last month'
    },
    {
      title: 'Active Customers',
      value: '1,234',
      change: '+12.5%',
      changeType: 'positive',
      icon: Users,
      color: 'text-blue-400',
      description: 'vs last month'
    },
    {
      title: 'Orders Processed',
      value: '8,456',
      change: '+24.1%',
      changeType: 'positive',
      icon: ShoppingCart,
      color: 'text-purple-400',
      description: 'vs last month'
    },
    {
      title: 'Inventory Value',
      value: '₹45.2L',
      change: '-2.3%',
      changeType: 'negative',
      icon: Package,
      color: 'text-orange-400',
      description: 'vs last month'
    }
  ]

  // Revenue chart data
  const revenueData = [
    { name: 'Jan', value: 1200000, color: 'bg-blue-400' },
    { name: 'Feb', value: 1350000, color: 'bg-blue-400' },
    { name: 'Mar', value: 1180000, color: 'bg-blue-400' },
    { name: 'Apr', value: 1420000, color: 'bg-blue-400' },
    { name: 'May', value: 1580000, color: 'bg-blue-400' },
    { name: 'Jun', value: 1650000, color: 'bg-blue-400' },
    { name: 'Jul', value: 1720000, color: 'bg-blue-400' },
    { name: 'Aug', value: 1890000, color: 'bg-blue-400' },
    { name: 'Sep', value: 2010000, color: 'bg-blue-400' },
    { name: 'Oct', value: 2180000, color: 'bg-blue-400' },
    { name: 'Nov', value: 2350000, color: 'bg-blue-400' },
    { name: 'Dec', value: 2400000, color: 'bg-blue-400' }
  ]

  // Recent activities
  const recentActivities = [
    {
      id: 1,
      action: 'New customer John Smith registered',
      time: '2 minutes ago',
      type: 'success',
      icon: Users
    },
    {
      id: 2,
      action: 'Order #ORD-123 completed',
      time: '5 minutes ago',
      type: 'success',
      icon: ShoppingCart
    },
    {
      id: 3,
      action: 'Low stock alert for Sunglasses',
      time: '15 minutes ago',
      type: 'warning',
      icon: Package
    },
    {
      id: 4,
      action: 'Monthly report generated',
      time: '1 hour ago',
      type: 'info',
      icon: Activity
    },
    {
      id: 5,
      action: 'System backup completed',
      time: '2 hours ago',
      type: 'success',
      icon: Zap
    }
  ]

  // Top performing products
  const topProducts = [
    { name: 'Aviator Sunglasses', sales: 156, revenue: '₹3.12L', growth: '+23%' },
    { name: 'Blue Light Glasses', sales: 134, revenue: '₹1.74L', growth: '+18%' },
    { name: 'Kids Eyeglasses', sales: 98, revenue: '₹2.45L', growth: '+15%' },
    { name: 'Contact Lens Solution', sales: 87, revenue: '₹39.2K', growth: '+12%' },
    { name: 'Sports Goggles', sales: 76, revenue: '₹2.43L', growth: '+8%' }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Executive Dashboard</h1>
          <p className="text-gray-200 mt-1">Real-time business insights and analytics</p>
        </div>
        <div className="flex items-center space-x-2">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="px-3 py-2 border border-white/30 rounded-lg bg-white/20 text-white focus:ring-2 focus:ring-blue-500"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="1y">Last year</option>
          </select>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiCards.map((card, index) => (
          <div
            key={index}
            className="bg-white/10 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 p-6 hover:shadow-xl transition-all duration-300"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-lg bg-white/5">
                <card.icon className={`h-6 w-6 ${card.color}`} />
              </div>
              <div className="flex items-center space-x-1">
                {card.changeType === 'positive' ? (
                  <ArrowUpRight className="h-4 w-4 text-green-400" />
                ) : card.changeType === 'negative' ? (
                  <ArrowDownRight className="h-4 w-4 text-red-400" />
                ) : (
                  <Activity className="h-4 w-4 text-gray-300" />
                )}
                <span className={cn(
                  "text-sm font-medium",
                  card.changeType === 'positive' && "text-green-400",
                  card.changeType === 'negative' && "text-red-400",
                  card.changeType === 'neutral' && "text-gray-200"
                )}>
                  {card.change}
                </span>
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white mb-1">
                {card.value}
              </h3>
              <p className="text-sm text-gray-200 mb-2">
                {card.title}
              </p>
              <p className="text-xs text-gray-300 dark:text-gray-300">
                {card.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Charts and Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <div className="bg-white/10 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white">Revenue Trend</h3>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
              <span className="text-sm text-gray-200">Revenue</span>
            </div>
          </div>
          <div className="space-y-4">
            {revenueData.slice(-6).map((item, index) => (
              <div key={index} className="flex items-center space-x-4">
                <div className="w-16 text-sm text-gray-200">{item.name}</div>
                <div className="flex-1 bg-gray-600 rounded-full h-2">
                  <div
                    className="bg-blue-400 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${(item.value / 2400000) * 100}%` }}
                  ></div>
                </div>
                <div className="w-20 text-sm font-medium text-white text-right">
                  ₹{(item.value / 100000).toFixed(1)}L
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Products */}
        <div className="bg-white/10 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white">Top Products</h3>
            <button className="text-sm text-blue-400 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300">
              View All
            </button>
          </div>
          <div className="space-y-4">
            {topProducts.map((product, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
                    <Package className="h-4 w-4 text-blue-400" />
                  </div>
                  <div>
                    <p className="font-medium text-white">{product.name}</p>
                    <p className="text-sm text-gray-200">{product.sales} sales</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium text-white">{product.revenue}</p>
                  <p className="text-sm text-green-400">{product.growth}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white/10 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-white">Recent Activity</h3>
          <button className="text-sm text-blue-400 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300">
            View All
          </button>
        </div>
        <div className="space-y-4">
          {recentActivities.map((activity) => (
            <div key={activity.id} className="flex items-center space-x-4 p-3 hover:bg-white/10 rounded-lg transition-colors">
              <div className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center",
                activity.type === 'success' && "bg-green-100 dark:bg-green-900/20",
                activity.type === 'warning' && "bg-yellow-100 dark:bg-yellow-900/20",
                activity.type === 'info' && "bg-blue-100 dark:bg-blue-900/20"
              )}>
                <activity.icon className={cn(
                  "h-5 w-5",
                  activity.type === 'success' && "text-green-400",
                  activity.type === 'warning' && "text-yellow-600",
                  activity.type === 'info' && "text-blue-400"
                )} />
              </div>
              <div className="flex-1">
                <p className="font-medium text-white">{activity.action}</p>
                <p className="text-sm text-gray-200">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl shadow-lg p-6 text-white">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Quick Actions</h3>
          <Zap className="h-5 w-5" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button className="bg-white/20 hover:bg-white/30 rounded-lg p-4 text-left transition-colors">
            <ShoppingCart className="h-6 w-6 mb-2" />
            <p className="font-medium">New Order</p>
            <p className="text-sm opacity-80">Create order</p>
          </button>
          <button className="bg-white/20 hover:bg-white/30 rounded-lg p-4 text-left transition-colors">
            <Package className="h-6 w-6 mb-2" />
            <p className="font-medium">Add Product</p>
            <p className="text-sm opacity-80">Catalog management</p>
          </button>
          <button className="bg-white/20 hover:bg-white/30 rounded-lg p-4 text-left transition-colors">
            <Users className="h-6 w-6 mb-2" />
            <p className="font-medium">New Customer</p>
            <p className="text-sm opacity-80">Customer registration</p>
          </button>
          <button className="bg-white/20 hover:bg-white/30 rounded-lg p-4 text-left transition-colors">
            <Target className="h-6 w-6 mb-2" />
            <p className="font-medium">Generate Report</p>
            <p className="text-sm opacity-80">Business analytics</p>
          </button>
        </div>
      </div>
    </div>
  )
}
