'use client'

import { useRouter, useParams } from 'next/navigation'
import { 
  ArrowLeft,
  Building2,
  TrendingUp,
  Users,
  DollarSign,
  Trophy,
  Award
} from 'lucide-react'

export default function StoreDetailPage() {
  const router = useRouter()
  const params = useParams()
  const storeId = params?.id as string

  // Mock data based on store ID
  const storeData: Record<string, any> = {
    'mumbai-001': {
      name: 'ETELIOS-MUMBAI-001',
      revenue: '₹4,20,000',
      target: '₹4,00,000',
      achievement: '105%',
      employees: 45,
      rating: 4.5,
      rank: 1
    },
    'delhi-002': {
      name: 'ETELIOS-DELHI-002',
      revenue: '₹3,80,000',
      target: '₹4,00,000',
      achievement: '95%',
      employees: 38,
      rating: 4.2,
      rank: 2
    },
    'bangalore-003': {
      name: 'ETELIOS-BANGALORE-003',
      revenue: '₹3,50,000',
      target: '₹4,00,000',
      achievement: '87%',
      employees: 35,
      rating: 4.0,
      rank: 3
    }
  }

  const store = storeData[storeId] || storeData['mumbai-001']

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
                <div className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">{store.name}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
        <div className="space-y-6">
          {/* Store Overview */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-4 sm:p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Store Performance Overview</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-blue-800 dark:text-blue-200">Revenue</span>
                  <DollarSign className="w-5 h-5 text-blue-600" />
                </div>
                <div className="text-xl sm:text-2xl font-bold text-blue-900 dark:text-blue-100">{store.revenue}</div>
                <div className="text-xs text-blue-600 dark:text-blue-300">Target: {store.target}</div>
              </div>
              
              <div className="p-4 bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-green-800 dark:text-green-200">Achievement</span>
                  <TrendingUp className="w-5 h-5 text-green-600" />
                </div>
                <div className="text-xl sm:text-2xl font-bold text-green-900 dark:text-green-100">{store.achievement}</div>
                <div className="text-xs text-green-600 dark:text-green-300">Rank: #{store.rank}</div>
              </div>
              
              <div className="p-4 bg-gradient-to-r from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-purple-800 dark:text-purple-200">Employees</span>
                  <Users className="w-5 h-5 text-purple-600" />
                </div>
                <div className="text-xl sm:text-2xl font-bold text-purple-900 dark:text-purple-100">{store.employees}</div>
                <div className="text-xs text-purple-600 dark:text-purple-300">Active</div>
              </div>
              
              <div className="p-4 bg-gradient-to-r from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-orange-800 dark:text-orange-200">Rating</span>
                  <Trophy className="w-5 h-5 text-orange-600" />
                </div>
                <div className="text-xl sm:text-2xl font-bold text-orange-900 dark:text-orange-100">{store.rating}/5.0</div>
                <div className="text-xs text-orange-600 dark:text-orange-300">Average</div>
              </div>
            </div>
          </div>

          {/* Top Performers */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-4 sm:p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Top Performers</h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <span className="text-sm font-medium">Employee 1</span>
                <span className="text-sm font-bold text-green-600">4.8/5.0</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <span className="text-sm font-medium">Employee 2</span>
                <span className="text-sm font-bold text-green-600">4.6/5.0</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <span className="text-sm font-medium">Employee 3</span>
                <span className="text-sm font-bold text-green-600">4.5/5.0</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}






