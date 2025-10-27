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

export default function EmployeePerformanceDashboard() {
  const router = useRouter()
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
                <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
                  <User className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">My Performance</span>
              </Link>
            </div>
            <div className="flex items-center space-x-2 sm:space-x-4">
              <button className="p-2 text-gray-400 hover:text-gray-500 dark:hover:text-gray-300">
                <Bell className="w-5 h-5" />
              </button>
              <button className="p-2 text-gray-400 hover:text-gray-500 dark:hover:text-gray-300">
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
                Welcome back, Rajesh Kumar! 👋
              </div>
            </div>
            <div className="flex items-center gap-2">
              <select 
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="p-2 border border-green-200 rounded-md bg-white dark:bg-gray-700 text-sm"
              >
                <option value="week">This Week</option>
                <option value="month">This Month</option>
                <option value="quarter">This Quarter</option>
                <option value="year">This Year</option>
              </select>
              <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm">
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
                <div className="text-2xl font-bold text-green-900 dark:text-green-100">4.8/5.0</div>
                <div className="text-xs text-green-600 dark:text-green-300">Excellent Performance</div>
              </div>
              
              <div className="p-4 bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-blue-800 dark:text-blue-200">My Revenue</span>
                  <DollarSign className="w-5 h-5 text-blue-600" />
                </div>
                <div className="text-2xl font-bold text-blue-900 dark:text-blue-100">₹1,20,000</div>
                <div className="text-xs text-blue-600 dark:text-blue-300">Target: ₹1,00,000 (120%)</div>
              </div>
              
              <div className="p-4 bg-gradient-to-r from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-purple-800 dark:text-purple-200">Goals Achieved</span>
                  <Target className="w-5 h-5 text-purple-600" />
                </div>
                <div className="text-2xl font-bold text-purple-900 dark:text-purple-100">8/10</div>
                <div className="text-xs text-purple-600 dark:text-purple-300">80% Complete</div>
              </div>
              
              <div className="p-4 bg-gradient-to-r from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-orange-800 dark:text-orange-200">Incentives Earned</span>
                  <Trophy className="w-5 h-5 text-orange-600" />
                </div>
                <div className="text-2xl font-bold text-orange-900 dark:text-orange-100">₹15,000</div>
                <div className="text-xs text-orange-600 dark:text-orange-300">This Month</div>
              </div>
            </div>
          </div>

          {/* My Goals */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Target className="w-5 h-5 text-green-500" />
              My Goals
            </h3>
            
            <div className="space-y-4">
              <div className="p-4 border rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium">Monthly Sales Target</h4>
                  <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm">Completed</span>
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{width: '100%'}}></div>
                  </div>
                  <span className="text-sm font-bold text-green-600">100%</span>
                </div>
                <p className="text-sm text-gray-600">Target: ₹1,00,000 | Achieved: ₹1,20,000</p>
              </div>
              
              <div className="p-4 border rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium">Customer Satisfaction</h4>
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm">In Progress</span>
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{width: '75%'}}></div>
                  </div>
                  <span className="text-sm font-bold text-blue-600">75%</span>
                </div>
                <p className="text-sm text-gray-600">Target: 4.5/5.0 | Current: 4.2/5.0</p>
              </div>
              
              <div className="p-4 border rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium">Skill Development</h4>
                  <span className="bg-orange-100 text-orange-800 px-2 py-1 rounded-full text-sm">In Progress</span>
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div className="bg-orange-500 h-2 rounded-full" style={{width: '60%'}}></div>
                  </div>
                  <span className="text-sm font-bold text-orange-600">60%</span>
                </div>
                <p className="text-sm text-gray-600">Complete 2 training courses this month</p>
              </div>
            </div>
          </div>

          {/* My Achievements */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Award className="w-5 h-5 text-green-500" />
              My Achievements
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200">
                <div className="flex items-center gap-2 mb-2">
                  <Trophy className="w-5 h-5 text-yellow-600" />
                  <span className="font-medium">Top Performer</span>
                </div>
                <p className="text-sm text-gray-600">Achieved highest sales this month</p>
                <p className="text-xs text-yellow-600 mt-1">Earned: ₹5,000</p>
              </div>
              
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200">
                <div className="flex items-center gap-2 mb-2">
                  <Star className="w-5 h-5 text-blue-600" />
                  <span className="font-medium">Customer Champion</span>
                </div>
                <p className="text-sm text-gray-600">Maintained 4.8+ customer rating</p>
                <p className="text-xs text-blue-600 mt-1">Earned: ₹3,000</p>
              </div>
              
              <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200">
                <div className="flex items-center gap-2 mb-2">
                  <Zap className="w-5 h-5 text-green-600" />
                  <span className="font-medium">Goal Crusher</span>
                </div>
                <p className="text-sm text-gray-600">Exceeded monthly targets by 20%</p>
                <p className="text-xs text-green-600 mt-1">Earned: ₹7,000</p>
              </div>
            </div>
          </div>

          {/* My Performance History */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-green-500" />
              My Performance History
            </h3>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                    <Star className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <span className="font-medium">Monthly Review - December 2024</span>
                    <p className="text-sm text-gray-600">Rating: 4.8/5.0 | Excellent Performance</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-bold text-green-600">Completed</div>
                  <div className="text-xs text-gray-500">Dec 15, 2024</div>
                </div>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                    <Target className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <span className="font-medium">Goal Achievement - November 2024</span>
                    <p className="text-sm text-gray-600">Achieved 9/10 goals | 90% completion</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-bold text-blue-600">Completed</div>
                  <div className="text-xs text-gray-500">Nov 30, 2024</div>
                </div>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center">
                    <Trophy className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <span className="font-medium">Incentive Payout - November 2024</span>
                    <p className="text-sm text-gray-600">Received ₹12,000 in incentives</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-bold text-orange-600">Paid</div>
                  <div className="text-xs text-gray-500">Dec 1, 2024</div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Activity className="w-5 h-5 text-green-500" />
              Quick Actions
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <button className="p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                <div className="flex items-center gap-2 mb-2">
                  <Plus className="w-5 h-5 text-green-500" />
                  <span className="font-medium">Set New Goal</span>
                </div>
                <p className="text-sm text-gray-600">Create personal objectives</p>
              </button>
              
              <button className="p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                <div className="flex items-center gap-2 mb-2">
                  <MessageSquare className="w-5 h-5 text-blue-500" />
                  <span className="font-medium">Request Review</span>
                </div>
                <p className="text-sm text-gray-600">Ask for performance feedback</p>
              </button>
              
              <button className="p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                <div className="flex items-center gap-2 mb-2">
                  <BookOpen className="w-5 h-5 text-purple-500" />
                  <span className="font-medium">View Training</span>
                </div>
                <p className="text-sm text-gray-600">Access learning resources</p>
              </button>
              
              <button className="p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                <div className="flex items-center gap-2 mb-2">
                  <Gift className="w-5 h-5 text-orange-500" />
                  <span className="font-medium">Claim Rewards</span>
                </div>
                <p className="text-sm text-gray-600">View available rewards</p>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
