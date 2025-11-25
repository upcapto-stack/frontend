/**
 * Notifications Widget
 * Real-time notifications display
 * 
 * Uses existing NotificationContext from packages/shell/context/NotificationContext.tsx
 */

'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Bell, CheckCircle, AlertCircle, Info } from 'lucide-react'
import { useNotificationContext } from '@/context/NotificationContext'
import type { User } from '@/lib/rbac'

interface NotificationsWidgetProps {
  user: User
}

export default function NotificationsWidget({ user }: NotificationsWidgetProps) {
  const { notifications, unreadCount, markAsRead } = useNotificationContext()
  const [recentNotifications, setRecentNotifications] = useState<any[]>([])

  useEffect(() => {
    if (notifications && notifications.length > 0) {
      setRecentNotifications(notifications.slice(0, 5))
    } else {
      setRecentNotifications([])
    }
  }, [notifications])

  const getIcon = (type: string) => {
    switch (type) {
      case 'success': return CheckCircle
      case 'error': return AlertCircle
      default: return Info
    }
  }

  const getColor = (type: string) => {
    switch (type) {
      case 'success': return 'text-green-600 dark:text-green-400'
      case 'error': return 'text-red-600 dark:text-red-400'
      default: return 'text-blue-600 dark:text-blue-400'
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Bell className="h-5 w-5 text-gray-600 dark:text-gray-400" />
          <span className="text-sm font-medium text-gray-900 dark:text-white">Notifications</span>
        </div>
        {unreadCount > 0 && (
          <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 rounded-full">
            {unreadCount}
          </span>
        )}
      </div>

      {recentNotifications.length === 0 ? (
        <div className="text-center py-8">
          <Bell className="h-12 w-12 text-gray-300 mx-auto mb-2" />
          <p className="text-sm text-gray-500 dark:text-gray-400">No notifications</p>
        </div>
      ) : (
        <div className="space-y-2">
          {recentNotifications.map((notification) => {
            const Icon = getIcon(notification.type)
            const color = getColor(notification.type)

            return (
              <div
                key={notification.id}
                className="p-2 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer"
                onClick={() => markAsRead(notification.id)}
              >
                <div className="flex items-start gap-2">
                  <Icon className={`h-4 w-4 ${color} mt-0.5`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-gray-900 dark:text-white">
                      {notification.title}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">
                      {notification.message}
                    </p>
                    <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                      {new Date(notification.timestamp).toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

