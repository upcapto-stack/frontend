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
  CircleStop as Stop,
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
                <Button variant="outline" size="sm">
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Refresh
                </Button>
                <Button>
                  <Settings className="h-4 w-4 mr-2" />
                  Settings
                </Button>
              </div>
            </div>
          </div>

          {/* Performance Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {performanceMetrics.map((metric) => {
              const Icon = metric.icon
              return (
                <Card key={metric.id} className={`${metric.bgColor} border-0 shadow-lg`}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                        {metric.name}
                      </p>
                      {getTrendIcon(metric.trend)}
                    </div>
                    <p className={`text-3xl font-bold ${metric.color} mb-1`}>{metric.value}</p>
                    <p className={`text-xs ${metric.trend === 'up' ? 'text-red-600' : 'text-green-600'}`}>
                      {metric.change}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">
                      {metric.details}
                    </p>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Performance Chart Placeholder */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Performance Trends</CardTitle>
                  <CardDescription>Response time and throughput over time</CardDescription>
                </div>
                <div className="flex items-center space-x-2">
                  {timeRanges.map((range) => (
                    <Button
                      key={range.id}
                      variant={selectedTimeRange === range.id ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setSelectedTimeRange(range.id)}
                    >
                      {range.name}
                    </Button>
                  ))}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-center justify-center bg-gray-50 dark:bg-gray-800 rounded-lg">
                <p className="text-gray-500 dark:text-gray-400">Performance chart would appear here</p>
              </div>
            </CardContent>
          </Card>

          {/* Slow Endpoints */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Top Slow Endpoints</CardTitle>
                  <CardDescription>Endpoints with highest response times</CardDescription>
                </div>
                <Button variant="outline" size="sm">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  View All
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-3 font-medium text-gray-700 dark:text-gray-300">Endpoint</th>
                      <th className="text-left p-3 font-medium text-gray-700 dark:text-gray-300">Avg Response</th>
                      <th className="text-left p-3 font-medium text-gray-700 dark:text-gray-300">P95</th>
                      <th className="text-left p-3 font-medium text-gray-700 dark:text-gray-300">P99</th>
                      <th className="text-left p-3 font-medium text-gray-700 dark:text-gray-300">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {slowEndpoints.map((endpoint) => (
                      <tr key={endpoint.id} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                        <td className="p-3">
                          <code className="text-sm text-gray-900 dark:text-white bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">
                            {endpoint.endpoint}
                          </code>
                        </td>
                        <td className="p-3 text-gray-600 dark:text-gray-400">{endpoint.avgResponse}</td>
                        <td className="p-3 text-gray-600 dark:text-gray-400">{endpoint.p95}</td>
                        <td className="p-3 text-gray-600 dark:text-gray-400">{endpoint.p99}</td>
                        <td className="p-3">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => viewEndpointDetails(endpoint.id)}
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