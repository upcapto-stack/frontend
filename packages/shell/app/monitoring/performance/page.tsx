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
  Clock,
  TrendingUp,
  CheckCircle,
  AlertCircle,
  Eye,
  BarChart3,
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
  FileText,
  Download,
  Share,
  Copy,
  ExternalLink,
  ArrowRight,
  ArrowUp,
  ArrowDown,
  TrendingDown,
  Link} from 'lucide-react'

export default function PerformanceMonitoring() {
  const router = useRouter()
  const [selectedMetric, setSelectedMetric] = useState('response-time')
  const [selectedTimeRange, setSelectedTimeRange] = useState('24h')

  // Performance Metrics
  const performanceMetrics = [
    {
      id: 'response-time',
      name: 'Response Time',
      value: '150ms',
      change: '+5ms',
      trend: 'up',
      icon: Clock,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      details: 'Average API response time'
    },
    {
      id: 'throughput',
      name: 'Throughput',
      value: '1,250 req/min',
      change: '+50 req/min',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      details: 'Requests per minute'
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
      id: 'availability',
      name: 'Availability',
      value: '99.9%',
      change: '+0.01%',
      trend: 'up',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      details: 'System uptime'
    }
  ]

  // Time Ranges
  const timeRanges = [
    { id: '1h', name: 'Last Hour' },
    { id: '24h', name: 'Last 24 Hours' },
    { id: '7d', name: 'Last 7 Days' },
    { id: '30d', name: 'Last 30 Days' },
    { id: 'custom', name: 'Custom Range' }
  ]

  // Top Slow Endpoints
  const slowEndpoints = [
    {
      id: 1,
      endpoint: '/api/users',
      avgResponse: '250ms',
      p95: '500ms',
      p99: '1,200ms'
    },
    {
      id: 2,
      endpoint: '/api/orders',
      avgResponse: '180ms',
      p95: '350ms',
      p99: '800ms'
    },
    {
      id: 3,
      endpoint: '/api/products',
      avgResponse: '120ms',
      p95: '200ms',
      p99: '400ms'
    },
    {
      id: 4,
      endpoint: '/api/reports',
      avgResponse: '800ms',
      p95: '1,500ms',
      p99: '3,000ms'
    },
    {
      id: 5,
      endpoint: '/api/search',
      avgResponse: '300ms',
      p95: '600ms',
      p99: '1,000ms'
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

  // View endpoint details
  const viewEndpointDetails = (endpointId: number) => {
    alert(`Viewing details for endpoint ${endpointId}...`)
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
                  onClick={() => router.push('/monitoring')}
                  className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Monitoring</span>
                </Button>
                <div className="h-6 w-px bg-gray-300 dark:bg-gray-600"></div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center">
                    <Activity className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">⚡ Performance Monitoring</h1>
                    <p className="text-gray-600 dark:text-gray-300">Monitor application performance metrics</p>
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
  Clock,
  TrendingUp,
  CheckCircle,
  AlertCircle,
  Eye,
  BarChart3,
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
  FileText,
  Download,
  Share,
  Copy,
  ExternalLink,
  ArrowRight,
  ArrowUp,
  ArrowDown,
  TrendingDown,
  Link} from 'lucide-react'

export default function PerformanceMonitoring() {
  const router = useRouter()
  const [selectedMetric, setSelectedMetric] = useState('response-time')
  const [selectedTimeRange, setSelectedTimeRange] = useState('24h')

  // Performance Metrics
  const performanceMetrics = [
    {
      id: 'response-time',
      name: 'Response Time',
      value: '150ms',
      change: '+5ms',
      trend: 'up',
      icon: Clock,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      details: 'Average API response time'
    },
    {
      id: 'throughput',
      name: 'Throughput',
      value: '1,250 req/min',
      change: '+50 req/min',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      details: 'Requests per minute'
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
      id: 'availability',
      name: 'Availability',
      value: '99.9%',
      change: '+0.01%',
      trend: 'up',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      details: 'System uptime'
    }
  ]

  // Time Ranges
  const timeRanges = [
    { id: '1h', name: 'Last Hour' },
    { id: '24h', name: 'Last 24 Hours' },
    { id: '7d', name: 'Last 7 Days' },
    { id: '30d', name: 'Last 30 Days' },
    { id: 'custom', name: 'Custom Range' }
  ]

  // Top Slow Endpoints
  const slowEndpoints = [
    {
      id: 1,
      endpoint: '/api/users',
      avgResponse: '250ms',
      p95: '500ms',
      p99: '1,200ms'
    },
    {
      id: 2,
      endpoint: '/api/orders',
      avgResponse: '180ms',
      p95: '350ms',
      p99: '800ms'
    },
    {
      id: 3,
      endpoint: '/api/products',
      avgResponse: '120ms',
      p95: '200ms',
      p99: '400ms'
    },
    {
      id: 4,
      endpoint: '/api/reports',
      avgResponse: '800ms',
      p95: '1,500ms',
      p99: '3,000ms'
    },
    {
      id: 5,
      endpoint: '/api/search',
      avgResponse: '300ms',
      p95: '600ms',
      p99: '1,000ms'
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

  // View endpoint details
  const viewEndpointDetails = (endpointId: number) => {
    alert(`Viewing details for endpoint ${endpointId}...`)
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
                  onClick={() => router.push('/monitoring')}
                  className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Monitoring</span>
                </Button>
                <div className="h-6 w-px bg-gray-300 dark:bg-gray-600"></div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center">
                    <Activity className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">⚡ Performance Monitoring</h1>
                    <p className="text-gray-600 dark:text-gray-300">Monitor application performance metrics</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Buttonvariant="outline" className="flex items-center space-x-2" onClick={handleRefreshCwclassNameh4w4spanRefreshspan}>
                  <RefreshCw className="h-4 w-4" />
                  <span>Refresh</span>
                </Button>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                  <Download className="h-4 w-4 mr-2" />
                  Export Data
                </Button>
              </div>
            </div>
          </div>

          {/* Performance Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {performanceMetrics.map((metric) => {
              const IconComponent = metric.icon
              return (
                <Card key={metric.id} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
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
                      View Chart
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Time Range Selector */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Time Range</CardTitle>
              <CardDescription>Select the time period for performance metrics</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="flex flex-wrap gap-2">
                {timeRanges.map((range) => (
                  <Button
                    key={range.id}
                    variant={selectedTimeRange === range.id ? 'default' : 'outline'}
                    onClick={() => setSelectedTimeRange(range.id)}
                    className={selectedTimeRange === range.id ? 'bg-blue-600 hover:bg-blue-700 text-white' : ''}
                  >
                    {range.name}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Response Time Chart */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Response Time Over Time</CardTitle>
              <CardDescription>API response time trends and performance</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-8">
                <div className="h-64 flex items-end justify-center space-x-2">
                  {[100, 150, 200, 120, 180, 250, 220, 190, 300, 280, 320, 350].map((height, index) => (
                    <div
                      key={index}
                      className="bg-gradient-to-t from-blue-500 to-blue-300 rounded-t"
                      style={{ height: `${height}%`, width: '20px' }}
                    ></div>
                  ))}
                </div>
                <div className="mt-4 flex justify-center space-x-4 text-xs text-gray-500 dark:text-gray-400">
                  <span>00:00</span>
                  <span>04:00</span>
                  <span>08:00</span>
                  <span>12:00</span>
                  <span>16:00</span>
                  <span>20:00</span>
                  <span>24:00</span>
                </div>
                <div className="mt-4 flex justify-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    <span className="text-sm text-gray-600 dark:text-gray-300">Average Response Time</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-gray-600 dark:text-gray-300">95th Percentile</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                    <span className="text-sm text-gray-600 dark:text-gray-300">99th Percentile</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Top Slow Endpoints */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Top Slow Endpoints</CardTitle>
              <CardDescription>Endpoints with the highest response times</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">Endpoint</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">Avg Response</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">95th Percentile</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">99th Percentile</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {slowEndpoints.map((endpoint) => (
                      <tr key={endpoint.id} className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50">
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-3">
                            <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                              <Activity className="h-4 w-4 text-blue-600" />
                            </div>
                            <span className="font-medium text-gray-900 dark:text-white">{endpoint.endpoint}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-gray-600 dark:text-gray-300">{endpoint.avgResponse}</td>
                        <td className="py-3 px-4 text-gray-600 dark:text-gray-300">{endpoint.p95}</td>
                        <td className="py-3 px-4 text-gray-600 dark:text-gray-300">{endpoint.p99}</td>
                        <td className="py-3 px-4">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => viewEndpointDetails(endpoint.id)}
                            className="text-blue-600 hover:text-blue-700"
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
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
  Clock,
  TrendingUp,
  CheckCircle,
  AlertCircle,
  Eye,
  BarChart3,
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
  FileText,
  Download,
  Share,
  Copy,
  ExternalLink,
  ArrowRight,
  ArrowUp,
  ArrowDown,
  TrendingDown,
  Link} from 'lucide-react'

export default function PerformanceMonitoring() {
  const router = useRouter()
  const [selectedMetric, setSelectedMetric] = useState('response-time')
  const [selectedTimeRange, setSelectedTimeRange] = useState('24h')

  // Performance Metrics
  const performanceMetrics = [
    {
      id: 'response-time',
      name: 'Response Time',
      value: '150ms',
      change: '+5ms',
      trend: 'up',
      icon: Clock,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      details: 'Average API response time'
    },
    {
      id: 'throughput',
      name: 'Throughput',
      value: '1,250 req/min',
      change: '+50 req/min',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      details: 'Requests per minute'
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
      id: 'availability',
      name: 'Availability',
      value: '99.9%',
      change: '+0.01%',
      trend: 'up',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      details: 'System uptime'
    }
  ]

  // Time Ranges
  const timeRanges = [
    { id: '1h', name: 'Last Hour' },
    { id: '24h', name: 'Last 24 Hours' },
    { id: '7d', name: 'Last 7 Days' },
    { id: '30d', name: 'Last 30 Days' },
    { id: 'custom', name: 'Custom Range' }
  ]

  // Top Slow Endpoints
  const slowEndpoints = [
    {
      id: 1,
      endpoint: '/api/users',
      avgResponse: '250ms',
      p95: '500ms',
      p99: '1,200ms'
    },
    {
      id: 2,
      endpoint: '/api/orders',
      avgResponse: '180ms',
      p95: '350ms',
      p99: '800ms'
    },
    {
      id: 3,
      endpoint: '/api/products',
      avgResponse: '120ms',
      p95: '200ms',
      p99: '400ms'
    },
    {
      id: 4,
      endpoint: '/api/reports',
      avgResponse: '800ms',
      p95: '1,500ms',
      p99: '3,000ms'
    },
    {
      id: 5,
      endpoint: '/api/search',
      avgResponse: '300ms',
      p95: '600ms',
      p99: '1,000ms'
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

  // View endpoint details
  const viewEndpointDetails = (endpointId: number) => {
    alert(`Viewing details for endpoint ${endpointId}...`)
  }

  
  const handleDownloadclassNameh4w4mr2ExportData = () => {
    console.log('<Download className="h-4 w-4 mr-2" />
                  Export Data clicked');
    // TODO: Implement <Download className="h-4 w-4 mr-2" />
                  Export Data functionality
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
                  onClick={() => router.push('/monitoring')}
                  className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Monitoring</span>
                </Button>
                <div className="h-6 w-px bg-gray-300 dark:bg-gray-600"></div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center">
                    <Activity className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">⚡ Performance Monitoring</h1>
                    <p className="text-gray-600 dark:text-gray-300">Monitor application performance metrics</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Button variant="outline" className="flex items-center space-x-2">
                  <RefreshCw className="h-4 w-4" />
                  <span>Refresh</span>
                </Button>
                <ButtonclassName="bg-blue-600 hover:bg-blue-700 text-white" onClick={handleDownloadclassNameh4w4mr2ExportData}>
                  <Download className="h-4 w-4 mr-2" />
                  Export Data
                </Button>
              </div>
            </div>
          </div>

          {/* Performance Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {performanceMetrics.map((metric) => {
              const IconComponent = metric.icon
              return (
                <Card key={metric.id} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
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
                      View Chart
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Time Range Selector */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Time Range</CardTitle>
              <CardDescription>Select the time period for performance metrics</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="flex flex-wrap gap-2">
                {timeRanges.map((range) => (
                  <Button
                    key={range.id}
                    variant={selectedTimeRange === range.id ? 'default' : 'outline'}
                    onClick={() => setSelectedTimeRange(range.id)}
                    className={selectedTimeRange === range.id ? 'bg-blue-600 hover:bg-blue-700 text-white' : ''}
                  >
                    {range.name}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Response Time Chart */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Response Time Over Time</CardTitle>
              <CardDescription>API response time trends and performance</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-8">
                <div className="h-64 flex items-end justify-center space-x-2">
                  {[100, 150, 200, 120, 180, 250, 220, 190, 300, 280, 320, 350].map((height, index) => (
                    <div
                      key={index}
                      className="bg-gradient-to-t from-blue-500 to-blue-300 rounded-t"
                      style={{ height: `${height}%`, width: '20px' }}
                    ></div>
                  ))}
                </div>
                <div className="mt-4 flex justify-center space-x-4 text-xs text-gray-500 dark:text-gray-400">
                  <span>00:00</span>
                  <span>04:00</span>
                  <span>08:00</span>
                  <span>12:00</span>
                  <span>16:00</span>
                  <span>20:00</span>
                  <span>24:00</span>
                </div>
                <div className="mt-4 flex justify-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    <span className="text-sm text-gray-600 dark:text-gray-300">Average Response Time</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-gray-600 dark:text-gray-300">95th Percentile</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                    <span className="text-sm text-gray-600 dark:text-gray-300">99th Percentile</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Top Slow Endpoints */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Top Slow Endpoints</CardTitle>
              <CardDescription>Endpoints with the highest response times</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">Endpoint</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">Avg Response</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">95th Percentile</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">99th Percentile</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {slowEndpoints.map((endpoint) => (
                      <tr key={endpoint.id} className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50">
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-3">
                            <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                              <Activity className="h-4 w-4 text-blue-600" />
                            </div>
                            <span className="font-medium text-gray-900 dark:text-white">{endpoint.endpoint}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-gray-600 dark:text-gray-300">{endpoint.avgResponse}</td>
                        <td className="py-3 px-4 text-gray-600 dark:text-gray-300">{endpoint.p95}</td>
                        <td className="py-3 px-4 text-gray-600 dark:text-gray-300">{endpoint.p99}</td>
                        <td className="py-3 px-4">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => viewEndpointDetails(endpoint.id)}
                            className="text-blue-600 hover:text-blue-700"
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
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

          {/* Performance Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {performanceMetrics.map((metric) => {
              const IconComponent = metric.icon
              return (
                <Card key={metric.id} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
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
  Clock,
  TrendingUp,
  CheckCircle,
  AlertCircle,
  Eye,
  BarChart3,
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
  FileText,
  Download,
  Share,
  Copy,
  ExternalLink,
  ArrowRight,
  ArrowUp,
  ArrowDown,
  TrendingDown,
  Link} from 'lucide-react'

export default function PerformanceMonitoring() {
  const router = useRouter()
  const [selectedMetric, setSelectedMetric] = useState('response-time')
  const [selectedTimeRange, setSelectedTimeRange] = useState('24h')

  // Performance Metrics
  const performanceMetrics = [
    {
      id: 'response-time',
      name: 'Response Time',
      value: '150ms',
      change: '+5ms',
      trend: 'up',
      icon: Clock,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      details: 'Average API response time'
    },
    {
      id: 'throughput',
      name: 'Throughput',
      value: '1,250 req/min',
      change: '+50 req/min',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      details: 'Requests per minute'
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
      id: 'availability',
      name: 'Availability',
      value: '99.9%',
      change: '+0.01%',
      trend: 'up',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      details: 'System uptime'
    }
  ]

  // Time Ranges
  const timeRanges = [
    { id: '1h', name: 'Last Hour' },
    { id: '24h', name: 'Last 24 Hours' },
    { id: '7d', name: 'Last 7 Days' },
    { id: '30d', name: 'Last 30 Days' },
    { id: 'custom', name: 'Custom Range' }
  ]

  // Top Slow Endpoints
  const slowEndpoints = [
    {
      id: 1,
      endpoint: '/api/users',
      avgResponse: '250ms',
      p95: '500ms',
      p99: '1,200ms'
    },
    {
      id: 2,
      endpoint: '/api/orders',
      avgResponse: '180ms',
      p95: '350ms',
      p99: '800ms'
    },
    {
      id: 3,
      endpoint: '/api/products',
      avgResponse: '120ms',
      p95: '200ms',
      p99: '400ms'
    },
    {
      id: 4,
      endpoint: '/api/reports',
      avgResponse: '800ms',
      p95: '1,500ms',
      p99: '3,000ms'
    },
    {
      id: 5,
      endpoint: '/api/search',
      avgResponse: '300ms',
      p95: '600ms',
      p99: '1,000ms'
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

  // View endpoint details
  const viewEndpointDetails = (endpointId: number) => {
    alert(`Viewing details for endpoint ${endpointId}...`)
  }

  
  const handleViewChart = () => {
    console.log('View Chart clicked');
    // TODO: Implement View Chart functionality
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
                  onClick={() => router.push('/monitoring')}
                  className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Monitoring</span>
                </Button>
                <div className="h-6 w-px bg-gray-300 dark:bg-gray-600"></div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center">
                    <Activity className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">⚡ Performance Monitoring</h1>
                    <p className="text-gray-600 dark:text-gray-300">Monitor application performance metrics</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Button variant="outline" className="flex items-center space-x-2">
                  <RefreshCw className="h-4 w-4" />
                  <span>Refresh</span>
                </Button>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                  <Download className="h-4 w-4 mr-2" />
                  Export Data
                </Button>
              </div>
            </div>
          </div>

          {/* Performance Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {performanceMetrics.map((metric) => {
              const IconComponent = metric.icon
              return (
                <Card key={metric.id} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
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
                      className="mt-3 text-blue-600 hover:text-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900/20" onClick={handleViewChart}>
                      View Chart
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Time Range Selector */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Time Range</CardTitle>
              <CardDescription>Select the time period for performance metrics</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="flex flex-wrap gap-2">
                {timeRanges.map((range) => (
                  <Button
                    key={range.id}
                    variant={selectedTimeRange === range.id ? 'default' : 'outline'}
                    onClick={() => setSelectedTimeRange(range.id)}
                    className={selectedTimeRange === range.id ? 'bg-blue-600 hover:bg-blue-700 text-white' : ''}
                  >
                    {range.name}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Response Time Chart */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Response Time Over Time</CardTitle>
              <CardDescription>API response time trends and performance</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-8">
                <div className="h-64 flex items-end justify-center space-x-2">
                  {[100, 150, 200, 120, 180, 250, 220, 190, 300, 280, 320, 350].map((height, index) => (
                    <div
                      key={index}
                      className="bg-gradient-to-t from-blue-500 to-blue-300 rounded-t"
                      style={{ height: `${height}%`, width: '20px' }}
                    ></div>
                  ))}
                </div>
                <div className="mt-4 flex justify-center space-x-4 text-xs text-gray-500 dark:text-gray-400">
                  <span>00:00</span>
                  <span>04:00</span>
                  <span>08:00</span>
                  <span>12:00</span>
                  <span>16:00</span>
                  <span>20:00</span>
                  <span>24:00</span>
                </div>
                <div className="mt-4 flex justify-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    <span className="text-sm text-gray-600 dark:text-gray-300">Average Response Time</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-gray-600 dark:text-gray-300">95th Percentile</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                    <span className="text-sm text-gray-600 dark:text-gray-300">99th Percentile</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Top Slow Endpoints */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Top Slow Endpoints</CardTitle>
              <CardDescription>Endpoints with the highest response times</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">Endpoint</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">Avg Response</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">95th Percentile</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">99th Percentile</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {slowEndpoints.map((endpoint) => (
                      <tr key={endpoint.id} className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50">
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-3">
                            <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                              <Activity className="h-4 w-4 text-blue-600" />
                            </div>
                            <span className="font-medium text-gray-900 dark:text-white">{endpoint.endpoint}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-gray-600 dark:text-gray-300">{endpoint.avgResponse}</td>
                        <td className="py-3 px-4 text-gray-600 dark:text-gray-300">{endpoint.p95}</td>
                        <td className="py-3 px-4 text-gray-600 dark:text-gray-300">{endpoint.p99}</td>
                        <td className="py-3 px-4">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => viewEndpointDetails(endpoint.id)}
                            className="text-blue-600 hover:text-blue-700"
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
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

          {/* Time Range Selector */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Time Range</CardTitle>
              <CardDescription>Select the time period for performance metrics</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="flex flex-wrap gap-2">
                {timeRanges.map((range) => (
                  <Button
                    key={range.id}
                    variant={selectedTimeRange === range.id ? 'default' : 'outline'}
                    onClick={() => setSelectedTimeRange(range.id)}
                    className={selectedTimeRange === range.id ? 'bg-blue-600 hover:bg-blue-700 text-white' : ''}
                  >
                    {range.name}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Response Time Chart */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Response Time Over Time</CardTitle>
              <CardDescription>API response time trends and performance</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-8">
                <div className="h-64 flex items-end justify-center space-x-2">
                  {[100, 150, 200, 120, 180, 250, 220, 190, 300, 280, 320, 350].map((height, index) => (
                    <div
                      key={index}
                      className="bg-gradient-to-t from-blue-500 to-blue-300 rounded-t"
                      style={{ height: `${height}%`, width: '20px' }}
                    ></div>
                  ))}
                </div>
                <div className="mt-4 flex justify-center space-x-4 text-xs text-gray-500 dark:text-gray-400">
                  <span>00:00</span>
                  <span>04:00</span>
                  <span>08:00</span>
                  <span>12:00</span>
                  <span>16:00</span>
                  <span>20:00</span>
                  <span>24:00</span>
                </div>
                <div className="mt-4 flex justify-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    <span className="text-sm text-gray-600 dark:text-gray-300">Average Response Time</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-gray-600 dark:text-gray-300">95th Percentile</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                    <span className="text-sm text-gray-600 dark:text-gray-300">99th Percentile</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Top Slow Endpoints */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Top Slow Endpoints</CardTitle>
              <CardDescription>Endpoints with the highest response times</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">Endpoint</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">Avg Response</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">95th Percentile</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">99th Percentile</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {slowEndpoints.map((endpoint) => (
                      <tr key={endpoint.id} className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50">
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-3">
                            <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                              <Activity className="h-4 w-4 text-blue-600" />
                            </div>
                            <span className="font-medium text-gray-900 dark:text-white">{endpoint.endpoint}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-gray-600 dark:text-gray-300">{endpoint.avgResponse}</td>
                        <td className="py-3 px-4 text-gray-600 dark:text-gray-300">{endpoint.p95}</td>
                        <td className="py-3 px-4 text-gray-600 dark:text-gray-300">{endpoint.p99}</td>
                        <td className="py-3 px-4">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => viewEndpointDetails(endpoint.id)}
                            className="text-blue-600 hover:text-blue-700"
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}
