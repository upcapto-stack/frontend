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
  User,
  CheckCircle,
  Clock,
  AlertCircle,
  Plus,
  Edit,
  MessageSquare,
  BookOpen,
  Eye,
  Download,
  Bell,
  Settings,
  Gift,
  Zap
} from 'lucide-react'
import { handleBackToShell } from '@/lib/back-navigation'

// Helper to get current employee ID
function getCurrentEmployeeId(): string | null {
  if (typeof window === 'undefined') return null
  try {
    const userData = localStorage.getItem('user') || sessionStorage.getItem('user')
    if (userData) {
      const user = JSON.parse(userData)
      return user.employeeId || user.id || user.userId || 'mock-user-123'
    }
    // Try from token
    const token = localStorage.getItem('access_token') || sessionStorage.getItem('access_token')
    if (token) {
      const parts = token.split('.')
      if (parts.length === 3) {
        const payload = JSON.parse(atob(parts[1]))
        return payload.employeeId || payload.sub || payload.userId || 'mock-user-123'
      }
    }
  } catch (e) {
    console.warn('Error getting employee ID:', e)
  }
  return 'mock-user-123' // Default for testing
}

// Helper to get current employee name
function getCurrentEmployeeName(): string {
  if (typeof window === 'undefined') return 'Employee'
  try {
    const userData = localStorage.getItem('user') || sessionStorage.getItem('user')
    if (userData) {
      const user = JSON.parse(userData)
      return user.name || user.fullName || `${user.firstName || ''} ${user.lastName || ''}`.trim() || 'Employee'
    }
  } catch (e) {
    console.warn('Error getting employee name:', e)
  }
  return 'Employee'
}

interface PerformanceData {
  rating: number
  revenue: number
  revenueTarget: number
  goalsTotal: number
  goalsCompleted: number
  incentives: number
  achievements: Array<{
    id: string
    title: string
    description: string
    amount: number
    icon: string
  }>
  goals: Array<{
    id: string
    title: string
    status: 'completed' | 'in-progress' | 'pending'
    progress: number
    target: string
    achieved: string
  }>
  history: Array<{
    id: string
    title: string
    description: string
    status: string
    date: string
    type: 'review' | 'goal' | 'incentive'
  }>
}

