'use client'

import { useState } from 'react'
import { Button } from '../ui/button'
import { Badge } from '../ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs'
import { Bell, X, Check, CheckCheck, AlertCircle, Info, ShoppingCart, Users, Package, DollarSign, Settings, Trash2, User, X as XIcon, Settings as SettingsIcon, Trash2 as TrashIcon, User as UserIcon, Users as UsersIcon, Package as PackageIcon, ShoppingCart as ShoppingCartIcon, DollarSign as DollarIcon, Bell as BellIcon, Info as InfoIcon, AlertCircle as AlertCircleIcon, Check as CheckIcon } from 'lucide-react'

interface Notification {
  id: string
  type: 'success' | 'error' | 'warning' | 'info'
  category: 'order' | 'customer' | 'inventory' | 'system' | 'finance'
  title: string
  message: string
  timestamp: string
  read: boolean
  actionable?: boolean
  actionLabel?: string
}

interface NotificationCenterProps {
  isOpen: boolean
  onClose: () => void
  notifications: Notification[]
  onMarkAsRead: (id: string) => void
  onMarkAllAsRead: () => void
  onDelete: (id: string) => void
  onAction?: (notification: Notification) => void
}

export default function NotificationCenter({
  isOpen,
  onClose,
  notifications,
  onMarkAsRead,
  onMarkAllAsRead,
  onDelete,
  onAction
}: NotificationCenterProps) {
  const [activeTab, setActiveTab] = useState('all')

  const unreadCount = notifications.filter(n => !n.read).length

  const getCategoryIcon = (category: string) => {
    const iconClass = "h-4 w-4"
    switch (category) {
      case 'order': return <ShoppingCart className={iconClass} />
      case 'customer': return <Users className={iconClass} />
      case 'inventory': return <Package className={iconClass} />
      case 'finance': return <DollarSign className={iconClass} />
      case 'system': return <Settings className={iconClass} />
      default: return <Bell className={iconClass} />
    }
  }

  const getTypeColor = (type: string) => {
    const colors = {
      success: 'from-green-500 to-green-600',
      error: 'from-red-500 to-red-600',
      warning: 'from-yellow-500 to-yellow-600',
      info: 'from-blue-500 to-blue-600'
    }
    return colors[type as keyof typeof colors] || colors.info
  }

  const filteredNotifications = activeTab === 'all' 
    ? notifications 
    : activeTab === 'unread'
    ? notifications.filter(n => !n.read)
    : notifications.filter(n => n.category === activeTab)

  if (!isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="fixed inset-y-0 right-0 w-full sm:w-96 bg-white/10 backdrop-blur-sm shadow-2xl z-50 transform transition-transform duration-300 ease-out">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/20 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
          <div className="flex items-center gap-3">
            <Bell className="h-6 w-6 text-blue-400" />
            <div>
              <h2 className="text-lg font-bold text-white">Notifications</h2>
              {unreadCount > 0 && (
                <p className="text-xs text-gray-200">{unreadCount} unread</p>
              )}
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose} className="h-8 w-8 p-0">
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Actions Bar */}
        {unreadCount > 0 && (
          <div className="px-6 py-3 border-b border-white/20 bg-gray-50 dark:bg-gray-900">
            <Button 
              size="sm" 
              variant="outline" 
              onClick={onMarkAllAsRead}
              className="w-full"
            >
              <CheckCheck className="h-4 w-4 mr-2" />
              Mark all as read
            </Button>
          </div>
        )}

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full">
          <div className="px-4 pt-4">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="unread">
                Unread {unreadCount > 0 && `(${unreadCount})`}
              </TabsTrigger>
              <TabsTrigger value="order">Orders</TabsTrigger>
              <TabsTrigger value="inventory">Stock</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value={activeTab} className="mt-0">
            <div className="overflow-y-auto" style={{ height: 'calc(100vh - 220px)' }}>
              {filteredNotifications.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-gray-200">
                  <Bell className="h-16 w-16 mb-3 opacity-30" />
                  <p className="text-lg font-semibold">No notifications</p>
                  <p className="text-sm">You&apos;re all caught up!</p>
                </div>
              ) : (
                <div className="divide-y divide-gray-200 dark:divide-gray-700">
                  {filteredNotifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={`p-4 hover:bg-white/10/50 transition-colors ${
                        !notification.read ? 'bg-blue-50/50 dark:bg-blue-900/10' : ''
                      }`}
                    >
                      <div className="flex gap-3">
                        {/* Icon */}
                        <div className={`h-10 w-10 rounded-full bg-gradient-to-r ${getTypeColor(notification.type)} flex items-center justify-center text-white shadow-md flex-shrink-0`}>
                          {getCategoryIcon(notification.category)}
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2 mb-1">
                            <h4 className="font-semibold text-sm text-white">{notification.title}</h4>
                            {!notification.read && (
                              <div className="h-2 w-2 rounded-full bg-blue-600 flex-shrink-0 mt-1"></div>
                            )}
                          </div>
                          <p className="text-sm text-gray-200 mb-2">{notification.message}</p>
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-gray-200">{notification.timestamp}</span>
                            <div className="flex gap-2">
                              {notification.actionable && (
                                <Button 
                                  size="sm" 
                                  variant="outline"
                                  className="h-7 text-xs"
                                  onClick={() => onAction?.(notification)}
                                >
                                  {notification.actionLabel || 'View'}
                                </Button>
                              )}
                              {!notification.read && (
                                <Button 
                                  size="sm" 
                                  variant="ghost"
                                  className="h-7 w-7 p-0"
                                  onClick={() => onMarkAsRead(notification.id)}
                                >
                                  <Check className="h-3 w-3" />
                                </Button>
                              )}
                              <Button 
                                size="sm" 
                                variant="ghost"
                                className="h-7 w-7 p-0 text-red-400"
                                onClick={() => onDelete(notification.id)}
                              >
                                <Trash2 className="h-3 w-3" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </>
  )
}

// Example usage hook
export function useNotifications() {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'success',
      category: 'order',
      title: 'New order received',
      message: 'Order #ORD-001234 from Rajesh Kumar - ₹7,897',
      timestamp: '2 minutes ago',
      read: false,
      actionable: true,
      actionLabel: 'View Order'
    },
    {
      id: '2',
      type: 'warning',
      category: 'inventory',
      title: 'Low stock alert',
      message: 'Wayfarer Black Frame (EYE-WAY-002) has only 7 units left',
      timestamp: '15 minutes ago',
      read: false,
      actionable: true,
      actionLabel: 'Reorder'
    },
    {
      id: '3',
      type: 'info',
      category: 'customer',
      title: 'New customer registered',
      message: 'Sneha Reddy joined the loyalty program',
      timestamp: '1 hour ago',
      read: true
    },
    {
      id: '4',
      type: 'error',
      category: 'finance',
      title: 'Payment failed',
      message: 'Payment for Order #ORD-001235 was declined',
      timestamp: '2 hours ago',
      read: false,
      actionable: true,
      actionLabel: 'Retry'
    }
  ])

  const markAsRead = (id: string) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ))
  }

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })))
  }

  const deleteNotification = (id: string) => {
    setNotifications(notifications.filter(n => n.id !== id))
  }

  return {
    notifications,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    unreadCount: notifications.filter(n => !n.read).length
  }
}
