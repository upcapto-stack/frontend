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
  AlertCircle,
  Plus,
  Minus,
  Check,
  X,
  Search,
  Filter,
  Calendar,
  Database,
  BarChart3,
  TrendingUp,
  PieChart,
  Settings,
  Save,
  Eye,
  Download,
  Share,
  Copy,
  ExternalLink,
  ArrowRight,
  ArrowUp,
  ArrowDown,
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
  Edit,
  Trash2,
  RefreshCw,
  Users,
  Mail,
  MessageSquare,
  Bell,
  MapPin,
  Building,
  Target,
  DollarSign as DollarSignIcon,
  User,
  CheckCircle,
  Cpu,
  HardDrive} from 'lucide-react'

export default function AlertManagement() {
  const router = useRouter()
  const [alertName, setAlertName] = useState('')
  const [alertType, setAlertType] = useState('')
  const [condition, setCondition] = useState('')
  const [threshold, setThreshold] = useState('')
  const [severity, setSeverity] = useState('')
  const [selectedRecipients, setSelectedRecipients] = useState('')
  const [isCreating, setIsCreating] = useState(false)

  // Alert Statistics
  const alertStats = [
    {
      name: 'Total Alerts',
      value: '150',
      change: '+5 this week',
      icon: AlertCircle,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20'
    },
    {
      name: 'Active Alerts',
      value: '25',
      change: '+2 this week',
      icon: Check,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      name: 'Resolved Today',
      value: '45',
      change: '+10 from yesterday',
      icon: CheckCircle,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      name: 'Critical Alerts',
      value: '5',
      change: '-1 from yesterday',
      icon: AlertCircle,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  // Alert Types
  const alertTypes = [
    {
      id: 'cpu',
      name: 'CPU Alert',
      description: 'Monitor CPU usage and performance',
      icon: Cpu,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      id: 'memory',
      name: 'Memory Alert',
      description: 'Monitor memory usage and performance',
      icon: HardDrive,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      id: 'disk',
      name: 'Disk Alert',
      description: 'Monitor disk usage and performance',
      icon: HardDrive,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      id: 'network',
      name: 'Network Alert',
      description: 'Monitor network performance',
      icon: Wifi,
      color: 'text-cyan-600',
      bgColor: 'bg-cyan-50 dark:bg-cyan-900/20'
    },
    {
      id: 'database',
      name: 'Database Alert',
      description: 'Monitor database performance',
      icon: Database,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    },
    {
      id: 'application',
      name: 'Application Alert',
      description: 'Monitor application performance',
      icon: Activity,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50 dark:bg-indigo-900/20'
    }
  ]

  // Severity Levels
  const severityLevels = [
    { id: 'low', name: 'Low', color: 'text-green-600', bgColor: 'bg-green-50 dark:bg-green-900/20' },
    { id: 'medium', name: 'Medium', color: 'text-yellow-600', bgColor: 'bg-yellow-50 dark:bg-yellow-900/20' },
    { id: 'high', name: 'High', color: 'text-orange-600', bgColor: 'bg-orange-50 dark:bg-orange-900/20' },
    { id: 'critical', name: 'Critical', color: 'text-red-600', bgColor: 'bg-red-50 dark:bg-red-900/20' }
  ]

  // Recipients
  const recipients = [
    {
      id: 'admin',
      name: 'Admin Team',
      email: 'admin@company.com',
      type: 'Group',
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      id: 'devops',
      name: 'DevOps Team',
      email: 'devops@company.com',
      type: 'Group',
      icon: Users,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      id: 'oncall',
      name: 'On-Call Team',
      email: 'oncall@company.com',
      type: 'Group',
      icon: Bell,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20'
    },
    {
      id: 'all',
      name: 'All Users',
      email: 'all@company.com',
      type: 'Group',
      icon: Users,
      color: 'text-gray-600',
      bgColor: 'bg-gray-50 dark:bg-gray-900/20'
    }
  ]

  // Alerts Table
  const alerts = [
    {
      id: 1,
      name: 'High CPU',
      type: 'CPU',
      severity: 'critical',
      status: 'active',
      triggered: '2024-01-15'
    },
    {
      id: 2,
      name: 'Memory Low',
      type: 'Memory',
      severity: 'warning',
      status: 'active',
      triggered: '2024-01-15'
    },
    {
      id: 3,
      name: 'Disk Full',
      type: 'Disk',
      severity: 'critical',
      status: 'active',
      triggered: '2024-01-14'
    },
    {
      id: 4,
      name: 'Network Down',
      type: 'Network',
      severity: 'critical',
      status: 'active',
      triggered: '2024-01-14'
    },
    {
      id: 5,
      name: 'DB Slow',
      type: 'Database',
      severity: 'warning',
      status: 'resolved',
      triggered: '2024-01-13'
    }
  ]

  // Get status color
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'
      case 'resolved':
        return 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
      case 'acknowledged':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400'
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
    }
  }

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

  // Create alert
  const createAlert = async () => {
    setIsCreating(true)
    try {
      // Simulate alert creation
      await new Promise(resolve => setTimeout(resolve, 2000))
      alert('Alert created successfully!')
      // Reset form
      setAlertName('')
      setAlertType('')
      setCondition('')
      setThreshold('')
      setSeverity('')
      setSelectedRecipients('')
    } catch (error) {
      alert('Failed to create alert. Please try again.')
    } finally {
      setIsCreating(false)
    }
  }

  // View alert
  const viewAlert = (alertId: number) => {
    alert(`Viewing alert ${alertId}...`)
  }

  // Edit alert
  const editAlert = (alertId: number) => {
    alert(`Editing alert ${alertId}...`)
  }

  // Delete alert
  const deleteAlert = (alertId: number) => {
    if (confirm('Are you sure you want to delete this alert?')) {
      alert(`Alert ${alertId} deleted`)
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
                  onClick={() => router.push('/monitoring')}
                  className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Monitoring</span>
                </Button>
                <div className="h-6 w-px bg-gray-300 dark:bg-gray-600"></div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center">
                    <AlertCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">🚨 Alert Management</h1>
                    <p className="text-gray-600 dark:text-gray-300">Monitor and manage system alerts</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Create Alert
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}