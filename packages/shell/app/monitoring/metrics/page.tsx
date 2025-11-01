'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft,
  Cpu,
  HardDrive,
  Wifi,
  Database,
  Smartphone,
  Cloud,
  Activity,
  TrendingUp,
  TrendingDown,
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
  Link} from 'lucide-react'

export default function SystemMetrics() {
  const router = useRouter()
  const [selectedCategory, setSelectedCategory] = useState('cpu')
  const [selectedTimeRange, setSelectedTimeRange] = useState('24h')

  // Metric Categories
  const metricCategories = [
    {
      id: 'cpu',
      name: 'CPU',
      description: 'Processor performance metrics',
      icon: Cpu,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      id: 'memory',
      name: 'Memory',
      description: 'Memory usage and performance',
      icon: HardDrive,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      id: 'disk',
      name: 'Disk',
      description: 'Storage and disk performance',
      icon: HardDrive,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      id: 'network',
      name: 'Network',
      description: 'Network performance and connectivity',
      icon: Wifi,
      color: 'text-cyan-600',
      bgColor: 'bg-cyan-50 dark:bg-cyan-900/20'
    },
    {
      id: 'database',
      name: 'Database',
      description: 'Database performance metrics',
      icon: Database,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    },
    {
      id: 'application',
      name: 'Application',
      description: 'Application performance metrics',
      icon: Activity,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50 dark:bg-indigo-900/20'
    },
    {
      id: 'mobile',
      name: 'Mobile',
      description: 'Mobile app performance',
      icon: Smartphone,
      color: 'text-pink-600',
      bgColor: 'bg-pink-50 dark:bg-pink-900/20'
    },
    {
      id: 'cloud',
      name: 'Cloud',
      description: 'Cloud infrastructure metrics',
      icon: Cloud,
      color: 'text-gray-600',
      bgColor: 'bg-gray-50 dark:bg-gray-900/20'
    }
  ]

  // CPU Metrics
  const cpuMetrics = [
    {
      name: 'Current CPU Usage',
      value: '45%',
      change: '+2.1%',
      trend: 'up'
    },
    {
      name: 'Load Average',
      value: '1.2, 1.5, 1.8',
      change: '+0.1',
      trend: 'up'
    },
    {
      name: 'Temperature',
      value: '65°C',
      change: '+2°C',
      trend: 'up'
    },
    {
      name: 'Cores',
      value: '8 (4 physical, 4 logical)',
      change: 'No change',
      trend: 'stable'
    },
    {
      name: 'Frequency',
      value: '2.4 GHz',
      change: 'No change',
      trend: 'stable'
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
                    <BarChart3 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">📊 System Metrics</h1>
                    <p className="text-gray-600 dark:text-gray-300">Detailed system performance metrics</p>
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
  Cpu,
  HardDrive,
  Wifi,
  Database,
  Smartphone,
  Cloud,
  Activity,
  TrendingUp,
  TrendingDown,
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
  Link} from 'lucide-react'

export default function SystemMetrics() {
  const router = useRouter()
  const [selectedCategory, setSelectedCategory] = useState('cpu')
  const [selectedTimeRange, setSelectedTimeRange] = useState('24h')

  // Metric Categories
  const metricCategories = [
    {
      id: 'cpu',
      name: 'CPU',
      description: 'Processor performance metrics',
      icon: Cpu,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      id: 'memory',
      name: 'Memory',
      description: 'Memory usage and performance',
      icon: HardDrive,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      id: 'disk',
      name: 'Disk',
      description: 'Storage and disk performance',
      icon: HardDrive,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      id: 'network',
      name: 'Network',
      description: 'Network performance and connectivity',
      icon: Wifi,
      color: 'text-cyan-600',
      bgColor: 'bg-cyan-50 dark:bg-cyan-900/20'
    },
    {
      id: 'database',
      name: 'Database',
      description: 'Database performance metrics',
      icon: Database,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    },
    {
      id: 'application',
      name: 'Application',
      description: 'Application performance metrics',
      icon: Activity,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50 dark:bg-indigo-900/20'
    },
    {
      id: 'mobile',
      name: 'Mobile',
      description: 'Mobile app performance',
      icon: Smartphone,
      color: 'text-pink-600',
      bgColor: 'bg-pink-50 dark:bg-pink-900/20'
    },
    {
      id: 'cloud',
      name: 'Cloud',
      description: 'Cloud infrastructure metrics',
      icon: Cloud,
      color: 'text-gray-600',
      bgColor: 'bg-gray-50 dark:bg-gray-900/20'
    }
  ]

  // CPU Metrics
  const cpuMetrics = [
    {
      name: 'Current CPU Usage',
      value: '45%',
      change: '+2.1%',
      trend: 'up'
    },
    {
      name: 'Load Average',
      value: '1.2, 1.5, 1.8',
      change: '+0.1',
      trend: 'up'
    },
    {
      name: 'Temperature',
      value: '65°C',
      change: '+2°C',
      trend: 'up'
    },
    {
      name: 'Cores',
      value: '8 (4 physical, 4 logical)',
      change: 'No change',
      trend: 'stable'
    },
    {
      name: 'Frequency',
      value: '2.4 GHz',
      change: 'No change',
      trend: 'stable'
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
                    <BarChart3 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">📊 System Metrics</h1>
                    <p className="text-gray-600 dark:text-gray-300">Detailed system performance metrics</p>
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

          {/* Metric Categories */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Metric Categories</CardTitle>
              <CardDescription>Select the type of metrics you want to view</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {metricCategories.map((category) => {
                  const IconComponent = category.icon
                  return (
                    <Button
                      key={category.id}
                      variant="ghost"
                      onClick={() => setSelectedCategory(category.id)}
                      className={`h-auto p-4 flex flex-col items-center space-y-3 ${category.bgColor} hover:shadow-lg transition-all duration-300 transform hover:scale-105 ${
                        selectedCategory === category.id ? 'ring-2 ring-blue-500' : ''
                      }`}
                    >
                      <div className={`p-3 rounded-lg ${category.bgColor}`}>
                        <IconComponent className={`h-6 w-6 ${category.color}`} />
                      </div>
                      <div className="text-center">
                        <h3 className="font-semibold text-gray-900 dark:text-white">{category.name}</h3>
                        <p className="text-xs text-gray-600 dark:text-gray-300">{category.description}</p>
                      </div>
                    </Button>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Time Range Selector */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Time Range</CardTitle>
              <CardDescription>Select the time period for metrics</CardDescription>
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

          {/* CPU Metrics Chart */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
              <CardTitle className="text-gray-900 dark:text-white">CPU Usage Over Time</CardTitle>
              <CardDescription>CPU utilization trends and performance</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-8">
                <div className="h-64 flex items-end justify-center space-x-2">
                  {[40, 60, 80, 45, 70, 90, 85, 75, 95, 88, 92, 98].map((height, index) => (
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
                    <span className="text-sm text-gray-600 dark:text-gray-300">CPU Usage</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-gray-600 dark:text-gray-300">Load Average</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                    <span className="text-sm text-gray-600 dark:text-gray-300">Temperature</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Metric Details */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Metric Details</CardTitle>
              <CardDescription>Current system metrics and performance indicators</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {cpuMetrics.map((metric, index) => (
                  <div key={index} className="bg-gray-50/50 dark:bg-gray-700/50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-gray-900 dark:text-white">{metric.name}</h3>
                      <div className="flex items-center space-x-1">
                        {metric.trend === 'up' && <TrendingUp className="h-4 w-4 text-green-600" />}
                        {metric.trend === 'down' && <TrendingDown className="h-4 w-4 text-red-600" />}
                        {metric.trend === 'stable' && <Minus className="h-4 w-4 text-gray-600" />}
                        <span className={`text-sm font-medium ${
                          metric.trend === 'up' ? 'text-green-600' : 
                          metric.trend === 'down' ? 'text-red-600' : 'text-gray-600'
                        }`}>
                          {metric.change}
                        </span>
                      </div>
                    </div>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{metric.value}</p>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 text-center">
                <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white">
                  <Eye className="h-4 w-4 mr-2" />
                  View Detailed Metrics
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
  Cpu,
  HardDrive,
  Wifi,
  Database,
  Smartphone,
  Cloud,
  Activity,
  TrendingUp,
  TrendingDown,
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
  Link} from 'lucide-react'

export default function SystemMetrics() {
  const router = useRouter()
  const [selectedCategory, setSelectedCategory] = useState('cpu')
  const [selectedTimeRange, setSelectedTimeRange] = useState('24h')

  // Metric Categories
  const metricCategories = [
    {
      id: 'cpu',
      name: 'CPU',
      description: 'Processor performance metrics',
      icon: Cpu,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      id: 'memory',
      name: 'Memory',
      description: 'Memory usage and performance',
      icon: HardDrive,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      id: 'disk',
      name: 'Disk',
      description: 'Storage and disk performance',
      icon: HardDrive,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      id: 'network',
      name: 'Network',
      description: 'Network performance and connectivity',
      icon: Wifi,
      color: 'text-cyan-600',
      bgColor: 'bg-cyan-50 dark:bg-cyan-900/20'
    },
    {
      id: 'database',
      name: 'Database',
      description: 'Database performance metrics',
      icon: Database,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    },
    {
      id: 'application',
      name: 'Application',
      description: 'Application performance metrics',
      icon: Activity,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50 dark:bg-indigo-900/20'
    },
    {
      id: 'mobile',
      name: 'Mobile',
      description: 'Mobile app performance',
      icon: Smartphone,
      color: 'text-pink-600',
      bgColor: 'bg-pink-50 dark:bg-pink-900/20'
    },
    {
      id: 'cloud',
      name: 'Cloud',
      description: 'Cloud infrastructure metrics',
      icon: Cloud,
      color: 'text-gray-600',
      bgColor: 'bg-gray-50 dark:bg-gray-900/20'
    }
  ]

  // CPU Metrics
  const cpuMetrics = [
    {
      name: 'Current CPU Usage',
      value: '45%',
      change: '+2.1%',
      trend: 'up'
    },
    {
      name: 'Load Average',
      value: '1.2, 1.5, 1.8',
      change: '+0.1',
      trend: 'up'
    },
    {
      name: 'Temperature',
      value: '65°C',
      change: '+2°C',
      trend: 'up'
    },
    {
      name: 'Cores',
      value: '8 (4 physical, 4 logical)',
      change: 'No change',
      trend: 'stable'
    },
    {
      name: 'Frequency',
      value: '2.4 GHz',
      change: 'No change',
      trend: 'stable'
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
                    <BarChart3 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">📊 System Metrics</h1>
                    <p className="text-gray-600 dark:text-gray-300">Detailed system performance metrics</p>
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

          {/* Metric Categories */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Metric Categories</CardTitle>
              <CardDescription>Select the type of metrics you want to view</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {metricCategories.map((category) => {
                  const IconComponent = category.icon
                  return (
                    <Button
                      key={category.id}
                      variant="ghost"
                      onClick={() => setSelectedCategory(category.id)}
                      className={`h-auto p-4 flex flex-col items-center space-y-3 ${category.bgColor} hover:shadow-lg transition-all duration-300 transform hover:scale-105 ${
                        selectedCategory === category.id ? 'ring-2 ring-blue-500' : ''
                      }`}
                    >
                      <div className={`p-3 rounded-lg ${category.bgColor}`}>
                        <IconComponent className={`h-6 w-6 ${category.color}`} />
                      </div>
                      <div className="text-center">
                        <h3 className="font-semibold text-gray-900 dark:text-white">{category.name}</h3>
                        <p className="text-xs text-gray-600 dark:text-gray-300">{category.description}</p>
                      </div>
                    </Button>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Time Range Selector */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Time Range</CardTitle>
              <CardDescription>Select the time period for metrics</CardDescription>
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

          {/* CPU Metrics Chart */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
              <CardTitle className="text-gray-900 dark:text-white">CPU Usage Over Time</CardTitle>
              <CardDescription>CPU utilization trends and performance</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-8">
                <div className="h-64 flex items-end justify-center space-x-2">
                  {[40, 60, 80, 45, 70, 90, 85, 75, 95, 88, 92, 98].map((height, index) => (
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
                    <span className="text-sm text-gray-600 dark:text-gray-300">CPU Usage</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-gray-600 dark:text-gray-300">Load Average</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                    <span className="text-sm text-gray-600 dark:text-gray-300">Temperature</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Metric Details */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Metric Details</CardTitle>
              <CardDescription>Current system metrics and performance indicators</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {cpuMetrics.map((metric, index) => (
                  <div key={index} className="bg-gray-50/50 dark:bg-gray-700/50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-gray-900 dark:text-white">{metric.name}</h3>
                      <div className="flex items-center space-x-1">
                        {metric.trend === 'up' && <TrendingUp className="h-4 w-4 text-green-600" />}
                        {metric.trend === 'down' && <TrendingDown className="h-4 w-4 text-red-600" />}
                        {metric.trend === 'stable' && <Minus className="h-4 w-4 text-gray-600" />}
                        <span className={`text-sm font-medium ${
                          metric.trend === 'up' ? 'text-green-600' : 
                          metric.trend === 'down' ? 'text-red-600' : 'text-gray-600'
                        }`}>
                          {metric.change}
                        </span>
                      </div>
                    </div>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{metric.value}</p>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 text-center">
                <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white">
                  <Eye className="h-4 w-4 mr-2" />
                  View Detailed Metrics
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

          {/* Metric Categories */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Metric Categories</CardTitle>
              <CardDescription>Select the type of metrics you want to view</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {metricCategories.map((category) => {
                  const IconComponent = category.icon
                  return (
                    <Button
                      key={category.id}
                      variant="ghost"
                      onClick={() => setSelectedCategory(category.id)}
                      className={`h-auto p-4 flex flex-col items-center space-y-3 ${category.bgColor} hover:shadow-lg transition-all duration-300 transform hover:scale-105 ${
                        selectedCategory === category.id ? 'ring-2 ring-blue-500' : ''
                      }`}
                    >
                      <div className={`p-3 rounded-lg ${category.bgColor}`}>
                        <IconComponent className={`h-6 w-6 ${category.color}`} />
                      </div>
                      <div className="text-center">
                        <h3 className="font-semibold text-gray-900 dark:text-white">{category.name}</h3>
                        <p className="text-xs text-gray-600 dark:text-gray-300">{category.description}</p>
                      </div>
                    </Button>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Time Range Selector */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Time Range</CardTitle>
              <CardDescription>Select the time period for metrics</CardDescription>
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

          {/* CPU Metrics Chart */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
              <CardTitle className="text-gray-900 dark:text-white">CPU Usage Over Time</CardTitle>
              <CardDescription>CPU utilization trends and performance</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-8">
                <div className="h-64 flex items-end justify-center space-x-2">
                  {[40, 60, 80, 45, 70, 90, 85, 75, 95, 88, 92, 98].map((height, index) => (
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
                    <span className="text-sm text-gray-600 dark:text-gray-300">CPU Usage</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-gray-600 dark:text-gray-300">Load Average</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                    <span className="text-sm text-gray-600 dark:text-gray-300">Temperature</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Metric Details */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Metric Details</CardTitle>
              <CardDescription>Current system metrics and performance indicators</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {cpuMetrics.map((metric, index) => (
                  <div key={index} className="bg-gray-50/50 dark:bg-gray-700/50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-gray-900 dark:text-white">{metric.name}</h3>
                      <div className="flex items-center space-x-1">
                        {metric.trend === 'up' && <TrendingUp className="h-4 w-4 text-green-600" />}
                        {metric.trend === 'down' && <TrendingDown className="h-4 w-4 text-red-600" />}
                        {metric.trend === 'stable' && <Minus className="h-4 w-4 text-gray-600" />}
                        <span className={`text-sm font-medium ${
                          metric.trend === 'up' ? 'text-green-600' : 
                          metric.trend === 'down' ? 'text-red-600' : 'text-gray-600'
                        }`}>
                          {metric.change}
                        </span>
                      </div>
                    </div>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{metric.value}</p>
                  </div>
                ))}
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
  Cpu,
  HardDrive,
  Wifi,
  Database,
  Smartphone,
  Cloud,
  Activity,
  TrendingUp,
  TrendingDown,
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
  Link} from 'lucide-react'

export default function SystemMetrics() {
  const router = useRouter()
  const [selectedCategory, setSelectedCategory] = useState('cpu')
  const [selectedTimeRange, setSelectedTimeRange] = useState('24h')

  // Metric Categories
  const metricCategories = [
    {
      id: 'cpu',
      name: 'CPU',
      description: 'Processor performance metrics',
      icon: Cpu,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      id: 'memory',
      name: 'Memory',
      description: 'Memory usage and performance',
      icon: HardDrive,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      id: 'disk',
      name: 'Disk',
      description: 'Storage and disk performance',
      icon: HardDrive,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      id: 'network',
      name: 'Network',
      description: 'Network performance and connectivity',
      icon: Wifi,
      color: 'text-cyan-600',
      bgColor: 'bg-cyan-50 dark:bg-cyan-900/20'
    },
    {
      id: 'database',
      name: 'Database',
      description: 'Database performance metrics',
      icon: Database,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    },
    {
      id: 'application',
      name: 'Application',
      description: 'Application performance metrics',
      icon: Activity,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50 dark:bg-indigo-900/20'
    },
    {
      id: 'mobile',
      name: 'Mobile',
      description: 'Mobile app performance',
      icon: Smartphone,
      color: 'text-pink-600',
      bgColor: 'bg-pink-50 dark:bg-pink-900/20'
    },
    {
      id: 'cloud',
      name: 'Cloud',
      description: 'Cloud infrastructure metrics',
      icon: Cloud,
      color: 'text-gray-600',
      bgColor: 'bg-gray-50 dark:bg-gray-900/20'
    }
  ]

  // CPU Metrics
  const cpuMetrics = [
    {
      name: 'Current CPU Usage',
      value: '45%',
      change: '+2.1%',
      trend: 'up'
    },
    {
      name: 'Load Average',
      value: '1.2, 1.5, 1.8',
      change: '+0.1',
      trend: 'up'
    },
    {
      name: 'Temperature',
      value: '65°C',
      change: '+2°C',
      trend: 'up'
    },
    {
      name: 'Cores',
      value: '8 (4 physical, 4 logical)',
      change: 'No change',
      trend: 'stable'
    },
    {
      name: 'Frequency',
      value: '2.4 GHz',
      change: 'No change',
      trend: 'stable'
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

  
  const handleEyeclassNameh4w4mr2ViewDetailedMetrics = () => {
    console.log('<Eye className="h-4 w-4 mr-2" />
                  View Detailed Metrics clicked');
    // TODO: Implement <Eye className="h-4 w-4 mr-2" />
                  View Detailed Metrics functionality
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
                    <BarChart3 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">📊 System Metrics</h1>
                    <p className="text-gray-600 dark:text-gray-300">Detailed system performance metrics</p>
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

          {/* Metric Categories */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Metric Categories</CardTitle>
              <CardDescription>Select the type of metrics you want to view</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {metricCategories.map((category) => {
                  const IconComponent = category.icon
                  return (
                    <Button
                      key={category.id}
                      variant="ghost"
                      onClick={() => setSelectedCategory(category.id)}
                      className={`h-auto p-4 flex flex-col items-center space-y-3 ${category.bgColor} hover:shadow-lg transition-all duration-300 transform hover:scale-105 ${
                        selectedCategory === category.id ? 'ring-2 ring-blue-500' : ''
                      }`}
                    >
                      <div className={`p-3 rounded-lg ${category.bgColor}`}>
                        <IconComponent className={`h-6 w-6 ${category.color}`} />
                      </div>
                      <div className="text-center">
                        <h3 className="font-semibold text-gray-900 dark:text-white">{category.name}</h3>
                        <p className="text-xs text-gray-600 dark:text-gray-300">{category.description}</p>
                      </div>
                    </Button>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Time Range Selector */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Time Range</CardTitle>
              <CardDescription>Select the time period for metrics</CardDescription>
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

          {/* CPU Metrics Chart */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
              <CardTitle className="text-gray-900 dark:text-white">CPU Usage Over Time</CardTitle>
              <CardDescription>CPU utilization trends and performance</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-8">
                <div className="h-64 flex items-end justify-center space-x-2">
                  {[40, 60, 80, 45, 70, 90, 85, 75, 95, 88, 92, 98].map((height, index) => (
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
                    <span className="text-sm text-gray-600 dark:text-gray-300">CPU Usage</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-gray-600 dark:text-gray-300">Load Average</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                    <span className="text-sm text-gray-600 dark:text-gray-300">Temperature</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Metric Details */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Metric Details</CardTitle>
              <CardDescription>Current system metrics and performance indicators</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {cpuMetrics.map((metric, index) => (
                  <div key={index} className="bg-gray-50/50 dark:bg-gray-700/50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-gray-900 dark:text-white">{metric.name}</h3>
                      <div className="flex items-center space-x-1">
                        {metric.trend === 'up' && <TrendingUp className="h-4 w-4 text-green-600" />}
                        {metric.trend === 'down' && <TrendingDown className="h-4 w-4 text-red-600" />}
                        {metric.trend === 'stable' && <Minus className="h-4 w-4 text-gray-600" />}
                        <span className={`text-sm font-medium ${
                          metric.trend === 'up' ? 'text-green-600' : 
                          metric.trend === 'down' ? 'text-red-600' : 'text-gray-600'
                        }`}>
                          {metric.change}
                        </span>
                      </div>
                    </div>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{metric.value}</p>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 text-center">
                <ButtonclassName="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white" onClick={handleEyeclassNameh4w4mr2ViewDetailedMetrics}>
                  <Eye className="h-4 w-4 mr-2" />
                  View Detailed Metrics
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
