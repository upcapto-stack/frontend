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
  Clock,
  Mail,
  MessageSquare,
  Bell,
  Megaphone,
  Search,
  Filter,
  Eye,
  RefreshCw,
  Trash2,
  Download,
  Archive,
  CheckCircle,
  AlertCircle,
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
  Stop,
  SkipBack,
  SkipForward,
  Repeat,
  Shuffle,
  VolumeX,
  Volume1,
  User,
  Users} from 'lucide-react'

export default function NotificationHistory() {
  const router = useRouter()
  const [notifications, setNotifications] = useState<any[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedType, setSelectedType] = useState('all')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [selectedDateRange, setSelectedDateRange] = useState('30d')
  const [selectedRecipient, setSelectedRecipient] = useState('all')
  const [selectedPriority, setSelectedPriority] = useState('all')
  const [selectedChannel, setSelectedChannel] = useState('all')
  const [selectedNotifications, setSelectedNotifications] = useState<number[]>([])

  // Mock notifications data
  useEffect(() => {
    const mockNotifications = [
      {
        id: 'N001',
        type: 'email',
        recipient: 'John Doe',
        subject: 'Welcome to the Company',
        status: 'delivered',
        sentDate: '2024-01-15',
        sentTime: '10:30 AM',
        priority: 'normal',
        channel: 'email'
      },
      {
        id: 'N002',
        type: 'sms',
        recipient: 'Jane Smith',
        subject: 'Meeting Reminder',
        status: 'delivered',
        sentDate: '2024-01-15',
        sentTime: '09:15 AM',
        priority: 'high',
        channel: 'sms'
      },
      {
        id: 'N003',
        type: 'push',
        recipient: 'All Users',
        subject: 'System Maintenance Alert',
        status: 'delivered',
        sentDate: '2024-01-15',
        sentTime: '08:45 AM',
        priority: 'urgent',
        channel: 'push'
      },
      {
        id: 'N004',
        type: 'email',
        recipient: 'HR Team',
        subject: 'Payroll Notification',
        status: 'failed',
        sentDate: '2024-01-14',
        sentTime: '16:20 PM',
        priority: 'normal',
        channel: 'email'
      },
      {
        id: 'N005',
        type: 'sms',
        recipient: 'Mike Johnson',
        subject: 'Attendance Alert',
        status: 'delivered',
        sentDate: '2024-01-14',
        sentTime: '14:30 PM',
        priority: 'high',
        channel: 'sms'
      }
    ]
    setNotifications(mockNotifications)
  }, [])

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
        return Clock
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

  // Filter notifications
  const filteredNotifications = notifications.filter(notification => {
    const matchesSearch = notification.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         notification.recipient.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         notification.id.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesType = selectedType === 'all' || notification.type === selectedType
    const matchesStatus = selectedStatus === 'all' || notification.status === selectedStatus
    const matchesRecipient = selectedRecipient === 'all' || notification.recipient === selectedRecipient
    const matchesPriority = selectedPriority === 'all' || notification.priority === selectedPriority
    const matchesChannel = selectedChannel === 'all' || notification.channel === selectedChannel
    return matchesSearch && matchesType && matchesStatus && matchesRecipient && matchesPriority && matchesChannel
  })

  // View notification details
  const viewNotification = (id: string) => {
    router.push(`/notifications/history/${id}`)
  }

  // Resend notification
  const resendNotification = (id: string) => {
    alert(`Resending notification ${id}...`)
  }

  // Delete notification
  const deleteNotification = (id: string) => {
    if (confirm('Are you sure you want to delete this notification?')) {
      alert(`Notification ${id} deleted successfully!`)
    }
  }

  // Bulk actions
  const handleBulkAction = (action: string) => {
    if (selectedNotifications.length === 0) {
      alert('Please select notifications first')
      return
    }
    alert(`Performing ${action} on ${selectedNotifications.length} notifications...`)
  }

  // Select all notifications
  const selectAll = () => {
    if (selectedNotifications.length === filteredNotifications.length) {
      setSelectedNotifications([])
    } else {
      setSelectedNotifications(filteredNotifications.map(n => parseInt(n.id.replace('N', ''))))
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
                  onClick={() => router.push('/notifications')}
                  className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Notifications</span>
                </Button>
                <div className="h-6 w-px bg-gray-300 dark:bg-gray-600"></div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">📊 Notification History</h1>
                    <p className="text-gray-600 dark:text-gray-300">View and manage notification history</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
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
  Clock,
  Mail,
  MessageSquare,
  Bell,
  Megaphone,
  Search,
  Filter,
  Eye,
  RefreshCw,
  Trash2,
  Download,
  Archive,
  CheckCircle,
  AlertCircle,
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
  Stop,
  SkipBack,
  SkipForward,
  Repeat,
  Shuffle,
  VolumeX,
  Volume1,
  User,
  Users} from 'lucide-react'

export default function NotificationHistory() {
  const router = useRouter()
  const [notifications, setNotifications] = useState<any[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedType, setSelectedType] = useState('all')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [selectedDateRange, setSelectedDateRange] = useState('30d')
  const [selectedRecipient, setSelectedRecipient] = useState('all')
  const [selectedPriority, setSelectedPriority] = useState('all')
  const [selectedChannel, setSelectedChannel] = useState('all')
  const [selectedNotifications, setSelectedNotifications] = useState<number[]>([])

  // Mock notifications data
  useEffect(() => {
    const mockNotifications = [
      {
        id: 'N001',
        type: 'email',
        recipient: 'John Doe',
        subject: 'Welcome to the Company',
        status: 'delivered',
        sentDate: '2024-01-15',
        sentTime: '10:30 AM',
        priority: 'normal',
        channel: 'email'
      },
      {
        id: 'N002',
        type: 'sms',
        recipient: 'Jane Smith',
        subject: 'Meeting Reminder',
        status: 'delivered',
        sentDate: '2024-01-15',
        sentTime: '09:15 AM',
        priority: 'high',
        channel: 'sms'
      },
      {
        id: 'N003',
        type: 'push',
        recipient: 'All Users',
        subject: 'System Maintenance Alert',
        status: 'delivered',
        sentDate: '2024-01-15',
        sentTime: '08:45 AM',
        priority: 'urgent',
        channel: 'push'
      },
      {
        id: 'N004',
        type: 'email',
        recipient: 'HR Team',
        subject: 'Payroll Notification',
        status: 'failed',
        sentDate: '2024-01-14',
        sentTime: '16:20 PM',
        priority: 'normal',
        channel: 'email'
      },
      {
        id: 'N005',
        type: 'sms',
        recipient: 'Mike Johnson',
        subject: 'Attendance Alert',
        status: 'delivered',
        sentDate: '2024-01-14',
        sentTime: '14:30 PM',
        priority: 'high',
        channel: 'sms'
      }
    ]
    setNotifications(mockNotifications)
  }, [])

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
        return Clock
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

  // Filter notifications
  const filteredNotifications = notifications.filter(notification => {
    const matchesSearch = notification.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         notification.recipient.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         notification.id.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesType = selectedType === 'all' || notification.type === selectedType
    const matchesStatus = selectedStatus === 'all' || notification.status === selectedStatus
    const matchesRecipient = selectedRecipient === 'all' || notification.recipient === selectedRecipient
    const matchesPriority = selectedPriority === 'all' || notification.priority === selectedPriority
    const matchesChannel = selectedChannel === 'all' || notification.channel === selectedChannel
    return matchesSearch && matchesType && matchesStatus && matchesRecipient && matchesPriority && matchesChannel
  })

  // View notification details
  const viewNotification = (id: string) => {
    router.push(`/notifications/history/${id}`)
  }

  // Resend notification
  const resendNotification = (id: string) => {
    alert(`Resending notification ${id}...`)
  }

  // Delete notification
  const deleteNotification = (id: string) => {
    if (confirm('Are you sure you want to delete this notification?')) {
      alert(`Notification ${id} deleted successfully!`)
    }
  }

  // Bulk actions
  const handleBulkAction = (action: string) => {
    if (selectedNotifications.length === 0) {
      alert('Please select notifications first')
      return
    }
    alert(`Performing ${action} on ${selectedNotifications.length} notifications...`)
  }

  // Select all notifications
  const selectAll = () => {
    if (selectedNotifications.length === filteredNotifications.length) {
      setSelectedNotifications([])
    } else {
      setSelectedNotifications(filteredNotifications.map(n => parseInt(n.id.replace('N', ''))))
    }
  }

  
  const handleDownloadclassNameh4w4spanExportspan = () => {
    console.log('<Download className="h-4 w-4" />
                  <span>Export</span> clicked');
    // TODO: Implement <Download className="h-4 w-4" />
                  <span>Export</span> functionality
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
                  onClick={() => router.push('/notifications')}
                  className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Notifications</span>
                </Button>
                <div className="h-6 w-px bg-gray-300 dark:bg-gray-600"></div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">📊 Notification History</h1>
                    <p className="text-gray-600 dark:text-gray-300">View and manage notification history</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Buttonvariant="outline" className="flex items-center space-x-2" onClick={handleDownloadclassNameh4w4spanExportspan}>
                  <Download className="h-4 w-4" />
                  <span>Export</span>
                </Button>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Refresh
                </Button>
              </div>
            </div>
          </div>

          {/* Search and Filters */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
              <CardTitle className="text-gray-900 dark:text-white flex items-center space-x-2">
                <Search className="h-5 w-5 text-blue-600" />
                <span>Search & Filters</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    placeholder="Search notifications by content, recipient, or ID..."
                    className="pl-10"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
                  <select
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                    className="px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    <option value="all">All Types</option>
                    <option value="email">Email</option>
                    <option value="sms">SMS</option>
                    <option value="push">Push</option>
                    <option value="broadcast">Broadcast</option>
                  </select>
                  <select
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                    className="px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    <option value="all">All Status</option>
                    <option value="delivered">Delivered</option>
                    <option value="failed">Failed</option>
                    <option value="pending">Pending</option>
                    <option value="sent">Sent</option>
                  </select>
                  <select
                    value={selectedDateRange}
                    onChange={(e) => setSelectedDateRange(e.target.value)}
                    className="px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    <option value="7d">Last 7 days</option>
                    <option value="30d">Last 30 days</option>
                    <option value="90d">Last 90 days</option>
                    <option value="1y">Last year</option>
                  </select>
                  <select
                    value={selectedRecipient}
                    onChange={(e) => setSelectedRecipient(e.target.value)}
                    className="px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    <option value="all">All Recipients</option>
                    <option value="John Doe">John Doe</option>
                    <option value="Jane Smith">Jane Smith</option>
                    <option value="Mike Johnson">Mike Johnson</option>
                    <option value="All Users">All Users</option>
                  </select>
                  <select
                    value={selectedPriority}
                    onChange={(e) => setSelectedPriority(e.target.value)}
                    className="px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    <option value="all">All Priorities</option>
                    <option value="urgent">Urgent</option>
                    <option value="high">High</option>
                    <option value="normal">Normal</option>
                    <option value="low">Low</option>
                  </select>
                  <select
                    value={selectedChannel}
                    onChange={(e) => setSelectedChannel(e.target.value)}
                    className="px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    <option value="all">All Channels</option>
                    <option value="email">Email</option>
                    <option value="sms">SMS</option>
                    <option value="push">Push</option>
                    <option value="broadcast">Broadcast</option>
                  </select>
                </div>
                <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white">
                  <Filter className="h-4 w-4 mr-2" />
                  Apply Filters
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Notifications Table */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20">
              <CardTitle className="text-gray-900 dark:text-white flex items-center space-x-2">
                <Clock className="h-5 w-5 text-green-600" />
                <span>Notifications ({filteredNotifications.length})</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {filteredNotifications.map((notification) => {
                  const TypeIcon = getTypeIcon(notification.type)
                  return (
                    <div key={notification.id} className="flex items-center justify-between p-4 bg-gray-50/50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100/50 dark:hover:bg-gray-600/50 transition-colors">
                      <div className="flex items-center space-x-4">
                        <input
                          type="checkbox"
                          checked={selectedNotifications.includes(parseInt(notification.id.replace('N', '')))}
                          onChange={(e) => {
                            const id = parseInt(notification.id.replace('N', ''))
                            if (e.target.checked) {
                              setSelectedNotifications([...selectedNotifications, id])
                            } else {
                              setSelectedNotifications(selectedNotifications.filter(n => n !== id))
                            }
                          }}
                          className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                          <TypeIcon className="h-4 w-4 text-blue-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-white">{notification.subject}</h3>
                          <p className="text-sm text-gray-500 dark:text-gray-400">{notification.recipient} • {notification.id}</p>
                          <p className="text-xs text-gray-400 dark:text-gray-500">{notification.sentDate} at {notification.sentTime}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="text-right">
                          <p className="text-sm text-gray-500 dark:text-gray-400">Priority</p>
                          <p className={`font-semibold ${getPriorityColor(notification.priority)}`}>{notification.priority.toUpperCase()}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-500 dark:text-gray-400">Channel</p>
                          <p className="font-semibold text-gray-900 dark:text-white">{notification.channel.toUpperCase()}</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge className={getStatusColor(notification.status)}>
                            {notification.status.toUpperCase()}
                          </Badge>
                          <div className="flex items-center space-x-2">
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => viewNotification(notification.id)}
                              className="text-blue-600 hover:text-blue-700"
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => resendNotification(notification.id)}
                              className="text-green-600 hover:text-green-700"
                            >
                              <RefreshCw className="h-4 w-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => deleteNotification(notification.id)}
                              className="text-red-600 hover:text-red-700"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
              
              {filteredNotifications.length === 0 && (
                <div className="text-center py-12">
                  <Clock className="h-16 w-16 mx-auto mb-3 text-gray-400" />
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No notifications found</h3>
                  <p className="text-gray-500 dark:text-gray-400 mb-4">
                    {searchQuery || selectedType !== 'all' || selectedStatus !== 'all' || selectedRecipient !== 'all' || selectedPriority !== 'all' || selectedChannel !== 'all'
                      ? 'Try adjusting your search or filter criteria'
                      : 'No notifications available'
                    }
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Bulk Actions */}
          {selectedNotifications.length > 0 && (
            <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
              <CardHeader className="bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20">
                <CardTitle className="text-gray-900 dark:text-white">Bulk Actions</CardTitle>
                <CardDescription>Perform actions on selected notifications</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <input
                      type="checkbox"
                      checked={selectedNotifications.length === filteredNotifications.length}
                      onChange={selectAll}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-600 dark:text-gray-300">
                      {selectedNotifications.length} notification{selectedNotifications.length !== 1 ? 's' : ''} selected
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button
                      onClick={() => handleBulkAction('resend')}
                      variant="outline"
                      className="border-green-300 text-green-700 hover:bg-green-50"
                    >
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Resend
                    </Button>
                    <Button
                      onClick={() => handleBulkAction('delete')}
                      variant="outline"
                      className="border-red-300 text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete
                    </Button>
                    <Button
                      onClick={() => handleBulkAction('export')}
                      variant="outline"
                      className="border-blue-300 text-blue-700 hover:bg-blue-50"
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Export
                    </Button>
                    <Button
                      onClick={() => handleBulkAction('archive')}
                      variant="outline"
                      className="border-purple-300 text-purple-700 hover:bg-purple-50"
                    >
                      <Archive className="h-4 w-4 mr-2" />
                      Archive
                    </Button>
                    <Button
                      onClick={() => handleBulkAction('mark as read')}
                      variant="outline"
                      className="border-orange-300 text-orange-700 hover:bg-orange-50"
                    >
                      <Check className="h-4 w-4 mr-2" />
                      Mark as Read
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </AdminLayout>
  )
}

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
  Clock,
  Mail,
  MessageSquare,
  Bell,
  Megaphone,
  Search,
  Filter,
  Eye,
  RefreshCw,
  Trash2,
  Download,
  Archive,
  CheckCircle,
  AlertCircle,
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
  Stop,
  SkipBack,
  SkipForward,
  Repeat,
  Shuffle,
  VolumeX,
  Volume1,
  User,
  Users} from 'lucide-react'

export default function NotificationHistory() {
  const router = useRouter()
  const [notifications, setNotifications] = useState<any[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedType, setSelectedType] = useState('all')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [selectedDateRange, setSelectedDateRange] = useState('30d')
  const [selectedRecipient, setSelectedRecipient] = useState('all')
  const [selectedPriority, setSelectedPriority] = useState('all')
  const [selectedChannel, setSelectedChannel] = useState('all')
  const [selectedNotifications, setSelectedNotifications] = useState<number[]>([])

  // Mock notifications data
  useEffect(() => {
    const mockNotifications = [
      {
        id: 'N001',
        type: 'email',
        recipient: 'John Doe',
        subject: 'Welcome to the Company',
        status: 'delivered',
        sentDate: '2024-01-15',
        sentTime: '10:30 AM',
        priority: 'normal',
        channel: 'email'
      },
      {
        id: 'N002',
        type: 'sms',
        recipient: 'Jane Smith',
        subject: 'Meeting Reminder',
        status: 'delivered',
        sentDate: '2024-01-15',
        sentTime: '09:15 AM',
        priority: 'high',
        channel: 'sms'
      },
      {
        id: 'N003',
        type: 'push',
        recipient: 'All Users',
        subject: 'System Maintenance Alert',
        status: 'delivered',
        sentDate: '2024-01-15',
        sentTime: '08:45 AM',
        priority: 'urgent',
        channel: 'push'
      },
      {
        id: 'N004',
        type: 'email',
        recipient: 'HR Team',
        subject: 'Payroll Notification',
        status: 'failed',
        sentDate: '2024-01-14',
        sentTime: '16:20 PM',
        priority: 'normal',
        channel: 'email'
      },
      {
        id: 'N005',
        type: 'sms',
        recipient: 'Mike Johnson',
        subject: 'Attendance Alert',
        status: 'delivered',
        sentDate: '2024-01-14',
        sentTime: '14:30 PM',
        priority: 'high',
        channel: 'sms'
      }
    ]
    setNotifications(mockNotifications)
  }, [])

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
        return Clock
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

  // Filter notifications
  const filteredNotifications = notifications.filter(notification => {
    const matchesSearch = notification.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         notification.recipient.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         notification.id.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesType = selectedType === 'all' || notification.type === selectedType
    const matchesStatus = selectedStatus === 'all' || notification.status === selectedStatus
    const matchesRecipient = selectedRecipient === 'all' || notification.recipient === selectedRecipient
    const matchesPriority = selectedPriority === 'all' || notification.priority === selectedPriority
    const matchesChannel = selectedChannel === 'all' || notification.channel === selectedChannel
    return matchesSearch && matchesType && matchesStatus && matchesRecipient && matchesPriority && matchesChannel
  })

  // View notification details
  const viewNotification = (id: string) => {
    router.push(`/notifications/history/${id}`)
  }

  // Resend notification
  const resendNotification = (id: string) => {
    alert(`Resending notification ${id}...`)
  }

  // Delete notification
  const deleteNotification = (id: string) => {
    if (confirm('Are you sure you want to delete this notification?')) {
      alert(`Notification ${id} deleted successfully!`)
    }
  }

  // Bulk actions
  const handleBulkAction = (action: string) => {
    if (selectedNotifications.length === 0) {
      alert('Please select notifications first')
      return
    }
    alert(`Performing ${action} on ${selectedNotifications.length} notifications...`)
  }

  // Select all notifications
  const selectAll = () => {
    if (selectedNotifications.length === filteredNotifications.length) {
      setSelectedNotifications([])
    } else {
      setSelectedNotifications(filteredNotifications.map(n => parseInt(n.id.replace('N', ''))))
    }
  }

  
  const handleRefreshCwclassNameh4w4mr2Refresh = () => {
    console.log('<RefreshCw className="h-4 w-4 mr-2" />
                  Refresh clicked');
    // TODO: Implement <RefreshCw className="h-4 w-4 mr-2" />
                  Refresh functionality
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
                  onClick={() => router.push('/notifications')}
                  className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Notifications</span>
                </Button>
                <div className="h-6 w-px bg-gray-300 dark:bg-gray-600"></div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">📊 Notification History</h1>
                    <p className="text-gray-600 dark:text-gray-300">View and manage notification history</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Button variant="outline" className="flex items-center space-x-2">
                  <Download className="h-4 w-4" />
                  <span>Export</span>
                </Button>
                <ButtonclassName="bg-blue-600 hover:bg-blue-700 text-white" onClick={handleRefreshCwclassNameh4w4mr2Refresh}>
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Refresh
                </Button>
              </div>
            </div>
          </div>

          {/* Search and Filters */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
              <CardTitle className="text-gray-900 dark:text-white flex items-center space-x-2">
                <Search className="h-5 w-5 text-blue-600" />
                <span>Search & Filters</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    placeholder="Search notifications by content, recipient, or ID..."
                    className="pl-10"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
                  <select
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                    className="px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    <option value="all">All Types</option>
                    <option value="email">Email</option>
                    <option value="sms">SMS</option>
                    <option value="push">Push</option>
                    <option value="broadcast">Broadcast</option>
                  </select>
                  <select
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                    className="px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    <option value="all">All Status</option>
                    <option value="delivered">Delivered</option>
                    <option value="failed">Failed</option>
                    <option value="pending">Pending</option>
                    <option value="sent">Sent</option>
                  </select>
                  <select
                    value={selectedDateRange}
                    onChange={(e) => setSelectedDateRange(e.target.value)}
                    className="px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    <option value="7d">Last 7 days</option>
                    <option value="30d">Last 30 days</option>
                    <option value="90d">Last 90 days</option>
                    <option value="1y">Last year</option>
                  </select>
                  <select
                    value={selectedRecipient}
                    onChange={(e) => setSelectedRecipient(e.target.value)}
                    className="px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    <option value="all">All Recipients</option>
                    <option value="John Doe">John Doe</option>
                    <option value="Jane Smith">Jane Smith</option>
                    <option value="Mike Johnson">Mike Johnson</option>
                    <option value="All Users">All Users</option>
                  </select>
                  <select
                    value={selectedPriority}
                    onChange={(e) => setSelectedPriority(e.target.value)}
                    className="px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    <option value="all">All Priorities</option>
                    <option value="urgent">Urgent</option>
                    <option value="high">High</option>
                    <option value="normal">Normal</option>
                    <option value="low">Low</option>
                  </select>
                  <select
                    value={selectedChannel}
                    onChange={(e) => setSelectedChannel(e.target.value)}
                    className="px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    <option value="all">All Channels</option>
                    <option value="email">Email</option>
                    <option value="sms">SMS</option>
                    <option value="push">Push</option>
                    <option value="broadcast">Broadcast</option>
                  </select>
                </div>
                <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white">
                  <Filter className="h-4 w-4 mr-2" />
                  Apply Filters
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Notifications Table */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20">
              <CardTitle className="text-gray-900 dark:text-white flex items-center space-x-2">
                <Clock className="h-5 w-5 text-green-600" />
                <span>Notifications ({filteredNotifications.length})</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {filteredNotifications.map((notification) => {
                  const TypeIcon = getTypeIcon(notification.type)
                  return (
                    <div key={notification.id} className="flex items-center justify-between p-4 bg-gray-50/50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100/50 dark:hover:bg-gray-600/50 transition-colors">
                      <div className="flex items-center space-x-4">
                        <input
                          type="checkbox"
                          checked={selectedNotifications.includes(parseInt(notification.id.replace('N', '')))}
                          onChange={(e) => {
                            const id = parseInt(notification.id.replace('N', ''))
                            if (e.target.checked) {
                              setSelectedNotifications([...selectedNotifications, id])
                            } else {
                              setSelectedNotifications(selectedNotifications.filter(n => n !== id))
                            }
                          }}
                          className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                          <TypeIcon className="h-4 w-4 text-blue-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-white">{notification.subject}</h3>
                          <p className="text-sm text-gray-500 dark:text-gray-400">{notification.recipient} • {notification.id}</p>
                          <p className="text-xs text-gray-400 dark:text-gray-500">{notification.sentDate} at {notification.sentTime}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="text-right">
                          <p className="text-sm text-gray-500 dark:text-gray-400">Priority</p>
                          <p className={`font-semibold ${getPriorityColor(notification.priority)}`}>{notification.priority.toUpperCase()}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-500 dark:text-gray-400">Channel</p>
                          <p className="font-semibold text-gray-900 dark:text-white">{notification.channel.toUpperCase()}</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge className={getStatusColor(notification.status)}>
                            {notification.status.toUpperCase()}
                          </Badge>
                          <div className="flex items-center space-x-2">
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => viewNotification(notification.id)}
                              className="text-blue-600 hover:text-blue-700"
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => resendNotification(notification.id)}
                              className="text-green-600 hover:text-green-700"
                            >
                              <RefreshCw className="h-4 w-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => deleteNotification(notification.id)}
                              className="text-red-600 hover:text-red-700"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
              
              {filteredNotifications.length === 0 && (
                <div className="text-center py-12">
                  <Clock className="h-16 w-16 mx-auto mb-3 text-gray-400" />
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No notifications found</h3>
                  <p className="text-gray-500 dark:text-gray-400 mb-4">
                    {searchQuery || selectedType !== 'all' || selectedStatus !== 'all' || selectedRecipient !== 'all' || selectedPriority !== 'all' || selectedChannel !== 'all'
                      ? 'Try adjusting your search or filter criteria'
                      : 'No notifications available'
                    }
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Bulk Actions */}
          {selectedNotifications.length > 0 && (
            <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
              <CardHeader className="bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20">
                <CardTitle className="text-gray-900 dark:text-white">Bulk Actions</CardTitle>
                <CardDescription>Perform actions on selected notifications</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <input
                      type="checkbox"
                      checked={selectedNotifications.length === filteredNotifications.length}
                      onChange={selectAll}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-600 dark:text-gray-300">
                      {selectedNotifications.length} notification{selectedNotifications.length !== 1 ? 's' : ''} selected
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button
                      onClick={() => handleBulkAction('resend')}
                      variant="outline"
                      className="border-green-300 text-green-700 hover:bg-green-50"
                    >
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Resend
                    </Button>
                    <Button
                      onClick={() => handleBulkAction('delete')}
                      variant="outline"
                      className="border-red-300 text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete
                    </Button>
                    <Button
                      onClick={() => handleBulkAction('export')}
                      variant="outline"
                      className="border-blue-300 text-blue-700 hover:bg-blue-50"
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Export
                    </Button>
                    <Button
                      onClick={() => handleBulkAction('archive')}
                      variant="outline"
                      className="border-purple-300 text-purple-700 hover:bg-purple-50"
                    >
                      <Archive className="h-4 w-4 mr-2" />
                      Archive
                    </Button>
                    <Button
                      onClick={() => handleBulkAction('mark as read')}
                      variant="outline"
                      className="border-orange-300 text-orange-700 hover:bg-orange-50"
                    >
                      <Check className="h-4 w-4 mr-2" />
                      Mark as Read
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </AdminLayout>
  )
}

              </div>
            </div>
          </div>

          {/* Search and Filters */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
              <CardTitle className="text-gray-900 dark:text-white flex items-center space-x-2">
                <Search className="h-5 w-5 text-blue-600" />
                <span>Search & Filters</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    placeholder="Search notifications by content, recipient, or ID..."
                    className="pl-10"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
                  <select
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                    className="px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    <option value="all">All Types</option>
                    <option value="email">Email</option>
                    <option value="sms">SMS</option>
                    <option value="push">Push</option>
                    <option value="broadcast">Broadcast</option>
                  </select>
                  <select
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                    className="px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    <option value="all">All Status</option>
                    <option value="delivered">Delivered</option>
                    <option value="failed">Failed</option>
                    <option value="pending">Pending</option>
                    <option value="sent">Sent</option>
                  </select>
                  <select
                    value={selectedDateRange}
                    onChange={(e) => setSelectedDateRange(e.target.value)}
                    className="px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    <option value="7d">Last 7 days</option>
                    <option value="30d">Last 30 days</option>
                    <option value="90d">Last 90 days</option>
                    <option value="1y">Last year</option>
                  </select>
                  <select
                    value={selectedRecipient}
                    onChange={(e) => setSelectedRecipient(e.target.value)}
                    className="px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    <option value="all">All Recipients</option>
                    <option value="John Doe">John Doe</option>
                    <option value="Jane Smith">Jane Smith</option>
                    <option value="Mike Johnson">Mike Johnson</option>
                    <option value="All Users">All Users</option>
                  </select>
                  <select
                    value={selectedPriority}
                    onChange={(e) => setSelectedPriority(e.target.value)}
                    className="px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    <option value="all">All Priorities</option>
                    <option value="urgent">Urgent</option>
                    <option value="high">High</option>
                    <option value="normal">Normal</option>
                    <option value="low">Low</option>
                  </select>
                  <select
                    value={selectedChannel}
                    onChange={(e) => setSelectedChannel(e.target.value)}
                    className="px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    <option value="all">All Channels</option>
                    <option value="email">Email</option>
                    <option value="sms">SMS</option>
                    <option value="push">Push</option>
                    <option value="broadcast">Broadcast</option>
                  </select>
                </div>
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
  Clock,
  Mail,
  MessageSquare,
  Bell,
  Megaphone,
  Search,
  Filter,
  Eye,
  RefreshCw,
  Trash2,
  Download,
  Archive,
  CheckCircle,
  AlertCircle,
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
  Stop,
  SkipBack,
  SkipForward,
  Repeat,
  Shuffle,
  VolumeX,
  Volume1,
  User,
  Users} from 'lucide-react'

export default function NotificationHistory() {
  const router = useRouter()
  const [notifications, setNotifications] = useState<any[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedType, setSelectedType] = useState('all')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [selectedDateRange, setSelectedDateRange] = useState('30d')
  const [selectedRecipient, setSelectedRecipient] = useState('all')
  const [selectedPriority, setSelectedPriority] = useState('all')
  const [selectedChannel, setSelectedChannel] = useState('all')
  const [selectedNotifications, setSelectedNotifications] = useState<number[]>([])

  // Mock notifications data
  useEffect(() => {
    const mockNotifications = [
      {
        id: 'N001',
        type: 'email',
        recipient: 'John Doe',
        subject: 'Welcome to the Company',
        status: 'delivered',
        sentDate: '2024-01-15',
        sentTime: '10:30 AM',
        priority: 'normal',
        channel: 'email'
      },
      {
        id: 'N002',
        type: 'sms',
        recipient: 'Jane Smith',
        subject: 'Meeting Reminder',
        status: 'delivered',
        sentDate: '2024-01-15',
        sentTime: '09:15 AM',
        priority: 'high',
        channel: 'sms'
      },
      {
        id: 'N003',
        type: 'push',
        recipient: 'All Users',
        subject: 'System Maintenance Alert',
        status: 'delivered',
        sentDate: '2024-01-15',
        sentTime: '08:45 AM',
        priority: 'urgent',
        channel: 'push'
      },
      {
        id: 'N004',
        type: 'email',
        recipient: 'HR Team',
        subject: 'Payroll Notification',
        status: 'failed',
        sentDate: '2024-01-14',
        sentTime: '16:20 PM',
        priority: 'normal',
        channel: 'email'
      },
      {
        id: 'N005',
        type: 'sms',
        recipient: 'Mike Johnson',
        subject: 'Attendance Alert',
        status: 'delivered',
        sentDate: '2024-01-14',
        sentTime: '14:30 PM',
        priority: 'high',
        channel: 'sms'
      }
    ]
    setNotifications(mockNotifications)
  }, [])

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
        return Clock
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

  // Filter notifications
  const filteredNotifications = notifications.filter(notification => {
    const matchesSearch = notification.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         notification.recipient.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         notification.id.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesType = selectedType === 'all' || notification.type === selectedType
    const matchesStatus = selectedStatus === 'all' || notification.status === selectedStatus
    const matchesRecipient = selectedRecipient === 'all' || notification.recipient === selectedRecipient
    const matchesPriority = selectedPriority === 'all' || notification.priority === selectedPriority
    const matchesChannel = selectedChannel === 'all' || notification.channel === selectedChannel
    return matchesSearch && matchesType && matchesStatus && matchesRecipient && matchesPriority && matchesChannel
  })

  // View notification details
  const viewNotification = (id: string) => {
    router.push(`/notifications/history/${id}`)
  }

  // Resend notification
  const resendNotification = (id: string) => {
    alert(`Resending notification ${id}...`)
  }

  // Delete notification
  const deleteNotification = (id: string) => {
    if (confirm('Are you sure you want to delete this notification?')) {
      alert(`Notification ${id} deleted successfully!`)
    }
  }

  // Bulk actions
  const handleBulkAction = (action: string) => {
    if (selectedNotifications.length === 0) {
      alert('Please select notifications first')
      return
    }
    alert(`Performing ${action} on ${selectedNotifications.length} notifications...`)
  }

  // Select all notifications
  const selectAll = () => {
    if (selectedNotifications.length === filteredNotifications.length) {
      setSelectedNotifications([])
    } else {
      setSelectedNotifications(filteredNotifications.map(n => parseInt(n.id.replace('N', ''))))
    }
  }

  
  const handleFilterclassNameh4w4mr2ApplyFilters = () => {
    console.log('<Filter className="h-4 w-4 mr-2" />
                  Apply Filters clicked');
    // TODO: Implement <Filter className="h-4 w-4 mr-2" />
                  Apply Filters functionality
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
                  onClick={() => router.push('/notifications')}
                  className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Notifications</span>
                </Button>
                <div className="h-6 w-px bg-gray-300 dark:bg-gray-600"></div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">📊 Notification History</h1>
                    <p className="text-gray-600 dark:text-gray-300">View and manage notification history</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Button variant="outline" className="flex items-center space-x-2">
                  <Download className="h-4 w-4" />
                  <span>Export</span>
                </Button>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Refresh
                </Button>
              </div>
            </div>
          </div>

          {/* Search and Filters */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
              <CardTitle className="text-gray-900 dark:text-white flex items-center space-x-2">
                <Search className="h-5 w-5 text-blue-600" />
                <span>Search & Filters</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    placeholder="Search notifications by content, recipient, or ID..."
                    className="pl-10"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
                  <select
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                    className="px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    <option value="all">All Types</option>
                    <option value="email">Email</option>
                    <option value="sms">SMS</option>
                    <option value="push">Push</option>
                    <option value="broadcast">Broadcast</option>
                  </select>
                  <select
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                    className="px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    <option value="all">All Status</option>
                    <option value="delivered">Delivered</option>
                    <option value="failed">Failed</option>
                    <option value="pending">Pending</option>
                    <option value="sent">Sent</option>
                  </select>
                  <select
                    value={selectedDateRange}
                    onChange={(e) => setSelectedDateRange(e.target.value)}
                    className="px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    <option value="7d">Last 7 days</option>
                    <option value="30d">Last 30 days</option>
                    <option value="90d">Last 90 days</option>
                    <option value="1y">Last year</option>
                  </select>
                  <select
                    value={selectedRecipient}
                    onChange={(e) => setSelectedRecipient(e.target.value)}
                    className="px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    <option value="all">All Recipients</option>
                    <option value="John Doe">John Doe</option>
                    <option value="Jane Smith">Jane Smith</option>
                    <option value="Mike Johnson">Mike Johnson</option>
                    <option value="All Users">All Users</option>
                  </select>
                  <select
                    value={selectedPriority}
                    onChange={(e) => setSelectedPriority(e.target.value)}
                    className="px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    <option value="all">All Priorities</option>
                    <option value="urgent">Urgent</option>
                    <option value="high">High</option>
                    <option value="normal">Normal</option>
                    <option value="low">Low</option>
                  </select>
                  <select
                    value={selectedChannel}
                    onChange={(e) => setSelectedChannel(e.target.value)}
                    className="px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    <option value="all">All Channels</option>
                    <option value="email">Email</option>
                    <option value="sms">SMS</option>
                    <option value="push">Push</option>
                    <option value="broadcast">Broadcast</option>
                  </select>
                </div>
                <ButtonclassName="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white" onClick={handleFilterclassNameh4w4mr2ApplyFilters}>
                  <Filter className="h-4 w-4 mr-2" />
                  Apply Filters
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Notifications Table */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20">
              <CardTitle className="text-gray-900 dark:text-white flex items-center space-x-2">
                <Clock className="h-5 w-5 text-green-600" />
                <span>Notifications ({filteredNotifications.length})</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {filteredNotifications.map((notification) => {
                  const TypeIcon = getTypeIcon(notification.type)
                  return (
                    <div key={notification.id} className="flex items-center justify-between p-4 bg-gray-50/50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100/50 dark:hover:bg-gray-600/50 transition-colors">
                      <div className="flex items-center space-x-4">
                        <input
                          type="checkbox"
                          checked={selectedNotifications.includes(parseInt(notification.id.replace('N', '')))}
                          onChange={(e) => {
                            const id = parseInt(notification.id.replace('N', ''))
                            if (e.target.checked) {
                              setSelectedNotifications([...selectedNotifications, id])
                            } else {
                              setSelectedNotifications(selectedNotifications.filter(n => n !== id))
                            }
                          }}
                          className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                          <TypeIcon className="h-4 w-4 text-blue-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-white">{notification.subject}</h3>
                          <p className="text-sm text-gray-500 dark:text-gray-400">{notification.recipient} • {notification.id}</p>
                          <p className="text-xs text-gray-400 dark:text-gray-500">{notification.sentDate} at {notification.sentTime}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="text-right">
                          <p className="text-sm text-gray-500 dark:text-gray-400">Priority</p>
                          <p className={`font-semibold ${getPriorityColor(notification.priority)}`}>{notification.priority.toUpperCase()}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-500 dark:text-gray-400">Channel</p>
                          <p className="font-semibold text-gray-900 dark:text-white">{notification.channel.toUpperCase()}</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge className={getStatusColor(notification.status)}>
                            {notification.status.toUpperCase()}
                          </Badge>
                          <div className="flex items-center space-x-2">
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => viewNotification(notification.id)}
                              className="text-blue-600 hover:text-blue-700"
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => resendNotification(notification.id)}
                              className="text-green-600 hover:text-green-700"
                            >
                              <RefreshCw className="h-4 w-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => deleteNotification(notification.id)}
                              className="text-red-600 hover:text-red-700"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
              
              {filteredNotifications.length === 0 && (
                <div className="text-center py-12">
                  <Clock className="h-16 w-16 mx-auto mb-3 text-gray-400" />
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No notifications found</h3>
                  <p className="text-gray-500 dark:text-gray-400 mb-4">
                    {searchQuery || selectedType !== 'all' || selectedStatus !== 'all' || selectedRecipient !== 'all' || selectedPriority !== 'all' || selectedChannel !== 'all'
                      ? 'Try adjusting your search or filter criteria'
                      : 'No notifications available'
                    }
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Bulk Actions */}
          {selectedNotifications.length > 0 && (
            <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
              <CardHeader className="bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20">
                <CardTitle className="text-gray-900 dark:text-white">Bulk Actions</CardTitle>
                <CardDescription>Perform actions on selected notifications</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <input
                      type="checkbox"
                      checked={selectedNotifications.length === filteredNotifications.length}
                      onChange={selectAll}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-600 dark:text-gray-300">
                      {selectedNotifications.length} notification{selectedNotifications.length !== 1 ? 's' : ''} selected
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button
                      onClick={() => handleBulkAction('resend')}
                      variant="outline"
                      className="border-green-300 text-green-700 hover:bg-green-50"
                    >
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Resend
                    </Button>
                    <Button
                      onClick={() => handleBulkAction('delete')}
                      variant="outline"
                      className="border-red-300 text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete
                    </Button>
                    <Button
                      onClick={() => handleBulkAction('export')}
                      variant="outline"
                      className="border-blue-300 text-blue-700 hover:bg-blue-50"
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Export
                    </Button>
                    <Button
                      onClick={() => handleBulkAction('archive')}
                      variant="outline"
                      className="border-purple-300 text-purple-700 hover:bg-purple-50"
                    >
                      <Archive className="h-4 w-4 mr-2" />
                      Archive
                    </Button>
                    <Button
                      onClick={() => handleBulkAction('mark as read')}
                      variant="outline"
                      className="border-orange-300 text-orange-700 hover:bg-orange-50"
                    >
                      <Check className="h-4 w-4 mr-2" />
                      Mark as Read
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </AdminLayout>
  )
}

              </div>
            </CardContent>
          </Card>

          {/* Notifications Table */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20">
              <CardTitle className="text-gray-900 dark:text-white flex items-center space-x-2">
                <Clock className="h-5 w-5 text-green-600" />
                <span>Notifications ({filteredNotifications.length})</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {filteredNotifications.map((notification) => {
                  const TypeIcon = getTypeIcon(notification.type)
                  return (
                    <div key={notification.id} className="flex items-center justify-between p-4 bg-gray-50/50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100/50 dark:hover:bg-gray-600/50 transition-colors">
                      <div className="flex items-center space-x-4">
                        <input
                          type="checkbox"
                          checked={selectedNotifications.includes(parseInt(notification.id.replace('N', '')))}
                          onChange={(e) => {
                            const id = parseInt(notification.id.replace('N', ''))
                            if (e.target.checked) {
                              setSelectedNotifications([...selectedNotifications, id])
                            } else {
                              setSelectedNotifications(selectedNotifications.filter(n => n !== id))
                            }
                          }}
                          className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                          <TypeIcon className="h-4 w-4 text-blue-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-white">{notification.subject}</h3>
                          <p className="text-sm text-gray-500 dark:text-gray-400">{notification.recipient} • {notification.id}</p>
                          <p className="text-xs text-gray-400 dark:text-gray-500">{notification.sentDate} at {notification.sentTime}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="text-right">
                          <p className="text-sm text-gray-500 dark:text-gray-400">Priority</p>
                          <p className={`font-semibold ${getPriorityColor(notification.priority)}`}>{notification.priority.toUpperCase()}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-500 dark:text-gray-400">Channel</p>
                          <p className="font-semibold text-gray-900 dark:text-white">{notification.channel.toUpperCase()}</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge className={getStatusColor(notification.status)}>
                            {notification.status.toUpperCase()}
                          </Badge>
                          <div className="flex items-center space-x-2">
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => viewNotification(notification.id)}
                              className="text-blue-600 hover:text-blue-700"
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => resendNotification(notification.id)}
                              className="text-green-600 hover:text-green-700"
                            >
                              <RefreshCw className="h-4 w-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => deleteNotification(notification.id)}
                              className="text-red-600 hover:text-red-700"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
              
              {filteredNotifications.length === 0 && (
                <div className="text-center py-12">
                  <Clock className="h-16 w-16 mx-auto mb-3 text-gray-400" />
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No notifications found</h3>
                  <p className="text-gray-500 dark:text-gray-400 mb-4">
                    {searchQuery || selectedType !== 'all' || selectedStatus !== 'all' || selectedRecipient !== 'all' || selectedPriority !== 'all' || selectedChannel !== 'all'
                      ? 'Try adjusting your search or filter criteria'
                      : 'No notifications available'
                    }
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Bulk Actions */}
          {selectedNotifications.length > 0 && (
            <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
              <CardHeader className="bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20">
                <CardTitle className="text-gray-900 dark:text-white">Bulk Actions</CardTitle>
                <CardDescription>Perform actions on selected notifications</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <input
                      type="checkbox"
                      checked={selectedNotifications.length === filteredNotifications.length}
                      onChange={selectAll}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-600 dark:text-gray-300">
                      {selectedNotifications.length} notification{selectedNotifications.length !== 1 ? 's' : ''} selected
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button
                      onClick={() => handleBulkAction('resend')}
                      variant="outline"
                      className="border-green-300 text-green-700 hover:bg-green-50"
                    >
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Resend
                    </Button>
                    <Button
                      onClick={() => handleBulkAction('delete')}
                      variant="outline"
                      className="border-red-300 text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete
                    </Button>
                    <Button
                      onClick={() => handleBulkAction('export')}
                      variant="outline"
                      className="border-blue-300 text-blue-700 hover:bg-blue-50"
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Export
                    </Button>
                    <Button
                      onClick={() => handleBulkAction('archive')}
                      variant="outline"
                      className="border-purple-300 text-purple-700 hover:bg-purple-50"
                    >
                      <Archive className="h-4 w-4 mr-2" />
                      Archive
                    </Button>
                    <Button
                      onClick={() => handleBulkAction('mark as read')}
                      variant="outline"
                      className="border-orange-300 text-orange-700 hover:bg-orange-50"
                    >
                      <Check className="h-4 w-4 mr-2" />
                      Mark as Read
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </AdminLayout>
  )
}
