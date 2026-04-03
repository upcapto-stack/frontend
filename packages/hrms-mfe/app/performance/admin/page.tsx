'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
import { 
  TrendingUp, 
  Target, 
  BarChart3, 
  Trophy, 
  Users, 
  DollarSign, 
  Calendar,
  Star,
  Award,
  Activity,
  ArrowLeft,
  Crown,
  Building2,
  Settings,
  Download,
  Bell,
  Plus,
  Edit,
  MessageSquare,
  BookOpen,
  CheckCircle,
  Clock,
  AlertCircle,
  Shield,
  Eye,
  Trash2,
  Loader2
} from 'lucide-react'
import { apiClient } from '@etelios/shared'

interface PerformanceStats {
  totalEmployees: number
  activeEmployees: number
  totalRevenue: number
  revenueTarget: number
  averagePerformance: number
  goalAchievement: number
  incentivePayout: number
  activeReviews: number
}

interface StorePerformance {
  id: string
  name: string
  revenue: number
  target: number
  achievement: number
  rank: number
}

interface EmployeePerformance {
  id: string
  name: string
  store: string
  rating: number
  status: 'top' | 'needs-improvement'
}

export default function AdminPerformanceDashboard() {
  const router = useRouter()
  const [selectedStore, setSelectedStore] = useState('all')
  const [selectedPeriod, setSelectedPeriod] = useState('month')
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState<PerformanceStats>({
    totalEmployees: 0,
    activeEmployees: 0,
    totalRevenue: 0,
    revenueTarget: 0,
    averagePerformance: 0,
    goalAchievement: 0,
    incentivePayout: 0,
    activeReviews: 0
  })
  const [storeRankings, setStoreRankings] = useState<StorePerformance[]>([])
  const [topPerformers, setTopPerformers] = useState<EmployeePerformance[]>([])
  const [needsImprovement, setNeedsImprovement] = useState<EmployeePerformance[]>([])
  const [stores, setStores] = useState<Array<{ id: string; name: string }>>([])

  // Fetch all data from APIs
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        console.log('📊 Fetching performance admin dashboard data...')

        // Fetch dashboard stats
        const statsResponse = await apiClient.get<{
          totalEmployees?: number
          activeEmployees?: number
          performanceScore?: number
          totalStores?: number
        }>('/api/hrms/dashboard/stats')
        const statsResult = { success: true, data: statsResponse.data } as import('@/lib/api-utils').ApiResponse

        // Fetch performance analytics
        const analyticsResponse = await apiClient.get<{
          totalRevenue?: number
          revenueTarget?: number
          averagePerformance?: number
          goalAchievement?: number
          incentivePayout?: number
          storeRankings?: Array<{
            storeId: string
            storeName: string
            revenue: number
            target: number
            achievement: number
            rank: number
          }>
          topPerformers?: Array<{
            employeeId: string
            employeeName: string
            store: string
            rating: number
            performance: number
          }>
          needsImprovement?: Array<{
            employeeId: string
            employeeName: string
            store: string
            rating: number
            performance: number
          }>
        }>('/api/hr/performance/analytics', {
          params: { reviewPeriod: selectedPeriod }
        })
        const analyticsResult = { success: true, data: analyticsResponse.data } as import('@/lib/api-utils').ApiResponse

        // Fetch performance reviews for active reviews count
        const reviewsResponse = await apiClient.get<{
          data?: Array<any>
          pagination?: { total?: number }
        }>('/api/hr/performance/reviews', {
          params: { status: 'active', limit: 1 }
        })
        const reviewsResult = { success: true, data: reviewsResponse.data } as import('@/lib/api-utils').ApiResponse

        // Fetch stores list
        const storesResponse = await apiClient.get<Array<{
          id: string
          name: string
          code?: string
        }>>('/api/hr/stores', {
          params: { limit: 100 }
        })
        const storesResult = { success: true, data: storesResponse.data } as import('@/lib/api-utils').ApiResponse

        // Update stats
        if (statsResult.success && statsResult.data) {
          const dashboardStats = statsResult.data
          setStats(prev => ({
            ...prev,
            totalEmployees: dashboardStats.totalEmployees || 0,
            activeEmployees: dashboardStats.activeEmployees || 0,
            activeReviews: reviewsResult.success && reviewsResult.data?.pagination?.total 
              ? reviewsResult.data.pagination.total 
              : (Array.isArray(reviewsResult.data) ? reviewsResult.data.length : 0)
          }))
        }

        // Update analytics data
        if (analyticsResult.success && analyticsResult.data) {
          const analytics = analyticsResult.data
          setStats(prev => ({
            ...prev,
            totalRevenue: analytics.totalRevenue || 0,
            revenueTarget: analytics.revenueTarget || 0,
            averagePerformance: analytics.averagePerformance || 0,
            goalAchievement: analytics.goalAchievement || 0,
            incentivePayout: analytics.incentivePayout || 0
          }))

          // Update store rankings
          if (analytics.storeRankings && Array.isArray(analytics.storeRankings)) {
            setStoreRankings(analytics.storeRankings.map((store: Record<string, unknown>) => ({
              id: store.storeId as string,
              name: store.storeName as string,
              revenue: store.revenue as number,
              target: store.target as number,
              achievement: store.achievement as number,
              rank: store.rank as number
            })))
          }

          // Update top performers
          if (analytics.topPerformers && Array.isArray(analytics.topPerformers)) {
            setTopPerformers(analytics.topPerformers.map((emp: Record<string, unknown>) => ({
              id: emp.employeeId as string,
              name: emp.employeeName as string,
              store: emp.store as string,
              rating: emp.rating as number,
              status: 'top' as const
            })))
          }

          // Update needs improvement
          if (analytics.needsImprovement && Array.isArray(analytics.needsImprovement)) {
            setNeedsImprovement(analytics.needsImprovement.map((emp: Record<string, unknown>) => ({
              id: emp.employeeId as string,
              name: emp.employeeName as string,
              store: emp.store as string,
              rating: emp.rating as number,
              status: 'needs-improvement' as const
            })))
          }
        }

        // Update stores list
        if (storesResult.success && Array.isArray(storesResult.data)) {
          setStores(storesResult.data.map(store => ({
            id: store.id,
            name: store.name || store.code || store.id
          })))
        }

        console.log('✅ Performance admin dashboard data loaded')
      } catch (error) {
        console.error('❌ Error fetching performance admin dashboard data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [selectedPeriod, selectedStore])

  // Format currency
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  // Calculate percentage
  const calculatePercentage = (value: number, target: number) => {
    if (target === 0) return 0
    return Math.round((value / target) * 100)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin text-red-500 mx-auto mb-4" />
          <p className="text-gray-600 dark:text-gray-400">Loading performance data...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <button 
                onClick={() => router.push('/')}
                className="mr-3 p-2 text-gray-400 hover:text-gray-500 dark:hover:text-gray-300"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <Link href="/performance" className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center">
                  <Crown className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">Admin Performance Dashboard</span>
              </Link>
            </div>
            <div className="flex items-center space-x-2 sm:space-x-4">
              <button 
                onClick={() => router.push('/performance/admin/notifications')}
                className="p-2 text-gray-400 hover:text-gray-500 dark:hover:text-gray-300 transition-colors"
              >
                <Bell className="w-5 h-5" />
              </button>
              <button 
                onClick={() => router.push('/performance/admin/settings')}
                className="p-2 text-gray-400 hover:text-gray-500 dark:hover:text-gray-300 transition-colors"
              >
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Admin Controls */}
      <div className="bg-red-50 dark:bg-red-900/20 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Building2 className="w-5 h-5 text-red-600" />
                <span className="font-medium text-red-800 dark:text-red-200">Organization-wide View</span>
              </div>
              <select 
                value={selectedStore}
                onChange={(e) => setSelectedStore(e.target.value)}
                className="p-2 border border-red-200 rounded-md bg-white dark:bg-gray-700 text-sm"
              >
                <option value="all">All Stores</option>
                {stores.map(store => (
                  <option key={store.id} value={store.id}>{store.name}</option>
                ))}
              </select>
            </div>
            <div className="flex items-center gap-2">
              <select 
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="p-2 border border-red-200 rounded-md bg-white dark:bg-gray-700 text-sm"
              >
                <option value="week">This Week</option>
                <option value="month">This Month</option>
                <option value="quarter">This Quarter</option>
                <option value="year">This Year</option>
              </select>
              <button 
                onClick={() => {
                  // Export report functionality
                  alert('Exporting report... This feature will be implemented soon!')
                }}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm transition-colors"
              >
                <Download className="w-4 h-4" />
                Export Report
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
        <div className="space-y-4 sm:space-y-6">
          {/* Organization Overview */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Crown className="w-5 h-5 text-red-500" />
              Organization Performance Overview
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              <div className="p-4 bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-blue-800 dark:text-blue-200">Total Employees</span>
                  <Users className="w-5 h-5 text-blue-600" />
                </div>
                <div className="text-2xl font-bold text-blue-900 dark:text-blue-100">{stats.totalEmployees || 0}</div>
                <div className="text-xs text-blue-600 dark:text-blue-300">Active Performance Reviews: {stats.activeReviews || 0}</div>
              </div>
              
              <div className="p-4 bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-green-800 dark:text-green-200">Total Revenue</span>
                  <DollarSign className="w-5 h-5 text-green-600" />
                </div>
                <div className="text-2xl font-bold text-green-900 dark:text-green-100">{formatCurrency(stats.totalRevenue || 0)}</div>
                <div className="text-xs text-green-600 dark:text-green-300">
                  Target: {formatCurrency(stats.revenueTarget || 0)} ({calculatePercentage(stats.totalRevenue || 0, stats.revenueTarget || 1)}%)
                </div>
              </div>
              
              <div className="p-4 bg-gradient-to-r from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-purple-800 dark:text-purple-200">Average Performance</span>
                  <Star className="w-5 h-5 text-purple-600" />
                </div>
                <div className="text-2xl font-bold text-purple-900 dark:text-purple-100">
                  {stats.averagePerformance > 0 ? stats.averagePerformance.toFixed(1) : '0.0'}/5.0
                </div>
                <div className="text-xs text-purple-600 dark:text-purple-300">Goal Achievement: {stats.goalAchievement || 0}%</div>
              </div>
              
              <div className="p-4 bg-gradient-to-r from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-orange-800 dark:text-orange-200">Incentive Payout</span>
                  <Trophy className="w-5 h-5 text-orange-600" />
                </div>
                <div className="text-2xl font-bold text-orange-900 dark:text-orange-100">{formatCurrency(stats.incentivePayout || 0)}</div>
                <div className="text-xs text-orange-600 dark:text-orange-300">This {selectedPeriod === 'week' ? 'Week' : selectedPeriod === 'month' ? 'Month' : selectedPeriod === 'quarter' ? 'Quarter' : 'Year'}</div>
              </div>
            </div>
          </div>

          {/* Store Performance Ranking */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-red-500" />
              Store Performance Ranking
            </h3>
            
            <div className="space-y-3">
              {storeRankings.length > 0 ? (
                storeRankings.slice(0, 10).map((store, index) => {
                  const rankColors = [
                    { bg: 'bg-yellow-50 dark:bg-yellow-900/20', hover: 'hover:bg-yellow-100 dark:hover:bg-yellow-900/30', circle: 'bg-yellow-500', icon: 'text-yellow-500', emoji: '🏆' },
                    { bg: 'bg-gray-50 dark:bg-gray-700', hover: 'hover:bg-gray-100 dark:hover:bg-gray-600', circle: 'bg-gray-400', icon: 'text-gray-500', emoji: '🥈' },
                    { bg: 'bg-orange-50 dark:bg-orange-900/20', hover: 'hover:bg-orange-100 dark:hover:bg-orange-900/30', circle: 'bg-orange-500', icon: 'text-orange-500', emoji: '🥉' }
                  ]
                  const color = rankColors[index] || { bg: 'bg-gray-50 dark:bg-gray-700', hover: 'hover:bg-gray-100 dark:hover:bg-gray-600', circle: 'bg-gray-400', icon: 'text-gray-500', emoji: '' }
                  
                  return (
                    <button 
                      key={store.id}
                      onClick={() => router.push(`/performance/admin/stores/${store.id}`)}
                      className={`w-full flex items-center justify-between p-3 ${color.bg} ${color.hover} rounded-lg transition-colors cursor-pointer text-left`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 ${color.circle} rounded-full flex items-center justify-center`}>
                          <span className="text-white font-bold">{store.rank || index + 1}</span>
                        </div>
                        <div>
                          <span className="font-medium">{store.name}</span>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {formatCurrency(store.revenue)} ({store.achievement}%)
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {index === 0 ? (
                          <Trophy className={`w-5 h-5 ${color.icon}`} />
                        ) : (
                          <Award className={`w-5 h-5 ${color.icon}`} />
                        )}
                        {color.emoji && <span className="text-sm font-bold">{color.emoji}</span>}
                      </div>
                    </button>
                  )
                })
              ) : (
                <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                  <Building2 className="w-12 h-12 mx-auto mb-2 opacity-50" />
                  <p>No store performance data available</p>
                </div>
              )}
            </div>
          </div>

          {/* Employee Performance Overview */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Users className="w-5 h-5 text-red-500" />
              Employee Performance Overview
            </h3>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-3 text-green-800 dark:text-green-200">Top Performers</h4>
                <div className="space-y-2">
                  {topPerformers.length > 0 ? (
                    topPerformers.slice(0, 5).map((employee) => (
                      <button 
                        key={employee.id}
                        onClick={() => router.push(`/performance/admin/employees/${employee.id}`)}
                        className="w-full flex items-center justify-between p-2 bg-green-50 dark:bg-green-900/20 rounded hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors cursor-pointer text-left"
                      >
                        <div className="flex items-center gap-2">
                          <Star className="w-4 h-4 text-green-500" />
                          <span className="text-sm">{employee.name} {employee.store ? `(${employee.store})` : ''}</span>
                        </div>
                        <span className="text-sm font-bold text-green-600">{employee.rating.toFixed(1)}/5.0</span>
                      </button>
                    ))
                  ) : (
                    <div className="text-center py-4 text-gray-500 dark:text-gray-400 text-sm">
                      No top performers data available
                    </div>
                  )}
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold mb-3 text-red-800 dark:text-red-200">Needs Improvement</h4>
                <div className="space-y-2">
                  {needsImprovement.length > 0 ? (
                    needsImprovement.slice(0, 5).map((employee) => (
                      <button 
                        key={employee.id}
                        onClick={() => router.push(`/performance/admin/employees/${employee.id}`)}
                        className="w-full flex items-center justify-between p-2 bg-red-50 dark:bg-red-900/20 rounded hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors cursor-pointer text-left"
                      >
                        <div className="flex items-center gap-2">
                          <AlertCircle className="w-4 h-4 text-red-500" />
                          <span className="text-sm">{employee.name} {employee.store ? `(${employee.store})` : ''}</span>
                        </div>
                        <span className="text-sm font-bold text-red-600">{employee.rating.toFixed(1)}/5.0</span>
                      </button>
                    ))
                  ) : (
                    <div className="text-center py-4 text-gray-500 dark:text-gray-400 text-sm">
                      No employees needing improvement
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Admin Controls */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Settings className="w-5 h-5 text-red-500" />
              Admin Controls
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <button 
                onClick={() => router.push('/performance/admin/rules')}
                className="p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-left cursor-pointer"
              >
                <div className="flex items-center gap-2 mb-2">
                  <Shield className="w-5 h-5 text-red-500" />
                  <span className="font-medium">Performance Rules</span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Edit rules, thresholds, alerts</p>
              </button>
              
              <button 
                onClick={() => router.push('/performance/admin/incentive-structure')}
                className="p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-left cursor-pointer"
              >
                <div className="flex items-center gap-2 mb-2">
                  <Trophy className="w-5 h-5 text-orange-500" />
                  <span className="font-medium">Incentive Structure</span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Edit incentives, payouts, rewards</p>
              </button>
              
              <button 
                onClick={() => router.push('/performance/admin/review-cycles')}
                className="p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-left cursor-pointer"
              >
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="w-5 h-5 text-blue-500" />
                  <span className="font-medium">Review Cycles</span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Set periods, workflows, deadlines</p>
              </button>
              
              <button 
                onClick={() => router.push('/performance/admin/reporting')}
                className="p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-left cursor-pointer"
              >
                <div className="flex items-center gap-2 mb-2">
                  <BarChart3 className="w-5 h-5 text-purple-500" />
                  <span className="font-medium">Reporting</span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Configure reports, alerts, export</p>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
