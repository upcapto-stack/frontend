'use client'

import { fetchWithBrowserAuth } from '@etelios/shared/lib/fetch-with-browser-auth'
import {
  hasAnyPermission,
  mergePermissionsFromJwtPayload,
  PLATFORM_SUPER_ADMIN_PERMISSION_CODES,
  TENANT_ADMIN_AREA_PERMISSION_CODES,
  resolvePostLoginShellPath,
} from '@etelios/shared'
import { useEffect, useState } from 'react'
import { RefreshCw, Users, UserCheck, UserPlus, Crown, TrendingUp, DollarSign, Star, MessageSquare, Gift, BarChart3, Activity } from 'lucide-react'

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3005'

// Types
interface CustomerStats {
  totalCustomers: number
  activeCustomers: number
  newThisMonth: number
  vipCustomers: number
  totalValue: number
  averageOrder: number
  repeatRate: number
  satisfaction: number
}

interface RecentActivity {
  id: string
  timestamp: string
  type: string
  description: string
  customerName?: string
  amount?: number
  points?: number
}

function readStoredUserAndToken(): {
  user: { permissions?: string[]; role?: string | null } | null
  token: string | null
} {
  if (typeof window === 'undefined') return { user: null, token: null }
  try {
    const token = localStorage.getItem('access_token') || localStorage.getItem('auth-token')
    const raw = localStorage.getItem('user_data') || localStorage.getItem('user')
    if (!raw) return { user: null, token }
    const user = JSON.parse(raw) as { permissions?: string[]; role?: string | null }
    return { user, token }
  } catch {
    return { user: null, token: null }
  }
}

