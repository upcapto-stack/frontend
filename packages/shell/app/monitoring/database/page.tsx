'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft,
  Database,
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
  Link} from 'lucide-react'

export default function DatabaseMonitoring() {
  const router = useRouter()
  const [selectedDb, setSelectedDb] = useState('all')
  const [selectedStatus, setSelectedStatus] = useState('all')

  // Database Statistics
  const databaseStats = [
    {
      name: 'Total Databases',
      value: '8',
      change: '+1 this month',
      icon: Database,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      name: 'Active DBs',
      value: '6',
      change: 'No change',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      name: 'Connection Pool',
      value: '45/100',
      change: '+5 this week',
      icon: Activity,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      name: 'Query Performance',
      value: '95%',
      change: '+2% this week',
      icon: TrendingUp,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  // Database Status
  const databaseStatus = [
    {
      id: 1,
      name: 'HR_DB',
      status: 'online',
      connections: '15/50',
      cpu: '25%',
      memory: '40%',
      disk: '60%'
    },
    {
      id: 2,
      name: 'CRM_DB',
      status: 'online',
      connections: '20/50',
      cpu: '30%',
      memory: '45%',
      disk: '65%'
    },
    {
      id: 3,
      name: 'POS_DB',
      status: 'warning',
      connections: '45/50',
      cpu: '80%',
      memory: '85%',
      disk: '90%'
    },
    {
      id: 4,
      name: 'Analytics_DB',
      status: 'online',
      connections: '10/50',
      cpu: '15%',
      memory: '25%',
      disk: '40%'
    },
    {
      id: 5,
      name: 'Log_DB',
      status: 'online',
      connections: '5/50',
      cpu: '10%',
      memory: '20%',
      disk: '30%'
    }
  ]

  // Slow Queries
  const slowQueries = [
    {
      id: 1,
      query: 'SELECT * FROM users WHERE...',
      database: 'HR_DB',
      duration: '2.5s',
      executions: 150
    },
    {
      id: 2,
      query: 'SELECT * FROM orders WHERE...',
      database: 'POS_DB',
      duration: '1.8s',
      executions: 200
    },
    {
      id: 3,
      query: 'SELECT * FROM products WHERE...',
      database: 'CRM_DB',
      duration: '1.2s',
      executions: 300
    },
    {
      id: 4,
      query: 'SELECT * FROM analytics WHERE...',
      database: 'Analytics_DB',
      duration: '0.9s',
      executions: 100
    },
    {
      id: 5,
      query: 'SELECT * FROM logs WHERE...',
      database: 'Log_DB',
      duration: '0.7s',
      executions: 500
    }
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

  // View database details
  const viewDatabaseDetails = (dbId: number) => {
    alert(`Viewing details for database ${dbId}...`)
  }

  // Manage database
  const manageDatabase = (dbId: number) => {
    alert(`Managing database ${dbId}...`)
  }

  // View query details
  const viewQueryDetails = (queryId: number) => {
    alert(`Viewing details for query ${queryId}...`)
  }

  // Optimize query
  const optimizeQuery = (queryId: number) => {
    alert(`Optimizing query ${queryId}...`)
  }

  // Explain query
  const explainQuery = (queryId: number) => {
    alert(`Explaining query ${queryId}...`)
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
                    <Database className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">🗄️ Database Monitoring</h1>
                    <p className="text-gray-600 dark:text-gray-300">Monitor database performance and health</p>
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