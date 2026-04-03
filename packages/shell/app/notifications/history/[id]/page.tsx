'use client'

import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft,
  Eye,
  Mail,
  MessageSquare,
  Bell,
  Megaphone,
  RefreshCw,
  Trash2,
  Download,
  Share,
  Copy,
  ExternalLink,
  CheckCircle,
  AlertCircle,
  Clock,
  User,
  Building2,
  Phone,
  MapPin,
  Calendar,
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
  X,
  Check,
  Link,
  Building} from 'lucide-react'

export default function NotificationDetail() {
  const router = useRouter()
  const params = useParams()
  const notificationId = params?.id
  const [notification, setNotification] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Mock notification data
  useEffect(() => {
    const mockNotification = {
      id: 'N001',
      type: 'email',
      status: 'delivered',
      priority: 'high',
      sentDate: '2024-01-15',
      sentTime: '10:30 AM',
      deliveredTime: '2024-01-15 10:30 AM',
      openTime: '2024-01-15 10:35 AM',
      clickTime: '2024-01-15 10:40 AM',
      template: 'Welcome Email',
      channel: 'email',
      subject: 'Welcome to the Company - John Doe',
      message: `Dear John,

Welcome to our company! We're excited to have you on board.

Your employee ID is: EMP001
Your start date is: 2024-01-15
Your manager is: Jane Smith

Please complete your onboarding process by visiting the HR portal.

Best regards,
HR Team`,
      recipient: {
        name: 'John Doe',
        email: 'john@email.com',
        phone: '+91 98765 43210',
        department: 'IT',
        role: 'Developer',
        location: 'Mumbai'
      },
      bounceReason: null,
      deliveryAttempts: 1,
      lastAttempt: '2024-01-15 10:30 AM'
    }
    
    setTimeout(() => {
      setNotification(mockNotification)
      setIsLoading(false)
    }, 1000)
  }, [notificationId])

  // Get status color
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered':
        return 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
      case 'failed':
        return 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'
      case 'pending':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400'
      case 'sent':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400'
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
    }
  }

  // Get type icon
  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'email':
        return Mail
      case 'sms':
        return MessageSquare
      case 'push':
        return Bell
      case 'broadcast':
        return Megaphone
      default:
        return Eye
    }
  }

  // Get priority color
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return 'text-red-600'
      case 'high':
        return 'text-orange-600'
      case 'normal':
        return 'text-blue-600'
      case 'low':
        return 'text-gray-600'
      default:
        return 'text-gray-600'
    }
  }

  // Resend notification
  const resendNotification = () => {
    alert('Resending notification...')
  }

  // View analytics
  const viewAnalytics = () => {
    router.push('/notifications/analytics')
  }

  // Copy notification
  const copyNotification = () => {
    navigator.clipboard.writeText(notification?.message || '')
    alert('Notification content copied to clipboard!')
  }

  // Delete notification
  const deleteNotification = () => {
    if (confirm('Are you sure you want to delete this notification?')) {
      alert('Notification deleted successfully!')
      router.push('/notifications/history')
    }
  }

  // Export notification
  const exportNotification = () => {
    alert('Exporting notification...')
  }

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-slate-600 dark:text-slate-400">Loading notification details...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  const TypeIcon = getTypeIcon(notification?.type)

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
                  onClick={() => router.push('/notifications/history')}
                  className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to History</span>
                </Button>
                <div className="h-6 w-px bg-gray-300 dark:bg-gray-600"></div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                    <Eye className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">👁️ Notification Details</h1>
                    <p className="text-gray-600 dark:text-gray-300">View notification information and status</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Button
                  variant="outline"
                  onClick={deleteNotification}
                  className="flex items-center space-x-2 border-red-300 text-red-700 hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4" />
                  <span>Delete</span>
                </Button>
                <Button
                  onClick={resendNotification}
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                >
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Resend
                </Button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Notification Information */}
            <div className="lg:col-span-2 space-y-6">
              {/* Notification Header */}
              <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
                <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                  <CardTitle className="text-gray-900 dark:text-white flex items-center space-x-2">
                    <TypeIcon className="h-5 w-5 text-blue-600" />
                    <span>Notification Header</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h2 className="text-xl font-bold text-gray-900 dark:text-white">Notification ID: {notification?.id}</h2>
                        <div className="flex items-center space-x-4 mt-2">
                          <Badge className={getStatusColor(notification?.status)}>
                            {notification?.status.toUpperCase()}
                          </Badge>
                          <Badge className="bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400">
                            {notification?.type.toUpperCase()}
                          </Badge>
                          <Badge className={`${getPriorityColor(notification?.priority)} bg-gray-100 dark:bg-gray-700`}>
                            {notification?.priority.toUpperCase()}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Sent</p>
                        <p className="font-semibold text-gray-900 dark:text-white">{notification?.sentDate} at {notification?.sentTime}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Template</p>
                        <p className="font-semibold text-gray-900 dark:text-white">{notification?.template}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Channel</p>
                        <p className="font-semibold text-gray-900 dark:text-white">{notification?.channel.toUpperCase()}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Delivery Attempts</p>
                        <p className="font-semibold text-gray-900 dark:text-white">{notification?.deliveryAttempts}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Recipient Information */}
              <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
                <CardHeader className="bg-gradient-to-r from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20">
                  <CardTitle className="text-gray-900 dark:text-white flex items-center space-x-2">
                    <User className="h-5 w-5 text-green-600" />
                    <span>Recipient Information</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                        {notification?.recipient.name.split(' ').map((n: string) => n[0]).join('')}
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{notification?.recipient.name}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-300">{notification?.recipient.email}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-center space-x-3">
                        <Phone className="h-5 w-5 text-gray-500" />
                        <div>
                          <p className="text-sm text-gray-600 dark:text-gray-300">Phone</p>
                          <p className="font-semibold text-gray-900 dark:text-white">{notification?.recipient.phone}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Building2 className="h-5 w-5 text-gray-500" />
                        <div>
                          <p className="text-sm text-gray-600 dark:text-gray-300">Department</p>
                          <p className="font-semibold text-gray-900 dark:text-white">{notification?.recipient.department}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Shield className="h-5 w-5 text-gray-500" />
                        <div>
                          <p className="text-sm text-gray-600 dark:text-gray-300">Role</p>
                          <p className="font-semibold text-gray-900 dark:text-white">{notification?.recipient.role}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <MapPin className="h-5 w-5 text-gray-500" />
                        <div>
                          <p className="text-sm text-gray-600 dark:text-gray-300">Location</p>
                          <p className="font-semibold text-gray-900 dark:text-white">{notification?.recipient.location}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Notification Content */}
              <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
                <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
                  <CardTitle className="text-gray-900 dark:text-white flex items-center space-x-2">
                    <Mail className="h-5 w-5 text-purple-600" />
                    <span>Notification Content</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{notification?.subject}</h3>
                      <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
                        <pre className="whitespace-pre-wrap text-gray-700 dark:text-gray-300 font-mono text-sm">
                          {notification?.message}
                        </pre>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Delivery Status & Actions */}
            <div className="space-y-6">
              {/* Delivery Status */}
              <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
                <CardHeader className="bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20">
                  <CardTitle className="text-gray-900 dark:text-white flex items-center space-x-2">
                    <CheckCircle className="h-5 w-5 text-orange-600" />
                    <span>Delivery Status</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-300">Status</span>
                      <Badge className={getStatusColor(notification?.status)}>
                        {notification?.status.toUpperCase()}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-300">Delivery Time</span>
                      <span className="font-semibold text-gray-900 dark:text-white">{notification?.deliveredTime}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-300">Open Time</span>
                      <span className="font-semibold text-gray-900 dark:text-white">{notification?.openTime}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-300">Click Time</span>
                      <span className="font-semibold text-gray-900 dark:text-white">{notification?.clickTime}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-300">Bounce Reason</span>
                      <span className="font-semibold text-gray-900 dark:text-white">{notification?.bounceReason || 'None'}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-300">Last Attempt</span>
                      <span className="font-semibold text-gray-900 dark:text-white">{notification?.lastAttempt}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Notification Actions */}
              <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
                <CardHeader className="bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20">
                  <CardTitle className="text-gray-900 dark:text-white flex items-center space-x-2">
                    <Zap className="h-5 w-5 text-cyan-600" />
                    <span>Notification Actions</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-3">
                    <Button
                      onClick={resendNotification}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                    >
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Resend
                    </Button>
                    <Button
                      onClick={viewAnalytics}
                      variant="outline"
                      className="w-full border-green-300 text-green-700 hover:bg-green-50"
                    >
                      <Target className="h-4 w-4 mr-2" />
                      Analytics
                    </Button>
                    <Button
                      onClick={copyNotification}
                      variant="outline"
                      className="w-full border-purple-300 text-purple-700 hover:bg-purple-50"
                    >
                      <Copy className="h-4 w-4 mr-2" />
                      Copy
                    </Button>
                    <Button
                      onClick={deleteNotification}
                      variant="outline"
                      className="w-full border-red-300 text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete
                    </Button>
                    <Button
                      onClick={exportNotification}
                      variant="outline"
                      className="w-full border-orange-300 text-orange-700 hover:bg-orange-50"
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Export
                    </Button>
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
