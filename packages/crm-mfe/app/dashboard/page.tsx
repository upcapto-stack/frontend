'use client'

import React, { useState, useEffect } from 'react'
import { 
  Users, 
  Heart, 
  Wallet, 
  MessageSquare, 
  Calendar, 
  BarChart3,
  TrendingUp,
  TrendingDown,
  Eye,
  ShoppingBag,
  Gift,
  Activity,
  Phone,
  Mail,
  MapPin,
  Clock,
  Star,
  Target,
  Zap,
  UserPlus,
  DollarSign,
  PieChart,
  LineChart,
  ArrowUpRight,
  ArrowDownRight,
  MoreHorizontal,
  Filter,
  Download,
  RefreshCw
} from 'lucide-react'

interface DashboardStats {
  totalCustomers: number
  loyaltyMembers: number
  walletUsers: number
  avgOrderValue: number
  totalRevenue: number
  conversionRate: number
  customerSatisfaction: number
  activeCampaigns: number
}

interface RecentActivity {
  id: string
  type: 'customer' | 'loyalty' | 'wallet' | 'communication' | 'appointment'
  title: string
  description: string
  timestamp: string
  status: 'success' | 'warning' | 'error' | 'info'
}

interface CustomerSegment {
  name: string
  count: number
  percentage: number
  color: string
  trend: 'up' | 'down' | 'stable'
}

