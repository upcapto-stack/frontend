'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft,
  BarChart3,
  FileText,
  Download,
  Mail,
  MessageSquare,
  Bell,
  Megaphone,
  TrendingUp,
  TrendingDown,
  CheckCircle,
  AlertCircle,
  Clock,
  Eye,
  Settings,
  Plus,
  RefreshCw,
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
  Star,
  Target,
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
  User,
  Filter,
  Link} from 'lucide-react'

export default function NotificationReports() {
  const router = useRouter()
  const [isGenerating, setIsGenerating] = useState(false)
  const [selectedReportType, setSelectedReportType] = useState('delivery')
  const [selectedDateRange, setSelectedDateRange] = useState('30d')
  const [selectedChannel, setSelectedChannel] = useState('all')
  const [selectedType, setSelectedType] = useState('all')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [selectedFormat, setSelectedFormat] = useState('pdf')

  // Report Types
  const reportTypes = [
    {
      id: 'delivery',
      name: 'Delivery Report',
      description: 'Notification delivery statistics and performance',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      id: 'performance',
      name: 'Performance Report',
      description: 'Notification performance metrics and analytics',
      icon: TrendingUp,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      id: 'channel',
      name: 'Channel Report',
      description: 'Performance by notification channel',
      icon: Bell,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      id: 'custom',
      name: 'Custom Report',
      description: 'Create custom notification reports',
      icon: FileText,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    },
    {
      id: 'bounce',
      name: 'Bounce Report',
      description: 'Email bounce analysis and statistics',
      icon: AlertCircle,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20'
    },
    {
      id: 'engagement',
      name: 'Engagement Report',
      description: 'User engagement and interaction metrics',
      icon: Eye,
      color: 'text-cyan-600',
      bgColor: 'bg-cyan-50 dark:bg-cyan-900/20'
    },
    {
      id: 'error',
      name: 'Error Report',
      description: 'Notification errors and failure analysis',
      icon: AlertCircle,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20'
    },
    {
      id: 'summary',
      name: 'Summary Report',
      description: 'Comprehensive notification summary',
      icon: BarChart3,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50 dark:bg-indigo-900/20'
    }
  ]

  // Recent Reports
  const recentReports = [
    {
      id: 1,
      name: 'Daily Delivery Report',
      type: 'Delivery Report',
      date: '2024-01-15',
      format: 'PDF',
      size: '2.5 MB',
      status: 'completed'
    },
    {
      id: 2,
      name: 'Weekly Performance Report',
      type: 'Performance Report',
      date: '2024-01-14',
      format: 'Excel',
      size: '1.8 MB',
      status: 'completed'
    },
    {
      id: 3,
      name: 'Channel Analysis Report',
      type: 'Channel Report',
      date: '2024-01-13',
      format: 'PDF',
      size: '3.2 MB',
      status: 'completed'
    },
    {
      id: 4,
      name: 'Monthly Summary Report',
      type: 'Summary Report',
      date: '2024-01-12',
      format: 'CSV',
      size: '1.5 MB',
      status: 'completed'
    },
    {
      id: 5,
      name: 'Bounce Analysis Report',
      type: 'Bounce Report',
      date: '2024-01-11',
      format: 'PDF',
      size: '2.1 MB',
      status: 'generating'
    }
  ]

  // Get status color
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
      case 'generating':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400'
      case 'failed':
        return 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
    }
  }

  // Generate report
  const generateReport = async () => {
    setIsGenerating(true)
    try {
      // Simulate report generation
      await new Promise(resolve => setTimeout(resolve, 3000))
      alert('Report generated successfully!')
    } catch (error) {
      alert('Failed to generate report. Please try again.')
    } finally {
      setIsGenerating(false)
    }
  }

  // Download report
  const downloadReport = (reportId: number) => {
    alert(`Downloading report ${reportId}...`)
  }

  // View report
  const viewReport = (reportId: number) => {
    alert(`Viewing report ${reportId}...`)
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
                  <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center">
                    <BarChart3 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">📊 Notification Reports</h1>
                    <p className="text-gray-600 dark:text-gray-300">Generate and manage notification reports</p>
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