'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

// Prevent static generation to avoid prerendering errors
export const dynamic = 'force-dynamic'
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
import { legacyResourceActionPermissionAliases } from '@etelios/shared'
import { PermissionWrapper } from '@etelios/shared/components/auth/PermissionWrapper'

const REPORTS_READ_PAGE_CODES = [
  ...legacyResourceActionPermissionAliases('reports', 'read'),
  'view_reports',
]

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
      <PermissionWrapper codes={REPORTS_READ_PAGE_CODES}>
        <AdminLayout>
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-slate-600 dark:text-slate-400">Loading Notification Dashboard...</p>
            </div>
          </div>
        </AdminLayout>
      </PermissionWrapper>
    )
  }

  return (
    <PermissionWrapper codes={REPORTS_READ_PAGE_CODES}>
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
              </div>
            </div>
          </div>
        </div>
      </AdminLayout>
    </PermissionWrapper>
  )
}