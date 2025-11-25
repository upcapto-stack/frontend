'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { 
  ArrowLeft,
  Bell,
  CheckCircle,
  AlertCircle,
  Clock,
  X
} from 'lucide-react'

export default function NotificationsPage() {
  const router = useRouter()
  const [notifications] = useState([
    { id: 1, type: 'success', title: 'Performance Review Completed', message: 'Rajesh Kumar completed his Q1 review', time: '2 hours ago', read: false },
    { id: 2, type: 'warning', title: 'Performance Alert', message: 'Suresh Patel performance below threshold', time: '5 hours ago', read: false },
    { id: 3, type: 'info', title: 'New Goal Set', message: 'Priya Sharma set a new monthly goal', time: '1 day ago', read: true },
    { id: 4, type: 'success', title: 'Incentive Payout', message: 'Monthly incentive payout completed for 45 employees', time: '2 days ago', read: true },
  ])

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
                  <Bell className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">Notifications</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
        <div className="space-y-6">
          {/* Notifications List */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-4 sm:p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recent Notifications</h3>
            
            <div className="space-y-3">
              {notifications.map((notification) => (
                <div 
                  key={notification.id}
                  className={`flex items-start gap-3 p-4 border rounded-lg transition-colors ${
                    notification.read 
                      ? 'bg-gray-50 dark:bg-gray-700/50 dark:border-gray-600' 
                      : 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800'
                  }`}
                >
                  <div className={`p-2 rounded-full flex-shrink-0 ${
                    notification.type === 'success' ? 'bg-green-100 dark:bg-green-900/30' :
                    notification.type === 'warning' ? 'bg-yellow-100 dark:bg-yellow-900/30' :
                    'bg-blue-100 dark:bg-blue-900/30'
                  }`}>
                    {notification.type === 'success' && <CheckCircle className="w-5 h-5 text-green-600" />}
                    {notification.type === 'warning' && <AlertCircle className="w-5 h-5 text-yellow-600" />}
                    {notification.type === 'info' && <Bell className="w-5 h-5 text-blue-600" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1">
                        <h4 className="font-medium text-sm sm:text-base text-gray-900 dark:text-white mb-1">
                          {notification.title}
                        </h4>
                        <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 mb-2">
                          {notification.message}
                        </p>
                        <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                          <Clock className="w-3 h-3" />
                          {notification.time}
                        </div>
                      </div>
                      {!notification.read && (
                        <span className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0 mt-1"></span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}