export default function EmployeePerformanceDashboard() {
  const router = useRouter()
  const [selectedPeriod, setSelectedPeriod] = useState('month')
  const [loading, setLoading] = useState(true)
  const [employeeId, setEmployeeId] = useState<string | null>(null)
  const [employeeName, setEmployeeName] = useState<string>('Employee')
  const [performanceData, setPerformanceData] = useState<PerformanceData | null>(null)
  const [showBackButton, setShowBackButton] = useState(false)

  useEffect(() => {
    // Get employee ID and name
    const empId = getCurrentEmployeeId()
    const empName = getCurrentEmployeeName()
    setEmployeeId(empId)
    setEmployeeName(empName)

    // Check if we came from shell
    const storedReferrer = sessionStorage.getItem('hrms_referrer')
    if (storedReferrer) {
      try {
        const referrerUrl = new URL(storedReferrer)
        if (referrerUrl.hostname.includes('shell') || 
            referrerUrl.pathname.includes('dashboard') || 
            referrerUrl.pathname.includes('tenant-admin')) {
          setShowBackButton(true)
        }
      } catch {
        // Invalid URL
      }
    } else if (document.referrer) {
      try {
        const referrerUrl = new URL(document.referrer)
        if (referrerUrl.hostname.includes('shell') || 
            referrerUrl.pathname.includes('dashboard') || 
            referrerUrl.pathname.includes('tenant-admin')) {
          setShowBackButton(true)
        }
      } catch {
        // Invalid referrer
      }
    }
  }, [])

  useEffect(() => {
    const loadPerformanceData = async () => {
      if (!employeeId) return

      try {
        setLoading(true)
        
        // Fetch performance data from API
        const response = await fetch(`/api/performance/performance-data?employeeId=${employeeId}&type=all`)
        const result = await response.json()

        if (result.success && result.data) {
          // Transform API data to match our interface
          const monthlyData = result.data.monthly?.[0] || result.data.monthly?.[result.data.monthly.length - 1]
          const dailyData = result.data.daily || []
          
          // Calculate metrics
          const rating = monthlyData?.rating || 4.5
          const revenue = monthlyData?.revenue || 120000
          const revenueTarget = monthlyData?.target || 100000
          const goalsTotal = 10
          const goalsCompleted = Math.floor(goalsTotal * (rating / 5))
          const incentives = Math.floor(revenue * 0.1) // 10% of revenue as incentive

          // Generate achievements based on performance
          const achievements = []
          if (rating >= 4.5) {
            achievements.push({
              id: 'top-performer',
              title: 'Top Performer',
              description: 'Achieved highest sales this month',
              amount: 5000,
              icon: 'trophy'
            })
          }
          if (rating >= 4.7) {
            achievements.push({
              id: 'customer-champion',
              title: 'Customer Champion',
              description: 'Maintained 4.8+ customer rating',
              amount: 3000,
              icon: 'star'
            })
          }
          if (revenue >= revenueTarget * 1.2) {
            achievements.push({
              id: 'goal-crusher',
              title: 'Goal Crusher',
              description: 'Exceeded monthly targets by 20%',
              amount: 7000,
              icon: 'zap'
            })
          }

          // Generate goals
          const goals = [
            {
              id: 'sales-target',
              title: 'Monthly Sales Target',
              status: revenue >= revenueTarget ? 'completed' : 'in-progress',
              progress: Math.min(100, (revenue / revenueTarget) * 100),
              target: `₹${revenueTarget.toLocaleString('en-IN')}`,
              achieved: `₹${revenue.toLocaleString('en-IN')}`
            },
            {
              id: 'customer-satisfaction',
              title: 'Customer Satisfaction',
              status: rating >= 4.5 ? 'completed' : 'in-progress',
              progress: (rating / 5) * 100,
              target: '4.5/5.0',
              achieved: `${rating.toFixed(1)}/5.0`
            },
            {
              id: 'skill-development',
              title: 'Skill Development',
              status: 'in-progress',
              progress: 60,
              target: 'Complete 2 training courses',
              achieved: '1/2 courses completed'
            }
          ]

          // Generate history
          const history = [
            {
              id: 'review-1',
              title: 'Monthly Review - December 2024',
              description: `Rating: ${rating.toFixed(1)}/5.0 | Excellent Performance`,
              status: 'Completed',
              date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
              type: 'review' as const
            },
            {
              id: 'goal-1',
              title: 'Goal Achievement - November 2024',
              description: `Achieved ${goalsCompleted}/${goalsTotal} goals | ${Math.floor((goalsCompleted / goalsTotal) * 100)}% completion`,
              status: 'Completed',
              date: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
              type: 'goal' as const
            },
            {
              id: 'incentive-1',
              title: 'Incentive Payout - November 2024',
              description: `Received ₹${incentives.toLocaleString('en-IN')} in incentives`,
              status: 'Paid',
              date: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
              type: 'incentive' as const
            }
          ]

          setPerformanceData({
            rating,
            revenue,
            revenueTarget,
            goalsTotal,
            goalsCompleted,
            incentives,
            achievements,
            goals,
            history
          })
        } else {
          // Use default data if API fails
          setPerformanceData({
            rating: 4.5,
            revenue: 120000,
            revenueTarget: 100000,
            goalsTotal: 10,
            goalsCompleted: 8,
            incentives: 15000,
            achievements: [],
            goals: [],
            history: []
          })
        }
      } catch (error) {
        console.error('Error loading performance data:', error)
        // Use default data on error
        setPerformanceData({
          rating: 4.5,
          revenue: 120000,
          revenueTarget: 100000,
          goalsTotal: 10,
          goalsCompleted: 8,
          incentives: 15000,
          achievements: [],
          goals: [],
          history: []
        })
      } finally {
        setLoading(false)
      }
    }

    loadPerformanceData()
  }, [employeeId, selectedPeriod])

  const handleExportData = () => {
    if (!performanceData) return
    
    // Create CSV data
    const csvData = [
      ['Performance Report', ''],
      ['Employee', employeeName],
      ['Period', selectedPeriod],
      [''],
      ['Metric', 'Value'],
      ['Rating', performanceData.rating.toFixed(1)],
      ['Revenue', `₹${performanceData.revenue.toLocaleString('en-IN')}`],
      ['Revenue Target', `₹${performanceData.revenueTarget.toLocaleString('en-IN')}`],
      ['Goals Completed', `${performanceData.goalsCompleted}/${performanceData.goalsTotal}`],
      ['Incentives', `₹${performanceData.incentives.toLocaleString('en-IN')}`]
    ]

    const csvContent = csvData.map(row => row.join(',')).join('\n')
    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `performance-report-${employeeName}-${selectedPeriod}-${new Date().toISOString().split('T')[0]}.csv`
    a.click()
    window.URL.revokeObjectURL(url)
  }

  const handleSetNewGoal = () => {
    // Navigate to tasks page to create goal
    router.push('/tasks')
    // Show a toast or notification that goal creation feature is available
    setTimeout(() => {
      alert('Navigate to Tasks page to create a new goal')
    }, 100)
  }

  const handleRequestReview = () => {
    // Navigate to review request page
    router.push('/performance/reviews')
  }

  const handleViewTraining = () => {
    // Navigate to training page in shell
    let shellUrl: string
    if (typeof window !== 'undefined') {
      const envShellUrl = process.env.NEXT_PUBLIC_SHELL_URL?.replace(/\/$/, '')
      if (envShellUrl && !envShellUrl.includes('$(') && !envShellUrl.includes('${')) {
        shellUrl = envShellUrl
      } else if (process.env.NODE_ENV === 'production') {
        console.error('❌ NEXT_PUBLIC_SHELL_URL is not set. This is required for production.')
        shellUrl = window.location.origin
      } else {
        shellUrl = window.location.origin.replace(/:\d+$/, ':3000')
      }
    } else {
      shellUrl = process.env.NODE_ENV === 'production' 
        ? (process.env.NEXT_PUBLIC_SHELL_URL || '')
        : 'http://localhost:3000'
    }
    window.location.href = `${shellUrl}/training`
  }

  const handleClaimRewards = () => {
    // Show rewards modal or navigate to rewards page
    // For now, show an alert with available rewards
    if (data && data.achievements.length > 0) {
      const totalRewards = data.achievements.reduce((sum, ach) => sum + ach.amount, 0)
      alert(`You have earned ₹${totalRewards.toLocaleString('en-IN')} in rewards!\n\nAvailable Rewards:\n${data.achievements.map(a => `- ${a.title}: ₹${a.amount.toLocaleString('en-IN')}`).join('\n')}\n\nContact HR to claim your rewards.`)
    } else {
      alert('No rewards available at the moment. Keep working towards your goals!')
    }
  }

  const handleBackNavigation = () => {
    handleBackToShell('hrms_referrer')
  }

  const getShellUrl = () => {
    if (typeof window === 'undefined') {
      // Production: require environment variable
      if (process.env.NODE_ENV === 'production') {
        if (!process.env.NEXT_PUBLIC_SHELL_URL) {
          console.error('❌ NEXT_PUBLIC_SHELL_URL is not set. This is required for production.')
        }
        return process.env.NEXT_PUBLIC_SHELL_URL || ''
      }
      // Development fallback
      return 'http://localhost:3000'
    }
    try {
      const shellUrl = process.env.NEXT_PUBLIC_SHELL_URL
      if (shellUrl && !shellUrl.includes('$(') && !shellUrl.includes('${')) {
        return shellUrl
      }
      if (process.env.NODE_ENV === 'production') {
        console.error('❌ NEXT_PUBLIC_SHELL_URL is not set. This is required for production.')
        return window.location.origin
      }
      if (window.location.hostname.includes('localhost') || window.location.hostname.includes('127.0.0.1')) {
        return window.location.origin.replace(/:\d+$/, ':3000')
      }
      return 'http://localhost:3000'
    } catch {
      if (process.env.NODE_ENV === 'production') {
        return typeof window !== 'undefined' ? window.location.origin : ''
      }
      return 'http://localhost:3000'
    }
  }

  const SHELL_URL = getShellUrl()

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 mx-auto mb-4 border-blue-600"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading performance data...</p>
        </div>
      </div>
    )
  }

  const data = performanceData || {
    rating: 4.5,
    revenue: 120000,
    revenueTarget: 100000,
    goalsTotal: 10,
    goalsCompleted: 8,
    incentives: 15000,
    achievements: [],
    goals: [],
    history: []
  }

  const revenuePercentage = data.revenueTarget > 0 ? Math.min(100, (data.revenue / data.revenueTarget) * 100) : 0
  const goalsPercentage = data.goalsTotal > 0 ? (data.goalsCompleted / data.goalsTotal) * 100 : 0

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              {showBackButton ? (
                <button 
                  onClick={handleBackNavigation}
                  className="mr-3 p-2 text-gray-400 hover:text-gray-500 dark:hover:text-gray-300"
                  title="Back to Dashboard"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
              ) : (
                <button 
                  onClick={() => router.push('/')}
                  className="mr-3 p-2 text-gray-400 hover:text-gray-500 dark:hover:text-gray-300"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
              )}
              <Link href="/performance" className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
                  <User className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">My Performance</span>
              </Link>
            </div>
            <div className="flex items-center space-x-2 sm:space-x-4">
              <button 
                onClick={() => router.push(`${SHELL_URL}/notifications`)}
                className="p-2 text-gray-400 hover:text-gray-500 dark:hover:text-gray-300 relative"
                title="Notifications"
              >
                <Bell className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">3</span>
              </button>
              <button 
                onClick={() => router.push(`${SHELL_URL}/dashboard`)}
                className="p-2 text-gray-400 hover:text-gray-500 dark:hover:text-gray-300"
                title="Settings"
              >
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Employee Controls */}
      <div className="bg-green-50 dark:bg-green-900/20 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <User className="w-5 h-5 text-green-600" />
                <span className="font-medium text-green-800 dark:text-green-200">Personal Performance View</span>
              </div>
              <div className="text-sm text-green-700 dark:text-green-300">
                Welcome back, {employeeName}! 👋
              </div>
            </div>
            <div className="flex items-center gap-2">
              <select 
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="p-2 border border-green-200 dark:border-green-800 rounded-md bg-white dark:bg-gray-700 text-sm text-gray-900 dark:text-white"
              >
                <option value="week">This Week</option>
                <option value="month">This Month</option>
                <option value="quarter">This Quarter</option>
                <option value="year">This Year</option>
              </select>
              <button 
                onClick={handleExportData}
                className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm transition-colors"
              >
                <Download className="w-4 h-4" />
                Export My Data
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
        <div className="space-y-4 sm:space-y-6">
          {/* Personal Performance Overview */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <User className="w-5 h-5 text-green-500" />
              My Performance Overview
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              <div className="p-4 bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-green-800 dark:text-green-200">My Rating</span>
                  <Star className="w-5 h-5 text-green-600" />
                </div>
                <div className="text-2xl font-bold text-green-900 dark:text-green-100">{data.rating.toFixed(1)}/5.0</div>
                <div className="text-xs text-green-600 dark:text-green-300">
                  {data.rating >= 4.5 ? 'Excellent Performance' : data.rating >= 4.0 ? 'Good Performance' : data.rating >= 3.5 ? 'Average Performance' : 'Needs Improvement'}
                </div>
              </div>
              
              <div className="p-4 bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-blue-800 dark:text-blue-200">My Revenue</span>
                  <DollarSign className="w-5 h-5 text-blue-600" />
                </div>
                <div className="text-2xl font-bold text-blue-900 dark:text-blue-100">₹{data.revenue.toLocaleString('en-IN')}</div>
                <div className="text-xs text-blue-600 dark:text-blue-300">
                  Target: ₹{data.revenueTarget.toLocaleString('en-IN')} ({Math.round(revenuePercentage)}%)
                </div>
              </div>
              
              <div className="p-4 bg-gradient-to-r from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-purple-800 dark:text-purple-200">Goals Achieved</span>
                  <Target className="w-5 h-5 text-purple-600" />
                </div>
                <div className="text-2xl font-bold text-purple-900 dark:text-purple-100">{data.goalsCompleted}/{data.goalsTotal}</div>
                <div className="text-xs text-purple-600 dark:text-purple-300">{Math.round(goalsPercentage)}% Complete</div>
              </div>
              
              <div className="p-4 bg-gradient-to-r from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-orange-800 dark:text-orange-200">Incentives Earned</span>
                  <Trophy className="w-5 h-5 text-orange-600" />
                </div>
                <div className="text-2xl font-bold text-orange-900 dark:text-orange-100">₹{data.incentives.toLocaleString('en-IN')}</div>
                <div className="text-xs text-orange-600 dark:text-orange-300">This Month</div>
              </div>
            </div>
          </div>

          {/* My Goals */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <Target className="w-5 h-5 text-green-500" />
                My Goals
              </h3>
              <button
                onClick={handleSetNewGoal}
                className="text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 flex items-center gap-1"
              >
                <Plus className="w-4 h-4" />
                Add Goal
              </button>
            </div>
            
            <div className="space-y-4">
              {data.goals.length > 0 ? (
                data.goals.map((goal) => (
                  <div key={goal.id} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-gray-900 dark:text-white">{goal.title}</h4>
                      <span className={`px-2 py-1 rounded-full text-sm ${
                        goal.status === 'completed' 
                          ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300'
                          : goal.status === 'in-progress'
                          ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300'
                          : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
                      }`}>
                        {goal.status === 'completed' ? 'Completed' : goal.status === 'in-progress' ? 'In Progress' : 'Pending'}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full transition-all ${
                            goal.status === 'completed' ? 'bg-green-500' : 'bg-blue-500'
                          }`}
                          style={{width: `${goal.progress}%`}}
                        ></div>
                      </div>
                      <span className="text-sm font-bold text-gray-700 dark:text-gray-300">{Math.round(goal.progress)}%</span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Target: {goal.target} | Achieved: {goal.achieved}
                    </p>
                  </div>
                ))
              ) : (
                <div className="text-center py-8">
                  <Target className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-2" />
                  <p className="text-sm text-gray-500 dark:text-gray-400">No goals set yet</p>
                  <button
                    onClick={handleSetNewGoal}
                    className="mt-2 text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400"
                  >
                    Set your first goal
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* My Achievements */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Award className="w-5 h-5 text-green-500" />
              My Achievements
            </h3>
            
            {data.achievements.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {data.achievements.map((achievement) => (
                  <div 
                    key={achievement.id}
                    className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      {achievement.icon === 'trophy' && <Trophy className="w-5 h-5 text-yellow-600" />}
                      {achievement.icon === 'star' && <Star className="w-5 h-5 text-blue-600" />}
                      {achievement.icon === 'zap' && <Zap className="w-5 h-5 text-green-600" />}
                      <span className="font-medium text-gray-900 dark:text-white">{achievement.title}</span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{achievement.description}</p>
                    <p className="text-xs text-yellow-600 dark:text-yellow-400 mt-1">Earned: ₹{achievement.amount.toLocaleString('en-IN')}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Award className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-2" />
                <p className="text-sm text-gray-500 dark:text-gray-400">No achievements yet. Keep working towards your goals!</p>
              </div>
            )}
          </div>

          {/* My Performance History */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-green-500" />
              My Performance History
            </h3>
            
            {data.history.length > 0 ? (
              <div className="space-y-3">
                {data.history.map((item) => (
                  <div 
                    key={item.id}
                    className={`flex items-center justify-between p-3 rounded-lg ${
                      item.type === 'review' 
                        ? 'bg-green-50 dark:bg-green-900/20'
                        : item.type === 'goal'
                        ? 'bg-blue-50 dark:bg-blue-900/20'
                        : 'bg-orange-50 dark:bg-orange-900/20'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        item.type === 'review' 
                          ? 'bg-green-500'
                          : item.type === 'goal'
                          ? 'bg-blue-500'
                          : 'bg-orange-500'
                      }`}>
                        {item.type === 'review' && <Star className="w-5 h-5 text-white" />}
                        {item.type === 'goal' && <Target className="w-5 h-5 text-white" />}
                        {item.type === 'incentive' && <Trophy className="w-5 h-5 text-white" />}
                      </div>
                      <div>
                        <span className="font-medium text-gray-900 dark:text-white">{item.title}</span>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{item.description}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`text-sm font-bold ${
                        item.type === 'review' 
                          ? 'text-green-600 dark:text-green-400'
                          : item.type === 'goal'
                          ? 'text-blue-600 dark:text-blue-400'
                          : 'text-orange-600 dark:text-orange-400'
                      }`}>
                        {item.status}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">{item.date}</div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <BarChart3 className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-2" />
                <p className="text-sm text-gray-500 dark:text-gray-400">No performance history available</p>
              </div>
            )}
          </div>

          {/* Quick Actions */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Activity className="w-5 h-5 text-green-500" />
              Quick Actions
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <button 
                onClick={handleSetNewGoal}
                className="p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-left"
              >
                <div className="flex items-center gap-2 mb-2">
                  <Plus className="w-5 h-5 text-green-500" />
                  <span className="font-medium text-gray-900 dark:text-white">Set New Goal</span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Create personal objectives</p>
              </button>
              
              <button 
                onClick={handleRequestReview}
                className="p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-left"
              >
                <div className="flex items-center gap-2 mb-2">
                  <MessageSquare className="w-5 h-5 text-blue-500" />
                  <span className="font-medium text-gray-900 dark:text-white">Request Review</span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Ask for performance feedback</p>
              </button>
              
              <button 
                onClick={handleViewTraining}
                className="p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-left"
              >
                <div className="flex items-center gap-2 mb-2">
                  <BookOpen className="w-5 h-5 text-purple-500" />
                  <span className="font-medium text-gray-900 dark:text-white">View Training</span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Access learning resources</p>
              </button>
              
              <button 
                onClick={handleClaimRewards}
                className="p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-left"
              >
                <div className="flex items-center gap-2 mb-2">
                  <Gift className="w-5 h-5 text-orange-500" />
                  <span className="font-medium text-gray-900 dark:text-white">Claim Rewards</span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">View available rewards</p>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
