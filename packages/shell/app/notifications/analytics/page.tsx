'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft,
  BarChart3,
  TrendingUp,
  TrendingDown,
  Eye,
  Mouse,
  AlertCircle,
  User,
  Mail,
  MessageSquare,
  Bell,
  Megaphone,
  Target,
  Award,
  Star,
  CheckCircle,
  Clock,
  Settings,
  RefreshCw,
  Download,
  Share,
  Copy,
  ExternalLink,
  ArrowRight,
  ArrowUp,
  ArrowDown,
  Minus,
  X,
  Check,
  Home,
  Workflow,
  Activity,
  Zap,
  Crown,
  Shield,
  Heart,
  Gift,
  Package,
  ShoppingCart,
  DollarSign,
  CreditCard,
  Receipt,
  Percent,
  Banknote,
  Coins,
  Smartphone,
  Laptop,
  Monitor,
  Keyboard,
  Headphones,
  Speaker,
  Camera,
  Tablet,
  Watch,
  Gamepad2,
  Wifi,
  Bluetooth,
  Battery,
  Cpu,
  HardDrive,
  MemoryStick,
  Usb,
  Cable,
  Power,
  Volume2,
  Mic,
  Video,
  Image,
  Music,
  Play,
  Pause,
  Stop,
  SkipBack,
  SkipForward,
  Repeat,
  Shuffle,
  VolumeX,
  Volume1,
  Link} from 'lucide-react'

