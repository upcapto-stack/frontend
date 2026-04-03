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
  FileText,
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
  RefreshCw,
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
  Edit,
  Trash2,
  Users,
  Mail,
  MessageSquare,
  Bell,
  MapPin,
  Building,
  Target,
  DollarSign as DollarSignIcon,
  AlertCircle,
  Clock,
  CheckCircle,
  User,
  Link} from 'lucide-react'

export default function LogManagement() {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState('')
  const [logLevel, setLogLevel] = useState('')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [source, setSource] = useState('')
  const [isSearching, setIsSearching] = useState(false)

  // Log Statistics
  const logStats = [
    {
      name: 'Total Logs',
      value: '1,250,000',
      change: '+50K today',
      icon: FileText,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      name: 'Error Logs',
      value: '5,000',
      change: '+100 today',
      icon: AlertCircle,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20'
    },
    {
      name: 'Warning Logs',
      value: '15,000',
      change: '+200 today',
      icon: AlertCircle,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50 dark:bg-yellow-900/20'
    },
    {
      name: 'Info Logs',
      value: '1,230,000',
      change: '+49K today',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    }
  ]

  // Log Levels
  const logLevels = [
    { id: 'all', name: 'All Levels', color: 'text-gray-600', bgColor: 'bg-gray-50 dark:bg-gray-900/20' },
    { id: 'error', name: 'Error', color: 'text-red-600', bgColor: 'bg-red-50 dark:bg-red-900/20' },
    { id: 'warning', name: 'Warning', color: 'text-yellow-600', bgColor: 'bg-yellow-50 dark:bg-yellow-900/20' },
    { id: 'info', name: 'Info', color: 'text-blue-600', bgColor: 'bg-blue-50 dark:bg-blue-900/20' },
    { id: 'debug', name: 'Debug', color: 'text-purple-600', bgColor: 'bg-purple-50 dark:bg-purple-900/20' }
  ]

  // Sources
  const sources = [
    { id: 'all', name: 'All Sources' },
    { id: 'application', name: 'Application' },
    { id: 'database', name: 'Database' },
    { id: 'system', name: 'System' },
    { id: 'network', name: 'Network' },
    { id: 'security', name: 'Security' }
  ]

  // Log Entries
  const logEntries = [
    {
      id: 1,
      timestamp: '2024-01-15 10:30:15',
      level: 'ERROR',
      source: 'App',
      message: 'Database connection failed',
      details: 'Connection timeout after 30 seconds'
    },
    {
      id: 2,
      timestamp: '2024-01-15 10:30:10',
      level: 'WARN',
      source: 'App',
      message: 'High memory usage detected',
      details: 'Memory usage exceeded 85% threshold'
    },
    {
      id: 3,
      timestamp: '2024-01-15 10:30:05',
      level: 'INFO',
      source: 'App',
      message: 'User login successful',
      details: 'User john.doe logged in from 192.168.1.100'
    },
    {
      id: 4,
      timestamp: '2024-01-15 10:30:00',
      level: 'ERROR',
      source: 'DB',
      message: 'Query timeout exceeded',
      details: 'Query took 45 seconds to execute'
    },
    {
      id: 5,
      timestamp: '2024-01-15 10:29:55',
      level: 'INFO',
      source: 'App',
      message: 'API request processed',
      details: 'GET /api/users processed in 150ms'
    }
  ]

  // Get level color
  const getLevelColor = (level: string) => {
    switch (level) {
      case 'ERROR':
        return 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'
      case 'WARN':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400'
      case 'INFO':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400'
      case 'DEBUG':
        return 'bg-purple-100 text-purple-700 dark:bg-purple-900/20 dark:text-purple-400'
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
    }
  }

  // Search logs
  const searchLogs = async () => {
    setIsSearching(true)
    try {
      // Simulate search
      await new Promise(resolve => setTimeout(resolve, 2000))
      alert('Search completed!')
    } catch (error) {
      alert('Search failed. Please try again.')
    } finally {
      setIsSearching(false)
    }
  }

  // View log
  const viewLog = (logId: number) => {
    alert(`Viewing log ${logId}...`)
  }

  // Download log
  const downloadLog = (logId: number) => {
    alert(`Downloading log ${logId}...`)
  }

  // Share log
  const shareLog = (logId: number) => {
    alert(`Sharing log ${logId}...`)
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
                    <FileText className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">📋 Log Management</h1>
                    <p className="text-gray-600 dark:text-gray-300">Search and analyze system logs</p>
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