export default function CRMDashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalCustomers: 2456,
    loyaltyMembers: 1892,
    walletUsers: 1234,
    avgOrderValue: 2450,
    totalRevenue: 12500000,
    conversionRate: 23.5,
    customerSatisfaction: 4.7,
    activeCampaigns: 12
  })

  const [recentActivities] = useState<RecentActivity[]>([
    {
      id: '1',
      type: 'customer',
      title: 'New Customer Registration',
      description: 'John Doe registered as a new customer',
      timestamp: '2 minutes ago',
      status: 'success'
    },
    {
      id: '2',
      type: 'loyalty',
      title: 'Loyalty Points Earned',
      description: 'Sarah Wilson earned 150 loyalty points',
      timestamp: '5 minutes ago',
      status: 'info'
    },
    {
      id: '3',
      type: 'wallet',
      title: 'Wallet Transaction',
      description: 'Mike Johnson added ₹500 to wallet',
      timestamp: '8 minutes ago',
      status: 'success'
    },
    {
      id: '4',
      type: 'communication',
      title: 'Message Sent',
      description: 'Birthday message sent to 25 customers',
      timestamp: '12 minutes ago',
      status: 'info'
    },
    {
      id: '5',
      type: 'appointment',
      title: 'Appointment Scheduled',
      description: 'Emma Davis scheduled eye examination',
      timestamp: '15 minutes ago',
      status: 'success'
    }
  ])

  const [customerSegments] = useState<CustomerSegment[]>([
    { name: 'Bronze', count: 1200, percentage: 48.8, color: 'bg-amber-500', trend: 'up' },
    { name: 'Silver', count: 800, percentage: 32.5, color: 'bg-gray-400', trend: 'stable' },
    { name: 'Gold', count: 350, percentage: 14.2, color: 'bg-yellow-500', trend: 'up' },
    { name: 'Platinum', count: 106, percentage: 4.3, color: 'bg-purple-500', trend: 'up' }
  ])

  const [isLoading, setIsLoading] = useState(false)

  const handleRefresh = () => {
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
    }, 1000)
  }

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'customer': return <Users className="h-4 w-4" />
      case 'loyalty': return <Heart className="h-4 w-4" />
      case 'wallet': return <Wallet className="h-4 w-4" />
      case 'communication': return <MessageSquare className="h-4 w-4" />
      case 'appointment': return <Calendar className="h-4 w-4" />
      default: return <Activity className="h-4 w-4" />
    }
  }

  const getActivityColor = (status: string) => {
    switch (status) {
      case 'success': return 'text-green-500 bg-green-50 dark:bg-green-900/20'
      case 'warning': return 'text-yellow-500 bg-yellow-50 dark:bg-yellow-900/20'
      case 'error': return 'text-red-500 bg-red-50 dark:bg-red-900/20'
      case 'info': return 'text-blue-500 bg-blue-50 dark:bg-blue-900/20'
      default: return 'text-gray-500 bg-gray-50 dark:bg-gray-900/20'
    }
  }

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <ArrowUpRight className="h-3 w-3 text-green-500" />
      case 'down': return <ArrowDownRight className="h-3 w-3 text-red-500" />
      default: return <div className="h-3 w-3 bg-gray-400 rounded-full" />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">CRM Dashboard</h1>
              <p className="text-sm text-gray-600 dark:text-gray-400">Comprehensive customer relationship management</p>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={handleRefresh}
                disabled={isLoading}
                className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-600 disabled:opacity-50"
              >
                <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
                Refresh
              </button>
              <button className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-600">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </button>
              <button className="flex items-center px-3 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg">
                <Download className="h-4 w-4 mr-2" />
                Export
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Total Customers */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Customers</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.totalCustomers.toLocaleString()}</p>
                <div className="flex items-center mt-1">
                  <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                  <span className="text-sm text-green-600 dark:text-green-400">+12.5%</span>
                </div>
              </div>
              <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </div>

          {/* Loyalty Members */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Loyalty Members</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.loyaltyMembers.toLocaleString()}</p>
                <div className="flex items-center mt-1">
                  <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                  <span className="text-sm text-green-600 dark:text-green-400">+8.2%</span>
                </div>
              </div>
              <div className="p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                <Heart className="h-6 w-6 text-red-600" />
              </div>
            </div>
          </div>

          {/* Wallet Users */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Wallet Users</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.walletUsers.toLocaleString()}</p>
                <div className="flex items-center mt-1">
                  <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                  <span className="text-sm text-green-600 dark:text-green-400">+15.3%</span>
                </div>
              </div>
              <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <Wallet className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </div>

          {/* Average Order Value */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Avg. Order Value</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">₹{stats.avgOrderValue.toLocaleString()}</p>
                <div className="flex items-center mt-1">
                  <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                  <span className="text-sm text-green-600 dark:text-green-400">+5.7%</span>
                </div>
              </div>
              <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                <DollarSign className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Additional Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Total Revenue */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Revenue</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">₹{(stats.totalRevenue / 100000).toFixed(1)}Cr</p>
                <div className="flex items-center mt-1">
                  <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                  <span className="text-sm text-green-600 dark:text-green-400">+18.2%</span>
                </div>
              </div>
              <div className="p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg">
                <BarChart3 className="h-6 w-6 text-emerald-600" />
              </div>
            </div>
          </div>

          {/* Conversion Rate */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Conversion Rate</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.conversionRate}%</p>
                <div className="flex items-center mt-1">
                  <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                  <span className="text-sm text-green-600 dark:text-green-400">+2.1%</span>
                </div>
              </div>
              <div className="p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                <Target className="h-6 w-6 text-orange-600" />
              </div>
            </div>
          </div>

          {/* Customer Satisfaction */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Satisfaction</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.customerSatisfaction}/5</p>
                <div className="flex items-center mt-1">
                  <Star className="h-4 w-4 text-yellow-500 mr-1" />
                  <span className="text-sm text-yellow-600 dark:text-yellow-400">Excellent</span>
                </div>
              </div>
              <div className="p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                <Star className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </div>

          {/* Active Campaigns */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Active Campaigns</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.activeCampaigns}</p>
                <div className="flex items-center mt-1">
                  <Zap className="h-4 w-4 text-blue-500 mr-1" />
                  <span className="text-sm text-blue-600 dark:text-blue-400">Running</span>
                </div>
              </div>
              <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <Zap className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Charts and Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Customer Segmentation */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Customer Segmentation</h3>
              <button className="text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400">
                View All
              </button>
            </div>
            <div className="space-y-4">
              {customerSegments.map((segment, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className={`w-3 h-3 rounded-full ${segment.color} mr-3`}></div>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{segment.name}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-600 dark:text-gray-400">{segment.count.toLocaleString()}</span>
                    <span className="text-sm text-gray-500 dark:text-gray-500">({segment.percentage}%)</span>
                    {getTrendIcon(segment.trend)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activities */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Activities</h3>
              <button className="text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400">
                View All
              </button>
            </div>
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-start space-x-3">
                  <div className={`p-2 rounded-lg ${getActivityColor(activity.status)}`}>
                    {getActivityIcon(activity.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{activity.title}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{activity.description}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">{activity.timestamp}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Quick Actions</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            <button className="flex flex-col items-center p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              <UserPlus className="h-6 w-6 text-blue-600 mb-2" />
              <span className="text-sm font-medium text-gray-900 dark:text-white">Add Customer</span>
            </button>
            <button className="flex flex-col items-center p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              <MessageSquare className="h-6 w-6 text-green-600 mb-2" />
              <span className="text-sm font-medium text-gray-900 dark:text-white">Send Message</span>
            </button>
            <button className="flex flex-col items-center p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              <Calendar className="h-6 w-6 text-purple-600 mb-2" />
              <span className="text-sm font-medium text-gray-900 dark:text-white">Schedule</span>
            </button>
            <button className="flex flex-col items-center p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              <Gift className="h-6 w-6 text-red-600 mb-2" />
              <span className="text-sm font-medium text-gray-900 dark:text-white">Loyalty</span>
            </button>
            <button className="flex flex-col items-center p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              <Wallet className="h-6 w-6 text-orange-600 mb-2" />
              <span className="text-sm font-medium text-gray-900 dark:text-white">Wallet</span>
            </button>
            <button className="flex flex-col items-center p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              <BarChart3 className="h-6 w-6 text-indigo-600 mb-2" />
              <span className="text-sm font-medium text-gray-900 dark:text-white">Reports</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}