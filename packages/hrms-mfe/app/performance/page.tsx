'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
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
  ArrowUp,
  ArrowDown,
  Eye,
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
  ArrowLeft,
  Menu,
  X
} from 'lucide-react'

export default function PerformanceManagementPage() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const router = useRouter()

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <button 
                onClick={() => router.push('/')}
                className="mr-3 p-2 text-gray-400 hover:text-gray-500 dark:hover:text-gray-300 lg:hidden"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <Link href="/" className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
                  <Award className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-gray-900 dark:text-white">Performance Management</span>
              </Link>
            </div>
            <div className="flex items-center space-x-2 sm:space-x-4">
              <button 
                onClick={() => router.push('/performance/notifications')}
                className="p-2 text-gray-400 hover:text-gray-500 dark:hover:text-gray-300"
              >
                <Bell className="w-5 h-5" />
              </button>
              <button 
                onClick={() => router.push('/performance/settings')}
                className="p-2 text-gray-400 hover:text-gray-500 dark:hover:text-gray-300"
              >
                <Settings className="w-5 h-5" />
              </button>
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 text-gray-400 hover:text-gray-500 dark:hover:text-gray-300"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Role-based Navigation */}
      <div className="bg-white dark:bg-gray-800 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Role Selector */}
          <div className="py-4 border-b">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Select Role:</span>
                <div className="flex gap-2">
                  <Link
                    href="/performance/admin"
                    className="px-3 py-1 bg-red-100 text-red-700 rounded-md text-sm hover:bg-red-200 transition-colors"
                  >
                    Admin
                  </Link>
                  <Link
                    href="/performance/hr"
                    className="px-3 py-1 bg-blue-100 text-blue-700 rounded-md text-sm hover:bg-blue-200 transition-colors"
                  >
                    HR
                  </Link>
                  <Link
                    href="/performance/employee"
                    className="px-3 py-1 bg-green-100 text-green-700 rounded-md text-sm hover:bg-green-200 transition-colors"
                  >
                    Employee
                  </Link>
                </div>
              </div>
              <Link
                href="/performance/role-selector"
                className="text-sm text-orange-600 hover:text-orange-800 font-medium"
              >
                Choose Role →
              </Link>
            </div>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden lg:flex space-x-8">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
              { id: 'goals', label: 'Goals', icon: Target },
              { id: 'reviews', label: 'Reviews', icon: Star },
              { id: 'incentives', label: 'Incentives', icon: Trophy },
              { id: 'analytics', label: 'Analytics', icon: TrendingUp }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-orange-500 text-orange-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>
          
          {/* Mobile Navigation */}
          <div className={`lg:hidden ${isMobileMenuOpen ? 'block' : 'hidden'}`}>
            <nav className="flex flex-col space-y-2 py-4">
              {[
                { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
                { id: 'goals', label: 'Goals', icon: Target },
                { id: 'reviews', label: 'Reviews', icon: Star },
                { id: 'incentives', label: 'Incentives', icon: Trophy },
                { id: 'analytics', label: 'Analytics', icon: TrendingUp }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id)
                    setIsMobileMenuOpen(false)
                  }}
                  className={`flex items-center space-x-3 py-3 px-4 rounded-lg font-medium text-sm ${
                    activeTab === tab.id
                      ? 'bg-orange-50 text-orange-600 dark:bg-orange-900/20'
                      : 'text-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'
                  }`}
                >
                  <tab.icon className="w-5 h-5" />
                  <span>{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'dashboard' && <DashboardContent />}
        {activeTab === 'goals' && <GoalsContent />}
        {activeTab === 'reviews' && <ReviewsContent />}
        {activeTab === 'incentives' && <IncentivesContent />}
        {activeTab === 'analytics' && <AnalyticsContent />}
      </div>
    </div>
  )
}

