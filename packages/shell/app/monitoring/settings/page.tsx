'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft,
  Settings,
  Bell,
  Shield,
  Database,
  Cpu,
  HardDrive,
  CheckCircle,
  AlertCircle,
  Clock,
  Eye,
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
  Search,
  Zap as ZapIcon,
  Edit,
  Save,
  Link} from 'lucide-react'

export default function MonitoringSettings() {
  const router = useRouter()
  const [alertSettings, setAlertSettings] = useState({
    email: true,
    sms: false,
    slack: true,
    webhook: false
  })
  const [thresholds, setThresholds] = useState({
    cpu: 80,
    memory: 85,
    disk: 90,
    responseTime: 2000
  })
  const [retention, setRetention] = useState({
    logs: 30,
    metrics: 90,
    alerts: 365
  })

  // Alert Channels
  const alertChannels = [
    {
      id: 1,
      name: 'Email Notifications',
      type: 'email',
      status: 'active',
      recipients: 5,
      icon: Bell,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      id: 2,
      name: 'Slack Integration',
      type: 'slack',
      status: 'active',
      recipients: 3,
      icon: Shield,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      id: 3,
      name: 'SMS Alerts',
      type: 'sms',
      status: 'inactive',
      recipients: 2,
      icon: Smartphone,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      id: 4,
      name: 'Webhook',
      type: 'webhook',
      status: 'inactive',
      recipients: 1,
      icon: Zap,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  // Monitoring Rules
  const monitoringRules = [
    {
      id: 1,
      name: 'High CPU Usage',
      condition: 'CPU > 80%',
      severity: 'warning',
      enabled: true,
      actions: ['email', 'slack']
    },
    {
      id: 2,
      name: 'Memory Exhaustion',
      condition: 'Memory > 90%',
      severity: 'critical',
      enabled: true,
      actions: ['email', 'sms', 'slack']
    },
    {
      id: 3,
      name: 'Disk Space Low',
      condition: 'Disk < 10%',
      severity: 'warning',
      enabled: true,
      actions: ['email', 'slack']
    },
    {
      id: 4,
      name: 'Service Down',
      condition: 'Service Status = Down',
      severity: 'critical',
      enabled: true,
      actions: ['email', 'sms', 'slack', 'webhook']
    },
    {
      id: 5,
      name: 'Slow Response',
      condition: 'Response Time > 5s',
      severity: 'warning',
      enabled: false,
      actions: ['email']
    }
  ]

  // Get severity color
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'
      case 'warning':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400'
      case 'info':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400'
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
    }
  }

  // Get status color
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
      case 'inactive':
        return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
    }
  }

  // Toggle alert channel
  const toggleAlertChannel = (channelId: number) => {
    alert(`Toggling alert channel ${channelId}...`)
  }

  // Configure alert channel
  const configureAlertChannel = (channelId: number) => {
    alert(`Configuring alert channel ${channelId}...`)
  }

  // Toggle monitoring rule
  const toggleMonitoringRule = (ruleId: number) => {
    alert(`Toggling monitoring rule ${ruleId}...`)
  }

  // Edit monitoring rule
  const editMonitoringRule = (ruleId: number) => {
    alert(`Editing monitoring rule ${ruleId}...`)
  }

  // Delete monitoring rule
  const deleteMonitoringRule = (ruleId: number) => {
    alert(`Deleting monitoring rule ${ruleId}...`)
  }

  // Save settings
  const saveSettings = () => {
    alert('Settings saved successfully!')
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
                    <Settings className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">⚙️ Monitoring Settings</h1>
                    <p className="text-gray-600 dark:text-gray-300">Configure monitoring alerts and thresholds</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}