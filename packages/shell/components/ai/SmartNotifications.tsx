'use client'

import { useState, useEffect } from 'react'
import { Bell, AlertTriangle, CheckCircle, Lightbulb, TrendingUp, DollarSign, Users, Package, Clock, Zap, Target, Brain, ArrowUpRight, ArrowDownRight, X, Eye, Settings, User, Check, X as XIcon, Settings as SettingsIcon, Eye as EyeIcon, User as UserIcon, Users as UsersIcon, Package as PackageIcon, DollarSign as DollarIcon, Clock as ClockIcon, Bell as BellIcon, Target as TargetIcon, Zap as ZapIcon, Check as CheckIcon } from 'lucide-react'
import { cn } from '../../utils/cn'

interface SmartNotification {
  id: string
  type: 'opportunity' | 'risk' | 'insight' | 'prediction' | 'alert'
  title: string
  message: string
  priority: 'high' | 'medium' | 'low'
  timestamp: Date
  read: boolean
  action?: string
  value?: string
  confidence?: number
  icon: React.ComponentType<any>
  color: string
  bgColor: string
}

export default function SmartNotifications() {
  const [notifications, setNotifications] = useState<SmartNotification[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [unreadCount, setUnreadCount] = useState(0)

  const generateSmartNotifications = () => {
    const mockNotifications: SmartNotification[] = [
      {
        id: '1',
        type: 'opportunity',
        title: 'Revenue Growth Opportunity',
        message: 'Customer acquisition rate increased 23% this month. Consider scaling marketing budget by 15% to capitalize on this trend.',
        priority: 'high',
        timestamp: new Date(Date.now() - 5 * 60 * 1000), // 5 minutes ago
        read: false,
        action: 'Increase marketing spend',
        value: '₹2.4L potential revenue',
        confidence: 87,
        icon: TrendingUp,
        color: 'text-green-400',
        bgColor: 'bg-green-50 dark:bg-green-900/20'
      },
      {
        id: '2',
        type: 'risk',
        title: 'Inventory Alert',
        message: '3 products showing declining sales velocity. Risk of overstocking identified in sunglasses category.',
        priority: 'medium',
        timestamp: new Date(Date.now() - 15 * 60 * 1000), // 15 minutes ago
        read: false,
        action: 'Review inventory levels',
        value: '₹45K at risk',
        confidence: 92,
        icon: AlertTriangle,
        color: 'text-orange-400',
        bgColor: 'bg-orange-50 dark:bg-orange-900/20'
      },
      {
        id: '3',
        type: 'insight',
        title: 'Customer Behavior Insight',
        message: 'VIP customers are 3x more likely to purchase during evening hours. Consider targeted promotions.',
        priority: 'medium',
        timestamp: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
        read: true,
        action: 'Schedule evening promotions',
        value: '15% conversion boost',
        confidence: 78,
        icon: Lightbulb,
        color: 'text-blue-400',
        bgColor: 'bg-blue-50 dark:bg-blue-900/20'
      },
      {
        id: '4',
        type: 'prediction',
        title: 'Seasonal Demand Forecast',
        message: 'Based on historical data, sunglasses sales will increase 45% in next 30 days. Prepare inventory accordingly.',
        priority: 'high',
        timestamp: new Date(Date.now() - 60 * 60 * 1000), // 1 hour ago
        read: false,
        action: 'Stock up on sunglasses',
        value: '₹1.2L additional revenue',
        confidence: 85,
        icon: Target,
        color: 'text-purple-400',
        bgColor: 'bg-purple-50 dark:bg-purple-900/20'
      },
      {
        id: '5',
        type: 'alert',
        title: 'System Performance Alert',
        message: 'Order processing time increased by 20% in the last hour. Check system performance.',
        priority: 'high',
        timestamp: new Date(Date.now() - 90 * 60 * 1000), // 1.5 hours ago
        read: true,
        action: 'Check system logs',
        value: 'Performance impact',
        confidence: 95,
        icon: AlertTriangle,
        color: 'text-red-400',
        bgColor: 'bg-red-50 dark:bg-red-900/20'
      }
    ]

    setNotifications(mockNotifications)
    setUnreadCount(mockNotifications.filter(n => !n.read).length)
  }

  useEffect(() => {
    generateSmartNotifications()
    // Auto-refresh notifications every 2 minutes
    const interval = setInterval(generateSmartNotifications, 120000)
    return () => clearInterval(interval)
  }, [])

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === id 
          ? { ...notification, read: true }
          : notification
      )
    )
    setUnreadCount(prev => Math.max(0, prev - 1))
  }

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(notification => ({ ...notification, read: true }))
    )
    setUnreadCount(0)
  }

  const removeNotification = (id: string) => {
    setNotifications(prev => {
      const notification = prev.find(n => n.id === id)
      if (notification && !notification.read) {
        setUnreadCount(prev => Math.max(0, prev - 1))
      }
      return prev.filter(n => n.id !== id)
    })
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-l-red-500'
      case 'medium': return 'border-l-yellow-500'
      case 'low': return 'border-l-green-500'
      default: return 'border-l-gray-500'
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'opportunity': return TrendingUp
      case 'risk': return AlertTriangle
      case 'insight': return Lightbulb
      case 'prediction': return Target
      case 'alert': return AlertTriangle
      default: return Bell
    }
  }

  const formatTimeAgo = (timestamp: Date) => {
    const now = new Date()
    const diff = now.getTime() - timestamp.getTime()
    const minutes = Math.floor(diff / (1000 * 60))
    const hours = Math.floor(diff / (1000 * 60 * 60))
    const days = Math.floor(diff / (1000 * 60 * 60 * 24))

    if (minutes < 60) return `${minutes}m ago`
    if (hours < 24) return `${hours}h ago`
    return `${days}d ago`
  }

  return (
    <div className="relative">
      {/* Notification Bell */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 text-gray-200 hover:text-gray-900 dark:hover:text-white transition-colors"
      >
        <Bell className="h-6 w-6" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-400 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {/* Notification Panel */}
      {isOpen && (
        <div className="absolute right-0 top-12 w-96 bg-white/10 backdrop-blur-sm rounded-xl shadow-xl border border-white/20 z-50">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-white/20">
            <div className="flex items-center space-x-2">
              <Brain className="h-5 w-5 text-purple-400" />
              <h3 className="font-semibold text-white">Smart Notifications</h3>
              {unreadCount > 0 && (
                <span className="bg-red-100 dark:bg-red-900/20 text-red-400 dark:text-red-400 text-xs px-2 py-1 rounded-full">
                  {unreadCount} new
                </span>
              )}
            </div>
            <div className="flex items-center space-x-2">
              {unreadCount > 0 && (
                <button
                  onClick={markAllAsRead}
                  className="text-xs text-blue-400 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300"
                >
                  Mark all read
                </button>
              )}
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-200 hover:text-gray-200 dark:hover:text-gray-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Notifications List */}
          <div className="max-h-96 overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="p-4 text-center text-gray-200">
                <Bell className="h-8 w-8 mx-auto mb-2 opacity-50" />
                <p>No notifications</p>
              </div>
            ) : (
              notifications.map((notification) => {
                const IconComponent = notification.icon
                const isUnread = !notification.read
                
                return (
                  <div
                    key={notification.id}
                    className={cn(
                      "p-4 border-l-4 transition-colors hover:bg-white/10",
                      isUnread ? "bg-blue-50 dark:bg-blue-900/10" : "bg-white/10 backdrop-blur-sm",
                      getPriorityColor(notification.priority)
                    )}
                  >
                    <div className="flex items-start space-x-3">
                      <div className={cn(
                        "w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0",
                        notification.bgColor
                      )}>
                        <IconComponent className={cn("h-4 w-4", notification.color)} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className={cn(
                            "text-sm font-medium",
                            isUnread ? "text-white" : "text-gray-200"
                          )}>
                            {notification.title}
                          </h4>
                          <div className="flex items-center space-x-2">
                            {notification.confidence && (
                              <span className="text-xs text-gray-200">
                                {notification.confidence}%
                              </span>
                            )}
                            <span className="text-xs text-gray-200">
                              {formatTimeAgo(notification.timestamp)}
                            </span>
                          </div>
                        </div>
                        <p className="text-sm text-gray-200 mb-2">
                          {notification.message}
                        </p>
                        {notification.value && (
                          <div className="flex items-center space-x-2 mb-2">
                            <span className="text-xs font-medium text-green-400 dark:text-green-400">
                              {notification.value}
                            </span>
                          </div>
                        )}
                        {notification.action && (
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-blue-400 dark:text-blue-400">
                              Action: {notification.action}
                            </span>
                            <div className="flex items-center space-x-1">
                              <button
                                onClick={() => markAsRead(notification.id)}
                                className="text-xs text-gray-300 hover:text-gray-700 dark:hover:text-gray-200"
                              >
                                <Eye className="h-3 w-3" />
                              </button>
                              <button
                                onClick={() => removeNotification(notification.id)}
                                className="text-xs text-gray-300 hover:text-red-400 dark:hover:text-red-400"
                              >
                                <X className="h-3 w-3" />
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )
              })
            )}
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-white/20">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Zap className="h-4 w-4 text-purple-400" />
                <span className="text-xs text-gray-200">
                  AI-powered insights
                </span>
              </div>
              <button className="text-xs text-blue-400 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300">
                View all notifications
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
