'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { useAuthStore } from '@etelios/shared'
import { getNavTierForUser, canSeeNavItem } from '@etelios/shared/lib/hrms-nav-access'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft,
  Calendar,
  Clock,
  Mail,
  MessageSquare,
  Bell,
  Megaphone,
  Plus,
  Edit,
  Trash2,
  Eye,
  Save,
  X,
  Check,
  AlertCircle,
  Settings,
  RefreshCw,
  Download,
  Share,
  Copy,
  ExternalLink,
  ArrowRight,
  ArrowUp,
  ArrowDown,
  Minus,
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
  Users,
  TrendingUp,
  Link} from 'lucide-react'

export default function NotificationScheduling() {
  const router = useRouter()
  const authUser = useAuthStore((s) => s.user)
  const tier = getNavTierForUser(authUser ?? null)
  const canAccess = canSeeNavItem(tier, 'manager')
  const [isLoading, setIsLoading] = useState(false)
  const [scheduledNotifications, setScheduledNotifications] = useState<any[]>([])
  const [newSchedule, setNewSchedule] = useState<{
    type: string
    recipients: string[]
    subject: string
    message: string
    scheduleType: string
    scheduleDate: string
    scheduleTime: string
    timeZone: string
  }>({
    type: 'email',
    recipients: [] as string[],
    subject: '',
    message: '',
    scheduleType: 'once',
    scheduleDate: '',
    scheduleTime: '',
    timeZone: 'Asia/Kolkata'
  })

  // Schedule Statistics
  const scheduleStats = [
    {
      title: 'Total Scheduled',
      value: '50',
      change: '+5',
      trend: 'up',
      icon: Calendar,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      title: 'Pending',
      value: '25',
      change: '+3',
      trend: 'up',
      icon: Clock,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    },
    {
      title: 'Sent Today',
      value: '20',
      change: '+2',
      trend: 'up',
      icon: Check,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      title: 'Failed',
      value: '5',
      change: '-1',
      trend: 'down',
      icon: AlertCircle,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20'
    }
  ]

  const notificationTypes = [
    { id: 'email', name: 'Email', icon: Mail, color: 'text-blue-600' },
    { id: 'sms', name: 'SMS', icon: MessageSquare, color: 'text-green-600' },
    { id: 'push', name: 'Push', icon: Bell, color: 'text-purple-600' },
    { id: 'broadcast', name: 'Broadcast', icon: Megaphone, color: 'text-orange-600' }
  ]

  const scheduleTypes = [
    { id: 'once', name: 'Once', description: 'Send once at specified time' },
    { id: 'daily', name: 'Daily', description: 'Send daily at specified time' },
    { id: 'weekly', name: 'Weekly', description: 'Send weekly on specified day' },
    { id: 'monthly', name: 'Monthly', description: 'Send monthly on specified date' }
  ]

  const timeZones = [
    'Asia/Kolkata',
    'America/New_York',
    'Europe/London',
    'Asia/Tokyo',
    'Australia/Sydney'
  ]

  // Mock scheduled notifications data
  useEffect(() => {
    const mockScheduled = [
      {
        id: 'S001',
        type: 'email',
        recipients: 'All Users',
        subject: 'Meeting Reminder',
        schedule: '2024-01-16 09:00',
        status: 'pending',
        priority: 'normal'
      },
      {
        id: 'S002',
        type: 'sms',
        recipients: 'HR Team',
        subject: 'Payroll Notification',
        schedule: '2024-01-20 10:00',
        status: 'pending',
        priority: 'high'
      },
      {
        id: 'S003',
        type: 'push',
        recipients: 'IT Team',
        subject: 'System Maintenance',
        schedule: '2024-01-18 14:00',
        status: 'pending',
        priority: 'urgent'
      },
      {
        id: 'S004',
        type: 'email',
        recipients: 'Managers',
        subject: 'Monthly Report',
        schedule: '2024-01-22 16:00',
        status: 'pending',
        priority: 'normal'
      },
      {
        id: 'S005',
        type: 'sms',
        recipients: 'All Users',
        subject: 'Attendance Reminder',
        schedule: '2024-01-25 08:00',
        status: 'pending',
        priority: 'high'
      }
    ]
    setScheduledNotifications(mockScheduled)
  }, [])

  // Get status color
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400'
      case 'sent':
        return 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
      case 'failed':
        return 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'
      case 'cancelled':
        return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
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
        return Calendar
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

  // Schedule notification
  const scheduleNotification = async () => {
    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      alert('Notification scheduled successfully!')
      setNewSchedule({
        type: 'email',
        recipients: [],
        subject: '',
        message: '',
        scheduleType: 'once',
        scheduleDate: '',
        scheduleTime: '',
        timeZone: 'Asia/Kolkata'
      })
    } catch (error) {
      alert('Failed to schedule notification. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  // View scheduled notification
  const viewScheduled = (id: string) => {
    router.push(`/notifications/scheduling/${id}`)
  }

  // Edit scheduled notification
  const editScheduled = (id: string) => {
    router.push(`/notifications/scheduling/${id}/edit`)
  }

  // Cancel scheduled notification
  const cancelScheduled = (id: string) => {
    if (confirm('Are you sure you want to cancel this scheduled notification?')) {
      alert(`Scheduled notification ${id} cancelled successfully!`)
    }
  }

  if (!canAccess) {
    return (
      <AdminLayout>
        <div className="max-w-3xl mx-auto py-10">
          <Card>
            <CardHeader>
              <CardTitle>Access Restricted</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Notification scheduling is available for manager tier and above.
            </CardContent>
          </Card>
        </div>
      </AdminLayout>
    )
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
                  <div className="w-10 h-10 bg-gradient-to-br from-orange-600 to-red-600 rounded-xl flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">⏰ Notification Scheduling</h1>
                    <p className="text-gray-600 dark:text-gray-300">Schedule notifications for later delivery</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Button
                  onClick={() => router.push('/notifications/send')}
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Schedule Notification
                </Button>
              </div>
            </div>
          </div>

          {/* Schedule Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {scheduleStats.map((stat, index) => {
              const IconComponent = stat.icon
              return (
                <Card key={index} className={`${stat.bgColor} rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20 backdrop-blur-sm hover:shadow-xl transition-all duration-300 transform hover:scale-105`}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                        <IconComponent className={`h-6 w-6 ${stat.color}`} />
                      </div>
                      <div className="flex items-center">
                        <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                        <span className="text-sm font-medium text-green-600">{stat.change}</span>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">{stat.title}</p>
                      <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Schedule Notification */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Schedule Notification</CardTitle>
              <CardDescription>Create a new scheduled notification</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Notification Type</label>
                    <select
                      value={newSchedule.type}
                      onChange={(e) => setNewSchedule({ ...newSchedule, type: e.target.value })}
                      className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    >
                      {notificationTypes.map(type => (
                        <option key={type.id} value={type.id}>{type.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Recipients</label>
                    <select
                      multiple
                      value={newSchedule.recipients}
                      onChange={(e) => setNewSchedule({ ...newSchedule, recipients: Array.from(e.target.selectedOptions, option => option.value) })}
                      className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    >
                      <option value="all">All Users</option>
                      <option value="hr">HR Team</option>
                      <option value="it">IT Team</option>
                      <option value="managers">Managers</option>
                      <option value="employees">Employees</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Subject</label>
                  <Input
                    value={newSchedule.subject}
                    onChange={(e) => setNewSchedule({ ...newSchedule, subject: e.target.value })}
                    placeholder="Enter notification subject"
                    required
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Message</label>
                  <textarea
                    value={newSchedule.message}
                    onChange={(e) => setNewSchedule({ ...newSchedule, message: e.target.value })}
                    placeholder="Enter notification message"
                    className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    rows={4}
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Schedule Type</label>
                    <select
                      value={newSchedule.scheduleType}
                      onChange={(e) => setNewSchedule({ ...newSchedule, scheduleType: e.target.value })}
                      className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    >
                      {scheduleTypes.map(type => (
                        <option key={type.id} value={type.id}>{type.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Time Zone</label>
                    <select
                      value={newSchedule.timeZone}
                      onChange={(e) => setNewSchedule({ ...newSchedule, timeZone: e.target.value })}
                      className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    >
                      {timeZones.map(zone => (
                        <option key={zone} value={zone}>{zone}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Schedule Date</label>
                    <Input
                      type="date"
                      value={newSchedule.scheduleDate}
                      onChange={(e) => setNewSchedule({ ...newSchedule, scheduleDate: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Schedule Time</label>
                    <Input
                      type="time"
                      value={newSchedule.scheduleTime}
                      onChange={(e) => setNewSchedule({ ...newSchedule, scheduleTime: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <Button
                  onClick={scheduleNotification}
                  disabled={isLoading}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                >
                  {isLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Scheduling...
                    </>
                  ) : (
                    <>
                      <Calendar className="h-4 w-4 mr-2" />
                      Schedule Notification
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Scheduled Notifications Table */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Scheduled Notifications</CardTitle>
              <CardDescription>Manage your scheduled notifications</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {scheduledNotifications.map((scheduled) => {
                  const TypeIcon = getTypeIcon(scheduled.type)
                  return (
                    <div key={scheduled.id} className="flex items-center justify-between p-4 bg-gray-50/50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100/50 dark:hover:bg-gray-600/50 transition-colors">
                      <div className="flex items-center space-x-4">
                        <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                          <TypeIcon className="h-4 w-4 text-blue-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-white">{scheduled.subject}</h3>
                          <p className="text-sm text-gray-500 dark:text-gray-400">{scheduled.recipients} • {scheduled.id}</p>
                          <p className="text-xs text-gray-400 dark:text-gray-500">Scheduled: {scheduled.schedule}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="text-right">
                          <p className="text-sm text-gray-500 dark:text-gray-400">Priority</p>
                          <p className={`font-semibold ${getPriorityColor(scheduled.priority)}`}>{scheduled.priority.toUpperCase()}</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge className={getStatusColor(scheduled.status)}>
                            {scheduled.status.toUpperCase()}
                          </Badge>
                          <div className="flex items-center space-x-2">
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => viewScheduled(scheduled.id)}
                              className="text-blue-600 hover:text-blue-700"
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => editScheduled(scheduled.id)}
                              className="text-green-600 hover:text-green-700"
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => cancelScheduled(scheduled.id)}
                              className="text-red-600 hover:text-red-700"
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
              
              {scheduledNotifications.length === 0 && (
                <div className="text-center py-12">
                  <Calendar className="h-16 w-16 mx-auto mb-3 text-gray-400" />
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No scheduled notifications</h3>
                  <p className="text-gray-500 dark:text-gray-400 mb-4">
                    Schedule your first notification to get started
                  </p>
                  <Button onClick={() => router.push('/notifications/send')} className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white">
                    <Plus className="h-4 w-4 mr-2" />
                    Schedule Notification
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}
