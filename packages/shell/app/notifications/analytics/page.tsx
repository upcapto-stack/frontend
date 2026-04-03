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
  CircleStop as Stop,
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
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}