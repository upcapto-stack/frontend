'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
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
  Trash2
} from 'lucide-react'

export default function AdminPerformanceDashboard() {
  const router = useRouter()
  const [selectedStore, setSelectedStore] = useState('all')
  const [selectedPeriod, setSelectedPeriod] = useState('month')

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
                <option value="mumbai">Mumbai</option>
                <option value="delhi">Delhi</option>
                <option value="bangalore">Bangalore</option>
                <option value="chennai">Chennai</option>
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
                <div className="text-2xl font-bold text-blue-900 dark:text-blue-100">150</div>
                <div className="text-xs text-blue-600 dark:text-blue-300">Active Performance Reviews: 45</div>
              </div>
              
              <div className="p-4 bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-green-800 dark:text-green-200">Total Revenue</span>
                  <DollarSign className="w-5 h-5 text-green-600" />
                </div>
                <div className="text-2xl font-bold text-green-900 dark:text-green-100">₹45,00,000</div>
                <div className="text-xs text-green-600 dark:text-green-300">Target: ₹50,00,000 (90%)</div>
              </div>
              
              <div className="p-4 bg-gradient-to-r from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-purple-800 dark:text-purple-200">Average Performance</span>
                  <Star className="w-5 h-5 text-purple-600" />
                </div>
                <div className="text-2xl font-bold text-purple-900 dark:text-purple-100">4.2/5.0</div>
                <div className="text-xs text-purple-600 dark:text-purple-300">Goal Achievement: 78%</div>
              </div>
              
              <div className="p-4 bg-gradient-to-r from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-orange-800 dark:text-orange-200">Incentive Payout</span>
                  <Trophy className="w-5 h-5 text-orange-600" />
                </div>
                <div className="text-2xl font-bold text-orange-900 dark:text-orange-100">₹2,50,000</div>
                <div className="text-xs text-orange-600 dark:text-orange-300">This Month</div>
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
              <button 
                onClick={() => router.push('/performance/admin/stores/mumbai-001')}
                className="w-full flex items-center justify-between p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg hover:bg-yellow-100 dark:hover:bg-yellow-900/30 transition-colors cursor-pointer text-left"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">1</span>
                  </div>
                  <div>
                    <span className="font-medium">ETELIOS-MUMBAI-001</span>
                    <p className="text-sm text-gray-600 dark:text-gray-400">₹4,20,000 (105%)</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-yellow-500" />
                  <span className="text-sm font-bold text-yellow-600">🏆</span>
                </div>
              </button>
              
              <button 
                onClick={() => router.push('/performance/admin/stores/delhi-002')}
                className="w-full flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors cursor-pointer text-left"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gray-400 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">2</span>
                  </div>
                  <div>
                    <span className="font-medium">ETELIOS-DELHI-002</span>
                    <p className="text-sm text-gray-600 dark:text-gray-400">₹3,80,000 (95%)</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-gray-500" />
                  <span className="text-sm font-bold text-gray-600 dark:text-gray-400">🥈</span>
                </div>
              </button>
              
              <button 
                onClick={() => router.push('/performance/admin/stores/bangalore-003')}
                className="w-full flex items-center justify-between p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg hover:bg-orange-100 dark:hover:bg-orange-900/30 transition-colors cursor-pointer text-left"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">3</span>
                  </div>
                  <div>
                    <span className="font-medium">ETELIOS-BANGALORE-003</span>
                    <p className="text-sm text-gray-600 dark:text-gray-400">₹3,50,000 (87%)</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-orange-500" />
                  <span className="text-sm font-bold text-orange-600">🥉</span>
                </div>
              </button>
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
                  <button 
                    onClick={() => router.push('/performance/admin/employees/rajesh-kumar')}
                    className="w-full flex items-center justify-between p-2 bg-green-50 dark:bg-green-900/20 rounded hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors cursor-pointer text-left"
                  >
                    <div className="flex items-center gap-2">
                      <Star className="w-4 h-4 text-green-500" />
                      <span className="text-sm">Rajesh Kumar (Mumbai)</span>
                    </div>
                    <span className="text-sm font-bold text-green-600">4.8/5.0</span>
                  </button>
                  <button 
                    onClick={() => router.push('/performance/admin/employees/priya-sharma')}
                    className="w-full flex items-center justify-between p-2 bg-green-50 dark:bg-green-900/20 rounded hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors cursor-pointer text-left"
                  >
                    <div className="flex items-center gap-2">
                      <Star className="w-4 h-4 text-green-500" />
                      <span className="text-sm">Priya Sharma (Delhi)</span>
                    </div>
                    <span className="text-sm font-bold text-green-600">4.7/5.0</span>
                  </button>
                  <button 
                    onClick={() => router.push('/performance/admin/employees/amit-singh')}
                    className="w-full flex items-center justify-between p-2 bg-green-50 dark:bg-green-900/20 rounded hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors cursor-pointer text-left"
                  >
                    <div className="flex items-center gap-2">
                      <Star className="w-4 h-4 text-green-500" />
                      <span className="text-sm">Amit Singh (Bangalore)</span>
                    </div>
                    <span className="text-sm font-bold text-green-600">4.6/5.0</span>
                  </button>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold mb-3 text-red-800 dark:text-red-200">Needs Improvement</h4>
                <div className="space-y-2">
                  <button 
                    onClick={() => router.push('/performance/admin/employees/suresh-patel')}
                    className="w-full flex items-center justify-between p-2 bg-red-50 dark:bg-red-900/20 rounded hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors cursor-pointer text-left"
                  >
                    <div className="flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-red-500" />
                      <span className="text-sm">Suresh Patel (Chennai)</span>
                    </div>
                    <span className="text-sm font-bold text-red-600">2.8/5.0</span>
                  </button>
                  <button 
                    onClick={() => router.push('/performance/admin/employees/ravi-kumar')}
                    className="w-full flex items-center justify-between p-2 bg-red-50 dark:bg-red-900/20 rounded hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors cursor-pointer text-left"
                  >
                    <div className="flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-red-500" />
                      <span className="text-sm">Ravi Kumar (Pune)</span>
                    </div>
                    <span className="text-sm font-bold text-red-600">3.1/5.0</span>
                  </button>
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