// Dashboard Content Component
function DashboardContent() {
  const router = useRouter()
  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-blue-800 dark:text-blue-200">Current Month</p>
              <p className="text-2xl font-bold text-blue-900 dark:text-blue-100">₹2.5L</p>
              <p className="text-xs text-blue-600 dark:text-blue-300">Revenue (83% of target)</p>
            </div>
              <TrendingUp className="h-8 w-8 text-blue-600" />
          </div>
          <div className="mt-4">
            <div className="w-full bg-blue-200 rounded-full h-2">
              <div className="bg-blue-600 h-2 rounded-full" style={{width: '83%'}}></div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-green-800 dark:text-green-200">Daily Average</p>
              <p className="text-2xl font-bold text-green-900 dark:text-green-100">₹8K</p>
              <p className="text-xs text-green-600 dark:text-green-300">45 customers/day</p>
            </div>
            <Target className="h-8 w-8 text-green-600" />
          </div>
          <div className="mt-4">
            <div className="w-full bg-green-200 rounded-full h-2">
              <div className="bg-green-600 h-2 rounded-full" style={{width: '90%'}}></div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-purple-800 dark:text-purple-200">Performance</p>
              <p className="text-2xl font-bold text-purple-900 dark:text-purple-100">4.2/5</p>
              <p className="text-xs text-purple-600 dark:text-purple-300">⭐ Excellent rating</p>
            </div>
            <BarChart3 className="h-8 w-8 text-purple-600" />
          </div>
          <div className="mt-4">
            <div className="w-full bg-purple-200 rounded-full h-2">
              <div className="bg-purple-600 h-2 rounded-full" style={{width: '84%'}}></div>
            </div>
                </div>
        </div>

        <div className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border border-orange-200 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-orange-800 dark:text-orange-200">Ranking</p>
              <p className="text-2xl font-bold text-orange-900 dark:text-orange-100">#3</p>
              <p className="text-xs text-orange-600 dark:text-orange-300">of 12 stores</p>
            </div>
            <Trophy className="h-8 w-8 text-orange-600" />
          </div>
          <div className="mt-4">
            <div className="w-full bg-orange-200 rounded-full h-2">
              <div className="bg-orange-600 h-2 rounded-full" style={{width: '75%'}}></div>
            </div>
          </div>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-orange-500" />
          Performance Metrics - Real Time
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Revenue</span>
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                +12.5%
              </span>
            </div>
            <div className="text-2xl font-bold">₹2,45,000</div>
            <div className="text-sm text-gray-500">Target: ₹3,00,000 (81.7%)</div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-green-500 h-2 rounded-full" style={{width: '82%'}}></div>
            </div>
                </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Customers</span>
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                +8.2%
              </span>
            </div>
            <div className="text-2xl font-bold">1,350</div>
            <div className="text-sm text-gray-500">Target: 1,500 (90%)</div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-blue-500 h-2 rounded-full" style={{width: '90%'}}></div>
            </div>
                </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Items Sold</span>
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                +15.3%
              </span>
            </div>
            <div className="text-2xl font-bold">2,890</div>
            <div className="text-sm text-gray-500">Target: 3,200 (90.3%)</div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-purple-500 h-2 rounded-full" style={{width: '90%'}}></div>
            </div>
                </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Conversion</span>
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                +3.2%
              </span>
            </div>
            <div className="text-2xl font-bold">78.5%</div>
            <div className="text-sm text-gray-500">Target: 80% (98.1%)</div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-orange-500 h-2 rounded-full" style={{width: '98%'}}></div>
            </div>
          </div>
        </div>
      </div>

      {/* Daily Performance Breakdown */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <Calendar className="w-5 h-5 text-orange-500" />
          Daily Performance Breakdown
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Sales Metrics</h4>
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <span className="font-medium">Revenue</span>
                <span className="font-bold text-green-600">₹8,500</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <span className="font-medium">Customers</span>
                <span className="font-bold text-blue-600">45</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <span className="font-medium">Bills</span>
                <span className="font-bold text-purple-600">42</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <span className="font-medium">Items</span>
                <span className="font-bold text-orange-600">89</span>
              </div>
            </div>
                </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Telephone Metrics</h4>
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <span className="font-medium">Dials</span>
                <span className="font-bold">25</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <span className="font-medium">Connected</span>
                <span className="font-bold text-green-600">18 (72%)</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <span className="font-medium">Bookings</span>
                <span className="font-bold text-blue-600">8 (44%)</span>
                </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <span className="font-medium">QA Score</span>
                <span className="font-bold text-purple-600">85/100</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-6 p-4 bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-semibold text-green-800 dark:text-green-200">Performance Rating</h4>
              <p className="text-sm text-green-600 dark:text-green-300">🟢 EXCELLENT (85%) • Target Achievement: 85%</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-green-600">₹425</div>
              <p className="text-sm text-green-600">Daily Rewards</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <Activity className="w-5 h-5 text-orange-500" />
          Quick Actions
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Link href="/performance/goals" className="flex flex-col items-center p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            <Target className="w-6 h-6 text-orange-500 mb-2" />
            <span className="text-sm font-medium">Set Goals</span>
          </Link>
          <Link href="/performance/reviews" className="flex flex-col items-center p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            <Users className="w-6 h-6 text-blue-500 mb-2" />
            <span className="text-sm font-medium">Team Review</span>
          </Link>
          <Link href="/performance/incentives" className="flex flex-col items-center p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            <Award className="w-6 h-6 text-green-500 mb-2" />
            <span className="text-sm font-medium">Rewards</span>
          </Link>
          <Link href="/performance/analytics" className="flex flex-col items-center p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            <BarChart3 className="w-6 h-6 text-purple-500 mb-2" />
            <span className="text-sm font-medium">Analytics</span>
          </Link>
        </div>
      </div>
    </div>
  )
}

