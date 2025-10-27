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
  UserCheck,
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
  Eye,
  Trash2,
  Filter
} from 'lucide-react'

export default function HRPerformanceDashboard() {
  const router = useRouter()
  const [selectedTeam, setSelectedTeam] = useState('all')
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
                <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                  <UserCheck className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">HR Performance Management</span>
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

      {/* HR Controls */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Building2 className="w-5 h-5 text-blue-600" />
                <span className="font-medium text-blue-800 dark:text-blue-200">Team Management View</span>
              </div>
              <select 
                value={selectedTeam}
                onChange={(e) => setSelectedTeam(e.target.value)}
                className="p-2 border border-blue-200 rounded-md bg-white dark:bg-gray-700 text-sm"
              >
                <option value="all">All Teams</option>
                <option value="sales">Sales Team</option>
                <option value="support">Support Team</option>
                <option value="operations">Operations Team</option>
                <option value="management">Management Team</option>
              </select>
            </div>
            <div className="flex items-center gap-2">
              <select 
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="p-2 border border-blue-200 rounded-md bg-white dark:bg-gray-700 text-sm"
              >
                <option value="week">This Week</option>
                <option value="month">This Month</option>
                <option value="quarter">This Quarter</option>
                <option value="year">This Year</option>
              </select>
              <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm">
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
          {/* Team Performance Overview */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <UserCheck className="w-5 h-5 text-blue-500" />
              Team Performance Overview
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              <div className="p-4 bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-blue-800 dark:text-blue-200">Team Members</span>
                  <Users className="w-5 h-5 text-blue-600" />
                </div>
                <div className="text-2xl font-bold text-blue-900 dark:text-blue-100">24</div>
                <div className="text-xs text-blue-600 dark:text-blue-300">Active Reviews: 18</div>
              </div>
              
              <div className="p-4 bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-green-800 dark:text-green-200">Team Revenue</span>
                  <DollarSign className="w-5 h-5 text-green-600" />
                </div>
                <div className="text-2xl font-bold text-green-900 dark:text-green-100">₹8,50,000</div>
                <div className="text-xs text-green-600 dark:text-green-300">Target: ₹10,00,000 (85%)</div>
              </div>
              
              <div className="p-4 bg-gradient-to-r from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-purple-800 dark:text-purple-200">Avg Performance</span>
                  <Star className="w-5 h-5 text-purple-600" />
                </div>
                <div className="text-2xl font-bold text-purple-900 dark:text-purple-100">4.1/5.0</div>
                <div className="text-xs text-purple-600 dark:text-purple-300">Goal Achievement: 82%</div>
              </div>
              
              <div className="p-4 bg-gradient-to-r from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-orange-800 dark:text-orange-200">Incentives Paid</span>
                  <Trophy className="w-5 h-5 text-orange-600" />
                </div>
                <div className="text-2xl font-bold text-orange-900 dark:text-orange-100">₹45,000</div>
                <div className="text-xs text-orange-600 dark:text-orange-300">This Month</div>
              </div>
            </div>
          </div>

          {/* Team Members Performance */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Users className="w-5 h-5 text-blue-500" />
              Team Members Performance
            </h3>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-2">Employee</th>
                    <th className="text-left py-3 px-2">Role</th>
                    <th className="text-left py-3 px-2">Performance</th>
                    <th className="text-left py-3 px-2">Goals</th>
                    <th className="text-left py-3 px-2">Revenue</th>
                    <th className="text-left py-3 px-2">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b hover:bg-gray-50 dark:hover:bg-gray-700">
                    <td className="py-3 px-2">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                          <span className="text-green-600 font-bold text-sm">RK</span>
                        </div>
                        <div>
                          <div className="font-medium">Rajesh Kumar</div>
                          <div className="text-sm text-gray-500">Sales Executive</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-2">Sales</td>
                    <td className="py-3 px-2">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="font-bold">4.8</span>
                      </div>
                    </td>
                    <td className="py-3 px-2">
                      <div className="text-sm">
                        <div className="text-green-600 font-bold">8/10</div>
                        <div className="text-gray-500">80% Complete</div>
                      </div>
                    </td>
                    <td className="py-3 px-2">
                      <div className="text-sm">
                        <div className="font-bold">₹1,20,000</div>
                        <div className="text-green-600">+15%</div>
                      </div>
                    </td>
                    <td className="py-3 px-2">
                      <div className="flex items-center gap-1">
                        <button className="p-1 text-blue-500 hover:bg-blue-50 rounded">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="p-1 text-green-500 hover:bg-green-50 rounded">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button className="p-1 text-orange-500 hover:bg-orange-50 rounded">
                          <MessageSquare className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                  
                  <tr className="border-b hover:bg-gray-50 dark:hover:bg-gray-700">
                    <td className="py-3 px-2">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                          <span className="text-blue-600 font-bold text-sm">PS</span>
                        </div>
                        <div>
                          <div className="font-medium">Priya Sharma</div>
                          <div className="text-sm text-gray-500">Support Lead</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-2">Support</td>
                    <td className="py-3 px-2">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="font-bold">4.7</span>
                      </div>
                    </td>
                    <td className="py-3 px-2">
                      <div className="text-sm">
                        <div className="text-green-600 font-bold">7/8</div>
                        <div className="text-gray-500">87% Complete</div>
                      </div>
                    </td>
                    <td className="py-3 px-2">
                      <div className="text-sm">
                        <div className="font-bold">₹95,000</div>
                        <div className="text-green-600">+12%</div>
                      </div>
                    </td>
                    <td className="py-3 px-2">
                      <div className="flex items-center gap-1">
                        <button className="p-1 text-blue-500 hover:bg-blue-50 rounded">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="p-1 text-green-500 hover:bg-green-50 rounded">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button className="p-1 text-orange-500 hover:bg-orange-50 rounded">
                          <MessageSquare className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                  
                  <tr className="border-b hover:bg-gray-50 dark:hover:bg-gray-700">
                    <td className="py-3 px-2">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                          <span className="text-purple-600 font-bold text-sm">AS</span>
                        </div>
                        <div>
                          <div className="font-medium">Amit Singh</div>
                          <div className="text-sm text-gray-500">Operations Manager</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-2">Operations</td>
                    <td className="py-3 px-2">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="font-bold">4.6</span>
                      </div>
                    </td>
                    <td className="py-3 px-2">
                      <div className="text-sm">
                        <div className="text-green-600 font-bold">6/7</div>
                        <div className="text-gray-500">85% Complete</div>
                      </div>
                    </td>
                    <td className="py-3 px-2">
                      <div className="text-sm">
                        <div className="font-bold">₹1,05,000</div>
                        <div className="text-green-600">+8%</div>
                      </div>
                    </td>
                    <td className="py-3 px-2">
                      <div className="flex items-center gap-1">
                        <button className="p-1 text-blue-500 hover:bg-blue-50 rounded">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="p-1 text-green-500 hover:bg-green-50 rounded">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button className="p-1 text-orange-500 hover:bg-orange-50 rounded">
                          <MessageSquare className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Performance Reviews Management */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-blue-500" />
              Performance Reviews Management
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="p-4 border rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium">Pending Reviews</span>
                  <span className="bg-red-100 text-red-800 px-2 py-1 rounded-full text-sm">12</span>
                </div>
                <p className="text-sm text-gray-600">Reviews due this week</p>
                <button className="mt-2 text-blue-600 hover:text-blue-800 text-sm font-medium">
                  View Details →
                </button>
              </div>
              
              <div className="p-4 border rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium">Completed Reviews</span>
                  <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm">18</span>
                </div>
                <p className="text-sm text-gray-600">Reviews completed this month</p>
                <button className="mt-2 text-blue-600 hover:text-blue-800 text-sm font-medium">
                  View Details →
                </button>
              </div>
              
              <div className="p-4 border rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium">Overdue Reviews</span>
                  <span className="bg-orange-100 text-orange-800 px-2 py-1 rounded-full text-sm">3</span>
                </div>
                <p className="text-sm text-gray-600">Reviews past due date</p>
                <button className="mt-2 text-blue-600 hover:text-blue-800 text-sm font-medium">
                  View Details →
                </button>
              </div>
            </div>
          </div>

          {/* HR Actions */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Settings className="w-5 h-5 text-blue-500" />
              HR Actions
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <button className="p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                <div className="flex items-center gap-2 mb-2">
                  <Plus className="w-5 h-5 text-blue-500" />
                  <span className="font-medium">Schedule Review</span>
                </div>
                <p className="text-sm text-gray-600">Create new performance review</p>
              </button>
              
              <button className="p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                <div className="flex items-center gap-2 mb-2">
                  <Target className="w-5 h-5 text-green-500" />
                  <span className="font-medium">Set Team Goals</span>
                </div>
                <p className="text-sm text-gray-600">Define team objectives</p>
              </button>
              
              <button className="p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                <div className="flex items-center gap-2 mb-2">
                  <Trophy className="w-5 h-5 text-orange-500" />
                  <span className="font-medium">Manage Incentives</span>
                </div>
                <p className="text-sm text-gray-600">Configure rewards system</p>
              </button>
              
              <button className="p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                <div className="flex items-center gap-2 mb-2">
                  <BarChart3 className="w-5 h-5 text-purple-500" />
                  <span className="font-medium">Generate Reports</span>
                </div>
                <p className="text-sm text-gray-600">Create performance reports</p>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
