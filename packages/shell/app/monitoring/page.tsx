'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft,
  Activity,
  Cpu,
  HardDrive,
  Wifi,
  Clock,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  TrendingDown,
  Eye,
  BarChart3,
  Bell,
  Settings,
  RefreshCw,
  Plus,
  Minus,
  X,
  Check,
  Home,
  Workflow,
  Zap,
  Crown,
  Shield,
  Heart,
  Gift,
  Star,
  Award,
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
  Mouse,
  Keyboard,
  Headphones,
  Speaker,
  Camera,
  Tablet,
  Watch,
  Gamepad2,
  Bluetooth,
  Battery,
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
  FileText,
  Download,
  Share,
  Copy,
  ExternalLink,
  ArrowRight,
  ArrowUp,
  ArrowDown,
  Database,
  Link} from 'lucide-react'

export default function MonitoringDashboard() {
  const router = useRouter()
  const [selectedMetric, setSelectedMetric] = useState('system')
  const [selectedTimeRange, setSelectedTimeRange] = useState('24h')

  // System Health Overview
  const systemHealthMetrics = [
    {
      id: 'system-status',
      name: 'System Status',
      value: '🟢 Healthy',
      change: '+0.1%',
      trend: 'up',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      details: 'All systems operational'
    },
    {
      id: 'cpu-usage',
      name: 'CPU Usage',
      value: '45%',
      change: '+2.1%',
      trend: 'up',
      icon: Cpu,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      details: 'Average across all servers'
    },
    {
      id: 'memory-usage',
      name: 'Memory Usage',
      value: '62%',
      change: '-1.3%',
      trend: 'down',
      icon: HardDrive,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
      details: 'Total memory utilization'
    },
    {
      id: 'disk-usage',
      name: 'Disk Usage',
      value: '78%',
      change: '+0.5%',
      trend: 'up',
      icon: HardDrive,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20',
      details: 'Storage utilization'
    },
    {
      id: 'network-latency',
      name: 'Network Latency',
      value: '25ms',
      change: '-2ms',
      trend: 'down',
      icon: Wifi,
      color: 'text-cyan-600',
      bgColor: 'bg-cyan-50 dark:bg-cyan-900/20',
      details: 'Average response time'
    },
    {
      id: 'response-time',
      name: 'Response Time',
      value: '150ms',
      change: '+5ms',
      trend: 'up',
      icon: Clock,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50 dark:bg-indigo-900/20',
      details: 'API response time'
    },
    {
      id: 'error-rate',
      name: 'Error Rate',
      value: '0.1%',
      change: '-0.05%',
      trend: 'down',
      icon: AlertCircle,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20',
      details: 'System error rate'
    },
    {
      id: 'uptime',
      name: 'Uptime',
      value: '99.9%',
      change: '+0.01%',
      trend: 'up',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      details: 'System availability'
    }
  ]

  // Quick Actions
  const quickActions = [
    {
      id: 'view-logs',
      title: 'View Logs',
      description: 'Access system logs and events',
      icon: FileText,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 hover:bg-blue-100 dark:bg-blue-900/50 dark:hover:bg-blue-900',
      action: '/monitoring/logs'
    },
    {
      id: 'metrics',
      title: 'Metrics',
      description: 'View detailed system metrics',
      icon: BarChart3,
      color: 'text-green-600',
      bgColor: 'bg-green-50 hover:bg-green-100 dark:bg-green-900/50 dark:hover:bg-green-900',
      action: '/monitoring/metrics'
    },
    {
      id: 'alerts',
      title: 'Alerts',
      description: 'Manage system alerts',
      icon: Bell,
      color: 'text-red-600',
      bgColor: 'bg-red-50 hover:bg-red-100 dark:bg-red-900/50 dark:hover:bg-red-900',
      action: '/monitoring/alerts'
    },
    {
      id: 'settings',
      title: 'Settings',
      description: 'Configure monitoring settings',
      icon: Settings,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 hover:bg-purple-100 dark:bg-purple-900/50 dark:hover:bg-purple-900',
      action: '/monitoring/settings'
    },
    {
      id: 'refresh',
      title: 'Refresh',
      description: 'Update all monitoring data',
      icon: RefreshCw,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 hover:bg-orange-100 dark:bg-orange-900/50 dark:hover:bg-orange-900',
      action: 'refresh'
    }
  ]

  // Recent Monitoring Activities
  const recentActivities = [
    {
      id: 1,
      type: 'monitoring',
      title: 'High CPU usage detected on Server-01',
      time: 'Today, 10:30 AM',
      icon: Cpu,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    },
    {
      id: 2,
      type: 'alert',
      title: 'Database connection timeout alert',
      time: 'Today, 09:15 AM',
      icon: AlertCircle,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20'
    },
    {
      id: 3,
      type: 'success',
      title: 'System health check completed successfully',
      time: 'Today, 08:45 AM',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      id: 4,
      type: 'monitoring',
      title: 'Memory usage spike detected on Server-02',
      time: 'Yesterday, 16:20 PM',
      icon: HardDrive,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      id: 5,
      type: 'alert',
      title: 'API endpoint response time exceeded threshold',
      time: 'Yesterday, 14:30 PM',
      icon: Clock,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50 dark:bg-yellow-900/20'
    }
  ]

  // Get trend icon
  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="h-4 w-4 text-green-600" />
      case 'down':
        return <TrendingDown className="h-4 w-4 text-red-600" />
      default:
        return <Minus className="h-4 w-4 text-gray-600" />
    }
  }

  // Handle quick action
  const handleQuickAction = (action: string) => {
    if (action === 'refresh') {
      // Refresh data
      window.location.reload()
    } else {
      router.push(action)
    }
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
                  onClick={() => router.push('/dashboard')}
                  className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Dashboard</span>
                </Button>
                <div className="h-6 w-px bg-gray-300 dark:bg-gray-600"></div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center">
                    <Activity className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">🔍 Monitoring Dashboard</h1>
                    <p className="text-gray-600 dark:text-gray-300">System health and performance monitoring</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft,
  Activity,
  Cpu,
  HardDrive,
  Wifi,
  Clock,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  TrendingDown,
  Eye,
  BarChart3,
  Bell,
  Settings,
  RefreshCw,
  Plus,
  Minus,
  X,
  Check,
  Home,
  Workflow,
  Zap,
  Crown,
  Shield,
  Heart,
  Gift,
  Star,
  Award,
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
  Mouse,
  Keyboard,
  Headphones,
  Speaker,
  Camera,
  Tablet,
  Watch,
  Gamepad2,
  Bluetooth,
  Battery,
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
  FileText,
  Download,
  Share,
  Copy,
  ExternalLink,
  ArrowRight,
  ArrowUp,
  ArrowDown,
  Database,
  Link} from 'lucide-react'

