'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Bell, 
  Plus, 
  ArrowLeft, 
  ArrowRight, 
  TrendingUp, 
  TrendingDown,
  Mail,
  MessageSquare,
  Settings,
  Eye,
  Send,
  Users,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle
} from 'lucide-react'
import AdminLayout from '@/components/layout/AdminLayout'
import ProtectedComponent from '@/components/auth/ProtectedComponent'

export default function NotificationsPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [selectedTimeRange, setSelectedTimeRange] = useState('7d')

  // Mock data
  const notificationStats = [
    {
      title: 'Total Notifications',
      value: '1,247',
      change: '+12%',
      trend: 'up',
      icon: Bell,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      action: 'View All',
      actionColor: 'text-blue-600',
      route: '/notifications/history'
    },
    {
      title: 'Delivered',
      value: '1,189',
      change: '+8%',
      trend: 'up',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      action: 'View Delivered',
      actionColor: 'text-green-600',
      route: '/notifications/delivered'
    },
    {
      title: 'Failed',
      value: '58',
      change: '-3%',
      trend: 'down',
      icon: XCircle,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20',
      action: 'View Failed',
      actionColor: 'text-red-600',
      route: '/notifications/failed'
    },
    {
      title: 'Pending',
      value: '23',
      change: '+5%',
      trend: 'up',
      icon: Clock,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50 dark:bg-yellow-900/20',
      action: 'View Pending',
      actionColor: 'text-yellow-600',
      route: '/notifications/pending'
    }
  ]

  const performanceMetrics = [
    {
      title: 'Delivery Rate',
      value: '95.3%',
      change: '+2.1%',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      action: 'View Details',
      actionColor: 'text-green-600',
      route: '/notifications/analytics'
    },
    {
      title: 'Response Rate',
      value: '78.9%',
      change: '+4.2%',
      trend: 'up',
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      action: 'View Details',
      actionColor: 'text-blue-600',
      route: '/notifications/analytics'
    },
    {
      title: 'Avg Response Time',
      value: '2.3m',
      change: '-0.5m',
      trend: 'up',
      icon: Clock,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
      action: 'View Details',
      actionColor: 'text-purple-600',
      route: '/notifications/analytics'
    },
    {
      title: 'Active Channels',
      value: '6',
      change: '+1',
      trend: 'up',
      icon: Settings,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20',
      action: 'Manage Channels',
      actionColor: 'text-orange-600',
      route: '/notifications/channels'
    }
  ]

  const quickActions = [
    {
      title: 'Send Email',
      description: 'Send email notification',
      icon: Mail,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20 hover:bg-blue-100 dark:hover:bg-blue-900/30',
      action: '/notifications/send/email'
    },
    {
      title: 'Send SMS',
      description: 'Send SMS notification',
      icon: MessageSquare,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20 hover:bg-green-100 dark:hover:bg-green-900/30',
      action: '/notifications/send/sms'
    },
    {
      title: 'Bulk Send',
      description: 'Send to multiple recipients',
      icon: Users,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20 hover:bg-purple-100 dark:hover:bg-purple-900/30',
      action: '/notifications/send/bulk'
    },
    {
      title: 'Templates',
      description: 'Manage templates',
      icon: Settings,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20 hover:bg-orange-100 dark:hover:bg-orange-900/30',
      action: '/notifications/templates'
    },
    {
      title: 'Analytics',
      description: 'View analytics',
      icon: TrendingUp,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50 dark:bg-indigo-900/20 hover:bg-indigo-100 dark:hover:bg-indigo-900/30',
      action: '/notifications/analytics'
    }
  ]

  const notificationModules = [
    {
      id: 'email',
      title: 'Email Notifications',
      description: 'Send and manage email notifications',
      icon: Mail,
      color: 'bg-blue-500',
      href: '/notifications/email',
      stats: { sent: 1247, delivered: 1189, failed: 58 }
    },
    {
      id: 'sms',
      title: 'SMS Notifications',
      description: 'Send and manage SMS notifications',
      icon: MessageSquare,
      color: 'bg-green-500',
      href: '/notifications/sms',
      stats: { sent: 892, delivered: 856, failed: 36 }
    },
    {
      id: 'push',
      title: 'Push Notifications',
      description: 'Send and manage push notifications',
      icon: Bell,
      color: 'bg-purple-500',
      href: '/notifications/push',
      stats: { sent: 654, delivered: 632, failed: 22 }
    },
    {
      id: 'whatsapp',
      title: 'WhatsApp Messages',
      description: 'Send and manage WhatsApp messages',
      icon: MessageSquare,
      color: 'bg-green-600',
      href: '/notifications/whatsapp',
      stats: { sent: 423, delivered: 401, failed: 22 }
    },
    {
      id: 'analytics',
      title: 'Analytics Dashboard',
      description: 'View notification analytics and insights',
      icon: TrendingUp,
      color: 'bg-indigo-500',
      href: '/notifications/analytics',
      stats: { views: 1247, clicks: 892, conversions: 234 }
    },
    {
      id: 'settings',
      title: 'Notification Settings',
      description: 'Configure notification preferences',
      icon: Settings,
      color: 'bg-gray-500',
      href: '/notifications/settings',
      stats: { channels: 8, active: 6 }
    }
  ]

  const recentNotifications = [
    {
      id: '1',
      title: 'Welcome Email Sent',
      time: '2 minutes ago',
      status: 'delivered',
      icon: Mail,
      color: 'text-green-600'
    },
    {
      id: '2',
      title: 'Password Reset SMS',
      time: '5 minutes ago',
      status: 'delivered',
      icon: MessageSquare,
      color: 'text-green-600'
    },
    {
      id: '3',
      title: 'Order Confirmation',
      time: '8 minutes ago',
      status: 'failed',
      icon: AlertCircle,
      color: 'text-red-600'
    },
    {
      id: '4',
      title: 'Payment Reminder',
      time: '12 minutes ago',
      status: 'delivered',
      icon: Bell,
      color: 'text-green-600'
    },
    {
      id: '5',
      title: 'Newsletter Update',
      time: '15 minutes ago',
      status: 'delivered',
      icon: Mail,
      color: 'text-green-600'
    }
  ]

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <ProtectedComponent>
        <AdminLayout>
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-slate-600 dark:text-slate-400">Loading Notification Dashboard...</p>
            </div>
          </div>
        </AdminLayout>
      </ProtectedComponent>
    )
  }

  return (
    <ProtectedComponent>
      <AdminLayout>
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-purple-900 p-6">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="mb-8">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Button
                    variant="outline"
                    onClick={() => router.push('/')}
                    className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back to Dashboard</span>
                  </Button>
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                    <Bell className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">🔔 Notification Dashboard</h1>
                    <p className="text-gray-600 dark:text-gray-300">Manage notifications and communications</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <select
                    value={selectedTimeRange}
                    onChange={(e) => setSelectedTimeRange(e.target.value)}
                    className="px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    <option value="7d">Last 7 days</option>
                    <option value="30d">Last 30 days</option>
                    <option value="90d">Last 90 days</option>
                    <option value="1y">Last year</option>
                  </select>
                  'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Bell, 
  Plus, 
  ArrowLeft, 
  ArrowRight, 
  TrendingUp, 
  TrendingDown,
  Mail,
  MessageSquare,
  Settings,
  Eye,
  Send,
  Users,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle
} from 'lucide-react'
import AdminLayout from '@/components/layout/AdminLayout'
import ProtectedComponent from '@/components/auth/ProtectedComponent'