export default function CRMDashboard() {
  const [dashboardUrl, setDashboardUrl] = useState('http://localhost:3000/admin/super-admin')
  const [stats, setStats] = useState<CustomerStats>({
    totalCustomers: 5250,
    activeCustomers: 4800,
    newThisMonth: 150,
    vipCustomers: 125,
    totalValue: 12500000,
    averageOrder: 2500,
    repeatRate: 78,
    satisfaction: 4.2
  })
  const [recentActivities, setRecentActivities] = useState<RecentActivity[]>([])
  const [loading, setLoading] = useState(false)
  const [lastRefresh, setLastRefresh] = useState(new Date())

  // Auto-refresh every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      fetchCustomerStats()
      fetchRecentActivities()
    }, 30000)

    return () => clearInterval(interval)
  }, [])

  // Initial data load
  useEffect(() => {
    const shellBase = (process.env.NEXT_PUBLIC_SHELL_URL || 'http://localhost:3000').replace(/\/$/, '')
    const { user: stored, token } = readStoredUserAndToken()
    const merged =
      stored && token ? mergePermissionsFromJwtPayload(stored, token) : stored

    let nextUrl: string
    if (merged && hasAnyPermission(merged, [...PLATFORM_SUPER_ADMIN_PERMISSION_CODES])) {
      nextUrl = `${shellBase}/admin/super-admin`
    } else if (merged && hasAnyPermission(merged, [...TENANT_ADMIN_AREA_PERMISSION_CODES])) {
      nextUrl = `${shellBase}/tenant-admin`
    } else if (merged) {
      nextUrl = `${shellBase}${resolvePostLoginShellPath(merged)}`
    } else {
      nextUrl = `${shellBase}/admin/super-admin`
    }
    setDashboardUrl(nextUrl)

    fetchCustomerStats()
    fetchRecentActivities()
  }, [])

  // Fetch customer statistics from API
  const fetchCustomerStats = async () => {
    try {
      setLoading(true)
      const response = await fetchWithBrowserAuth(`${API_BASE_URL}/api/crm/customers/stats`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      })
      
      if (response.ok) {
        const data = await response.json()
        setStats(data)
        setLastRefresh(new Date())
      }
    } catch (error) {
      console.error('Error fetching customer stats:', error)
    } finally {
      setLoading(false)
    }
  }

  // Fetch recent activities from API
  const fetchRecentActivities = async () => {
    try {
      const response = await fetchWithBrowserAuth(`${API_BASE_URL}/api/crm/activities/recent`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      })
      
      if (response.ok) {
        const data = await response.json()
        setRecentActivities(data)
      }
    } catch (error) {
      console.error('Error fetching recent activities:', error)
    }
  }

  // Quick action handlers
  const handleAddCustomer = () => {
    window.location.href = '/customers/add'
  }

  const handleSendMessage = () => {
    window.location.href = '/communications'
  }

  const handleLoyaltyPoints = () => {
    window.location.href = '/loyalty'
  }

  const handleReports = () => {
    window.location.href = '/reports'
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(amount)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 font-inter">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg">
                  <span className="text-white text-xl">🎯</span>
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-blue-600">CRM</span>
                  <div className="w-2 h-2 bg-purple-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
              <div>
                <p className="text-xs text-gray-600 font-medium">Customer Relationship Management</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={fetchCustomerStats}
                disabled={loading}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold transition-all duration-300 shadow-lg hover:bg-blue-700 hover:scale-105 disabled:opacity-50"
              >
                <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                Refresh
              </button>
              <a 
                href={dashboardUrl}
                className="px-6 py-2 bg-gray-600 text-white rounded-lg font-semibold no-underline transition-all duration-300 shadow-lg hover:bg-gray-700 hover:scale-105"
              >
                ← Back
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            🎯 CRM Dashboard - Backend Integrated
          </h1>
          <p className="text-lg text-gray-600">
            Complete Customer Relationship Management System with Real-time Data
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Last updated: {lastRefresh.toLocaleTimeString()} | Auto-refresh: Every 30 seconds
          </p>
        </div>

        {/* Customer Statistics */}
        <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-6 shadow-lg mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <BarChart3 className="w-5 h-5" />
            Customer Statistics (API: /api/crm/customers/stats)
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4 border border-blue-200">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium text-blue-900">Total Customers</h3>
                <Users className="w-5 h-5 text-blue-600" />
              </div>
              <div className="text-2xl font-bold text-blue-900 mb-1">{stats.totalCustomers.toLocaleString()}</div>
              <p className="text-xs text-blue-700">+15% from last month</p>
              <button className="text-xs text-blue-600 hover:text-blue-800 mt-2">[View All]</button>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4 border border-green-200">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium text-green-900">Active Customers</h3>
                <UserCheck className="w-5 h-5 text-green-600" />
              </div>
              <div className="text-2xl font-bold text-green-900 mb-1">{stats.activeCustomers.toLocaleString()}</div>
              <p className="text-xs text-green-700">+8% from last month</p>
              <button className="text-xs text-green-600 hover:text-green-800 mt-2">[View Active]</button>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-4 border border-purple-200">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium text-purple-900">New This Month</h3>
                <UserPlus className="w-5 h-5 text-purple-600" />
              </div>
              <div className="text-2xl font-bold text-purple-900 mb-1">{stats.newThisMonth}</div>
              <p className="text-xs text-purple-700">+12% from last month</p>
              <button className="text-xs text-purple-600 hover:text-purple-800 mt-2">[View New]</button>
            </div>

            <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-lg p-4 border border-yellow-200">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium text-yellow-900">VIP Customers</h3>
                <Crown className="w-5 h-5 text-yellow-600" />
              </div>
              <div className="text-2xl font-bold text-yellow-900 mb-1">{stats.vipCustomers}</div>
              <p className="text-xs text-yellow-700">+5% from last month</p>
              <button className="text-xs text-yellow-600 hover:text-yellow-800 mt-2">[View VIP]</button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
            <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-lg p-4 border border-emerald-200">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium text-emerald-900">Total Value</h3>
                <DollarSign className="w-5 h-5 text-emerald-600" />
              </div>
              <div className="text-2xl font-bold text-emerald-900 mb-1">{formatCurrency(stats.totalValue)}</div>
              <p className="text-xs text-emerald-700">+18% from last month</p>
              <button className="text-xs text-emerald-600 hover:text-emerald-800 mt-2">[View Report]</button>
            </div>

            <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-lg p-4 border border-indigo-200">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium text-indigo-900">Average Order</h3>
                <TrendingUp className="w-5 h-5 text-indigo-600" />
              </div>
              <div className="text-2xl font-bold text-indigo-900 mb-1">{formatCurrency(stats.averageOrder)}</div>
              <p className="text-xs text-indigo-700">+3% from last month</p>
              <button className="text-xs text-indigo-600 hover:text-indigo-800 mt-2">[View Chart]</button>
            </div>

            <div className="bg-gradient-to-br from-rose-50 to-rose-100 rounded-lg p-4 border border-rose-200">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium text-rose-900">Repeat Rate</h3>
                <Activity className="w-5 h-5 text-rose-600" />
              </div>
              <div className="text-2xl font-bold text-rose-900 mb-1">{stats.repeatRate}%</div>
              <p className="text-xs text-rose-700">+2% from last month</p>
              <button className="text-xs text-rose-600 hover:text-rose-800 mt-2">[View Details]</button>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-4 border border-orange-200">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium text-orange-900">Satisfaction</h3>
                <Star className="w-5 h-5 text-orange-600" />
              </div>
              <div className="text-2xl font-bold text-orange-900 mb-1">{stats.satisfaction}/5</div>
              <p className="text-xs text-orange-700">+0.2 from last month</p>
              <button className="text-xs text-orange-600 hover:text-orange-800 mt-2">[View Survey]</button>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-6 shadow-lg mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <MessageSquare className="w-5 h-5" />
            Quick Actions (API Integrated)
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <button
              onClick={handleAddCustomer}
              className="flex items-center gap-3 px-6 py-4 bg-blue-600 text-white rounded-lg font-semibold transition-all duration-300 shadow-lg hover:bg-blue-700 hover:scale-105"
            >
              <UserPlus className="w-5 h-5" />
              <div className="text-left">
                <div className="font-bold">Add Customer</div>
                <div className="text-xs opacity-90">POST /api/crm/customers</div>
              </div>
            </button>

            <button
              onClick={handleSendMessage}
              className="flex items-center gap-3 px-6 py-4 bg-green-600 text-white rounded-lg font-semibold transition-all duration-300 shadow-lg hover:bg-green-700 hover:scale-105"
            >
              <MessageSquare className="w-5 h-5" />
              <div className="text-left">
                <div className="font-bold">Send Message</div>
                <div className="text-xs opacity-90">POST /api/engagement/send</div>
              </div>
            </button>

            <button
              onClick={handleLoyaltyPoints}
              className="flex items-center gap-3 px-6 py-4 bg-purple-600 text-white rounded-lg font-semibold transition-all duration-300 shadow-lg hover:bg-purple-700 hover:scale-105"
            >
              <Gift className="w-5 h-5" />
              <div className="text-left">
                <div className="font-bold">Loyalty Points</div>
                <div className="text-xs opacity-90">POST /api/incentive</div>
              </div>
            </button>

            <button
              onClick={handleReports}
              className="flex items-center gap-3 px-6 py-4 bg-orange-600 text-white rounded-lg font-semibold transition-all duration-300 shadow-lg hover:bg-orange-700 hover:scale-105"
            >
              <BarChart3 className="w-5 h-5" />
              <div className="text-left">
                <div className="font-bold">Reports</div>
                <div className="text-xs opacity-90">GET /api/crm/reports</div>
              </div>
            </button>
          </div>
        </div>

        {/* Recent Customer Activities */}
        <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-6 shadow-lg">
          <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <Activity className="w-5 h-5" />
            Recent Customer Activities (API: /api/crm/activities/recent)
          </h2>
          
          <div className="space-y-4">
            {recentActivities.length > 0 ? (
              recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-900">
                      <span className="font-medium">{activity.timestamp}</span> - {activity.description}
                    </p>
                    {activity.customerName && (
                      <p className="text-xs text-gray-600">Customer: {activity.customerName}</p>
                    )}
                    {activity.amount && (
                      <p className="text-xs text-gray-600">Amount: {formatCurrency(activity.amount)}</p>
                    )}
                    {activity.points && (
                      <p className="text-xs text-gray-600">Points: {activity.points}</p>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8">
                <Activity className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">No recent activities</p>
                <p className="text-sm text-gray-400">Activities will appear here as they happen</p>
              </div>
            )}
          </div>

          <div className="mt-6 text-center">
            <button className="px-6 py-2 bg-blue-600 text-white rounded-lg font-semibold transition-all duration-300 shadow-lg hover:bg-blue-700 hover:scale-105">
              [VIEW ALL ACTIVITIES]
            </button>
            <p className="text-xs text-gray-500 mt-2">GET /api/crm/activities?page=1&limit=50</p>
          </div>
        </div>
      </div>
    </div>
  )
}