export default function NotificationAnalytics() {
  const router = useRouter()
  const [selectedTimeRange, setSelectedTimeRange] = useState('30d')
  const [isLoading, setIsLoading] = useState(true)

  // Key Metrics
  const keyMetrics = [
    {
      title: 'Delivery Rate',
      value: '95%',
      change: '+2.1%',
      trend: 'up',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      action: 'View Trend',
      actionColor: 'text-green-600 hover:text-green-700',
      route: '/notifications/analytics'
    },
    {
      title: 'Open Rate',
      value: '85%',
      change: '+3.2%',
      trend: 'up',
      icon: Eye,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      action: 'View Trend',
      actionColor: 'text-blue-600 hover:text-blue-700',
      route: '/notifications/analytics'
    },
    {
      title: 'Click Rate',
      value: '25%',
      change: '+1.8%',
      trend: 'up',
      icon: Mouse,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
      action: 'View Trend',
      actionColor: 'text-purple-600 hover:text-purple-700',
      route: '/notifications/analytics'
    },
    {
      title: 'Bounce Rate',
      value: '5%',
      change: '-0.5%',
      trend: 'down',
      icon: TrendingDown,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20',
      action: 'View Analysis',
      actionColor: 'text-red-600 hover:text-red-700',
      route: '/notifications/analytics'
    }
  ]

  // Channel Performance
  const channelPerformance = [
    {
      channel: 'Email',
      totalSent: 10000,
      delivered: 9500,
      openRate: 85,
      clickRate: 25,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      channel: 'SMS',
      totalSent: 3000,
      delivered: 2850,
      openRate: 90,
      clickRate: 15,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      channel: 'Push',
      totalSent: 2250,
      delivered: 2200,
      openRate: 80,
      clickRate: 30,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      channel: 'Broadcast',
      totalSent: 1000,
      delivered: 950,
      openRate: 75,
      clickRate: 20,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  // Top Performing Notifications
  const topNotifications = [
    {
      name: 'Welcome Email',
      type: 'Email',
      sent: 500,
      openRate: 95,
      clickRate: 40,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      name: 'Meeting SMS',
      type: 'SMS',
      sent: 300,
      openRate: 90,
      clickRate: 25,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      name: 'System Alert',
      type: 'Push',
      sent: 200,
      openRate: 85,
      clickRate: 35,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      name: 'Payroll Email',
      type: 'Email',
      sent: 400,
      openRate: 88,
      clickRate: 30,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      name: 'Attendance SMS',
      type: 'SMS',
      sent: 250,
      openRate: 92,
      clickRate: 20,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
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
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-slate-600 dark:text-slate-400">Loading Analytics...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-purple-900 p-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Button
                  variant="outline"
                  onClick={() => router.push('/notifications')}
                  className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Notifications</span>
                </Button>
                <div className="h-6 w-px bg-gray-300 dark:bg-gray-600"></div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-cyan-600 to-blue-600 rounded-xl flex items-center justify-center">
                    <BarChart3 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">📊 Notification Analytics</h1>
                    <p className="text-gray-600 dark:text-gray-300">Notification performance and insights</p>
                  </div>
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
import AdminLayout from '@/components/layout/AdminLayout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft,
  BarChart3,
  TrendingUp,
  TrendingDown,
  Eye,
  Mouse,
  AlertCircle,
  User,
  Mail,
  MessageSquare,
  Bell,
  Megaphone,
  Target,
  Award,
  Star,
  CheckCircle,
  Clock,
  Settings,
  RefreshCw,
  Download,
  Share,
  Copy,
  ExternalLink,
  ArrowRight,
  ArrowUp,
  ArrowDown,
  Minus,
  X,
  Check,
  Home,
  Workflow,
  Activity,
  Zap,
  Crown,
  Shield,
  Heart,
  Gift,
  Package,
  ShoppingCart,
  DollarSign,
  CreditCard,
  Receipt,
  Percent,
  Banknote,
  Coins,
  Smartphone,
  Laptop,
  Monitor,
  Keyboard,
  Headphones,
  Speaker,
  Camera,
  Tablet,
  Watch,
  Gamepad2,
  Wifi,
  Bluetooth,
  Battery,
  Cpu,
  HardDrive,
  MemoryStick,
  Usb,
  Cable,
  Power,
  Volume2,
  Mic,
  Video,
  Image,
  Music,
  Play,
  Pause,
  Stop,
  SkipBack,
  SkipForward,
  Repeat,
  Shuffle,
  VolumeX,
  Volume1,
  Link} from 'lucide-react'

export default function NotificationAnalytics() {
  const router = useRouter()
  const [selectedTimeRange, setSelectedTimeRange] = useState('30d')
  const [isLoading, setIsLoading] = useState(true)

  // Key Metrics
  const keyMetrics = [
    {
      title: 'Delivery Rate',
      value: '95%',
      change: '+2.1%',
      trend: 'up',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      action: 'View Trend',
      actionColor: 'text-green-600 hover:text-green-700',
      route: '/notifications/analytics'
    },
    {
      title: 'Open Rate',
      value: '85%',
      change: '+3.2%',
      trend: 'up',
      icon: Eye,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      action: 'View Trend',
      actionColor: 'text-blue-600 hover:text-blue-700',
      route: '/notifications/analytics'
    },
    {
      title: 'Click Rate',
      value: '25%',
      change: '+1.8%',
      trend: 'up',
      icon: Mouse,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
      action: 'View Trend',
      actionColor: 'text-purple-600 hover:text-purple-700',
      route: '/notifications/analytics'
    },
    {
      title: 'Bounce Rate',
      value: '5%',
      change: '-0.5%',
      trend: 'down',
      icon: TrendingDown,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20',
      action: 'View Analysis',
      actionColor: 'text-red-600 hover:text-red-700',
      route: '/notifications/analytics'
    }
  ]

  // Channel Performance
  const channelPerformance = [
    {
      channel: 'Email',
      totalSent: 10000,
      delivered: 9500,
      openRate: 85,
      clickRate: 25,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      channel: 'SMS',
      totalSent: 3000,
      delivered: 2850,
      openRate: 90,
      clickRate: 15,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      channel: 'Push',
      totalSent: 2250,
      delivered: 2200,
      openRate: 80,
      clickRate: 30,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      channel: 'Broadcast',
      totalSent: 1000,
      delivered: 950,
      openRate: 75,
      clickRate: 20,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  // Top Performing Notifications
  const topNotifications = [
    {
      name: 'Welcome Email',
      type: 'Email',
      sent: 500,
      openRate: 95,
      clickRate: 40,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      name: 'Meeting SMS',
      type: 'SMS',
      sent: 300,
      openRate: 90,
      clickRate: 25,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      name: 'System Alert',
      type: 'Push',
      sent: 200,
      openRate: 85,
      clickRate: 35,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      name: 'Payroll Email',
      type: 'Email',
      sent: 400,
      openRate: 88,
      clickRate: 30,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      name: 'Attendance SMS',
      type: 'SMS',
      sent: 250,
      openRate: 92,
      clickRate: 20,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    }
  ]

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)
    
  const handleDownloadclassNameh4w4spanExportspan = () => {
    console.log('<Download className="h-4 w-4" />
                  <span>Export</span> clicked');
    // TODO: Implement <Download className="h-4 w-4" />
                  <span>Export</span> functionality
  };
return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-slate-600 dark:text-slate-400">Loading Analytics...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-purple-900 p-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Button
                  variant="outline"
                  onClick={() => router.push('/notifications')}
                  className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Notifications</span>
                </Button>
                <div className="h-6 w-px bg-gray-300 dark:bg-gray-600"></div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-cyan-600 to-blue-600 rounded-xl flex items-center justify-center">
                    <BarChart3 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">📊 Notification Analytics</h1>
                    <p className="text-gray-600 dark:text-gray-300">Notification performance and insights</p>
                  </div>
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
                <Buttonvariant="outline" className="flex items-center space-x-2" onClick={handleDownloadclassNameh4w4spanExportspan}>
                  <Download className="h-4 w-4" />
                  <span>Export</span>
                </Button>
              </div>
            </div>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {keyMetrics.map((metric, index) => {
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

          {/* Notification Performance Chart */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Notification Performance</CardTitle>
              <CardDescription>Performance trends over time</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-8">
                <div className="text-center">
                  <div className="text-6xl mb-4">📈</div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Performance Chart</h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">
                    Interactive chart showing delivery rates, open rates, and click rates over time
                  </p>
                  <div className="grid grid-cols-3 gap-4 max-w-md mx-auto">
                    <div className="text-center">
                      <div className="w-4 h-4 bg-blue-500 rounded-full mx-auto mb-2"></div>
                      <p className="text-sm text-gray-600 dark:text-gray-300">Delivery Rate</p>
                    </div>
                    <div className="text-center">
                      <div className="w-4 h-4 bg-green-500 rounded-full mx-auto mb-2"></div>
                      <p className="text-sm text-gray-600 dark:text-gray-300">Open Rate</p>
                    </div>
                    <div className="text-center">
                      <div className="w-4 h-4 bg-purple-500 rounded-full mx-auto mb-2"></div>
                      <p className="text-sm text-gray-600 dark:text-gray-300">Click Rate</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Channel Performance */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Channel Performance</CardTitle>
              <CardDescription>Performance metrics by notification channel</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {channelPerformance.map((channel, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50/50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100/50 dark:hover:bg-gray-600/50 transition-colors">
                    <div className="flex items-center space-x-4">
                      <div className={`p-2 rounded-lg ${channel.bgColor}`}>
                        {channel.channel === 'Email' && <Mail className="h-4 w-4 text-blue-600" />}
                        {channel.channel === 'SMS' && <MessageSquare className="h-4 w-4 text-green-600" />}
                        {channel.channel === 'Push' && <Bell className="h-4 w-4 text-purple-600" />}
                        {channel.channel === 'Broadcast' && <Megaphone className="h-4 w-4 text-orange-600" />}
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">{channel.channel}</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{channel.totalSent.toLocaleString()} sent</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-6">
                      <div className="text-center">
                        <p className="text-sm text-gray-500 dark:text-gray-400">Delivered</p>
                        <p className="font-semibold text-gray-900 dark:text-white">{channel.delivered.toLocaleString()}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-sm text-gray-500 dark:text-gray-400">Open Rate</p>
                        <p className="font-semibold text-gray-900 dark:text-white">{channel.openRate}%</p>
                      </div>
                      <div className="text-center">
                        <p className="text-sm text-gray-500 dark:text-gray-400">Click Rate</p>
                        <p className="font-semibold text-gray-900 dark:text-white">{channel.clickRate}%</p>
                      </div>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => router.push('/notifications/analytics')}
                        className="text-blue-600 hover:text-blue-700"
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Top Performing Notifications */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Top Performing Notifications</CardTitle>
              <CardDescription>Best performing notifications by engagement</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {topNotifications.map((notification, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50/50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100/50 dark:hover:bg-gray-600/50 transition-colors">
                    <div className="flex items-center space-x-4">
                      <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                        {index + 1}
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">{notification.name}</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{notification.type} • {notification.sent} sent</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-6">
                      <div className="text-center">
                        <p className="text-sm text-gray-500 dark:text-gray-400">Open Rate</p>
                        <p className="font-semibold text-gray-900 dark:text-white">{notification.openRate}%</p>
                      </div>
                      <div className="text-center">
                        <p className="text-sm text-gray-500 dark:text-gray-400">Click Rate</p>
                        <p className="font-semibold text-gray-900 dark:text-white">{notification.clickRate}%</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => router.push('/notifications/analytics')}
                          className="text-blue-600 hover:text-blue-700"
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => router.push('/notifications/analytics')}
                          className="text-green-600 hover:text-green-700"
                        >
                          <BarChart3 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}

              </div>
            </div>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {keyMetrics.map((metric, index) => {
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

          {/* Notification Performance Chart */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Notification Performance</CardTitle>
              <CardDescription>Performance trends over time</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-8">
                <div className="text-center">
                  <div className="text-6xl mb-4">📈</div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Performance Chart</h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">
                    Interactive chart showing delivery rates, open rates, and click rates over time
                  </p>
                  <div className="grid grid-cols-3 gap-4 max-w-md mx-auto">
                    <div className="text-center">
                      <div className="w-4 h-4 bg-blue-500 rounded-full mx-auto mb-2"></div>
                      <p className="text-sm text-gray-600 dark:text-gray-300">Delivery Rate</p>
                    </div>
                    <div className="text-center">
                      <div className="w-4 h-4 bg-green-500 rounded-full mx-auto mb-2"></div>
                      <p className="text-sm text-gray-600 dark:text-gray-300">Open Rate</p>
                    </div>
                    <div className="text-center">
                      <div className="w-4 h-4 bg-purple-500 rounded-full mx-auto mb-2"></div>
                      <p className="text-sm text-gray-600 dark:text-gray-300">Click Rate</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Channel Performance */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Channel Performance</CardTitle>
              <CardDescription>Performance metrics by notification channel</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {channelPerformance.map((channel, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50/50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100/50 dark:hover:bg-gray-600/50 transition-colors">
                    <div className="flex items-center space-x-4">
                      <div className={`p-2 rounded-lg ${channel.bgColor}`}>
                        {channel.channel === 'Email' && <Mail className="h-4 w-4 text-blue-600" />}
                        {channel.channel === 'SMS' && <MessageSquare className="h-4 w-4 text-green-600" />}
                        {channel.channel === 'Push' && <Bell className="h-4 w-4 text-purple-600" />}
                        {channel.channel === 'Broadcast' && <Megaphone className="h-4 w-4 text-orange-600" />}
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">{channel.channel}</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{channel.totalSent.toLocaleString()} sent</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-6">
                      <div className="text-center">
                        <p className="text-sm text-gray-500 dark:text-gray-400">Delivered</p>
                        <p className="font-semibold text-gray-900 dark:text-white">{channel.delivered.toLocaleString()}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-sm text-gray-500 dark:text-gray-400">Open Rate</p>
                        <p className="font-semibold text-gray-900 dark:text-white">{channel.openRate}%</p>
                      </div>
                      <div className="text-center">
                        <p className="text-sm text-gray-500 dark:text-gray-400">Click Rate</p>
                        <p className="font-semibold text-gray-900 dark:text-white">{channel.clickRate}%</p>
                      </div>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => router.push('/notifications/analytics')}
                        className="text-blue-600 hover:text-blue-700"
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Top Performing Notifications */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Top Performing Notifications</CardTitle>
              <CardDescription>Best performing notifications by engagement</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {topNotifications.map((notification, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50/50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100/50 dark:hover:bg-gray-600/50 transition-colors">
                    <div className="flex items-center space-x-4">
                      <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                        {index + 1}
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">{notification.name}</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{notification.type} • {notification.sent} sent</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-6">
                      <div className="text-center">
                        <p className="text-sm text-gray-500 dark:text-gray-400">Open Rate</p>
                        <p className="font-semibold text-gray-900 dark:text-white">{notification.openRate}%</p>
                      </div>
                      <div className="text-center">
                        <p className="text-sm text-gray-500 dark:text-gray-400">Click Rate</p>
                        <p className="font-semibold text-gray-900 dark:text-white">{notification.clickRate}%</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => router.push('/notifications/analytics')}
                          className="text-blue-600 hover:text-blue-700"
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => router.push('/notifications/analytics')}
                          className="text-green-600 hover:text-green-700"
                        >
                          <BarChart3 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}
