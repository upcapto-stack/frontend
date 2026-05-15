'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { 
  Target, 
  Calendar, 
  TrendingUp, 
  CheckCircle, 
  Clock, 
  AlertCircle,
  Plus,
  Edit,
  Trash2,
  Star,
  Award,
  BookOpen,
  Users,
  Settings,
  ArrowLeft
} from 'lucide-react'

export default function GoalManagement() {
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
                className="mr-3 p-2 text-gray-400 hover:text-gray-500 dark:hover:text-gray-300"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <Link href="/performance" className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
                  <Target className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">Goal Setting & Management</span>
              </Link>
            </div>
            <button 
              onClick={() => router.push('/performance/goals/create')}
              className="bg-orange-500 hover:bg-orange-600 text-white px-3 sm:px-4 py-2 rounded-lg flex items-center gap-2 text-sm sm:text-base"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Set New Goal</span>
              <span className="sm:hidden">New</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
        <div className="space-y-4 sm:space-y-6">
          {/* Current Goals */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <Target className="w-5 h-5 text-orange-500" />
                Current Goals (January 2024)
              </h3>
              <button 
                onClick={() => router.push('/performance/goals/create')}
                className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Set New Goal
              </button>
            </div>
            
            <div className="space-y-6">
              {/* Monthly Targets */}
              <div className="space-y-4">
                <h4 className="font-semibold text-lg flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-blue-500" />
                  Monthly Targets
                </h4>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                        onClick={() => router.push('/performance/goals/edit')}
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
                        onClick={() => router.push('/performance/goals/edit')}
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
                  
                  <div className="p-4 border rounded-lg bg-gradient-to-r from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium">Items Target</span>
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        90%
                      </span>
                    </div>
                    <div className="text-2xl font-bold text-purple-900 dark:text-purple-100">3,200</div>
                    <div className="mt-2">
                      <div className="w-full bg-purple-200 rounded-full h-2">
                        <div className="bg-purple-600 h-2 rounded-full" style={{width: '90%'}}></div>
                      </div>
                    </div>
                    <div className="flex gap-2 mt-3">
                      <button 
                        onClick={() => router.push('/performance/goals/edit')}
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
                  
                  <div className="p-4 border rounded-lg bg-gradient-to-r from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium">Conversion Target</span>
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        98%
                      </span>
                    </div>
                    <div className="text-2xl font-bold text-orange-900 dark:text-orange-100">80%</div>
                    <div className="mt-2">
                      <div className="w-full bg-orange-200 rounded-full h-2">
                        <div className="bg-orange-600 h-2 rounded-full" style={{width: '98%'}}></div>
                      </div>
                    </div>
                    <div className="flex gap-2 mt-3">
                      <button 
                        onClick={() => router.push('/performance/goals/edit')}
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
              <div className="space-y-4">
                <h4 className="font-semibold text-lg flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-green-500" />
                  Weekly Goals
                </h4>
                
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
                  
                  <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <div>
                        <span className="font-medium">Week 2: ₹75,000</span>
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
                  
                  <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center gap-3">
                      <AlertCircle className="w-5 h-5 text-gray-400" />
            <div>
                        <span className="font-medium">Week 4: ₹75,000</span>
                        <p className="text-sm text-gray-500">⏳ Pending</p>
                      </div>
                    </div>
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                      0%
                    </span>
                  </div>
                </div>
              </div>

              {/* Skill Development Goals */}
              <div className="space-y-4">
                <h4 className="font-semibold text-lg flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-purple-500" />
                  Skill Development Goals
                </h4>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 border rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium">Product Knowledge</span>
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        85%
                      </span>
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">Target: 90%</div>
                    <div className="mt-2">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-blue-600 h-2 rounded-full" style={{width: '85%'}}></div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-4 border rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium">Customer Service</span>
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        92%
                      </span>
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">Target: 95%</div>
                    <div className="mt-2">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-green-600 h-2 rounded-full" style={{width: '92%'}}></div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-4 border rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium">Sales Techniques</span>
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                        78%
                      </span>
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">Target: 85%</div>
                    <div className="mt-2">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-yellow-600 h-2 rounded-full" style={{width: '78%'}}></div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-4 border rounded-lg bg-green-50 dark:bg-green-900/20">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium">Technical Skills</span>
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        ✅ Complete
                      </span>
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">Target: 90% ✅</div>
                    <div className="mt-2">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-green-600 h-2 rounded-full" style={{width: '100%'}}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Set New Goals */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Plus className="w-5 h-5 text-orange-500" />
              Set New Goals
            </h3>
            
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Goal Type</label>
                    <select className="w-full p-2 border rounded-md bg-white dark:bg-gray-700">
                      <option>Monthly</option>
                      <option>Weekly</option>
                      <option>Skill Development</option>
                      <option>Personal</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Goal Name</label>
                    <input 
                      type="text"
                      placeholder="Enter goal name..." 
                      className="w-full p-2 border rounded-md bg-white dark:bg-gray-700"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Target Value</label>
                    <div className="flex gap-2">
                      <input 
                        type="text"
                        placeholder="Enter target..." 
                        className="flex-1 p-2 border rounded-md bg-white dark:bg-gray-700"
                      />
                      <select className="p-2 border rounded-md bg-white dark:bg-gray-700">
                        <option>₹</option>
                        <option>%</option>
                        <option>Count</option>
                        <option>Hours</option>
                      </select>
                    </div>
                  </div>
        </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Start Date</label>
                    <input 
                      type="date" 
                      defaultValue="2024-01-15"
                      className="w-full p-2 border rounded-md bg-white dark:bg-gray-700"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">End Date</label>
                    <input 
                      type="date" 
                      defaultValue="2024-01-31"
                      className="w-full p-2 border rounded-md bg-white dark:bg-gray-700"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Priority</label>
                    <select className="w-full p-2 border rounded-md bg-white dark:bg-gray-700">
                      <option>High</option>
                      <option>Medium</option>
                      <option>Low</option>
                    </select>
                  </div>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Description</label>
                <textarea 
                  placeholder="Enter detailed description of your goal..."
                  className="w-full p-2 border rounded-md bg-white dark:bg-gray-700"
                  rows={3}
                />
        </div>

              <div className="flex gap-2">
                <button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg flex items-center gap-2">
                  <Target className="w-4 h-4" />
                  Save Goal
                </button>
                <button className="border border-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 px-4 py-2 rounded-lg">
                  Cancel
                </button>
                <button className="border border-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 px-4 py-2 rounded-lg flex items-center gap-2">
                  <Settings className="w-4 h-4" />
                  Set Reminder
                </button>
              </div>
            </div>
          </div>

          {/* Goal History */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-orange-500" />
              Goal History & Analytics
            </h3>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg text-center">
                  <div className="text-2xl font-bold text-green-600">85%</div>
                  <div className="text-sm text-green-600">Goal Completion Rate</div>
                </div>
                <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-center">
                  <div className="text-2xl font-bold text-blue-600">12</div>
                  <div className="text-sm text-blue-600">Goals Achieved</div>
                </div>
                <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg text-center">
                  <div className="text-2xl font-bold text-purple-600">3</div>
                  <div className="text-sm text-purple-600">Goals in Progress</div>
                </div>
              </div>
              
              <div className="space-y-2">
                <h4 className="font-semibold">Recent Goal Achievements</h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Award className="w-5 h-5 text-green-600" />
                      <div>
                        <span className="font-medium">Revenue Target - December 2023</span>
                        <p className="text-sm text-green-600">Achieved 105% of target</p>
                      </div>
                    </div>
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      Completed
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Star className="w-5 h-5 text-blue-600" />
                      <div>
                        <span className="font-medium">Customer Service Training</span>
                        <p className="text-sm text-blue-600">Completed certification</p>
                      </div>
                </div>
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      Completed
                    </span>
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