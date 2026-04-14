'use client'

import { useState } from 'react'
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
  Send,
  Mail,
  MessageSquare,
  Bell,
  Megaphone,
  Users,
  User,
  Building2,
  Save,
  X,
  Check,
  AlertCircle,
  Clock,
  Eye,
  Settings,
  Plus,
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
  Link,
  Building} from 'lucide-react'

export default function SendNotification() {
  const router = useRouter()
  const authUser = useAuthStore((s) => s.user)
  const tier = getNavTierForUser(authUser ?? null)
  const canAccess = canSeeNavItem(tier, 'manager')
  const [isLoading, setIsLoading] = useState(false)
  const [notification, setNotification] = useState<{
    type: string
    recipientType: string
    recipients: string[]
    customRecipients: string
    subject: string
    message: string
    template: string
    priority: string
  }>({
    type: 'email',
    recipientType: 'all',
    recipients: [] as string[],
    customRecipients: '',
    subject: '',
    message: '',
    template: '',
    priority: 'normal'
  })

  const notificationTypes = [
    { id: 'email', name: 'Email', icon: Mail, color: 'text-blue-600', bgColor: 'bg-blue-50 dark:bg-blue-900/20' },
    { id: 'sms', name: 'SMS', icon: MessageSquare, color: 'text-green-600', bgColor: 'bg-green-50 dark:bg-green-900/20' },
    { id: 'push', name: 'Push', icon: Bell, color: 'text-purple-600', bgColor: 'bg-purple-50 dark:bg-purple-900/20' },
    { id: 'broadcast', name: 'Broadcast', icon: Megaphone, color: 'text-orange-600', bgColor: 'bg-orange-50 dark:bg-orange-900/20' }
  ]

  const recipientTypes = [
    { id: 'all', name: 'All Users', icon: Users },
    { id: 'department', name: 'Department', icon: Building2 },
    { id: 'role', name: 'Role', icon: Shield },
    { id: 'custom', name: 'Custom', icon: User }
  ]

  const templates = [
    { id: 'welcome', name: 'Welcome Email', type: 'email' },
    { id: 'meeting', name: 'Meeting Reminder', type: 'sms' },
    { id: 'system', name: 'System Alert', type: 'push' },
    { id: 'payroll', name: 'Payroll Notification', type: 'email' },
    { id: 'attendance', name: 'Attendance Alert', type: 'sms' }
  ]

  const priorities = [
    { id: 'low', name: 'Low', color: 'text-gray-600' },
    { id: 'normal', name: 'Normal', color: 'text-blue-600' },
    { id: 'high', name: 'High', color: 'text-orange-600' },
    { id: 'urgent', name: 'Urgent', color: 'text-red-600' }
  ]

  // Send notification
  const sendNotification = async () => {
    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 3000))
      alert('Notification sent successfully!')
      router.push('/notifications')
    } catch (error) {
      alert('Failed to send notification. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  // Cancel
  const cancel = () => {
    router.push('/notifications')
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
              Notification dispatch is available for manager tier and above.
            </CardContent>
          </Card>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-purple-900 p-6">
        <div className="max-w-4xl mx-auto">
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
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                    <Send className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">📤 Send Notification</h1>
                    <p className="text-gray-600 dark:text-gray-300">Create and send notifications to users</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Button
                  variant="outline"
                  onClick={cancel}
                  className="flex items-center space-x-2"
                >
                  <X className="h-4 w-4" />
                  <span>Cancel</span>
                </Button>
                <Button
                  onClick={sendNotification}
                  disabled={isLoading}
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                >
                  {isLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4 mr-2" />
                      Send Notification
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>

          {/* Notification Type */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Notification Type</CardTitle>
              <CardDescription>Select the type of notification to send</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {notificationTypes.map((type) => {
                  const IconComponent = type.icon
                  return (
                    <Button
                      key={type.id}
                      variant={notification.type === type.id ? "default" : "outline"}
                      onClick={() => setNotification({ ...notification, type: type.id })}
                      className={`h-auto p-4 flex flex-col items-center space-y-3 ${type.bgColor} hover:shadow-lg transition-all duration-300 transform hover:scale-105 ${
                        notification.type === type.id ? 'ring-2 ring-blue-500' : ''
                      }`}
                    >
                      <div className={`p-3 rounded-lg ${type.bgColor}`}>
                        <IconComponent className={`h-6 w-6 ${type.color}`} />
                      </div>
                      <div className="text-center">
                        <h3 className="font-semibold text-gray-900 dark:text-white">{type.name}</h3>
                      </div>
                    </Button>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Recipients */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Recipients</CardTitle>
              <CardDescription>Select who will receive this notification</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-6">
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Recipient Type</label>
                  <select
                    value={notification.recipientType}
                    onChange={(e) => setNotification({ ...notification, recipientType: e.target.value })}
                    className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    {recipientTypes.map(type => (
                      <option key={type.id} value={type.id}>{type.name}</option>
                    ))}
                  </select>
                </div>

                {notification.recipientType !== 'all' && (
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Recipients</label>
                    <select
                      multiple
                      value={notification.recipients}
                      onChange={(e) => setNotification({ ...notification, recipients: Array.from(e.target.selectedOptions, option => option.value) })}
                      className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    >
                      <option value="user1">John Doe (john@email.com)</option>
                      <option value="user2">Jane Smith (jane@email.com)</option>
                      <option value="user3">Mike Johnson (mike@email.com)</option>
                      <option value="user4">Sarah Wilson (sarah@email.com)</option>
                      <option value="user5">David Brown (david@email.com)</option>
                    </select>
                  </div>
                )}

                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Custom Recipients</label>
                  <Input
                    value={notification.customRecipients}
                    onChange={(e) => setNotification({ ...notification, customRecipients: e.target.value })}
                    placeholder="Enter email addresses or phone numbers (comma separated)"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Notification Content */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Notification Content</CardTitle>
              <CardDescription>Enter the notification details and content</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-6">
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Subject</label>
                  <Input
                    value={notification.subject}
                    onChange={(e) => setNotification({ ...notification, subject: e.target.value })}
                    placeholder="Enter notification subject"
                    required
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Message</label>
                  <textarea
                    value={notification.message}
                    onChange={(e) => setNotification({ ...notification, message: e.target.value })}
                    placeholder="Enter notification message"
                    className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    rows={6}
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Template</label>
                    <select
                      value={notification.template}
                      onChange={(e) => setNotification({ ...notification, template: e.target.value })}
                      className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    >
                      <option value="">Select template (optional)</option>
                      {templates.map(template => (
                        <option key={template.id} value={template.id}>{template.name}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Priority</label>
                    <select
                      value={notification.priority}
                      onChange={(e) => setNotification({ ...notification, priority: e.target.value })}
                      className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    >
                      {priorities.map(priority => (
                        <option key={priority.id} value={priority.id}>{priority.name}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Preview */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Preview</CardTitle>
              <CardDescription>Preview your notification before sending</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Badge className="bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400">
                    {notification.type.toUpperCase()}
                  </Badge>
                  <Badge className="bg-orange-100 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400">
                    {notification.priority.toUpperCase()}
                  </Badge>
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{notification.subject || 'Notification Subject'}</h3>
                <p className="text-gray-700 dark:text-gray-300">{notification.message || 'Notification message will appear here...'}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}
