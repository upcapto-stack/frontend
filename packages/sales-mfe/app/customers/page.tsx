'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft,
  Users,
  User,
  Phone,
  Mail,
  MapPin,
  DollarSign,
  TrendingUp,
  TrendingDown,
  BarChart3,
  PieChart,
  LineChart,
  Download,
  Mail as MailIcon,
  Printer,
  Calendar,
  Filter,
  Search,
  FileText,
  Target,
  Award,
  Star,
  Clock,
  CheckCircle,
  AlertCircle,
  Eye,
  Edit,
  Trash2,
  Plus,
  MoreHorizontal,
  ChevronDown,
  ChevronRight,
  Home,
  Workflow,
  Activity,
  Zap,
  Crown,
  Shield,
  Gift,
  Bell,
  MessageSquare,
  Send,
  Save,
  Share,
  Copy,
  ExternalLink,
  ArrowRight,
  ArrowUp,
  ArrowDown,
  Minus,
  X,
  Check,
  Building2,
  Truck,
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
  Volume2 as Volume2Icon,
  Mic as MicIcon,
  Video as VideoIcon,
  Image as ImageIcon,
  Music as MusicIcon,
  Play as PlayIcon,
  Pause as PauseIcon,
  CircleStop as StopIcon,
  SkipBack as SkipBackIcon,
  SkipForward as SkipForwardIcon,
  Repeat as RepeatIcon,
  Shuffle as ShuffleIcon,
  VolumeX as VolumeXIcon,
  Volume1 as Volume1Icon,
  Volume2 as Volume2Icon2,
  Mic as MicIcon2,
  Video as VideoIcon2,
  Image as ImageIcon2,
  Music as MusicIcon2,
  Play as PlayIcon2,
  Pause as PauseIcon2,
  CircleStop as StopIcon2,
  SkipBack as SkipBackIcon2,
  SkipForward as SkipForwardIcon2,
  Repeat as RepeatIcon2,
  Shuffle as ShuffleIcon2,
  VolumeX as VolumeXIcon2,
  Volume1 as Volume1Icon2,
  Volume2 as Volume2Icon3,
  Mic as MicIcon3,
  Video as VideoIcon3,
  Image as ImageIcon3,
  Music as MusicIcon3,
  Play as PlayIcon3,
  Pause as PauseIcon3,
  CircleStop as StopIcon3,
  SkipBack as SkipBackIcon3,
  SkipForward as SkipForwardIcon3,
  Repeat as RepeatIcon3,
  Shuffle as ShuffleIcon3,
  VolumeX as VolumeXIcon3,
  Volume1 as Volume1Icon3
} from 'lucide-react'

export default function CustomerSalesHistory() {
  const router = useRouter()
  const [selectedCustomer, setSelectedCustomer] = useState<any>(null)
  const [customerOrders, setCustomerOrders] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(false)

  // Customer information
  const customerInfo = {
    name: 'Raj Kumar',
    phone: '+91 98765 43210',
    email: 'raj@email.com',
    address: '123 Main Street, Mumbai, Maharashtra 400001',
    totalOrders: 25,
    totalValue: 1250000,
    averageOrder: 50000
  }

  // Sales summary
  const salesSummary = [
    {
      title: 'This Month',
      value: '₹125,000',
      change: '+15.2%',
      trend: 'up',
      icon: Calendar,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      title: 'Last Month',
      value: '₹95,000',
      change: '+8.3%',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      title: 'This Year',
      value: '₹1,250,000',
      change: '+22.1%',
      trend: 'up',
      icon: Target,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      title: 'Last Year',
      value: '₹1,100,000',
      change: '+13.6%',
      trend: 'up',
      icon: Award,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  // Mock customer orders
  useEffect(() => {
    const mockOrders = [
      {
        id: 'ORD-001',
        date: '2024-01-15',
        items: 4,
        value: 74930,
        status: 'completed',
        payment: 'paid'
      },
      {
        id: 'ORD-002',
        date: '2024-01-10',
        items: 2,
        value: 25000,
        status: 'completed',
        payment: 'paid'
      },
      {
        id: 'ORD-003',
        date: '2024-01-05',
        items: 3,
        value: 45000,
        status: 'completed',
        payment: 'paid'
      },
      {
        id: 'ORD-004',
        date: '2023-12-28',
        items: 1,
        value: 15000,
        status: 'completed',
        payment: 'paid'
      },
      {
        id: 'ORD-005',
        date: '2023-12-20',
        items: 5,
        value: 95000,
        status: 'completed',
        payment: 'paid'
      }
    ]
    setCustomerOrders(mockOrders)
  }, [])

  // Get status color
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
      case 'pending':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400'
      case 'cancelled':
        return 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
    }
  }

  // Get payment color
  const getPaymentColor = (payment: string) => {
    switch (payment) {
      case 'paid':
        return 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
      case 'pending':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400'
      case 'failed':
        return 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
    }
  }

  // View order details
  const viewOrderDetails = (orderId: string) => {
    router.push(`/sales/orders/${orderId}`)
  }

  // Process return
  const processReturn = (orderId: string) => {
    router.push('/sales/returns')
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
                  onClick={() => router.push('/sales')}
                  className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Sales</span>
                </Button>
                <div className="h-6 w-px bg-gray-300 dark:bg-gray-600"></div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">👤 Customer Sales History</h1>
                    <p className="text-gray-600 dark:text-gray-300">Customer purchase patterns and analytics</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Button variant="outline">Filter</Button>
                <Button variant="outline">Export</Button>
              </div>
            </div>
          </div>

          {/* Customers Content */}
          <Card>
            <CardHeader>
              <CardTitle>Customer List</CardTitle>
              <CardDescription>View and manage customer information</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 dark:text-gray-400">Customer management content coming soon...</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}