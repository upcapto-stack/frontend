'use client'

import AdminLayout from '../../components/layout/AdminLayout'
import { Activity, Clock, User, Building2, DollarSign, Package, ShoppingCart } from 'lucide-react'

export default function ActivityPage() {
  const activities = [
    { id: 1, type: 'user', action: 'User logged in', user: 'John Doe', time: '2 minutes ago', icon: User },
    { id: 2, type: 'system', action: 'System backup completed', user: 'System', time: '1 hour ago', icon: Building2 },
    { id: 3, type: 'financial', action: 'Payment received', user: 'Finance Team', time: '2 hours ago', icon: DollarSign },
    { id: 4, type: 'inventory', action: 'Stock updated', user: 'Inventory Manager', time: '3 hours ago', icon: Package },
    { id: 5, type: 'sales', action: 'New order created', user: 'Sales Team', time: '4 hours ago', icon: ShoppingCart },
  ]

  return (
    <AdminLayout>
      <div className="p-4 sm:p-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Activity Feed</h1>
          <p className="text-gray-600 dark:text-gray-400">View all system activities and logs</p>
        </div>

        <div className="space-y-4">
          {activities.map((activity) => {
            const Icon = activity.icon
            return (
              <div
                key={activity.id}
                className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 flex items-center space-x-4"
              >
                <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
                  <Icon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900 dark:text-white">{activity.action}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {activity.user} • {activity.time}
                  </p>
                </div>
                <Clock className="h-4 w-4 text-gray-400" />
              </div>
            )
          })}
        </div>
      </div>
    </AdminLayout>
  )
}

