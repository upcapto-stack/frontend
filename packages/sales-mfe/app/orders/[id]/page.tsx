'use client'

import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft,
  Package,
  User,
  Phone,
  Mail,
  MapPin,
  CreditCard,
  DollarSign,
  Calculator,
  Clock,
  CheckCircle,
  AlertCircle,
  Eye,
  Edit,
  Trash2,
  Plus,
  RefreshCw,
  FileText,
  Printer,
  Mail as MailIcon,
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
  Target,
  Award,
  Crown,
  Shield,
  Gift,
  Users,
  BarChart3,
  PieChart,
  LineChart,
  TrendingUp,
  TrendingDown,
  Star,
  Heart,
  Bell,
  MessageSquare,
  Send,
  Save,
  Truck,
  Building2,
  Calendar,
  Filter,
  Search,
  MoreHorizontal,
  ChevronDown,
  ChevronRight,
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

export default function OrderDetailView() {
  const router = useRouter()
  const params = useParams()
  const orderId = params?.id != null ? String(params.id) : ''
  const [order, setOrder] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Mock order data
  useEffect(() => {
    const mockOrder = {
      id: 'ORD-001',
      date: '2024-01-15',
      time: '10:30 AM',
      status: 'completed',
      payment: 'paid',
      customer: {
        name: 'Raj Kumar',
        phone: '+91 98765 43210',
        email: 'raj@email.com',
        address: '123 Main Street, Mumbai, Maharashtra 400001'
      },
      items: [
        {
          id: 1,
          name: 'Dell Inspiron Laptop',
          sku: 'LAP001',
          price: 45000,
          quantity: 1,
          subtotal: 45000,
          image: '💻'
        },
        {
          id: 2,
          name: 'Wireless Mouse',
          sku: 'MOU001',
          price: 1500,
          quantity: 2,
          subtotal: 3000,
          image: '🖱️'
        },
        {
          id: 3,
          name: 'Mechanical Keyboard',
          sku: 'KEY001',
          price: 3500,
          quantity: 1,
          subtotal: 3500,
          image: '⌨️'
        },
        {
          id: 4,
          name: '24" LED Monitor',
          sku: 'MON001',
          price: 12000,
          quantity: 1,
          subtotal: 12000,
          image: '🖥️'
        }
      ],
      subtotal: 63500,
      tax: 11430,
      discount: 0,
      total: 74930,
      store: 'Store A - Mumbai',
      salesRep: 'Priya Sharma',
      notes: 'Customer requested express delivery'
    }
    
    setTimeout(() => {
      setOrder(mockOrder)
      setIsLoading(false)
    }, 1000)
  }, [orderId])

  // Get status color
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
      case 'pending':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400'
      case 'cancelled':
        return 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'
      case 'processing':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400'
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
      case 'refunded':
        return 'bg-purple-100 text-purple-700 dark:bg-purple-900/20 dark:text-purple-400'
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
    }
  }

  // Print receipt
  const printReceipt = () => {
    window.print()
  }

  // Email receipt
  const emailReceipt = () => {
    alert('Receipt sent to customer email')
  }

  // Process return
  const processReturn = () => {
    router.push('/sales/returns')
  }

  // View analytics
  const viewAnalytics = () => {
    router.push('/sales/analytics')
  }

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-slate-600 dark:text-slate-400">Loading order details...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-purple-900 p-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Button
                  variant="outline"
                  onClick={() => router.push('/sales/orders')}
                  className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Orders</span>
                </Button>
                <div className="h-6 w-px bg-gray-300 dark:bg-gray-600"></div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                    <Package className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">📋 Order #{order?.id}</h1>
                    <p className="text-gray-600 dark:text-gray-300">Order details and information</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Badge className={getStatusColor(order?.status)}>
                  {order?.status.toUpperCase()}
                </Badge>
                <Badge className={getPaymentColor(order?.payment)}>
                  {order?.payment.toUpperCase()}
                </Badge>
              </div>
            </div>
          </div>

          {/* Order Details Content */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
            <p className="text-gray-600 dark:text-gray-400">Order details content coming soon...</p>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}