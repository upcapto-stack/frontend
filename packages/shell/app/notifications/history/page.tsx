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
  CircleStop as Stop,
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
        recipient: 'Rajesh Kumar',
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
        recipient: 'Priya Sharma',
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
        recipient: 'Vikram Singh',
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
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}