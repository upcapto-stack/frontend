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
  Stop,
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
  Stop,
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
                    <AlertCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">🚨 Alert Management</h1>
                    <p className="text-gray-600 dark:text-gray-300">Monitor and manage system alerts</p>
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
                  Create Alert
                </Button>
              </div>
            </div>
          </div>

          {/* Alert Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {alertStats.map((stat, index) => {
              const IconComponent = stat.icon
              return (
                <Card key={index} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-300">{stat.name}</p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{stat.change}</p>
                      </div>
                      <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                        <IconComponent className={`h-6 w-6 ${stat.color}`} />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Create Alert */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Create Alert</CardTitle>
              <CardDescription>Set up automated system alerts</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-6">
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Alert Name</label>
                  <Input
                    type="text"
                    placeholder="Enter alert name"
                    value={alertName}
                    onChange={(e) => setAlertName(e.target.value)}
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Alert Type</label>
                  <select
                    value={alertType}
                    onChange={(e) => setAlertType(e.target.value)}
                    className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    <option value="">Select alert type</option>
                    {alertTypes.map((type) => (
                      <option key={type.id} value={type.id}>{type.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Condition</label>
                  <Input
                    type="text"
                    placeholder="Configure alert condition"
                    value={condition}
                    onChange={(e) => setCondition(e.target.value)}
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Threshold</label>
                  <Input
                    type="text"
                    placeholder="Enter threshold value"
                    value={threshold}
                    onChange={(e) => setThreshold(e.target.value)}
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Severity</label>
                  <select
                    value={severity}
                    onChange={(e) => setSeverity(e.target.value)}
                    className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    <option value="">Select severity</option>
                    {severityLevels.map((level) => (
                      <option key={level.id} value={level.id}>{level.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Recipients</label>
                  <select
                    value={selectedRecipients}
                    onChange={(e) => setSelectedRecipients(e.target.value)}
                    className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    <option value="">Select recipients</option>
                    {recipients.map((recipient) => (
                      <option key={recipient.id} value={recipient.id}>{recipient.name}</option>
                    ))}
                  </select>
                </div>
                <Button
                  onClick={createAlert}
                  disabled={isCreating}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
                >
                  {isCreating ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Creating Alert...
                    </>
                  ) : (
                    <>
                      <AlertCircle className="h-4 w-4 mr-2" />
                      Create Alert
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Alerts Table */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Alerts Table</CardTitle>
              <CardDescription>Manage your system alerts</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">Alert Name</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">Type</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">Severity</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">Status</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">Triggered</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {alerts.map((alert) => (
                      <tr key={alert.id} className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50">
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-3">
                            <div className="p-2 bg-red-100 dark:bg-red-900/30 rounded-lg">
                              <AlertCircle className="h-4 w-4 text-red-600" />
                            </div>
                            <span className="font-medium text-gray-900 dark:text-white">{alert.name}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-gray-600 dark:text-gray-300">{alert.type}</td>
                        <td className="py-3 px-4">
                          <Badge className={getSeverityColor(alert.severity)}>
                            {alert.severity.toUpperCase()}
                          </Badge>
                        </td>
                        <td className="py-3 px-4">
                          <Badge className={getStatusColor(alert.status)}>
                            {alert.status.toUpperCase()}
                          </Badge>
                        </td>
                        <td className="py-3 px-4 text-gray-600 dark:text-gray-300">{alert.triggered}</td>
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-2">
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => viewAlert(alert.id)}
                              className="text-blue-600 hover:text-blue-700"
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => editAlert(alert.id)}
                              className="text-green-600 hover:text-green-700"
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => deleteAlert(alert.id)}
                              className="text-red-600 hover:text-red-700"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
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
  Stop,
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

  
  const handlePlusclassNameh4w4mr2CreateAlert = () => {
    console.log('<Plus className="h-4 w-4 mr-2" />
                  Create Alert clicked');
    // TODO: Implement <Plus className="h-4 w-4 mr-2" />
                  Create Alert functionality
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
                    <AlertCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">🚨 Alert Management</h1>
                    <p className="text-gray-600 dark:text-gray-300">Monitor and manage system alerts</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Button variant="outline" className="flex items-center space-x-2">
                  <RefreshCw className="h-4 w-4" />
                  <span>Refresh</span>
                </Button>
                <ButtonclassName="bg-blue-600 hover:bg-blue-700 text-white" onClick={handlePlusclassNameh4w4mr2CreateAlert}>
                  <Plus className="h-4 w-4 mr-2" />
                  Create Alert
                </Button>
              </div>
            </div>
          </div>

          {/* Alert Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {alertStats.map((stat, index) => {
              const IconComponent = stat.icon
              return (
                <Card key={index} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-300">{stat.name}</p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{stat.change}</p>
                      </div>
                      <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                        <IconComponent className={`h-6 w-6 ${stat.color}`} />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Create Alert */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Create Alert</CardTitle>
              <CardDescription>Set up automated system alerts</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-6">
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Alert Name</label>
                  <Input
                    type="text"
                    placeholder="Enter alert name"
                    value={alertName}
                    onChange={(e) => setAlertName(e.target.value)}
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Alert Type</label>
                  <select
                    value={alertType}
                    onChange={(e) => setAlertType(e.target.value)}
                    className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    <option value="">Select alert type</option>
                    {alertTypes.map((type) => (
                      <option key={type.id} value={type.id}>{type.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Condition</label>
                  <Input
                    type="text"
                    placeholder="Configure alert condition"
                    value={condition}
                    onChange={(e) => setCondition(e.target.value)}
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Threshold</label>
                  <Input
                    type="text"
                    placeholder="Enter threshold value"
                    value={threshold}
                    onChange={(e) => setThreshold(e.target.value)}
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Severity</label>
                  <select
                    value={severity}
                    onChange={(e) => setSeverity(e.target.value)}
                    className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    <option value="">Select severity</option>
                    {severityLevels.map((level) => (
                      <option key={level.id} value={level.id}>{level.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Recipients</label>
                  <select
                    value={selectedRecipients}
                    onChange={(e) => setSelectedRecipients(e.target.value)}
                    className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    <option value="">Select recipients</option>
                    {recipients.map((recipient) => (
                      <option key={recipient.id} value={recipient.id}>{recipient.name}</option>
                    ))}
                  </select>
                </div>
                <Button
                  onClick={createAlert}
                  disabled={isCreating}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
                >
                  {isCreating ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Creating Alert...
                    </>
                  ) : (
                    <>
                      <AlertCircle className="h-4 w-4 mr-2" />
                      Create Alert
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Alerts Table */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Alerts Table</CardTitle>
              <CardDescription>Manage your system alerts</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">Alert Name</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">Type</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">Severity</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">Status</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">Triggered</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {alerts.map((alert) => (
                      <tr key={alert.id} className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50">
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-3">
                            <div className="p-2 bg-red-100 dark:bg-red-900/30 rounded-lg">
                              <AlertCircle className="h-4 w-4 text-red-600" />
                            </div>
                            <span className="font-medium text-gray-900 dark:text-white">{alert.name}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-gray-600 dark:text-gray-300">{alert.type}</td>
                        <td className="py-3 px-4">
                          <Badge className={getSeverityColor(alert.severity)}>
                            {alert.severity.toUpperCase()}
                          </Badge>
                        </td>
                        <td className="py-3 px-4">
                          <Badge className={getStatusColor(alert.status)}>
                            {alert.status.toUpperCase()}
                          </Badge>
                        </td>
                        <td className="py-3 px-4 text-gray-600 dark:text-gray-300">{alert.triggered}</td>
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-2">
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => viewAlert(alert.id)}
                              className="text-blue-600 hover:text-blue-700"
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => editAlert(alert.id)}
                              className="text-green-600 hover:text-green-700"
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => deleteAlert(alert.id)}
                              className="text-red-600 hover:text-red-700"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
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

          {/* Alert Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {alertStats.map((stat, index) => {
              const IconComponent = stat.icon
              return (
                <Card key={index} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-300">{stat.name}</p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{stat.change}</p>
                      </div>
                      <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                        <IconComponent className={`h-6 w-6 ${stat.color}`} />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Create Alert */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Create Alert</CardTitle>
              <CardDescription>Set up automated system alerts</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-6">
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Alert Name</label>
                  <Input
                    type="text"
                    placeholder="Enter alert name"
                    value={alertName}
                    onChange={(e) => setAlertName(e.target.value)}
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Alert Type</label>
                  <select
                    value={alertType}
                    onChange={(e) => setAlertType(e.target.value)}
                    className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    <option value="">Select alert type</option>
                    {alertTypes.map((type) => (
                      <option key={type.id} value={type.id}>{type.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Condition</label>
                  <Input
                    type="text"
                    placeholder="Configure alert condition"
                    value={condition}
                    onChange={(e) => setCondition(e.target.value)}
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Threshold</label>
                  <Input
                    type="text"
                    placeholder="Enter threshold value"
                    value={threshold}
                    onChange={(e) => setThreshold(e.target.value)}
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Severity</label>
                  <select
                    value={severity}
                    onChange={(e) => setSeverity(e.target.value)}
                    className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    <option value="">Select severity</option>
                    {severityLevels.map((level) => (
                      <option key={level.id} value={level.id}>{level.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Recipients</label>
                  <select
                    value={selectedRecipients}
                    onChange={(e) => setSelectedRecipients(e.target.value)}
                    className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    <option value="">Select recipients</option>
                    {recipients.map((recipient) => (
                      <option key={recipient.id} value={recipient.id}>{recipient.name}</option>
                    ))}
                  </select>
                </div>
                <Button
                  onClick={createAlert}
                  disabled={isCreating}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
                >
                  {isCreating ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Creating Alert...
                    </>
                  ) : (
                    <>
                      <AlertCircle className="h-4 w-4 mr-2" />
                      Create Alert
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Alerts Table */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Alerts Table</CardTitle>
              <CardDescription>Manage your system alerts</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">Alert Name</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">Type</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">Severity</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">Status</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">Triggered</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {alerts.map((alert) => (
                      <tr key={alert.id} className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50">
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-3">
                            <div className="p-2 bg-red-100 dark:bg-red-900/30 rounded-lg">
                              <AlertCircle className="h-4 w-4 text-red-600" />
                            </div>
                            <span className="font-medium text-gray-900 dark:text-white">{alert.name}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-gray-600 dark:text-gray-300">{alert.type}</td>
                        <td className="py-3 px-4">
                          <Badge className={getSeverityColor(alert.severity)}>
                            {alert.severity.toUpperCase()}
                          </Badge>
                        </td>
                        <td className="py-3 px-4">
                          <Badge className={getStatusColor(alert.status)}>
                            {alert.status.toUpperCase()}
                          </Badge>
                        </td>
                        <td className="py-3 px-4 text-gray-600 dark:text-gray-300">{alert.triggered}</td>
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-2">
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => viewAlert(alert.id)}
                              className="text-blue-600 hover:text-blue-700"
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => editAlert(alert.id)}
                              className="text-green-600 hover:text-green-700"
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => deleteAlert(alert.id)}
                              className="text-red-600 hover:text-red-700"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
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