// Goals Content Component
function GoalsContent() {
  const router = useRouter()
  return (
    <div className="space-y-6">
      {/* Current Goals */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
            <Target className="w-5 h-5 text-orange-500" />
            Current Goals (January 2024)
          </h3>
          <Link href="/performance/goals" className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Set New Goal
          </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-4 border rounded-lg bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20">
            <div className="flex justify-between items-center mb-2">
              <span className="font-medium">Revenue Target</span>
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                80%
              </span>
            </div>
            <div className="text-2xl font-bold text-blue-900 dark:text-blue-100">₹3,00,000</div>
            <div className="mt-2">
              <div className="w-full bg-blue-200 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{width: '80%'}}></div>
              </div>
            </div>
            <div className="flex gap-2 mt-3">
              <button 
                onClick={() => router.push('/performance/goals')}
                className="flex items-center gap-1 px-3 py-1 text-xs border rounded hover:bg-gray-50"
              >
                <Edit className="w-3 h-3" />
                Edit
              </button>
              <button 
                onClick={() => router.push('/performance/goals?tab=history')}
                className="flex items-center gap-1 px-3 py-1 text-xs border rounded hover:bg-gray-50"
              >
                <TrendingUp className="w-3 h-3" />
                History
              </button>
            </div>
                </div>

          <div className="p-4 border rounded-lg bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20">
            <div className="flex justify-between items-center mb-2">
              <span className="font-medium">Customer Target</span>
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                90%
              </span>
            </div>
            <div className="text-2xl font-bold text-green-900 dark:text-green-100">1,500</div>
            <div className="mt-2">
              <div className="w-full bg-green-200 rounded-full h-2">
                <div className="bg-green-600 h-2 rounded-full" style={{width: '90%'}}></div>
              </div>
            </div>
            <div className="flex gap-2 mt-3">
              <button 
                onClick={() => router.push('/performance/goals')}
                className="flex items-center gap-1 px-3 py-1 text-xs border rounded hover:bg-gray-50"
              >
                <Edit className="w-3 h-3" />
                Edit
              </button>
              <button 
                onClick={() => router.push('/performance/goals?tab=history')}
                className="flex items-center gap-1 px-3 py-1 text-xs border rounded hover:bg-gray-50"
              >
                <TrendingUp className="w-3 h-3" />
                History
              </button>
            </div>
          </div>
                </div>
              </div>

      {/* Weekly Goals */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <Calendar className="w-5 h-5 text-green-500" />
          Weekly Goals
        </h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <div>
                <span className="font-medium">Week 1: ₹75,000</span>
                <p className="text-sm text-green-600">✅ Complete</p>
              </div>
            </div>
            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
              100%
            </span>
              </div>

          <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-blue-600" />
              <div>
                <span className="font-medium">Week 3: ₹75,000</span>
                <p className="text-sm text-blue-600">🔄 In Progress - ₹60,000/₹75,000</p>
              </div>
            </div>
            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
              80%
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

// Reviews Content Component
function ReviewsContent() {
  return (
    <div className="space-y-6">
      {/* Performance Review Dashboard */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <Star className="w-5 h-5 text-orange-500" />
          Performance Review Dashboard
        </h3>
        <p className="text-gray-600 dark:text-gray-300 mb-6">Employee: Rajesh Kumar (EMP001) • Period: Jan 2024 • Manager: Priya Sharma</p>
        
        <div className="p-6 bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 rounded-lg mb-6">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Award className="w-6 h-6 text-yellow-500" />
              <h3 className="text-2xl font-bold text-green-800 dark:text-green-200">EXCELLENT (4.2/5.0)</h3>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
              <div className="bg-gradient-to-r from-green-400 to-blue-500 h-3 rounded-full" style={{width: '84%'}}></div>
            </div>
            <p className="text-sm text-green-600 dark:text-green-300">Above Target Performance • Consistent Growth • Team Player</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 border rounded-lg bg-green-50 dark:bg-green-900/20">
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium">Revenue Achievement</span>
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                105%
              </span>
            </div>
            <div className="text-lg font-bold text-green-600">₹3,15,000</div>
            <div className="text-sm text-gray-600">Target: ₹3,00,000</div>
          </div>
          
          <div className="p-4 border rounded-lg bg-blue-50 dark:bg-blue-900/20">
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium">Customer Service</span>
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                92%
              </span>
            </div>
            <div className="text-lg font-bold text-blue-600">1,380</div>
            <div className="text-sm text-gray-600">Target: 1,500</div>
          </div>
          
          <div className="p-4 border rounded-lg bg-purple-50 dark:bg-purple-900/20">
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium">Conversion Rate</span>
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                85%
              </span>
                        </div>
            <div className="text-lg font-bold text-purple-600">85%</div>
            <div className="text-sm text-gray-600">Target: 80%</div>
                        </div>
          
          <div className="p-4 border rounded-lg bg-orange-50 dark:bg-orange-900/20">
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium">Attendance</span>
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                98%
              </span>
            </div>
            <div className="text-lg font-bold text-orange-600">29/30</div>
            <div className="text-sm text-gray-600">Days Present</div>
          </div>
        </div>
      </div>

      {/* Review Comments */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-orange-500" />
          Review Comments & Feedback
        </h3>
        
              <div className="space-y-4">
          <div className="p-4 border-l-4 border-blue-500 bg-blue-50 dark:bg-blue-900/20 rounded-r-lg">
            <div className="flex items-center gap-2 mb-2">
              <Users className="w-5 h-5 text-blue-600" />
              <span className="font-semibold text-blue-800 dark:text-blue-200">Manager Feedback</span>
            </div>
            <p className="text-gray-700 dark:text-gray-300 mb-2">
              "Rajesh has shown exceptional performance this month. His customer service skills have improved significantly, and he consistently exceeds targets. He's a valuable team member and shows great leadership potential."
            </p>
            <div className="flex items-center gap-4 text-sm text-gray-500">
              <span>Priya Sharma, Store Manager</span>
              <span>•</span>
              <span>January 15, 2024</span>
                  </div>
                </div>

          <div className="p-4 border-l-4 border-green-500 bg-green-50 dark:bg-green-900/20 rounded-r-lg">
            <div className="flex items-center gap-2 mb-2">
              <Star className="w-5 h-5 text-green-600" />
              <span className="font-semibold text-green-800 dark:text-green-200">Employee Self-Assessment</span>
            </div>
            <p className="text-gray-700 dark:text-gray-300 mb-2">
              "I'm proud of my performance this month. I've focused on improving my product knowledge and customer service skills. I've also helped train new team members and contributed to team goals."
            </p>
            <div className="flex items-center gap-4 text-sm text-gray-500">
              <span>Rajesh Kumar</span>
              <span>•</span>
              <span>January 14, 2024</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Incentives Content Component
function IncentivesContent() {
  return (
    <div className="space-y-6">
      {/* Incentive Dashboard */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <Trophy className="w-5 h-5 text-orange-500" />
          Incentive Dashboard
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 rounded-lg">
            <div className="text-center">
              <h4 className="text-2xl font-bold text-green-800 dark:text-green-200">₹12,500</h4>
              <p className="text-sm text-green-600 dark:text-green-300">Current Month Incentives</p>
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 mt-2">
                Approved ✅
              </span>
                  </div>
                </div>

          <div className="p-6 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg">
            <div className="text-center">
              <h4 className="text-2xl font-bold text-purple-800 dark:text-purple-200">3</h4>
              <p className="text-sm text-purple-600 dark:text-purple-300">Spins Available</p>
              <p className="text-xs text-purple-500 mt-1">Last Spin: ₹500 Cash Reward</p>
            </div>
          </div>
        </div>
      </div>

      {/* Incentive Breakdown */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Incentive Breakdown</h3>
        <div className="space-y-4">
          <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <span className="font-medium">Revenue Incentive</span>
            <span className="font-bold text-green-600">₹8,500 (85% of target achieved)</span>
          </div>
          <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <span className="font-medium">Customer Incentive</span>
            <span className="font-bold text-blue-600">₹2,000 (90% of target achieved)</span>
          </div>
          <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <span className="font-medium">Product Incentive</span>
            <span className="font-bold text-purple-600">₹1,500 (95% of target achieved)</span>
          </div>
          <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <span className="font-medium">Quality Incentive</span>
            <span className="font-bold text-orange-600">₹500 (QA Score: 85+)</span>
                  </div>
                </div>
              </div>

      {/* Rewards & Recognition */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <Award className="w-5 h-5 text-orange-500" />
          Rewards & Recognition
        </h3>
              <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 border rounded-lg">
              <h4 className="font-semibold mb-3">Achievements This Month</h4>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Trophy className="w-4 h-4 text-yellow-500" />
                  <span className="text-sm">Top Performer (Week 2)</span>
                  <span className="text-sm font-bold text-green-600">+₹2,000</span>
                </div>
                <div className="flex items-center gap-2">
                  <Target className="w-4 h-4 text-blue-500" />
                  <span className="text-sm">Target Achiever (Monthly)</span>
                  <span className="text-sm font-bold text-green-600">+₹1,500</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-purple-500" />
                  <span className="text-sm">Team Player Award</span>
                  <span className="text-sm font-bold text-green-600">+₹1,000</span>
                </div>
                  </div>
                </div>

            <div className="p-4 border rounded-lg">
              <h4 className="font-semibold mb-3">Available Rewards</h4>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Points Balance</span>
                  <span className="font-bold text-orange-600">2,500 points</span>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between items-center text-sm">
                    <span>🎁 Gift Vouchers (500 points each)</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span>🎁 Extra Leave (1,000 points)</span>
                </div>
                  <div className="flex justify-between items-center text-sm">
                    <span>🎁 Training Course (1,500 points)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Analytics Content Component
function AnalyticsContent() {
  const router = useRouter()
  
  const handleGenerateReport = () => {
    alert('Report generation feature coming soon!')
  }
  
  const handlePreviewReport = () => {
    alert('Report preview feature coming soon!')
  }
  
  return (
    <div className="space-y-6">
      {/* Performance Trends */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-orange-500" />
          Performance Trends (Last 6 Months)
        </h3>
        
        <div className="space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium">Revenue Trend</span>
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                ↗️ +15%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-gradient-to-r from-green-400 to-green-600 h-2 rounded-full" style={{width: '85%'}}></div>
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium">Customer Trend</span>
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                ↗️ +8%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-gradient-to-r from-blue-400 to-blue-600 h-2 rounded-full" style={{width: '90%'}}></div>
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium">Conversion Trend</span>
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                ↗️ +12%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-gradient-to-r from-purple-400 to-purple-600 h-2 rounded-full" style={{width: '78%'}}></div>
            </div>
          </div>
        </div>
      </div>

      {/* Comparative Analysis */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Comparative Analysis</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-4 border rounded-lg">
            <h4 className="font-semibold mb-3">Store Comparison</h4>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm">Your Store: ETELIOS-MUMBAI-001</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Revenue: ₹3,15,000</span>
                <span className="text-sm font-bold text-blue-600">(Rank: #3 of 12 stores)</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Customer Count: 1,380</span>
                <span className="text-sm font-bold text-green-600">(Rank: #2 of 12 stores)</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Conversion: 85%</span>
                <span className="text-sm font-bold text-purple-600">(Rank: #1 of 12 stores)</span>
              </div>
            </div>
          </div>
          
          <div className="p-4 border rounded-lg">
            <h4 className="font-semibold mb-3">Team Comparison</h4>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm">Revenue: +15% above team average</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Customer Service: +8% above team average</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Conversion: +12% above team average</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Report Generation */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Report Generation</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Report Type</label>
              <select className="w-full p-2 border rounded-md bg-white dark:bg-gray-700">
                <option>Performance Summary</option>
                <option>Detailed Analysis</option>
                <option>Custom Report</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Period</label>
              <select className="w-full p-2 border rounded-md bg-white dark:bg-gray-700">
                <option>Last Month</option>
                <option>Last Quarter</option>
                <option>Custom Range</option>
              </select>
            </div>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Format</label>
              <select className="w-full p-2 border rounded-md bg-white dark:bg-gray-700">
                <option>PDF</option>
                <option>Excel</option>
                <option>CSV</option>
                <option>Email</option>
              </select>
            </div>
            
            <div className="flex gap-2">
              <button 
                onClick={handleGenerateReport}
                className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                Generate Report
              </button>
              <button 
                onClick={handlePreviewReport}
                className="border border-gray-300 hover:bg-gray-50 px-4 py-2 rounded-lg"
              >
                Preview
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}