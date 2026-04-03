'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft,
  Smartphone,
  Cpu,
  HardDrive,
  CheckCircle,
  AlertCircle,
  Clock,
  Eye,
  Settings,
  RefreshCw,
  Plus,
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
  Wifi,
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
  TrendingUp,
  TrendingDown,
  BarChart3,
  Link} from 'lucide-react'

export default function ApplicationMonitoring() {
  const router = useRouter()
  const [selectedApp, setSelectedApp] = useState('all')
  const [selectedStatus, setSelectedStatus] = useState('all')

  // Application Statistics
  const applicationStats = [
    {
      name: 'Total Apps',
      value: '15',
      change: '+2 this month',
      icon: Smartphone,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      name: 'Active Apps',
      value: '12',
      change: '+1 this week',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      name: 'Error Rate',
      value: '0.1%',
      change: '-0.05%',
      icon: AlertCircle,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20'
    },
    {
      name: 'Response Time',
      value: '150ms',
      change: '+5ms',
      icon: Clock,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    }
  ]

  // Application List
  const applications = [
    {
      id: 1,
      name: 'HR System',
      status: 'online',
      version: 'v2.1.0',
      instances: 3,
      cpu: '25%',
      memory: '45%'
    },
    {
      id: 2,
      name: 'CRM System',
      status: 'online',
      version: 'v1.8.5',
      instances: 2,
      cpu: '30%',
      memory: '50%'
    },
    {
      id: 3,
      name: 'POS System',
      status: 'warning',
      version: 'v3.0.1',
      instances: 1,
      cpu: '80%',
      memory: '85%'
    },
    {
      id: 4,
      name: 'Analytics',
      status: 'online',
      version: 'v1.2.3',
      instances: 1,
      cpu: '15%',
      memory: '30%'
    },
    {
      id: 5,
      name: 'Notification',
      status: 'online',
      version: 'v2.0.0',
      instances: 2,
      cpu: '20%',
      memory: '35%'
    }
  ]

  // Application Performance Data
  const performanceData = [
    { time: '00:00', cpu: 20, memory: 30, response: 100 },
    { time: '04:00', cpu: 25, memory: 35, response: 120 },
    { time: '08:00', cpu: 45, memory: 50, response: 150 },
    { time: '12:00', cpu: 60, memory: 65, response: 180 },
    { time: '16:00', cpu: 55, memory: 60, response: 160 },
    { time: '20:00', cpu: 40, memory: 45, response: 140 },
    { time: '24:00', cpu: 30, memory: 35, response: 120 }
  ]

  // Get status color
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online':
        return 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
      case 'offline':
        return 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'
      case 'warning':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400'
      case 'maintenance':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400'
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
    }
  }

  // Get status icon
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'online':
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'offline':
        return <AlertCircle className="h-4 w-4 text-red-600" />
      case 'warning':
        return <AlertCircle className="h-4 w-4 text-yellow-600" />
      case 'maintenance':
        return <Clock className="h-4 w-4 text-blue-600" />
      default:
        return <Minus className="h-4 w-4 text-gray-600" />
    }
  }

  // View application details
  const viewApplicationDetails = (appId: number) => {
    alert(`Viewing details for application ${appId}...`)
  }

  // Manage application
  const manageApplication = (appId: number) => {
    alert(`Managing application ${appId}...`)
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
                    <Smartphone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">📱 Application Monitoring</h1>
                    <p className="text-gray-600 dark:text-gray-300">Monitor application performance and health</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Application
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}