'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  Bell,
  AlertTriangle,
  CheckCircle,
  Info,
  X,
  Brain,
  Zap,
  Eye,
} from 'lucide-react'
import { cn } from '../../utils/cn'
import { useNotificationContext } from '@/context/NotificationContext'

function formatTimeAgo(iso: string): string {
  try {
    const d = new Date(iso).getTime()
    const diff = Date.now() - d
    const minutes = Math.floor(diff / 60_000)
    const hours = Math.floor(diff / 3_600_000)
    const days = Math.floor(diff / 86_400_000)
    if (minutes < 1) return 'Just now'
    if (minutes < 60) return `${minutes}m ago`
    if (hours < 24) return `${hours}h ago`
    return `${days}d ago`
  } catch {
    return ''
  }
}

export default function SmartNotifications() {
  const router = useRouter()
  const [isOpen, setIsOpen] = useState(false)
  const {
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    isConnected,
  } = useNotificationContext()

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'success':
        return CheckCircle
      case 'error':
        return AlertTriangle
      case 'warning':
        return AlertTriangle
      default:
        return Info
    }
  }

  const getTypeStyles = (type: string) => {
    switch (type) {
      case 'success':
        return { color: 'text-green-400', bg: 'bg-green-50 dark:bg-green-900/20' }
      case 'error':
        return { color: 'text-red-400', bg: 'bg-red-50 dark:bg-red-900/20' }
      case 'warning':
        return { color: 'text-orange-400', bg: 'bg-orange-50 dark:bg-orange-900/20' }
      default:
        return { color: 'text-blue-400', bg: 'bg-blue-50 dark:bg-blue-900/20' }
    }
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 text-gray-200 hover:text-gray-900 dark:hover:text-white transition-colors"
        aria-label="Notifications"
      >
        <Bell className="h-6 w-6" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 min-w-[1.25rem] h-5 px-1 bg-red-400 text-white text-xs rounded-full flex items-center justify-center">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 top-12 w-96 bg-white/10 backdrop-blur-sm rounded-xl shadow-xl border border-white/20 z-50">
          <div className="flex items-center justify-between p-4 border-b border-white/20">
            <div className="flex items-center space-x-2">
              <Brain className="h-5 w-5 text-purple-400" />
              <h3 className="font-semibold text-white">Notifications</h3>
              {unreadCount > 0 && (
                <span className="bg-red-100 dark:bg-red-900/20 text-red-400 dark:text-red-400 text-xs px-2 py-1 rounded-full">
                  {unreadCount} new
                </span>
              )}
            </div>
            <div className="flex items-center space-x-2">
              {unreadCount > 0 && (
                <button
                  type="button"
                  onClick={markAllAsRead}
                  className="text-xs text-blue-400 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300"
                >
                  Mark all read
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="text-gray-200 hover:text-gray-200 dark:hover:text-gray-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <p className="px-4 pt-2 pb-1 text-[10px] text-gray-300">
            {isConnected ? 'Live updates on' : 'Using inbox API — connect Socket.IO for live push'}
          </p>

          <div className="max-h-96 overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="p-4 text-center text-gray-200">
                <Bell className="h-8 w-8 mx-auto mb-2 opacity-50" />
                <p>No notifications</p>
              </div>
            ) : (
              notifications.slice(0, 15).map((notification) => {
                const IconComponent = getTypeIcon(notification.type)
                const styles = getTypeStyles(notification.type)
                const isUnread = !notification.read

                return (
                  <div
                    key={notification.id}
                    className={cn(
                      'p-4 border-l-4 transition-colors hover:bg-white/10 border-l-transparent',
                      isUnread ? 'bg-blue-50/10 dark:bg-blue-900/10' : 'bg-white/5'
                    )}
                  >
                    <div className="flex items-start space-x-3">
                      <div
                        className={cn(
                          'w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0',
                          styles.bg
                        )}
                      >
                        <IconComponent className={cn('h-4 w-4', styles.color)} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1 gap-2">
                          <h4
                            className={cn(
                              'text-sm font-medium',
                              isUnread ? 'text-white' : 'text-gray-200'
                            )}
                          >
                            {notification.title}
                          </h4>
                          <span className="text-xs text-gray-200 shrink-0">
                            {formatTimeAgo(notification.timestamp)}
                          </span>
                        </div>
                        {notification.message ? (
                          <p className="text-sm text-gray-200 mb-2 line-clamp-3">{notification.message}</p>
                        ) : null}
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => markAsRead(notification.id)}
                            className="text-xs text-gray-300 hover:text-gray-100"
                          >
                            <Eye className="h-3 w-3 inline mr-1" />
                            Read
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteNotification(notification.id)}
                            className="text-xs text-gray-300 hover:text-red-400"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })
            )}
          </div>

          <div className="p-4 border-t border-white/20">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Zap className="h-4 w-4 text-purple-400" />
                <span className="text-xs text-gray-200">Inbox + realtime</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false)
                  router.push('/notifications')
                }}
                className="text-xs text-blue-400 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300"
              >
                View all
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
