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
  Stop,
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
  Stop as StopIcon,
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
  Stop as StopIcon2,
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
  Stop as StopIcon3,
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
  const orderId = params.id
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
  Stop,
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
  Stop as StopIcon,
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
  Stop as StopIcon2,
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
  Stop as StopIcon3,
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
  const orderId = params.id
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
    
  const handleEditclassNameh4w4mr2EditOrder = () => {
    console.log('<Edit className="h-4 w-4 mr-2" />
                  Edit Order clicked');
    // TODO: Implement <Edit className="h-4 w-4 mr-2" />
                  Edit Order functionality
  };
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
                <Buttonvariant="outline" size="sm" onClick={handleEditclassNameh4w4mr2EditOrder}>
                  <Edit className="h-4 w-4 mr-2" />
                  Edit Order
                </Button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Order Information */}
            <div className="lg:col-span-2 space-y-6">
              {/* Order Header */}
              <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
                <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                  <CardTitle className="text-gray-900 dark:text-white flex items-center space-x-2">
                    <FileText className="h-5 w-5 text-blue-600" />
                    <span>Order Header</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">Order Number</p>
                      <p className="text-lg font-semibold text-gray-900 dark:text-white">{order?.id}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">Date</p>
                      <p className="text-lg font-semibold text-gray-900 dark:text-white">{order?.date}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">Time</p>
                      <p className="text-lg font-semibold text-gray-900 dark:text-white">{order?.time}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">Store</p>
                      <p className="text-lg font-semibold text-gray-900 dark:text-white">{order?.store}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">Sales Rep</p>
                      <p className="text-lg font-semibold text-gray-900 dark:text-white">{order?.salesRep}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">Notes</p>
                      <p className="text-lg font-semibold text-gray-900 dark:text-white">{order?.notes}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Customer Information */}
              <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
                <CardHeader className="bg-gradient-to-r from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20">
                  <CardTitle className="text-gray-900 dark:text-white flex items-center space-x-2">
                    <User className="h-5 w-5 text-green-600" />
                    <span>Customer Information</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                      {order?.customer.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white">{order?.customer.name}</h3>
                      <p className="text-gray-600 dark:text-gray-300">Customer Details</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center space-x-3">
                      <Phone className="h-5 w-5 text-gray-500" />
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Phone</p>
                        <p className="font-semibold text-gray-900 dark:text-white">{order?.customer.phone}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Mail className="h-5 w-5 text-gray-500" />
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Email</p>
                        <p className="font-semibold text-gray-900 dark:text-white">{order?.customer.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 md:col-span-2">
                      <MapPin className="h-5 w-5 text-gray-500" />
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Address</p>
                        <p className="font-semibold text-gray-900 dark:text-white">{order?.customer.address}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Order Items */}
              <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
                <CardHeader className="bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20">
                  <CardTitle className="text-gray-900 dark:text-white flex items-center space-x-2">
                    <Package className="h-5 w-5 text-orange-600" />
                    <span>Order Items</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {order?.items.map((item: any) => (
                      <div key={item.id} className="flex items-center justify-between p-4 bg-gray-50/50 dark:bg-gray-700/50 rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className="text-3xl">{item.image}</div>
                          <div>
                            <h4 className="font-semibold text-gray-900 dark:text-white">{item.name}</h4>
                            <p className="text-sm text-gray-500 dark:text-gray-400">{item.sku}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-6">
                          <div className="text-right">
                            <p className="text-sm text-gray-500 dark:text-gray-400">Unit Price</p>
                            <p className="font-semibold text-gray-900 dark:text-white">₹{item.price.toLocaleString()}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-gray-500 dark:text-gray-400">Quantity</p>
                            <p className="font-semibold text-gray-900 dark:text-white">{item.quantity}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-gray-500 dark:text-gray-400">Subtotal</p>
                            <p className="font-semibold text-gray-900 dark:text-white">₹{item.subtotal.toLocaleString()}</p>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Button
                              size="sm"
                              variant="ghost"
                              className="text-blue-600 hover:text-blue-700"
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              className="text-red-600 hover:text-red-700"
                            >
                              <RefreshCw className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Order Summary */}
              <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
                <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
                  <CardTitle className="text-gray-900 dark:text-white flex items-center space-x-2">
                    <Calculator className="h-5 w-5 text-purple-600" />
                    <span>Order Summary</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-300">Subtotal</span>
                      <span className="font-semibold text-gray-900 dark:text-white">₹{order?.subtotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-300">Tax (18%)</span>
                      <span className="font-semibold text-gray-900 dark:text-white">₹{order?.tax.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-300">Discount</span>
                      <span className="font-semibold text-gray-900 dark:text-white">₹{order?.discount.toLocaleString()}</span>
                    </div>
                    <div className="border-t border-gray-200 dark:border-gray-600 pt-3">
                      <div className="flex justify-between items-center">
                        <span className="text-lg font-bold text-gray-900 dark:text-white">Total</span>
                        <span className="text-2xl font-bold text-green-600 dark:text-green-400">₹{order?.total.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Order Actions */}
            <div className="space-y-6">
              {/* Order Actions */}
              <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
                <CardHeader className="bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20">
                  <CardTitle className="text-gray-900 dark:text-white flex items-center space-x-2">
                    <Zap className="h-5 w-5 text-cyan-600" />
                    <span>Order Actions</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-3">
                    <Button
                      onClick={printReceipt}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                    >
                      <Printer className="h-4 w-4 mr-2" />
                      Print Receipt
                    </Button>
                    <Button
                      onClick={emailReceipt}
                      variant="outline"
                      className="w-full border-green-300 text-green-700 hover:bg-green-50"
                    >
                      <Mail className="h-4 w-4 mr-2" />
                      Email Receipt
                    </Button>
                    <Button
                      onClick={processReturn}
                      variant="outline"
                      className="w-full border-orange-300 text-orange-700 hover:bg-orange-50"
                    >
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Process Return
                    </Button>
                    <Button
                      onClick={viewAnalytics}
                      variant="outline"
                      className="w-full border-purple-300 text-purple-700 hover:bg-purple-50"
                    >
                      <BarChart3 className="h-4 w-4 mr-2" />
                      View Analytics
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Stats */}
              <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
                <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20">
                  <CardTitle className="text-gray-900 dark:text-white flex items-center space-x-2">
                    <Target className="h-5 w-5 text-green-600" />
                    <span>Quick Stats</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600 dark:text-gray-300">Items Count</span>
                      <span className="font-semibold text-gray-900 dark:text-white">{order?.items.length}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600 dark:text-gray-300">Total Value</span>
                      <span className="font-semibold text-gray-900 dark:text-white">₹{order?.total.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600 dark:text-gray-300">Tax Amount</span>
                      <span className="font-semibold text-gray-900 dark:text-white">₹{order?.tax.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600 dark:text-gray-300">Discount</span>
                      <span className="font-semibold text-gray-900 dark:text-white">₹{order?.discount.toLocaleString()}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}

              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Order Information */}
            <div className="lg:col-span-2 space-y-6">
              {/* Order Header */}
              <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
                <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                  <CardTitle className="text-gray-900 dark:text-white flex items-center space-x-2">
                    <FileText className="h-5 w-5 text-blue-600" />
                    <span>Order Header</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">Order Number</p>
                      <p className="text-lg font-semibold text-gray-900 dark:text-white">{order?.id}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">Date</p>
                      <p className="text-lg font-semibold text-gray-900 dark:text-white">{order?.date}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">Time</p>
                      <p className="text-lg font-semibold text-gray-900 dark:text-white">{order?.time}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">Store</p>
                      <p className="text-lg font-semibold text-gray-900 dark:text-white">{order?.store}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">Sales Rep</p>
                      <p className="text-lg font-semibold text-gray-900 dark:text-white">{order?.salesRep}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">Notes</p>
                      <p className="text-lg font-semibold text-gray-900 dark:text-white">{order?.notes}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Customer Information */}
              <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
                <CardHeader className="bg-gradient-to-r from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20">
                  <CardTitle className="text-gray-900 dark:text-white flex items-center space-x-2">
                    <User className="h-5 w-5 text-green-600" />
                    <span>Customer Information</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                      {order?.customer.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white">{order?.customer.name}</h3>
                      <p className="text-gray-600 dark:text-gray-300">Customer Details</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center space-x-3">
                      <Phone className="h-5 w-5 text-gray-500" />
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Phone</p>
                        <p className="font-semibold text-gray-900 dark:text-white">{order?.customer.phone}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Mail className="h-5 w-5 text-gray-500" />
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Email</p>
                        <p className="font-semibold text-gray-900 dark:text-white">{order?.customer.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 md:col-span-2">
                      <MapPin className="h-5 w-5 text-gray-500" />
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Address</p>
                        <p className="font-semibold text-gray-900 dark:text-white">{order?.customer.address}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Order Items */}
              <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
                <CardHeader className="bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20">
                  <CardTitle className="text-gray-900 dark:text-white flex items-center space-x-2">
                    <Package className="h-5 w-5 text-orange-600" />
                    <span>Order Items</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {order?.items.map((item: any) => (
                      <div key={item.id} className="flex items-center justify-between p-4 bg-gray-50/50 dark:bg-gray-700/50 rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className="text-3xl">{item.image}</div>
                          <div>
                            <h4 className="font-semibold text-gray-900 dark:text-white">{item.name}</h4>
                            <p className="text-sm text-gray-500 dark:text-gray-400">{item.sku}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-6">
                          <div className="text-right">
                            <p className="text-sm text-gray-500 dark:text-gray-400">Unit Price</p>
                            <p className="font-semibold text-gray-900 dark:text-white">₹{item.price.toLocaleString()}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-gray-500 dark:text-gray-400">Quantity</p>
                            <p className="font-semibold text-gray-900 dark:text-white">{item.quantity}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-gray-500 dark:text-gray-400">Subtotal</p>
                            <p className="font-semibold text-gray-900 dark:text-white">₹{item.subtotal.toLocaleString()}</p>
                          </div>
                          <div className="flex items-center space-x-2">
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
  Stop,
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
  Stop as StopIcon,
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
  Stop as StopIcon2,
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
  Stop as StopIcon3,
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
  const orderId = params.id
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
    
  const handleEyeclassNameh4w4 = () => {
    console.log('<Eye className="h-4 w-4" /> clicked');
    // TODO: Implement <Eye className="h-4 w-4" /> functionality
  };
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
                <Button variant="outline" size="sm">
                  <Edit className="h-4 w-4 mr-2" />
                  Edit Order
                </Button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Order Information */}
            <div className="lg:col-span-2 space-y-6">
              {/* Order Header */}
              <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
                <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                  <CardTitle className="text-gray-900 dark:text-white flex items-center space-x-2">
                    <FileText className="h-5 w-5 text-blue-600" />
                    <span>Order Header</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">Order Number</p>
                      <p className="text-lg font-semibold text-gray-900 dark:text-white">{order?.id}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">Date</p>
                      <p className="text-lg font-semibold text-gray-900 dark:text-white">{order?.date}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">Time</p>
                      <p className="text-lg font-semibold text-gray-900 dark:text-white">{order?.time}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">Store</p>
                      <p className="text-lg font-semibold text-gray-900 dark:text-white">{order?.store}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">Sales Rep</p>
                      <p className="text-lg font-semibold text-gray-900 dark:text-white">{order?.salesRep}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">Notes</p>
                      <p className="text-lg font-semibold text-gray-900 dark:text-white">{order?.notes}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Customer Information */}
              <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
                <CardHeader className="bg-gradient-to-r from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20">
                  <CardTitle className="text-gray-900 dark:text-white flex items-center space-x-2">
                    <User className="h-5 w-5 text-green-600" />
                    <span>Customer Information</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                      {order?.customer.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white">{order?.customer.name}</h3>
                      <p className="text-gray-600 dark:text-gray-300">Customer Details</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center space-x-3">
                      <Phone className="h-5 w-5 text-gray-500" />
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Phone</p>
                        <p className="font-semibold text-gray-900 dark:text-white">{order?.customer.phone}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Mail className="h-5 w-5 text-gray-500" />
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Email</p>
                        <p className="font-semibold text-gray-900 dark:text-white">{order?.customer.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 md:col-span-2">
                      <MapPin className="h-5 w-5 text-gray-500" />
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Address</p>
                        <p className="font-semibold text-gray-900 dark:text-white">{order?.customer.address}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Order Items */}
              <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
                <CardHeader className="bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20">
                  <CardTitle className="text-gray-900 dark:text-white flex items-center space-x-2">
                    <Package className="h-5 w-5 text-orange-600" />
                    <span>Order Items</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {order?.items.map((item: any) => (
                      <div key={item.id} className="flex items-center justify-between p-4 bg-gray-50/50 dark:bg-gray-700/50 rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className="text-3xl">{item.image}</div>
                          <div>
                            <h4 className="font-semibold text-gray-900 dark:text-white">{item.name}</h4>
                            <p className="text-sm text-gray-500 dark:text-gray-400">{item.sku}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-6">
                          <div className="text-right">
                            <p className="text-sm text-gray-500 dark:text-gray-400">Unit Price</p>
                            <p className="font-semibold text-gray-900 dark:text-white">₹{item.price.toLocaleString()}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-gray-500 dark:text-gray-400">Quantity</p>
                            <p className="font-semibold text-gray-900 dark:text-white">{item.quantity}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-gray-500 dark:text-gray-400">Subtotal</p>
                            <p className="font-semibold text-gray-900 dark:text-white">₹{item.subtotal.toLocaleString()}</p>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Buttonsize="sm"
                              variant="ghost"
                              className="text-blue-600 hover:text-blue-700" onClick={handleEyeclassNameh4w4}>
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              className="text-red-600 hover:text-red-700"
                            >
                              <RefreshCw className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Order Summary */}
              <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
                <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
                  <CardTitle className="text-gray-900 dark:text-white flex items-center space-x-2">
                    <Calculator className="h-5 w-5 text-purple-600" />
                    <span>Order Summary</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-300">Subtotal</span>
                      <span className="font-semibold text-gray-900 dark:text-white">₹{order?.subtotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-300">Tax (18%)</span>
                      <span className="font-semibold text-gray-900 dark:text-white">₹{order?.tax.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-300">Discount</span>
                      <span className="font-semibold text-gray-900 dark:text-white">₹{order?.discount.toLocaleString()}</span>
                    </div>
                    <div className="border-t border-gray-200 dark:border-gray-600 pt-3">
                      <div className="flex justify-between items-center">
                        <span className="text-lg font-bold text-gray-900 dark:text-white">Total</span>
                        <span className="text-2xl font-bold text-green-600 dark:text-green-400">₹{order?.total.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Order Actions */}
            <div className="space-y-6">
              {/* Order Actions */}
              <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
                <CardHeader className="bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20">
                  <CardTitle className="text-gray-900 dark:text-white flex items-center space-x-2">
                    <Zap className="h-5 w-5 text-cyan-600" />
                    <span>Order Actions</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-3">
                    <Button
                      onClick={printReceipt}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                    >
                      <Printer className="h-4 w-4 mr-2" />
                      Print Receipt
                    </Button>
                    <Button
                      onClick={emailReceipt}
                      variant="outline"
                      className="w-full border-green-300 text-green-700 hover:bg-green-50"
                    >
                      <Mail className="h-4 w-4 mr-2" />
                      Email Receipt
                    </Button>
                    <Button
                      onClick={processReturn}
                      variant="outline"
                      className="w-full border-orange-300 text-orange-700 hover:bg-orange-50"
                    >
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Process Return
                    </Button>
                    <Button
                      onClick={viewAnalytics}
                      variant="outline"
                      className="w-full border-purple-300 text-purple-700 hover:bg-purple-50"
                    >
                      <BarChart3 className="h-4 w-4 mr-2" />
                      View Analytics
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Stats */}
              <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
                <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20">
                  <CardTitle className="text-gray-900 dark:text-white flex items-center space-x-2">
                    <Target className="h-5 w-5 text-green-600" />
                    <span>Quick Stats</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600 dark:text-gray-300">Items Count</span>
                      <span className="font-semibold text-gray-900 dark:text-white">{order?.items.length}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600 dark:text-gray-300">Total Value</span>
                      <span className="font-semibold text-gray-900 dark:text-white">₹{order?.total.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600 dark:text-gray-300">Tax Amount</span>
                      <span className="font-semibold text-gray-900 dark:text-white">₹{order?.tax.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600 dark:text-gray-300">Discount</span>
                      <span className="font-semibold text-gray-900 dark:text-white">₹{order?.discount.toLocaleString()}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}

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
  Stop,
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
  Stop as StopIcon,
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
  Stop as StopIcon2,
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
  Stop as StopIcon3,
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
  const orderId = params.id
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
    
  const handleRefreshCwclassNameh4w4 = () => {
    console.log('<RefreshCw className="h-4 w-4" /> clicked');
    // TODO: Implement <RefreshCw className="h-4 w-4" /> functionality
  };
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
                <Button variant="outline" size="sm">
                  <Edit className="h-4 w-4 mr-2" />
                  Edit Order
                </Button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Order Information */}
            <div className="lg:col-span-2 space-y-6">
              {/* Order Header */}
              <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
                <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                  <CardTitle className="text-gray-900 dark:text-white flex items-center space-x-2">
                    <FileText className="h-5 w-5 text-blue-600" />
                    <span>Order Header</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">Order Number</p>
                      <p className="text-lg font-semibold text-gray-900 dark:text-white">{order?.id}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">Date</p>
                      <p className="text-lg font-semibold text-gray-900 dark:text-white">{order?.date}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">Time</p>
                      <p className="text-lg font-semibold text-gray-900 dark:text-white">{order?.time}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">Store</p>
                      <p className="text-lg font-semibold text-gray-900 dark:text-white">{order?.store}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">Sales Rep</p>
                      <p className="text-lg font-semibold text-gray-900 dark:text-white">{order?.salesRep}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">Notes</p>
                      <p className="text-lg font-semibold text-gray-900 dark:text-white">{order?.notes}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Customer Information */}
              <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
                <CardHeader className="bg-gradient-to-r from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20">
                  <CardTitle className="text-gray-900 dark:text-white flex items-center space-x-2">
                    <User className="h-5 w-5 text-green-600" />
                    <span>Customer Information</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                      {order?.customer.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white">{order?.customer.name}</h3>
                      <p className="text-gray-600 dark:text-gray-300">Customer Details</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center space-x-3">
                      <Phone className="h-5 w-5 text-gray-500" />
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Phone</p>
                        <p className="font-semibold text-gray-900 dark:text-white">{order?.customer.phone}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Mail className="h-5 w-5 text-gray-500" />
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Email</p>
                        <p className="font-semibold text-gray-900 dark:text-white">{order?.customer.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 md:col-span-2">
                      <MapPin className="h-5 w-5 text-gray-500" />
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Address</p>
                        <p className="font-semibold text-gray-900 dark:text-white">{order?.customer.address}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Order Items */}
              <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
                <CardHeader className="bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20">
                  <CardTitle className="text-gray-900 dark:text-white flex items-center space-x-2">
                    <Package className="h-5 w-5 text-orange-600" />
                    <span>Order Items</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {order?.items.map((item: any) => (
                      <div key={item.id} className="flex items-center justify-between p-4 bg-gray-50/50 dark:bg-gray-700/50 rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className="text-3xl">{item.image}</div>
                          <div>
                            <h4 className="font-semibold text-gray-900 dark:text-white">{item.name}</h4>
                            <p className="text-sm text-gray-500 dark:text-gray-400">{item.sku}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-6">
                          <div className="text-right">
                            <p className="text-sm text-gray-500 dark:text-gray-400">Unit Price</p>
                            <p className="font-semibold text-gray-900 dark:text-white">₹{item.price.toLocaleString()}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-gray-500 dark:text-gray-400">Quantity</p>
                            <p className="font-semibold text-gray-900 dark:text-white">{item.quantity}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-gray-500 dark:text-gray-400">Subtotal</p>
                            <p className="font-semibold text-gray-900 dark:text-white">₹{item.subtotal.toLocaleString()}</p>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Button
                              size="sm"
                              variant="ghost"
                              className="text-blue-600 hover:text-blue-700"
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Buttonsize="sm"
                              variant="ghost"
                              className="text-red-600 hover:text-red-700" onClick={handleRefreshCwclassNameh4w4}>
                              <RefreshCw className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Order Summary */}
              <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
                <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
                  <CardTitle className="text-gray-900 dark:text-white flex items-center space-x-2">
                    <Calculator className="h-5 w-5 text-purple-600" />
                    <span>Order Summary</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-300">Subtotal</span>
                      <span className="font-semibold text-gray-900 dark:text-white">₹{order?.subtotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-300">Tax (18%)</span>
                      <span className="font-semibold text-gray-900 dark:text-white">₹{order?.tax.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-300">Discount</span>
                      <span className="font-semibold text-gray-900 dark:text-white">₹{order?.discount.toLocaleString()}</span>
                    </div>
                    <div className="border-t border-gray-200 dark:border-gray-600 pt-3">
                      <div className="flex justify-between items-center">
                        <span className="text-lg font-bold text-gray-900 dark:text-white">Total</span>
                        <span className="text-2xl font-bold text-green-600 dark:text-green-400">₹{order?.total.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Order Actions */}
            <div className="space-y-6">
              {/* Order Actions */}
              <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
                <CardHeader className="bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20">
                  <CardTitle className="text-gray-900 dark:text-white flex items-center space-x-2">
                    <Zap className="h-5 w-5 text-cyan-600" />
                    <span>Order Actions</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-3">
                    <Button
                      onClick={printReceipt}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                    >
                      <Printer className="h-4 w-4 mr-2" />
                      Print Receipt
                    </Button>
                    <Button
                      onClick={emailReceipt}
                      variant="outline"
                      className="w-full border-green-300 text-green-700 hover:bg-green-50"
                    >
                      <Mail className="h-4 w-4 mr-2" />
                      Email Receipt
                    </Button>
                    <Button
                      onClick={processReturn}
                      variant="outline"
                      className="w-full border-orange-300 text-orange-700 hover:bg-orange-50"
                    >
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Process Return
                    </Button>
                    <Button
                      onClick={viewAnalytics}
                      variant="outline"
                      className="w-full border-purple-300 text-purple-700 hover:bg-purple-50"
                    >
                      <BarChart3 className="h-4 w-4 mr-2" />
                      View Analytics
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Stats */}
              <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
                <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20">
                  <CardTitle className="text-gray-900 dark:text-white flex items-center space-x-2">
                    <Target className="h-5 w-5 text-green-600" />
                    <span>Quick Stats</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600 dark:text-gray-300">Items Count</span>
                      <span className="font-semibold text-gray-900 dark:text-white">{order?.items.length}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600 dark:text-gray-300">Total Value</span>
                      <span className="font-semibold text-gray-900 dark:text-white">₹{order?.total.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600 dark:text-gray-300">Tax Amount</span>
                      <span className="font-semibold text-gray-900 dark:text-white">₹{order?.tax.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600 dark:text-gray-300">Discount</span>
                      <span className="font-semibold text-gray-900 dark:text-white">₹{order?.discount.toLocaleString()}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}

                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Order Summary */}
              <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
                <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
                  <CardTitle className="text-gray-900 dark:text-white flex items-center space-x-2">
                    <Calculator className="h-5 w-5 text-purple-600" />
                    <span>Order Summary</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-300">Subtotal</span>
                      <span className="font-semibold text-gray-900 dark:text-white">₹{order?.subtotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-300">Tax (18%)</span>
                      <span className="font-semibold text-gray-900 dark:text-white">₹{order?.tax.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-300">Discount</span>
                      <span className="font-semibold text-gray-900 dark:text-white">₹{order?.discount.toLocaleString()}</span>
                    </div>
                    <div className="border-t border-gray-200 dark:border-gray-600 pt-3">
                      <div className="flex justify-between items-center">
                        <span className="text-lg font-bold text-gray-900 dark:text-white">Total</span>
                        <span className="text-2xl font-bold text-green-600 dark:text-green-400">₹{order?.total.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Order Actions */}
            <div className="space-y-6">
              {/* Order Actions */}
              <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
                <CardHeader className="bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20">
                  <CardTitle className="text-gray-900 dark:text-white flex items-center space-x-2">
                    <Zap className="h-5 w-5 text-cyan-600" />
                    <span>Order Actions</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-3">
                    <Button
                      onClick={printReceipt}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                    >
                      <Printer className="h-4 w-4 mr-2" />
                      Print Receipt
                    </Button>
                    <Button
                      onClick={emailReceipt}
                      variant="outline"
                      className="w-full border-green-300 text-green-700 hover:bg-green-50"
                    >
                      <Mail className="h-4 w-4 mr-2" />
                      Email Receipt
                    </Button>
                    <Button
                      onClick={processReturn}
                      variant="outline"
                      className="w-full border-orange-300 text-orange-700 hover:bg-orange-50"
                    >
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Process Return
                    </Button>
                    <Button
                      onClick={viewAnalytics}
                      variant="outline"
                      className="w-full border-purple-300 text-purple-700 hover:bg-purple-50"
                    >
                      <BarChart3 className="h-4 w-4 mr-2" />
                      View Analytics
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Stats */}
              <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
                <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20">
                  <CardTitle className="text-gray-900 dark:text-white flex items-center space-x-2">
                    <Target className="h-5 w-5 text-green-600" />
                    <span>Quick Stats</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600 dark:text-gray-300">Items Count</span>
                      <span className="font-semibold text-gray-900 dark:text-white">{order?.items.length}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600 dark:text-gray-300">Total Value</span>
                      <span className="font-semibold text-gray-900 dark:text-white">₹{order?.total.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600 dark:text-gray-300">Tax Amount</span>
                      <span className="font-semibold text-gray-900 dark:text-white">₹{order?.tax.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600 dark:text-gray-300">Discount</span>
                      <span className="font-semibold text-gray-900 dark:text-white">₹{order?.discount.toLocaleString()}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}
