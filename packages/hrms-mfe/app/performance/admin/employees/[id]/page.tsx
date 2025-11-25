'use client'

import { useRouter, useParams } from 'next/navigation'
import { 
  ArrowLeft,
  User,
  TrendingUp,
  Target,
  Award,
  Star,
  Calendar,
  BarChart3
} from 'lucide-react'

export default function EmployeeDetailPage() {
  const router = useRouter()
  const params = useParams()
  const employeeId = params?.id as string

  // Mock data based on employee ID
  const employeeData: Record<string, any> = {
    'rajesh-kumar': {
      name: 'Rajesh Kumar',
      store: 'Mumbai',
      rating: 4.8,
      goals: 12,
      completed: 10,
      revenue: '₹2,50,000',
      rank: 1
    },
    'priya-sharma': {
      name: 'Priya Sharma',
      store: 'Delhi',
      rating: 4.7,
      goals: 10,
      completed: 9,
      revenue: '₹2,20,000',
      rank: 2
    },
    'amit-singh': {
      name: 'Amit Singh',
      store: 'Bangalore',
      rating: 4.6,
      goals: 11,
      completed: 9,
      revenue: '₹2,10,000',
      rank: 3
    },
    'suresh-patel': {
      name: 'Suresh Patel',
      store: 'Chennai',
      rating: 2.8,
      goals: 8,
      completed: 4,
      revenue: '₹1,20,000',
      rank: 45
    },
    'ravi-kumar': {
      name: 'Ravi Kumar',
      store: 'Pune',
      rating: 3.1,
      goals: 9,
      completed: 5,
      revenue: '₹1,40,000',
      rank: 42
    }
  }

  const employee = employeeData[employeeId] || employeeData['rajesh-kumar']
  const isTopPerformer = employee.rating >= 4.5

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <button 
                onClick={() => router.push('/performance/admin')}
                className="mr-3 p-2 text-gray-400 hover:text-gray-500 dark:hover:text-gray-300 transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div className="flex items-center space-x-2">
                <div className={`w-8 h-8 ${isTopPerformer ? 'bg-green-500' : 'bg-red-500'} rounded-lg flex items-center justify-center`}>
                  <User className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">{employee.name}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
        <div className="space-y-6">
          {/* Employee Overview */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-4 sm:p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Performance Overview</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-blue-800 dark:text-blue-200">Rating</span>
                  <Star className="w-5 h-5 text-blue-600" />
                </div>
                <div className="text-xl sm:text-2xl font-bold text-blue-900 dark:text-blue-100">{employee.rating}/5.0</div>
                <div className="text-xs text-blue-600 dark:text-blue-300">Rank: #{employee.rank}</div>
              </div>
              
              <div className="p-4 bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-green-800 dark:text-green-200">Goals</span>
                  <Target className="w-5 h-5 text-green-600" />
                </div>
                <div className="text-xl sm:text-2xl font-bold text-green-900 dark:text-green-100">{employee.completed}/{employee.goals}</div>
                <div className="text-xs text-green-600 dark:text-green-300">Completed</div>
              </div>
              
              <div className="p-4 bg-gradient-to-r from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-purple-800 dark:text-purple-200">Revenue</span>
                  <TrendingUp className="w-5 h-5 text-purple-600" />
                </div>
                <div className="text-xl sm:text-2xl font-bold text-purple-900 dark:text-purple-100">{employee.revenue}</div>
                <div className="text-xs text-purple-600 dark:text-purple-300">This Month</div>
              </div>
              
              <div className="p-4 bg-gradient-to-r from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-orange-800 dark:text-orange-200">Store</span>
                  <Award className="w-5 h-5 text-orange-600" />
                </div>
                <div className="text-xl sm:text-2xl font-bold text-orange-900 dark:text-orange-100">{employee.store}</div>
                <div className="text-xs text-orange-600 dark:text-orange-300">Location</div>
              </div>
            </div>
          </div>

          {/* Recent Goals */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-4 sm:p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recent Goals</h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <span className="text-sm font-medium">Monthly Revenue Target</span>
                <span className="text-sm font-bold text-green-600">✅ Completed</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <span className="text-sm font-medium">Customer Service Training</span>
                <span className="text-sm font-bold text-blue-600">🔄 In Progress</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <span className="text-sm font-medium">Product Knowledge Quiz</span>
                <span className="text-sm font-bold text-green-600">✅ Completed</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}