export default function MonitoringDashboard() {
  const router = useRouter()
  const [selectedMetric, setSelectedMetric] = useState('system')
  const [selectedTimeRange, setSelectedTimeRange] = useState('24h')

  // System Health Overview
  const systemHealthMetrics = [
    {
      id: 'system-status',
      name: 'System Status',
      value: '🟢 Healthy',
      change: '+0.1%',
      trend: 'up',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      details: 'All systems operational'
    },
    {
      id: 'cpu-usage',
      name: 'CPU Usage',
      value: '45%',
      change: '+2.1%',
      trend: 'up',
      icon: Cpu,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      details: 'Average across all servers'
    },
    {
      id: 'memory-usage',
      name: 'Memory Usage',
      value: '62%',
      change: '-1.3%',
      trend: 'down',
      icon: HardDrive,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
      details: 'Total memory utilization'
    },
    {
      id: 'disk-usage',
      name: 'Disk Usage',
      value: '78%',
      change: '+0.5%',
      trend: 'up',
      icon: HardDrive,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20',
      details: 'Storage utilization'
    },
    {
      id: 'network-latency',
      name: 'Network Latency',
      value: '25ms',
      change: '-2ms',
      trend: 'down',
      icon: Wifi,
      color: 'text-cyan-600',
      bgColor: 'bg-cyan-50 dark:bg-cyan-900/20',
      details: 'Average response time'
    },
    {
      id: 'response-time',
      name: 'Response Time',
      value: '150ms',
      change: '+5ms',
      trend: 'up',
      icon: Clock,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50 dark:bg-indigo-900/20',
      details: 'API response time'
    },
    {
      id: 'error-rate',
      name: 'Error Rate',
      value: '0.1%',
      change: '-0.05%',
      trend: 'down',
      icon: AlertCircle,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20',
      details: 'System error rate'
    },
    {
      id: 'uptime',
      name: 'Uptime',
      value: '99.9%',
      change: '+0.01%',
      trend: 'up',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      details: 'System availability'
    }
  ]

  // Quick Actions
  const quickActions = [
    {
      id: 'view-logs',
      title: 'View Logs',
      description: 'Access system logs and events',
      icon: FileText,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 hover:bg-blue-100 dark:bg-blue-900/50 dark:hover:bg-blue-900',
      action: '/monitoring/logs'
    },
    {
      id: 'metrics',
      title: 'Metrics',
      description: 'View detailed system metrics',
      icon: BarChart3,
      color: 'text-green-600',
      bgColor: 'bg-green-50 hover:bg-green-100 dark:bg-green-900/50 dark:hover:bg-green-900',
      action: '/monitoring/metrics'
    },
    {
      id: 'alerts',
      title: 'Alerts',
      description: 'Manage system alerts',
      icon: Bell,
      color: 'text-red-600',
      bgColor: 'bg-red-50 hover:bg-red-100 dark:bg-red-900/50 dark:hover:bg-red-900',
      action: '/monitoring/alerts'
    },
    {
      id: 'settings',
      title: 'Settings',
      description: 'Configure monitoring settings',
      icon: Settings,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 hover:bg-purple-100 dark:bg-purple-900/50 dark:hover:bg-purple-900',
      action: '/monitoring/settings'
    },
    {
      id: 'refresh',
      title: 'Refresh',
      description: 'Update all monitoring data',
      icon: RefreshCw,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 hover:bg-orange-100 dark:bg-orange-900/50 dark:hover:bg-orange-900',
      action: 'refresh'
    }
  ]

  // Recent Monitoring Activities
  const recentActivities = [
    {
      id: 1,
      type: 'monitoring',
      title: 'High CPU usage detected on Server-01',
      time: 'Today, 10:30 AM',
      icon: Cpu,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    },
    {
      id: 2,
      type: 'alert',
      title: 'Database connection timeout alert',
      time: 'Today, 09:15 AM',
      icon: AlertCircle,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20'
    },
    {
      id: 3,
      type: 'success',
      title: 'System health check completed successfully',
      time: 'Today, 08:45 AM',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      id: 4,
      type: 'monitoring',
      title: 'Memory usage spike detected on Server-02',
      time: 'Yesterday, 16:20 PM',
      icon: HardDrive,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      id: 5,
      type: 'alert',
      title: 'API endpoint response time exceeded threshold',
      time: 'Yesterday, 14:30 PM',
      icon: Clock,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50 dark:bg-yellow-900/20'
    }
  ]

  // Get trend icon
  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="h-4 w-4 text-green-600" />
      case 'down':
        return <TrendingDown className="h-4 w-4 text-red-600" />
      default:
        return <Minus className="h-4 w-4 text-gray-600" />
    }
  }

  // Handle quick action
  const handleQuickAction = (action: string) => {
    if (action === 'refresh') {
      // Refresh data
      window.location.reload()
    } else {
      router.push(action)
    }
  }

  
  const handleRefreshCwclassNameh4w4spanRefreshspan = () => {
    console.log('<RefreshCw className="h-4 w-4" />
                  <span>Refresh</span> clicked');
    // TODO: Implement <RefreshCw className="h-4 w-4" />
                  <span>Refresh</span> functionality
  };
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
                  onClick={() => router.push('/dashboard')}
                  className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Dashboard</span>
                </Button>
                <div className="h-6 w-px bg-gray-300 dark:bg-gray-600"></div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center">
                    <Activity className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">🔍 Monitoring Dashboard</h1>
                    <p className="text-gray-600 dark:text-gray-300">System health and performance monitoring</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Buttonvariant="outline" className="flex items-center space-x-2" onClick={handleRefreshCwclassNameh4w4spanRefreshspan}>
                  <RefreshCw className="h-4 w-4" />
                  <span>Refresh</span>
                </Button>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Monitor
                </Button>
              </div>
            </div>
          </div>

          {/* System Health Overview */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
              <CardTitle className="text-gray-900 dark:text-white">System Health Overview</CardTitle>
              <CardDescription>Real-time system performance and health metrics</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {systemHealthMetrics.map((metric) => {
                  const IconComponent = metric.icon
                  return (
                    <Card key={metric.id} className="bg-gray-50/50 dark:bg-gray-700/50 hover:bg-gray-100/50 dark:hover:bg-gray-600/50 transition-all duration-300 transform hover:scale-105">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div className={`p-3 rounded-lg ${metric.bgColor}`}>
                            <IconComponent className={`h-6 w-6 ${metric.color}`} />
                          </div>
                          <div className="flex items-center space-x-1">
                            {getTrendIcon(metric.trend)}
                            <span className={`text-sm font-medium ${metric.trend === 'up' ? 'text-green-600' : metric.trend === 'down' ? 'text-red-600' : 'text-gray-600'}`}>
                              {metric.change}
                            </span>
                          </div>
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{metric.value}</h3>
                          <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">{metric.name}</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">{metric.details}</p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="mt-3 text-blue-600 hover:text-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900/20"
                        >
                          View Details
                        </Button>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Quick Actions</CardTitle>
              <CardDescription>Common monitoring tasks and operations</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                {quickActions.map((action) => {
                  const IconComponent = action.icon
                  return (
                    <Button
                      key={action.id}
                      variant="ghost"
                      onClick={() => handleQuickAction(action.action)}
                      className={`h-auto p-4 flex flex-col items-center space-y-3 ${action.bgColor} hover:shadow-lg transition-all duration-300 transform hover:scale-105`}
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

          {/* Recent Monitoring Activities */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Recent Monitoring Activities</CardTitle>
              <CardDescription>Latest system monitoring events and alerts</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {recentActivities.map((activity) => {
                  const IconComponent = activity.icon
                  return (
                    <div key={activity.id} className="flex items-center justify-between p-4 bg-gray-50/50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100/50 dark:hover:bg-gray-600/50 transition-colors">
                      <div className="flex items-center space-x-4">
                        <div className={`p-2 rounded-lg ${activity.bgColor}`}>
                          <IconComponent className={`h-4 w-4 ${activity.color}`} />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-white">{activity.title}</h3>
                          <p className="text-sm text-gray-500 dark:text-gray-400">{activity.time}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button size="sm" variant="ghost" className="text-blue-600 hover:text-blue-700">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="ghost" className="text-green-600 hover:text-green-700">
                          <ExternalLink className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  )
                })}
              </div>
              
              <div className="mt-6 text-center">
                <Button variant="outline" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0">
                  <Activity className="h-4 w-4 mr-2" />
                  View All Activities
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}

                'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft,
  Activity,
  Cpu,
  HardDrive,
  Wifi,
  Clock,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  TrendingDown,
  Eye,
  BarChart3,
  Bell,
  Settings,
  RefreshCw,
  Plus,
  Minus,
  X,
  Check,
  Home,
  Workflow,
  Zap,
  Crown,
  Shield,
  Heart,
  Gift,
  Star,
  Award,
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
  Mouse,
  Keyboard,
  Headphones,
  Speaker,
  Camera,
  Tablet,
  Watch,
  Gamepad2,
  Bluetooth,
  Battery,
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
  FileText,
  Download,
  Share,
  Copy,
  ExternalLink,
  ArrowRight,
  ArrowUp,
  ArrowDown,
  Database,
  Link} from 'lucide-react'

export default function MonitoringDashboard() {
  const router = useRouter()
  const [selectedMetric, setSelectedMetric] = useState('system')
  const [selectedTimeRange, setSelectedTimeRange] = useState('24h')

  // System Health Overview
  const systemHealthMetrics = [
    {
      id: 'system-status',
      name: 'System Status',
      value: '🟢 Healthy',
      change: '+0.1%',
      trend: 'up',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      details: 'All systems operational'
    },
    {
      id: 'cpu-usage',
      name: 'CPU Usage',
      value: '45%',
      change: '+2.1%',
      trend: 'up',
      icon: Cpu,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      details: 'Average across all servers'
    },
    {
      id: 'memory-usage',
      name: 'Memory Usage',
      value: '62%',
      change: '-1.3%',
      trend: 'down',
      icon: HardDrive,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
      details: 'Total memory utilization'
    },
    {
      id: 'disk-usage',
      name: 'Disk Usage',
      value: '78%',
      change: '+0.5%',
      trend: 'up',
      icon: HardDrive,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20',
      details: 'Storage utilization'
    },
    {
      id: 'network-latency',
      name: 'Network Latency',
      value: '25ms',
      change: '-2ms',
      trend: 'down',
      icon: Wifi,
      color: 'text-cyan-600',
      bgColor: 'bg-cyan-50 dark:bg-cyan-900/20',
      details: 'Average response time'
    },
    {
      id: 'response-time',
      name: 'Response Time',
      value: '150ms',
      change: '+5ms',
      trend: 'up',
      icon: Clock,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50 dark:bg-indigo-900/20',
      details: 'API response time'
    },
    {
      id: 'error-rate',
      name: 'Error Rate',
      value: '0.1%',
      change: '-0.05%',
      trend: 'down',
      icon: AlertCircle,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20',
      details: 'System error rate'
    },
    {
      id: 'uptime',
      name: 'Uptime',
      value: '99.9%',
      change: '+0.01%',
      trend: 'up',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      details: 'System availability'
    }
  ]

  // Quick Actions
  const quickActions = [
    {
      id: 'view-logs',
      title: 'View Logs',
      description: 'Access system logs and events',
      icon: FileText,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 hover:bg-blue-100 dark:bg-blue-900/50 dark:hover:bg-blue-900',
      action: '/monitoring/logs'
    },
    {
      id: 'metrics',
      title: 'Metrics',
      description: 'View detailed system metrics',
      icon: BarChart3,
      color: 'text-green-600',
      bgColor: 'bg-green-50 hover:bg-green-100 dark:bg-green-900/50 dark:hover:bg-green-900',
      action: '/monitoring/metrics'
    },
    {
      id: 'alerts',
      title: 'Alerts',
      description: 'Manage system alerts',
      icon: Bell,
      color: 'text-red-600',
      bgColor: 'bg-red-50 hover:bg-red-100 dark:bg-red-900/50 dark:hover:bg-red-900',
      action: '/monitoring/alerts'
    },
    {
      id: 'settings',
      title: 'Settings',
      description: 'Configure monitoring settings',
      icon: Settings,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 hover:bg-purple-100 dark:bg-purple-900/50 dark:hover:bg-purple-900',
      action: '/monitoring/settings'
    },
    {
      id: 'refresh',
      title: 'Refresh',
      description: 'Update all monitoring data',
      icon: RefreshCw,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 hover:bg-orange-100 dark:bg-orange-900/50 dark:hover:bg-orange-900',
      action: 'refresh'
    }
  ]

  // Recent Monitoring Activities
  const recentActivities = [
    {
      id: 1,
      type: 'monitoring',
      title: 'High CPU usage detected on Server-01',
      time: 'Today, 10:30 AM',
      icon: Cpu,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    },
    {
      id: 2,
      type: 'alert',
      title: 'Database connection timeout alert',
      time: 'Today, 09:15 AM',
      icon: AlertCircle,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20'
    },
    {
      id: 3,
      type: 'success',
      title: 'System health check completed successfully',
      time: 'Today, 08:45 AM',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      id: 4,
      type: 'monitoring',
      title: 'Memory usage spike detected on Server-02',
      time: 'Yesterday, 16:20 PM',
      icon: HardDrive,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      id: 5,
      type: 'alert',
      title: 'API endpoint response time exceeded threshold',
      time: 'Yesterday, 14:30 PM',
      icon: Clock,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50 dark:bg-yellow-900/20'
    }
  ]

  // Get trend icon
  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="h-4 w-4 text-green-600" />
      case 'down':
        return <TrendingDown className="h-4 w-4 text-red-600" />
      default:
        return <Minus className="h-4 w-4 text-gray-600" />
    }
  }

  // Handle quick action
  const handleQuickAction = (action: string) => {
    if (action === 'refresh') {
      // Refresh data
      window.location.reload()
    } else {
      router.push(action)
    }
  }

  
  const handlePlusclassNameh4w4mr2AddMonitor = () => {
    console.log('<Plus className="h-4 w-4 mr-2" />
                  Add Monitor clicked');
    // TODO: Implement <Plus className="h-4 w-4 mr-2" />
                  Add Monitor functionality
  };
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
                  onClick={() => router.push('/dashboard')}
                  className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Dashboard</span>
                </Button>
                <div className="h-6 w-px bg-gray-300 dark:bg-gray-600"></div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center">
                    <Activity className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">🔍 Monitoring Dashboard</h1>
                    <p className="text-gray-600 dark:text-gray-300">System health and performance monitoring</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Button variant="outline" className="flex items-center space-x-2">
                  <RefreshCw className="h-4 w-4" />
                  <span>Refresh</span>
                </Button>
                <ButtonclassName="bg-blue-600 hover:bg-blue-700 text-white" onClick={handlePlusclassNameh4w4mr2AddMonitor}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Monitor
                </Button>
              </div>
            </div>
          </div>

          {/* System Health Overview */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
              <CardTitle className="text-gray-900 dark:text-white">System Health Overview</CardTitle>
              <CardDescription>Real-time system performance and health metrics</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {systemHealthMetrics.map((metric) => {
                  const IconComponent = metric.icon
                  return (
                    <Card key={metric.id} className="bg-gray-50/50 dark:bg-gray-700/50 hover:bg-gray-100/50 dark:hover:bg-gray-600/50 transition-all duration-300 transform hover:scale-105">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div className={`p-3 rounded-lg ${metric.bgColor}`}>
                            <IconComponent className={`h-6 w-6 ${metric.color}`} />
                          </div>
                          <div className="flex items-center space-x-1">
                            {getTrendIcon(metric.trend)}
                            <span className={`text-sm font-medium ${metric.trend === 'up' ? 'text-green-600' : metric.trend === 'down' ? 'text-red-600' : 'text-gray-600'}`}>
                              {metric.change}
                            </span>
                          </div>
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{metric.value}</h3>
                          <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">{metric.name}</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">{metric.details}</p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="mt-3 text-blue-600 hover:text-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900/20"
                        >
                          View Details
                        </Button>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Quick Actions</CardTitle>
              <CardDescription>Common monitoring tasks and operations</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                {quickActions.map((action) => {
                  const IconComponent = action.icon
                  return (
                    <Button
                      key={action.id}
                      variant="ghost"
                      onClick={() => handleQuickAction(action.action)}
                      className={`h-auto p-4 flex flex-col items-center space-y-3 ${action.bgColor} hover:shadow-lg transition-all duration-300 transform hover:scale-105`}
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

          {/* Recent Monitoring Activities */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Recent Monitoring Activities</CardTitle>
              <CardDescription>Latest system monitoring events and alerts</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {recentActivities.map((activity) => {
                  const IconComponent = activity.icon
                  return (
                    <div key={activity.id} className="flex items-center justify-between p-4 bg-gray-50/50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100/50 dark:hover:bg-gray-600/50 transition-colors">
                      <div className="flex items-center space-x-4">
                        <div className={`p-2 rounded-lg ${activity.bgColor}`}>
                          <IconComponent className={`h-4 w-4 ${activity.color}`} />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-white">{activity.title}</h3>
                          <p className="text-sm text-gray-500 dark:text-gray-400">{activity.time}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button size="sm" variant="ghost" className="text-blue-600 hover:text-blue-700">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="ghost" className="text-green-600 hover:text-green-700">
                          <ExternalLink className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  )
                })}
              </div>
              
              <div className="mt-6 text-center">
                <Button variant="outline" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0">
                  <Activity className="h-4 w-4 mr-2" />
                  View All Activities
                </Button>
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

          {/* System Health Overview */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
              <CardTitle className="text-gray-900 dark:text-white">System Health Overview</CardTitle>
              <CardDescription>Real-time system performance and health metrics</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {systemHealthMetrics.map((metric) => {
                  const IconComponent = metric.icon
                  return (
                    <Card key={metric.id} className="bg-gray-50/50 dark:bg-gray-700/50 hover:bg-gray-100/50 dark:hover:bg-gray-600/50 transition-all duration-300 transform hover:scale-105">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div className={`p-3 rounded-lg ${metric.bgColor}`}>
                            <IconComponent className={`h-6 w-6 ${metric.color}`} />
                          </div>
                          <div className="flex items-center space-x-1">
                            {getTrendIcon(metric.trend)}
                            <span className={`text-sm font-medium ${metric.trend === 'up' ? 'text-green-600' : metric.trend === 'down' ? 'text-red-600' : 'text-gray-600'}`}>
                              {metric.change}
                            </span>
                          </div>
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{metric.value}</h3>
                          <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">{metric.name}</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">{metric.details}</p>
                        </div>
                        'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft,
  Activity,
  Cpu,
  HardDrive,
  Wifi,
  Clock,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  TrendingDown,
  Eye,
  BarChart3,
  Bell,
  Settings,
  RefreshCw,
  Plus,
  Minus,
  X,
  Check,
  Home,
  Workflow,
  Zap,
  Crown,
  Shield,
  Heart,
  Gift,
  Star,
  Award,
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
  Mouse,
  Keyboard,
  Headphones,
  Speaker,
  Camera,
  Tablet,
  Watch,
  Gamepad2,
  Bluetooth,
  Battery,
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
  FileText,
  Download,
  Share,
  Copy,
  ExternalLink,
  ArrowRight,
  ArrowUp,
  ArrowDown,
  Database,
  Link} from 'lucide-react'

export default function MonitoringDashboard() {
  const router = useRouter()
  const [selectedMetric, setSelectedMetric] = useState('system')
  const [selectedTimeRange, setSelectedTimeRange] = useState('24h')

  // System Health Overview
  const systemHealthMetrics = [
    {
      id: 'system-status',
      name: 'System Status',
      value: '🟢 Healthy',
      change: '+0.1%',
      trend: 'up',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      details: 'All systems operational'
    },
    {
      id: 'cpu-usage',
      name: 'CPU Usage',
      value: '45%',
      change: '+2.1%',
      trend: 'up',
      icon: Cpu,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      details: 'Average across all servers'
    },
    {
      id: 'memory-usage',
      name: 'Memory Usage',
      value: '62%',
      change: '-1.3%',
      trend: 'down',
      icon: HardDrive,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
      details: 'Total memory utilization'
    },
    {
      id: 'disk-usage',
      name: 'Disk Usage',
      value: '78%',
      change: '+0.5%',
      trend: 'up',
      icon: HardDrive,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20',
      details: 'Storage utilization'
    },
    {
      id: 'network-latency',
      name: 'Network Latency',
      value: '25ms',
      change: '-2ms',
      trend: 'down',
      icon: Wifi,
      color: 'text-cyan-600',
      bgColor: 'bg-cyan-50 dark:bg-cyan-900/20',
      details: 'Average response time'
    },
    {
      id: 'response-time',
      name: 'Response Time',
      value: '150ms',
      change: '+5ms',
      trend: 'up',
      icon: Clock,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50 dark:bg-indigo-900/20',
      details: 'API response time'
    },
    {
      id: 'error-rate',
      name: 'Error Rate',
      value: '0.1%',
      change: '-0.05%',
      trend: 'down',
      icon: AlertCircle,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20',
      details: 'System error rate'
    },
    {
      id: 'uptime',
      name: 'Uptime',
      value: '99.9%',
      change: '+0.01%',
      trend: 'up',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      details: 'System availability'
    }
  ]

  // Quick Actions
  const quickActions = [
    {
      id: 'view-logs',
      title: 'View Logs',
      description: 'Access system logs and events',
      icon: FileText,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 hover:bg-blue-100 dark:bg-blue-900/50 dark:hover:bg-blue-900',
      action: '/monitoring/logs'
    },
    {
      id: 'metrics',
      title: 'Metrics',
      description: 'View detailed system metrics',
      icon: BarChart3,
      color: 'text-green-600',
      bgColor: 'bg-green-50 hover:bg-green-100 dark:bg-green-900/50 dark:hover:bg-green-900',
      action: '/monitoring/metrics'
    },
    {
      id: 'alerts',
      title: 'Alerts',
      description: 'Manage system alerts',
      icon: Bell,
      color: 'text-red-600',
      bgColor: 'bg-red-50 hover:bg-red-100 dark:bg-red-900/50 dark:hover:bg-red-900',
      action: '/monitoring/alerts'
    },
    {
      id: 'settings',
      title: 'Settings',
      description: 'Configure monitoring settings',
      icon: Settings,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 hover:bg-purple-100 dark:bg-purple-900/50 dark:hover:bg-purple-900',
      action: '/monitoring/settings'
    },
    {
      id: 'refresh',
      title: 'Refresh',
      description: 'Update all monitoring data',
      icon: RefreshCw,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 hover:bg-orange-100 dark:bg-orange-900/50 dark:hover:bg-orange-900',
      action: 'refresh'
    }
  ]

  // Recent Monitoring Activities
  const recentActivities = [
    {
      id: 1,
      type: 'monitoring',
      title: 'High CPU usage detected on Server-01',
      time: 'Today, 10:30 AM',
      icon: Cpu,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    },
    {
      id: 2,
      type: 'alert',
      title: 'Database connection timeout alert',
      time: 'Today, 09:15 AM',
      icon: AlertCircle,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20'
    },
    {
      id: 3,
      type: 'success',
      title: 'System health check completed successfully',
      time: 'Today, 08:45 AM',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      id: 4,
      type: 'monitoring',
      title: 'Memory usage spike detected on Server-02',
      time: 'Yesterday, 16:20 PM',
      icon: HardDrive,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      id: 5,
      type: 'alert',
      title: 'API endpoint response time exceeded threshold',
      time: 'Yesterday, 14:30 PM',
      icon: Clock,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50 dark:bg-yellow-900/20'
    }
  ]

  // Get trend icon
  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="h-4 w-4 text-green-600" />
      case 'down':
        return <TrendingDown className="h-4 w-4 text-red-600" />
      default:
        return <Minus className="h-4 w-4 text-gray-600" />
    }
  }

  // Handle quick action
  const handleQuickAction = (action: string) => {
    if (action === 'refresh') {
      // Refresh data
      window.location.reload()
    } else {
      router.push(action)
    }
  }

  
  const handleViewDetails = () => {
    console.log('View Details clicked');
    // TODO: Implement View Details functionality
  };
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
                  onClick={() => router.push('/dashboard')}
                  className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Dashboard</span>
                </Button>
                <div className="h-6 w-px bg-gray-300 dark:bg-gray-600"></div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center">
                    <Activity className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">🔍 Monitoring Dashboard</h1>
                    <p className="text-gray-600 dark:text-gray-300">System health and performance monitoring</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Button variant="outline" className="flex items-center space-x-2">
                  <RefreshCw className="h-4 w-4" />
                  <span>Refresh</span>
                </Button>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Monitor
                </Button>
              </div>
            </div>
          </div>

          {/* System Health Overview */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
              <CardTitle className="text-gray-900 dark:text-white">System Health Overview</CardTitle>
              <CardDescription>Real-time system performance and health metrics</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {systemHealthMetrics.map((metric) => {
                  const IconComponent = metric.icon
                  return (
                    <Card key={metric.id} className="bg-gray-50/50 dark:bg-gray-700/50 hover:bg-gray-100/50 dark:hover:bg-gray-600/50 transition-all duration-300 transform hover:scale-105">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div className={`p-3 rounded-lg ${metric.bgColor}`}>
                            <IconComponent className={`h-6 w-6 ${metric.color}`} />
                          </div>
                          <div className="flex items-center space-x-1">
                            {getTrendIcon(metric.trend)}
                            <span className={`text-sm font-medium ${metric.trend === 'up' ? 'text-green-600' : metric.trend === 'down' ? 'text-red-600' : 'text-gray-600'}`}>
                              {metric.change}
                            </span>
                          </div>
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{metric.value}</h3>
                          <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">{metric.name}</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">{metric.details}</p>
                        </div>
                        <Buttonvariant="ghost"
                          size="sm"
                          className="mt-3 text-blue-600 hover:text-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900/20" onClick={handleViewDetails}>
                          View Details
                        </Button>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Quick Actions</CardTitle>
              <CardDescription>Common monitoring tasks and operations</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                {quickActions.map((action) => {
                  const IconComponent = action.icon
                  return (
                    <Button
                      key={action.id}
                      variant="ghost"
                      onClick={() => handleQuickAction(action.action)}
                      className={`h-auto p-4 flex flex-col items-center space-y-3 ${action.bgColor} hover:shadow-lg transition-all duration-300 transform hover:scale-105`}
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

          {/* Recent Monitoring Activities */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Recent Monitoring Activities</CardTitle>
              <CardDescription>Latest system monitoring events and alerts</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {recentActivities.map((activity) => {
                  const IconComponent = activity.icon
                  return (
                    <div key={activity.id} className="flex items-center justify-between p-4 bg-gray-50/50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100/50 dark:hover:bg-gray-600/50 transition-colors">
                      <div className="flex items-center space-x-4">
                        <div className={`p-2 rounded-lg ${activity.bgColor}`}>
                          <IconComponent className={`h-4 w-4 ${activity.color}`} />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-white">{activity.title}</h3>
                          <p className="text-sm text-gray-500 dark:text-gray-400">{activity.time}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button size="sm" variant="ghost" className="text-blue-600 hover:text-blue-700">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="ghost" className="text-green-600 hover:text-green-700">
                          <ExternalLink className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  )
                })}
              </div>
              
              <div className="mt-6 text-center">
                <Button variant="outline" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0">
                  <Activity className="h-4 w-4 mr-2" />
                  View All Activities
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}

                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Quick Actions</CardTitle>
              <CardDescription>Common monitoring tasks and operations</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                {quickActions.map((action) => {
                  const IconComponent = action.icon
                  return (
                    <Button
                      key={action.id}
                      variant="ghost"
                      onClick={() => handleQuickAction(action.action)}
                      className={`h-auto p-4 flex flex-col items-center space-y-3 ${action.bgColor} hover:shadow-lg transition-all duration-300 transform hover:scale-105`}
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

          {/* Recent Monitoring Activities */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Recent Monitoring Activities</CardTitle>
              <CardDescription>Latest system monitoring events and alerts</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {recentActivities.map((activity) => {
                  const IconComponent = activity.icon
                  return (
                    <div key={activity.id} className="flex items-center justify-between p-4 bg-gray-50/50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100/50 dark:hover:bg-gray-600/50 transition-colors">
                      <div className="flex items-center space-x-4">
                        <div className={`p-2 rounded-lg ${activity.bgColor}`}>
                          <IconComponent className={`h-4 w-4 ${activity.color}`} />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-white">{activity.title}</h3>
                          <p className="text-sm text-gray-500 dark:text-gray-400">{activity.time}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft,
  Activity,
  Cpu,
  HardDrive,
  Wifi,
  Clock,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  TrendingDown,
  Eye,
  BarChart3,
  Bell,
  Settings,
  RefreshCw,
  Plus,
  Minus,
  X,
  Check,
  Home,
  Workflow,
  Zap,
  Crown,
  Shield,
  Heart,
  Gift,
  Star,
  Award,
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
  Mouse,
  Keyboard,
  Headphones,
  Speaker,
  Camera,
  Tablet,
  Watch,
  Gamepad2,
  Bluetooth,
  Battery,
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
  FileText,
  Download,
  Share,
  Copy,
  ExternalLink,
  ArrowRight,
  ArrowUp,
  ArrowDown,
  Database,
  Link} from 'lucide-react'

export default function MonitoringDashboard() {
  const router = useRouter()
  const [selectedMetric, setSelectedMetric] = useState('system')
  const [selectedTimeRange, setSelectedTimeRange] = useState('24h')

  // System Health Overview
  const systemHealthMetrics = [
    {
      id: 'system-status',
      name: 'System Status',
      value: '🟢 Healthy',
      change: '+0.1%',
      trend: 'up',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      details: 'All systems operational'
    },
    {
      id: 'cpu-usage',
      name: 'CPU Usage',
      value: '45%',
      change: '+2.1%',
      trend: 'up',
      icon: Cpu,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      details: 'Average across all servers'
    },
    {
      id: 'memory-usage',
      name: 'Memory Usage',
      value: '62%',
      change: '-1.3%',
      trend: 'down',
      icon: HardDrive,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
      details: 'Total memory utilization'
    },
    {
      id: 'disk-usage',
      name: 'Disk Usage',
      value: '78%',
      change: '+0.5%',
      trend: 'up',
      icon: HardDrive,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20',
      details: 'Storage utilization'
    },
    {
      id: 'network-latency',
      name: 'Network Latency',
      value: '25ms',
      change: '-2ms',
      trend: 'down',
      icon: Wifi,
      color: 'text-cyan-600',
      bgColor: 'bg-cyan-50 dark:bg-cyan-900/20',
      details: 'Average response time'
    },
    {
      id: 'response-time',
      name: 'Response Time',
      value: '150ms',
      change: '+5ms',
      trend: 'up',
      icon: Clock,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50 dark:bg-indigo-900/20',
      details: 'API response time'
    },
    {
      id: 'error-rate',
      name: 'Error Rate',
      value: '0.1%',
      change: '-0.05%',
      trend: 'down',
      icon: AlertCircle,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20',
      details: 'System error rate'
    },
    {
      id: 'uptime',
      name: 'Uptime',
      value: '99.9%',
      change: '+0.01%',
      trend: 'up',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      details: 'System availability'
    }
  ]

  // Quick Actions
  const quickActions = [
    {
      id: 'view-logs',
      title: 'View Logs',
      description: 'Access system logs and events',
      icon: FileText,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 hover:bg-blue-100 dark:bg-blue-900/50 dark:hover:bg-blue-900',
      action: '/monitoring/logs'
    },
    {
      id: 'metrics',
      title: 'Metrics',
      description: 'View detailed system metrics',
      icon: BarChart3,
      color: 'text-green-600',
      bgColor: 'bg-green-50 hover:bg-green-100 dark:bg-green-900/50 dark:hover:bg-green-900',
      action: '/monitoring/metrics'
    },
    {
      id: 'alerts',
      title: 'Alerts',
      description: 'Manage system alerts',
      icon: Bell,
      color: 'text-red-600',
      bgColor: 'bg-red-50 hover:bg-red-100 dark:bg-red-900/50 dark:hover:bg-red-900',
      action: '/monitoring/alerts'
    },
    {
      id: 'settings',
      title: 'Settings',
      description: 'Configure monitoring settings',
      icon: Settings,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 hover:bg-purple-100 dark:bg-purple-900/50 dark:hover:bg-purple-900',
      action: '/monitoring/settings'
    },
    {
      id: 'refresh',
      title: 'Refresh',
      description: 'Update all monitoring data',
      icon: RefreshCw,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 hover:bg-orange-100 dark:bg-orange-900/50 dark:hover:bg-orange-900',
      action: 'refresh'
    }
  ]

  // Recent Monitoring Activities
  const recentActivities = [
    {
      id: 1,
      type: 'monitoring',
      title: 'High CPU usage detected on Server-01',
      time: 'Today, 10:30 AM',
      icon: Cpu,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    },
    {
      id: 2,
      type: 'alert',
      title: 'Database connection timeout alert',
      time: 'Today, 09:15 AM',
      icon: AlertCircle,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20'
    },
    {
      id: 3,
      type: 'success',
      title: 'System health check completed successfully',
      time: 'Today, 08:45 AM',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      id: 4,
      type: 'monitoring',
      title: 'Memory usage spike detected on Server-02',
      time: 'Yesterday, 16:20 PM',
      icon: HardDrive,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      id: 5,
      type: 'alert',
      title: 'API endpoint response time exceeded threshold',
      time: 'Yesterday, 14:30 PM',
      icon: Clock,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50 dark:bg-yellow-900/20'
    }
  ]

  // Get trend icon
  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="h-4 w-4 text-green-600" />
      case 'down':
        return <TrendingDown className="h-4 w-4 text-red-600" />
      default:
        return <Minus className="h-4 w-4 text-gray-600" />
    }
  }

  // Handle quick action
  const handleQuickAction = (action: string) => {
    if (action === 'refresh') {
      // Refresh data
      window.location.reload()
    } else {
      router.push(action)
    }
  }

  
  const handleEyeclassNameh4w4 = () => {
    console.log('<Eye className="h-4 w-4" /> clicked');
    // TODO: Implement <Eye className="h-4 w-4" /> functionality
  };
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
                  onClick={() => router.push('/dashboard')}
                  className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Dashboard</span>
                </Button>
                <div className="h-6 w-px bg-gray-300 dark:bg-gray-600"></div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center">
                    <Activity className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">🔍 Monitoring Dashboard</h1>
                    <p className="text-gray-600 dark:text-gray-300">System health and performance monitoring</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Button variant="outline" className="flex items-center space-x-2">
                  <RefreshCw className="h-4 w-4" />
                  <span>Refresh</span>
                </Button>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Monitor
                </Button>
              </div>
            </div>
          </div>

          {/* System Health Overview */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
              <CardTitle className="text-gray-900 dark:text-white">System Health Overview</CardTitle>
              <CardDescription>Real-time system performance and health metrics</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {systemHealthMetrics.map((metric) => {
                  const IconComponent = metric.icon
                  return (
                    <Card key={metric.id} className="bg-gray-50/50 dark:bg-gray-700/50 hover:bg-gray-100/50 dark:hover:bg-gray-600/50 transition-all duration-300 transform hover:scale-105">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div className={`p-3 rounded-lg ${metric.bgColor}`}>
                            <IconComponent className={`h-6 w-6 ${metric.color}`} />
                          </div>
                          <div className="flex items-center space-x-1">
                            {getTrendIcon(metric.trend)}
                            <span className={`text-sm font-medium ${metric.trend === 'up' ? 'text-green-600' : metric.trend === 'down' ? 'text-red-600' : 'text-gray-600'}`}>
                              {metric.change}
                            </span>
                          </div>
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{metric.value}</h3>
                          <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">{metric.name}</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">{metric.details}</p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="mt-3 text-blue-600 hover:text-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900/20"
                        >
                          View Details
                        </Button>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Quick Actions</CardTitle>
              <CardDescription>Common monitoring tasks and operations</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                {quickActions.map((action) => {
                  const IconComponent = action.icon
                  return (
                    <Button
                      key={action.id}
                      variant="ghost"
                      onClick={() => handleQuickAction(action.action)}
                      className={`h-auto p-4 flex flex-col items-center space-y-3 ${action.bgColor} hover:shadow-lg transition-all duration-300 transform hover:scale-105`}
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

          {/* Recent Monitoring Activities */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Recent Monitoring Activities</CardTitle>
              <CardDescription>Latest system monitoring events and alerts</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {recentActivities.map((activity) => {
                  const IconComponent = activity.icon
                  return (
                    <div key={activity.id} className="flex items-center justify-between p-4 bg-gray-50/50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100/50 dark:hover:bg-gray-600/50 transition-colors">
                      <div className="flex items-center space-x-4">
                        <div className={`p-2 rounded-lg ${activity.bgColor}`}>
                          <IconComponent className={`h-4 w-4 ${activity.color}`} />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-white">{activity.title}</h3>
                          <p className="text-sm text-gray-500 dark:text-gray-400">{activity.time}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Buttonsize="sm" variant="ghost" className="text-blue-600 hover:text-blue-700" onClick={handleEyeclassNameh4w4}>
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="ghost" className="text-green-600 hover:text-green-700">
                          <ExternalLink className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  )
                })}
              </div>
              
              <div className="mt-6 text-center">
                <Button variant="outline" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0">
                  <Activity className="h-4 w-4 mr-2" />
                  View All Activities
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}

                        'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft,
  Activity,
  Cpu,
  HardDrive,
  Wifi,
  Clock,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  TrendingDown,
  Eye,
  BarChart3,
  Bell,
  Settings,
  RefreshCw,
  Plus,
  Minus,
  X,
  Check,
  Home,
  Workflow,
  Zap,
  Crown,
  Shield,
  Heart,
  Gift,
  Star,
  Award,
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
  Mouse,
  Keyboard,
  Headphones,
  Speaker,
  Camera,
  Tablet,
  Watch,
  Gamepad2,
  Bluetooth,
  Battery,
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
  FileText,
  Download,
  Share,
  Copy,
  ExternalLink,
  ArrowRight,
  ArrowUp,
  ArrowDown,
  Database,
  Link} from 'lucide-react'

export default function MonitoringDashboard() {
  const router = useRouter()
  const [selectedMetric, setSelectedMetric] = useState('system')
  const [selectedTimeRange, setSelectedTimeRange] = useState('24h')

  // System Health Overview
  const systemHealthMetrics = [
    {
      id: 'system-status',
      name: 'System Status',
      value: '🟢 Healthy',
      change: '+0.1%',
      trend: 'up',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      details: 'All systems operational'
    },
    {
      id: 'cpu-usage',
      name: 'CPU Usage',
      value: '45%',
      change: '+2.1%',
      trend: 'up',
      icon: Cpu,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      details: 'Average across all servers'
    },
    {
      id: 'memory-usage',
      name: 'Memory Usage',
      value: '62%',
      change: '-1.3%',
      trend: 'down',
      icon: HardDrive,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
      details: 'Total memory utilization'
    },
    {
      id: 'disk-usage',
      name: 'Disk Usage',
      value: '78%',
      change: '+0.5%',
      trend: 'up',
      icon: HardDrive,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20',
      details: 'Storage utilization'
    },
    {
      id: 'network-latency',
      name: 'Network Latency',
      value: '25ms',
      change: '-2ms',
      trend: 'down',
      icon: Wifi,
      color: 'text-cyan-600',
      bgColor: 'bg-cyan-50 dark:bg-cyan-900/20',
      details: 'Average response time'
    },
    {
      id: 'response-time',
      name: 'Response Time',
      value: '150ms',
      change: '+5ms',
      trend: 'up',
      icon: Clock,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50 dark:bg-indigo-900/20',
      details: 'API response time'
    },
    {
      id: 'error-rate',
      name: 'Error Rate',
      value: '0.1%',
      change: '-0.05%',
      trend: 'down',
      icon: AlertCircle,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20',
      details: 'System error rate'
    },
    {
      id: 'uptime',
      name: 'Uptime',
      value: '99.9%',
      change: '+0.01%',
      trend: 'up',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      details: 'System availability'
    }
  ]

  // Quick Actions
  const quickActions = [
    {
      id: 'view-logs',
      title: 'View Logs',
      description: 'Access system logs and events',
      icon: FileText,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 hover:bg-blue-100 dark:bg-blue-900/50 dark:hover:bg-blue-900',
      action: '/monitoring/logs'
    },
    {
      id: 'metrics',
      title: 'Metrics',
      description: 'View detailed system metrics',
      icon: BarChart3,
      color: 'text-green-600',
      bgColor: 'bg-green-50 hover:bg-green-100 dark:bg-green-900/50 dark:hover:bg-green-900',
      action: '/monitoring/metrics'
    },
    {
      id: 'alerts',
      title: 'Alerts',
      description: 'Manage system alerts',
      icon: Bell,
      color: 'text-red-600',
      bgColor: 'bg-red-50 hover:bg-red-100 dark:bg-red-900/50 dark:hover:bg-red-900',
      action: '/monitoring/alerts'
    },
    {
      id: 'settings',
      title: 'Settings',
      description: 'Configure monitoring settings',
      icon: Settings,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 hover:bg-purple-100 dark:bg-purple-900/50 dark:hover:bg-purple-900',
      action: '/monitoring/settings'
    },
    {
      id: 'refresh',
      title: 'Refresh',
      description: 'Update all monitoring data',
      icon: RefreshCw,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 hover:bg-orange-100 dark:bg-orange-900/50 dark:hover:bg-orange-900',
      action: 'refresh'
    }
  ]

  // Recent Monitoring Activities
  const recentActivities = [
    {
      id: 1,
      type: 'monitoring',
      title: 'High CPU usage detected on Server-01',
      time: 'Today, 10:30 AM',
      icon: Cpu,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    },
    {
      id: 2,
      type: 'alert',
      title: 'Database connection timeout alert',
      time: 'Today, 09:15 AM',
      icon: AlertCircle,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20'
    },
    {
      id: 3,
      type: 'success',
      title: 'System health check completed successfully',
      time: 'Today, 08:45 AM',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      id: 4,
      type: 'monitoring',
      title: 'Memory usage spike detected on Server-02',
      time: 'Yesterday, 16:20 PM',
      icon: HardDrive,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      id: 5,
      type: 'alert',
      title: 'API endpoint response time exceeded threshold',
      time: 'Yesterday, 14:30 PM',
      icon: Clock,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50 dark:bg-yellow-900/20'
    }
  ]

  // Get trend icon
  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="h-4 w-4 text-green-600" />
      case 'down':
        return <TrendingDown className="h-4 w-4 text-red-600" />
      default:
        return <Minus className="h-4 w-4 text-gray-600" />
    }
  }

  // Handle quick action
  const handleQuickAction = (action: string) => {
    if (action === 'refresh') {
      // Refresh data
      window.location.reload()
    } else {
      router.push(action)
    }
  }

  
  const handleExternalLinkclassNameh4w4 = () => {
    console.log('<ExternalLink className="h-4 w-4" /> clicked');
    // TODO: Implement <ExternalLink className="h-4 w-4" /> functionality
  };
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
                  onClick={() => router.push('/dashboard')}
                  className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Dashboard</span>
                </Button>
                <div className="h-6 w-px bg-gray-300 dark:bg-gray-600"></div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center">
                    <Activity className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">🔍 Monitoring Dashboard</h1>
                    <p className="text-gray-600 dark:text-gray-300">System health and performance monitoring</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Button variant="outline" className="flex items-center space-x-2">
                  <RefreshCw className="h-4 w-4" />
                  <span>Refresh</span>
                </Button>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Monitor
                </Button>
              </div>
            </div>
          </div>

          {/* System Health Overview */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
              <CardTitle className="text-gray-900 dark:text-white">System Health Overview</CardTitle>
              <CardDescription>Real-time system performance and health metrics</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {systemHealthMetrics.map((metric) => {
                  const IconComponent = metric.icon
                  return (
                    <Card key={metric.id} className="bg-gray-50/50 dark:bg-gray-700/50 hover:bg-gray-100/50 dark:hover:bg-gray-600/50 transition-all duration-300 transform hover:scale-105">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div className={`p-3 rounded-lg ${metric.bgColor}`}>
                            <IconComponent className={`h-6 w-6 ${metric.color}`} />
                          </div>
                          <div className="flex items-center space-x-1">
                            {getTrendIcon(metric.trend)}
                            <span className={`text-sm font-medium ${metric.trend === 'up' ? 'text-green-600' : metric.trend === 'down' ? 'text-red-600' : 'text-gray-600'}`}>
                              {metric.change}
                            </span>
                          </div>
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{metric.value}</h3>
                          <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">{metric.name}</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">{metric.details}</p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="mt-3 text-blue-600 hover:text-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900/20"
                        >
                          View Details
                        </Button>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Quick Actions</CardTitle>
              <CardDescription>Common monitoring tasks and operations</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                {quickActions.map((action) => {
                  const IconComponent = action.icon
                  return (
                    <Button
                      key={action.id}
                      variant="ghost"
                      onClick={() => handleQuickAction(action.action)}
                      className={`h-auto p-4 flex flex-col items-center space-y-3 ${action.bgColor} hover:shadow-lg transition-all duration-300 transform hover:scale-105`}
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

          {/* Recent Monitoring Activities */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Recent Monitoring Activities</CardTitle>
              <CardDescription>Latest system monitoring events and alerts</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {recentActivities.map((activity) => {
                  const IconComponent = activity.icon
                  return (
                    <div key={activity.id} className="flex items-center justify-between p-4 bg-gray-50/50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100/50 dark:hover:bg-gray-600/50 transition-colors">
                      <div className="flex items-center space-x-4">
                        <div className={`p-2 rounded-lg ${activity.bgColor}`}>
                          <IconComponent className={`h-4 w-4 ${activity.color}`} />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-white">{activity.title}</h3>
                          <p className="text-sm text-gray-500 dark:text-gray-400">{activity.time}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button size="sm" variant="ghost" className="text-blue-600 hover:text-blue-700">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Buttonsize="sm" variant="ghost" className="text-green-600 hover:text-green-700" onClick={handleExternalLinkclassNameh4w4}>
                          <ExternalLink className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  )
                })}
              </div>
              
              <div className="mt-6 text-center">
                <Button variant="outline" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0">
                  <Activity className="h-4 w-4 mr-2" />
                  View All Activities
                </Button>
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
                  )
                })}
              </div>
              
              <div className="mt-6 text-center">
                'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft,
  Activity,
  Cpu,
  HardDrive,
  Wifi,
  Clock,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  TrendingDown,
  Eye,
  BarChart3,
  Bell,
  Settings,
  RefreshCw,
  Plus,
  Minus,
  X,
  Check,
  Home,
  Workflow,
  Zap,
  Crown,
  Shield,
  Heart,
  Gift,
  Star,
  Award,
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
  Mouse,
  Keyboard,
  Headphones,
  Speaker,
  Camera,
  Tablet,
  Watch,
  Gamepad2,
  Bluetooth,
  Battery,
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
  FileText,
  Download,
  Share,
  Copy,
  ExternalLink,
  ArrowRight,
  ArrowUp,
  ArrowDown,
  Database,
  Link} from 'lucide-react'

export default function MonitoringDashboard() {
  const router = useRouter()
  const [selectedMetric, setSelectedMetric] = useState('system')
  const [selectedTimeRange, setSelectedTimeRange] = useState('24h')

  // System Health Overview
  const systemHealthMetrics = [
    {
      id: 'system-status',
      name: 'System Status',
      value: '🟢 Healthy',
      change: '+0.1%',
      trend: 'up',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      details: 'All systems operational'
    },
    {
      id: 'cpu-usage',
      name: 'CPU Usage',
      value: '45%',
      change: '+2.1%',
      trend: 'up',
      icon: Cpu,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      details: 'Average across all servers'
    },
    {
      id: 'memory-usage',
      name: 'Memory Usage',
      value: '62%',
      change: '-1.3%',
      trend: 'down',
      icon: HardDrive,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
      details: 'Total memory utilization'
    },
    {
      id: 'disk-usage',
      name: 'Disk Usage',
      value: '78%',
      change: '+0.5%',
      trend: 'up',
      icon: HardDrive,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20',
      details: 'Storage utilization'
    },
    {
      id: 'network-latency',
      name: 'Network Latency',
      value: '25ms',
      change: '-2ms',
      trend: 'down',
      icon: Wifi,
      color: 'text-cyan-600',
      bgColor: 'bg-cyan-50 dark:bg-cyan-900/20',
      details: 'Average response time'
    },
    {
      id: 'response-time',
      name: 'Response Time',
      value: '150ms',
      change: '+5ms',
      trend: 'up',
      icon: Clock,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50 dark:bg-indigo-900/20',
      details: 'API response time'
    },
    {
      id: 'error-rate',
      name: 'Error Rate',
      value: '0.1%',
      change: '-0.05%',
      trend: 'down',
      icon: AlertCircle,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20',
      details: 'System error rate'
    },
    {
      id: 'uptime',
      name: 'Uptime',
      value: '99.9%',
      change: '+0.01%',
      trend: 'up',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      details: 'System availability'
    }
  ]

  // Quick Actions
  const quickActions = [
    {
      id: 'view-logs',
      title: 'View Logs',
      description: 'Access system logs and events',
      icon: FileText,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 hover:bg-blue-100 dark:bg-blue-900/50 dark:hover:bg-blue-900',
      action: '/monitoring/logs'
    },
    {
      id: 'metrics',
      title: 'Metrics',
      description: 'View detailed system metrics',
      icon: BarChart3,
      color: 'text-green-600',
      bgColor: 'bg-green-50 hover:bg-green-100 dark:bg-green-900/50 dark:hover:bg-green-900',
      action: '/monitoring/metrics'
    },
    {
      id: 'alerts',
      title: 'Alerts',
      description: 'Manage system alerts',
      icon: Bell,
      color: 'text-red-600',
      bgColor: 'bg-red-50 hover:bg-red-100 dark:bg-red-900/50 dark:hover:bg-red-900',
      action: '/monitoring/alerts'
    },
    {
      id: 'settings',
      title: 'Settings',
      description: 'Configure monitoring settings',
      icon: Settings,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 hover:bg-purple-100 dark:bg-purple-900/50 dark:hover:bg-purple-900',
      action: '/monitoring/settings'
    },
    {
      id: 'refresh',
      title: 'Refresh',
      description: 'Update all monitoring data',
      icon: RefreshCw,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 hover:bg-orange-100 dark:bg-orange-900/50 dark:hover:bg-orange-900',
      action: 'refresh'
    }
  ]

  // Recent Monitoring Activities
  const recentActivities = [
    {
      id: 1,
      type: 'monitoring',
      title: 'High CPU usage detected on Server-01',
      time: 'Today, 10:30 AM',
      icon: Cpu,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    },
    {
      id: 2,
      type: 'alert',
      title: 'Database connection timeout alert',
      time: 'Today, 09:15 AM',
      icon: AlertCircle,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20'
    },
    {
      id: 3,
      type: 'success',
      title: 'System health check completed successfully',
      time: 'Today, 08:45 AM',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      id: 4,
      type: 'monitoring',
      title: 'Memory usage spike detected on Server-02',
      time: 'Yesterday, 16:20 PM',
      icon: HardDrive,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      id: 5,
      type: 'alert',
      title: 'API endpoint response time exceeded threshold',
      time: 'Yesterday, 14:30 PM',
      icon: Clock,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50 dark:bg-yellow-900/20'
    }
  ]

  // Get trend icon
  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="h-4 w-4 text-green-600" />
      case 'down':
        return <TrendingDown className="h-4 w-4 text-red-600" />
      default:
        return <Minus className="h-4 w-4 text-gray-600" />
    }
  }

  // Handle quick action
  const handleQuickAction = (action: string) => {
    if (action === 'refresh') {
      // Refresh data
      window.location.reload()
    } else {
      router.push(action)
    }
  }

  
  const handleActivityclassNameh4w4mr2ViewAllActivities = () => {
    console.log('<Activity className="h-4 w-4 mr-2" />
                  View All Activities clicked');
    // TODO: Implement <Activity className="h-4 w-4 mr-2" />
                  View All Activities functionality
  };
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
                  onClick={() => router.push('/dashboard')}
                  className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Dashboard</span>
                </Button>
                <div className="h-6 w-px bg-gray-300 dark:bg-gray-600"></div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center">
                    <Activity className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">🔍 Monitoring Dashboard</h1>
                    <p className="text-gray-600 dark:text-gray-300">System health and performance monitoring</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Button variant="outline" className="flex items-center space-x-2">
                  <RefreshCw className="h-4 w-4" />
                  <span>Refresh</span>
                </Button>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Monitor
                </Button>
              </div>
            </div>
          </div>

          {/* System Health Overview */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
              <CardTitle className="text-gray-900 dark:text-white">System Health Overview</CardTitle>
              <CardDescription>Real-time system performance and health metrics</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {systemHealthMetrics.map((metric) => {
                  const IconComponent = metric.icon
                  return (
                    <Card key={metric.id} className="bg-gray-50/50 dark:bg-gray-700/50 hover:bg-gray-100/50 dark:hover:bg-gray-600/50 transition-all duration-300 transform hover:scale-105">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div className={`p-3 rounded-lg ${metric.bgColor}`}>
                            <IconComponent className={`h-6 w-6 ${metric.color}`} />
                          </div>
                          <div className="flex items-center space-x-1">
                            {getTrendIcon(metric.trend)}
                            <span className={`text-sm font-medium ${metric.trend === 'up' ? 'text-green-600' : metric.trend === 'down' ? 'text-red-600' : 'text-gray-600'}`}>
                              {metric.change}
                            </span>
                          </div>
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{metric.value}</h3>
                          <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">{metric.name}</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">{metric.details}</p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="mt-3 text-blue-600 hover:text-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900/20"
                        >
                          View Details
                        </Button>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Quick Actions</CardTitle>
              <CardDescription>Common monitoring tasks and operations</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                {quickActions.map((action) => {
                  const IconComponent = action.icon
                  return (
                    <Button
                      key={action.id}
                      variant="ghost"
                      onClick={() => handleQuickAction(action.action)}
                      className={`h-auto p-4 flex flex-col items-center space-y-3 ${action.bgColor} hover:shadow-lg transition-all duration-300 transform hover:scale-105`}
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

          {/* Recent Monitoring Activities */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Recent Monitoring Activities</CardTitle>
              <CardDescription>Latest system monitoring events and alerts</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {recentActivities.map((activity) => {
                  const IconComponent = activity.icon
                  return (
                    <div key={activity.id} className="flex items-center justify-between p-4 bg-gray-50/50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100/50 dark:hover:bg-gray-600/50 transition-colors">
                      <div className="flex items-center space-x-4">
                        <div className={`p-2 rounded-lg ${activity.bgColor}`}>
                          <IconComponent className={`h-4 w-4 ${activity.color}`} />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-white">{activity.title}</h3>
                          <p className="text-sm text-gray-500 dark:text-gray-400">{activity.time}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button size="sm" variant="ghost" className="text-blue-600 hover:text-blue-700">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="ghost" className="text-green-600 hover:text-green-700">
                          <ExternalLink className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  )
                })}
              </div>
              
              <div className="mt-6 text-center">
                <Buttonvariant="outline" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0" onClick={handleActivityclassNameh4w4mr2ViewAllActivities}>
                  <Activity className="h-4 w-4 mr-2" />
                  View All Activities
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}

              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}