export default function NotificationsPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [selectedTimeRange, setSelectedTimeRange] = useState('7d')

  // Mock data
  const notificationStats = [
    {
      title: 'Total Notifications',
      value: '1,247',
      change: '+12%',
      trend: 'up',
      icon: Bell,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      action: 'View All',
      actionColor: 'text-blue-600',
      route: '/notifications/history'
    },
    {
      title: 'Delivered',
      value: '1,189',
      change: '+8%',
      trend: 'up',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      action: 'View Delivered',
      actionColor: 'text-green-600',
      route: '/notifications/delivered'
    },
    {
      title: 'Failed',
      value: '58',
      change: '-3%',
      trend: 'down',
      icon: XCircle,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20',
      action: 'View Failed',
      actionColor: 'text-red-600',
      route: '/notifications/failed'
    },
    {
      title: 'Pending',
      value: '23',
      change: '+5%',
      trend: 'up',
      icon: Clock,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50 dark:bg-yellow-900/20',
      action: 'View Pending',
      actionColor: 'text-yellow-600',
      route: '/notifications/pending'
    }
  ]

  const performanceMetrics = [
    {
      title: 'Delivery Rate',
      value: '95.3%',
      change: '+2.1%',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      action: 'View Details',
      actionColor: 'text-green-600',
      route: '/notifications/analytics'
    },
    {
      title: 'Response Rate',
      value: '78.9%',
      change: '+4.2%',
      trend: 'up',
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      action: 'View Details',
      actionColor: 'text-blue-600',
      route: '/notifications/analytics'
    },
    {
      title: 'Avg Response Time',
      value: '2.3m',
      change: '-0.5m',
      trend: 'up',
      icon: Clock,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
      action: 'View Details',
      actionColor: 'text-purple-600',
      route: '/notifications/analytics'
    },
    {
      title: 'Active Channels',
      value: '6',
      change: '+1',
      trend: 'up',
      icon: Settings,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20',
      action: 'Manage Channels',
      actionColor: 'text-orange-600',
      route: '/notifications/channels'
    }
  ]

  const quickActions = [
    {
      title: 'Send Email',
      description: 'Send email notification',
      icon: Mail,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20 hover:bg-blue-100 dark:hover:bg-blue-900/30',
      action: '/notifications/send/email'
    },
    {
      title: 'Send SMS',
      description: 'Send SMS notification',
      icon: MessageSquare,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20 hover:bg-green-100 dark:hover:bg-green-900/30',
      action: '/notifications/send/sms'
    },
    {
      title: 'Bulk Send',
      description: 'Send to multiple recipients',
      icon: Users,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20 hover:bg-purple-100 dark:hover:bg-purple-900/30',
      action: '/notifications/send/bulk'
    },
    {
      title: 'Templates',
      description: 'Manage templates',
      icon: Settings,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20 hover:bg-orange-100 dark:hover:bg-orange-900/30',
      action: '/notifications/templates'
    },
    {
      title: 'Analytics',
      description: 'View analytics',
      icon: TrendingUp,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50 dark:bg-indigo-900/20 hover:bg-indigo-100 dark:hover:bg-indigo-900/30',
      action: '/notifications/analytics'
    }
  ]

  const notificationModules = [
    {
      id: 'email',
      title: 'Email Notifications',
      description: 'Send and manage email notifications',
      icon: Mail,
      color: 'bg-blue-500',
      href: '/notifications/email',
      stats: { sent: 1247, delivered: 1189, failed: 58 }
    },
    {
      id: 'sms',
      title: 'SMS Notifications',
      description: 'Send and manage SMS notifications',
      icon: MessageSquare,
      color: 'bg-green-500',
      href: '/notifications/sms',
      stats: { sent: 892, delivered: 856, failed: 36 }
    },
    {
      id: 'push',
      title: 'Push Notifications',
      description: 'Send and manage push notifications',
      icon: Bell,
      color: 'bg-purple-500',
      href: '/notifications/push',
      stats: { sent: 654, delivered: 632, failed: 22 }
    },
    {
      id: 'whatsapp',
      title: 'WhatsApp Messages',
      description: 'Send and manage WhatsApp messages',
      icon: MessageSquare,
      color: 'bg-green-600',
      href: '/notifications/whatsapp',
      stats: { sent: 423, delivered: 401, failed: 22 }
    },
    {
      id: 'analytics',
      title: 'Analytics Dashboard',
      description: 'View notification analytics and insights',
      icon: TrendingUp,
      color: 'bg-indigo-500',
      href: '/notifications/analytics',
      stats: { views: 1247, clicks: 892, conversions: 234 }
    },
    {
      id: 'settings',
      title: 'Notification Settings',
      description: 'Configure notification preferences',
      icon: Settings,
      color: 'bg-gray-500',
      href: '/notifications/settings',
      stats: { channels: 8, active: 6 }
    }
  ]

  const recentNotifications = [
    {
      id: '1',
      title: 'Welcome Email Sent',
      time: '2 minutes ago',
      status: 'delivered',
      icon: Mail,
      color: 'text-green-600'
    },
    {
      id: '2',
      title: 'Password Reset SMS',
      time: '5 minutes ago',
      status: 'delivered',
      icon: MessageSquare,
      color: 'text-green-600'
    },
    {
      id: '3',
      title: 'Order Confirmation',
      time: '8 minutes ago',
      status: 'failed',
      icon: AlertCircle,
      color: 'text-red-600'
    },
    {
      id: '4',
      title: 'Payment Reminder',
      time: '12 minutes ago',
      status: 'delivered',
      icon: Bell,
      color: 'text-green-600'
    },
    {
      id: '5',
      title: 'Newsletter Update',
      time: '15 minutes ago',
      status: 'delivered',
      icon: Mail,
      color: 'text-green-600'
    }
  ]

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)
    
  const handlePlusclassNameh4w4mr2SendNotification = () => {
    console.log('<Plus className="h-4 w-4 mr-2" />
                    Send Notification clicked');
    // TODO: Implement <Plus className="h-4 w-4 mr-2" />
                    Send Notification functionality
  };
return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <ProtectedComponent>
        <AdminLayout>
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-slate-600 dark:text-slate-400">Loading Notification Dashboard...</p>
            </div>
          </div>
        </AdminLayout>
      </ProtectedComponent>
    )
  }

  return (
    <ProtectedComponent>
      <AdminLayout>
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-purple-900 p-6">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="mb-8">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Button
                    variant="outline"
                    onClick={() => router.push('/')}
                    className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back to Dashboard</span>
                  </Button>
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                    <Bell className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">🔔 Notification Dashboard</h1>
                    <p className="text-gray-600 dark:text-gray-300">Manage notifications and communications</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <select
                    value={selectedTimeRange}
                    onChange={(e) => setSelectedTimeRange(e.target.value)}
                    className="px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    <option value="7d">Last 7 days</option>
                    <option value="30d">Last 30 days</option>
                    <option value="90d">Last 90 days</option>
                    <option value="1y">Last year</option>
                  </select>
                  <ButtonclassName="bg-blue-600 hover:bg-blue-700 text-white" onClick={handlePlusclassNameh4w4mr2SendNotification}>
                    <Plus className="h-4 w-4 mr-2" />
                    Send Notification
                  </Button>
                </div>
              </div>
            </div>

            {/* Notification Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {notificationStats.map((stat, index) => {
                const IconComponent = stat.icon
                return (
                  <Card key={index} className={`${stat.bgColor} rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20 backdrop-blur-sm hover:shadow-xl transition-all duration-300 transform hover:scale-105`}>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                          <IconComponent className={`h-6 w-6 ${stat.color}`} />
                        </div>
                        <div className="flex items-center">
                          {stat.trend === 'up' ? (
                            <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                          ) : (
                            <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                          )}
                          <span className={`text-sm font-medium ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                            {stat.change}
                          </span>
                        </div>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">{stat.title}</p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                      </div>
                      <div className="mt-3">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => router.push(stat.route)}
                          className={`text-xs ${stat.actionColor} p-0 h-auto`}
                        >
                          {stat.action}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            {/* Performance Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {performanceMetrics.map((metric, index) => {
                const IconComponent = metric.icon
                return (
                  <Card key={index} className={`${metric.bgColor} rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20 backdrop-blur-sm hover:shadow-xl transition-all duration-300 transform hover:scale-105`}>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className={`p-3 rounded-lg ${metric.bgColor}`}>
                          <IconComponent className={`h-6 w-6 ${metric.color}`} />
                        </div>
                        <div className="flex items-center">
                          {metric.trend === 'up' ? (
                            <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                          ) : (
                            <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                          )}
                          <span className={`text-sm font-medium ${metric.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                            {metric.change}
                          </span>
                        </div>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">{metric.title}</p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{metric.value}</p>
                      </div>
                      <div className="mt-3">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => router.push(metric.route)}
                          className={`text-xs ${metric.actionColor} p-0 h-auto`}
                        >
                          {metric.action}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            {/* Quick Actions */}
            <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                <CardTitle className="text-gray-900 dark:text-white">Quick Actions</CardTitle>
                <CardDescription>Common notification operations and shortcuts</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                  {quickActions.map((action, index) => {
                    const IconComponent = action.icon
                    return (
                      <Button
                        key={index}
                        variant="ghost"
                        onClick={() => router.push(action.action)}
                        className={`h-auto p-6 flex flex-col items-center space-y-3 ${action.bgColor} hover:shadow-lg transition-all duration-300 transform hover:scale-105`}
                      >
                        <div className={`p-3 rounded-lg ${action.bgColor}`}>
                          <IconComponent className={`h-6 w-6 ${action.color}`} />
                        </div>
                        <div className="text-center">
                          <h3 className="font-semibold text-gray-900 dark:text-white">{action.title}</h3>
                          <p className="text-xs text-gray-600 dark:text-gray-300">{action.description}</p>
                        </div>
                      </Button>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Notification Modules */}
            <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
              <CardHeader className="bg-gradient-to-r from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20">
                <CardTitle className="text-gray-900 dark:text-white">Notification Modules</CardTitle>
                <CardDescription>Access all notification functionality</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {notificationModules.map((module) => {
                    const IconComponent = module.icon
                    return (
                      <Card key={module.id} className="bg-white/50 dark:bg-gray-700/50 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 dark:border-gray-600/20 hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                        <CardContent className="p-6">
                          <div className="flex items-center space-x-4 mb-4">
                            <div className={`w-12 h-12 ${module.color} rounded-xl flex items-center justify-center text-white shadow-lg`}>
                              <IconComponent className="h-6 w-6" />
                            </div>
                            <div className="flex-1">
                              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{module.title}</h3>
                              <p className="text-sm text-gray-600 dark:text-gray-300">{module.description}</p>
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-4 mb-4">
                            {Object.entries(module.stats).map(([key, value]) => (
                              <div key={key} className="text-center">
                                <p className="text-lg font-bold text-gray-900 dark:text-white">{value}</p>
                                <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">{key}</p>
                              </div>
                            ))}
                          </div>
                          <Button
                            onClick={() => router.push(module.href)}
                            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                          >
                            <span>Access Module</span>
                            <ArrowRight className="h-4 w-4 ml-2" />
                          </Button>
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Recent Notifications */}
            <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
              <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
                <CardTitle className="text-gray-900 dark:text-white">Recent Notifications</CardTitle>
                <CardDescription>Latest notification activities and status</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  {recentNotifications.map((notification, index) => {
                    const IconComponent = notification.icon
                    return (
                      <div key={index} className="flex items-center justify-between p-4 bg-gray-50/50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100/50 dark:hover:bg-gray-600/50 transition-colors">
                        <div className="flex items-center space-x-4">
                          <div className={`p-2 rounded-lg ${notification.status === 'delivered' ? 'bg-green-100 dark:bg-green-900/30' : 'bg-red-100 dark:bg-red-900/30'}`}>
                            <IconComponent className={`h-4 w-4 ${notification.color}`} />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-900 dark:text-white">{notification.title}</p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">{notification.time}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge className={notification.status === 'delivered' ? 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400' : 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'}>
                            {notification.status.toUpperCase()}
                          </Badge>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => router.push(`/notifications/history/${notification.id}`)}
                            className="text-blue-600 hover:text-blue-700"
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    )
                  })}
                </div>
                <div className="mt-6">
                  <Button
                    onClick={() => router.push('/notifications/history')}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  >
                    <span>View All Notifications</span>
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </AdminLayout>
    </ProtectedComponent>
  )
}
                </div>
              </div>
            </div>

            {/* Notification Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {notificationStats.map((stat, index) => {
                const IconComponent = stat.icon
                return (
                  <Card key={index} className={`${stat.bgColor} rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20 backdrop-blur-sm hover:shadow-xl transition-all duration-300 transform hover:scale-105`}>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                          <IconComponent className={`h-6 w-6 ${stat.color}`} />
                        </div>
                        <div className="flex items-center">
                          {stat.trend === 'up' ? (
                            <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                          ) : (
                            <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                          )}
                          <span className={`text-sm font-medium ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                            {stat.change}
                          </span>
                        </div>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">{stat.title}</p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                      </div>
                      <div className="mt-3">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => router.push(stat.route)}
                          className={`text-xs ${stat.actionColor} p-0 h-auto`}
                        >
                          {stat.action}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            {/* Performance Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {performanceMetrics.map((metric, index) => {
                const IconComponent = metric.icon
                return (
                  <Card key={index} className={`${metric.bgColor} rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20 backdrop-blur-sm hover:shadow-xl transition-all duration-300 transform hover:scale-105`}>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className={`p-3 rounded-lg ${metric.bgColor}`}>
                          <IconComponent className={`h-6 w-6 ${metric.color}`} />
                        </div>
                        <div className="flex items-center">
                          {metric.trend === 'up' ? (
                            <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                          ) : (
                            <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                          )}
                          <span className={`text-sm font-medium ${metric.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                            {metric.change}
                          </span>
                        </div>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">{metric.title}</p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{metric.value}</p>
                      </div>
                      <div className="mt-3">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => router.push(metric.route)}
                          className={`text-xs ${metric.actionColor} p-0 h-auto`}
                        >
                          {metric.action}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            {/* Quick Actions */}
            <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                <CardTitle className="text-gray-900 dark:text-white">Quick Actions</CardTitle>
                <CardDescription>Common notification operations and shortcuts</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                  {quickActions.map((action, index) => {
                    const IconComponent = action.icon
                    return (
                      <Button
                        key={index}
                        variant="ghost"
                        onClick={() => router.push(action.action)}
                        className={`h-auto p-6 flex flex-col items-center space-y-3 ${action.bgColor} hover:shadow-lg transition-all duration-300 transform hover:scale-105`}
                      >
                        <div className={`p-3 rounded-lg ${action.bgColor}`}>
                          <IconComponent className={`h-6 w-6 ${action.color}`} />
                        </div>
                        <div className="text-center">
                          <h3 className="font-semibold text-gray-900 dark:text-white">{action.title}</h3>
                          <p className="text-xs text-gray-600 dark:text-gray-300">{action.description}</p>
                        </div>
                      </Button>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Notification Modules */}
            <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
              <CardHeader className="bg-gradient-to-r from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20">
                <CardTitle className="text-gray-900 dark:text-white">Notification Modules</CardTitle>
                <CardDescription>Access all notification functionality</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {notificationModules.map((module) => {
                    const IconComponent = module.icon
                    return (
                      <Card key={module.id} className="bg-white/50 dark:bg-gray-700/50 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 dark:border-gray-600/20 hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                        <CardContent className="p-6">
                          <div className="flex items-center space-x-4 mb-4">
                            <div className={`w-12 h-12 ${module.color} rounded-xl flex items-center justify-center text-white shadow-lg`}>
                              <IconComponent className="h-6 w-6" />
                            </div>
                            <div className="flex-1">
                              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{module.title}</h3>
                              <p className="text-sm text-gray-600 dark:text-gray-300">{module.description}</p>
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-4 mb-4">
                            {Object.entries(module.stats).map(([key, value]) => (
                              <div key={key} className="text-center">
                                <p className="text-lg font-bold text-gray-900 dark:text-white">{value}</p>
                                <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">{key}</p>
                              </div>
                            ))}
                          </div>
                          <Button
                            onClick={() => router.push(module.href)}
                            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                          >
                            <span>Access Module</span>
                            <ArrowRight className="h-4 w-4 ml-2" />
                          </Button>
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Recent Notifications */}
            <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
              <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
                <CardTitle className="text-gray-900 dark:text-white">Recent Notifications</CardTitle>
                <CardDescription>Latest notification activities and status</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  {recentNotifications.map((notification, index) => {
                    const IconComponent = notification.icon
                    return (
                      <div key={index} className="flex items-center justify-between p-4 bg-gray-50/50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100/50 dark:hover:bg-gray-600/50 transition-colors">
                        <div className="flex items-center space-x-4">
                          <div className={`p-2 rounded-lg ${notification.status === 'delivered' ? 'bg-green-100 dark:bg-green-900/30' : 'bg-red-100 dark:bg-red-900/30'}`}>
                            <IconComponent className={`h-4 w-4 ${notification.color}`} />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-900 dark:text-white">{notification.title}</p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">{notification.time}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge className={notification.status === 'delivered' ? 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400' : 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'}>
                            {notification.status.toUpperCase()}
                          </Badge>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => router.push(`/notifications/history/${notification.id}`)}
                            className="text-blue-600 hover:text-blue-700"
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    )
                  })}
                </div>
                <div className="mt-6">
                  <Button
                    onClick={() => router.push('/notifications/history')}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  >
                    <span>View All Notifications</span>
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </AdminLayout>
    </ProtectedComponent>
  )
}