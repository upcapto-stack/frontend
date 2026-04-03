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
                <Button>
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Refresh
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}