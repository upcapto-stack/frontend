'use client'

export const dynamic = 'force-dynamic'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft,
  Copy,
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
  Clock,
  Settings,
  RefreshCw,
  Download,
  Share,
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
  TrendingUp} from 'lucide-react'

export default function NotificationTemplates() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [templates, setTemplates] = useState<any[]>([])
  const [newTemplate, setNewTemplate] = useState({
    name: '',
    type: 'email',
    subject: '',
    message: '',
    variables: ''
  })

  // Template Statistics
  const templateStats = [
    {
      title: 'Total Templates',
      value: '25',
      change: '+3',
      trend: 'up',
      icon: Copy,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      title: 'Active Templates',
      value: '20',
      change: '+2',
      trend: 'up',
      icon: Check,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      title: 'Used Today',
      value: '15',
      change: '+5',
      trend: 'up',
      icon: Clock,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    },
    {
      title: 'Success Rate',
      value: '95%',
      change: '+2.1%',
      trend: 'up',
      icon: Target,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    }
  ]

  const templateTypes = [
    { id: 'email', name: 'Email', icon: Mail, color: 'text-blue-600' },
    { id: 'sms', name: 'SMS', icon: MessageSquare, color: 'text-green-600' },
    { id: 'push', name: 'Push', icon: Bell, color: 'text-purple-600' },
    { id: 'broadcast', name: 'Broadcast', icon: Megaphone, color: 'text-orange-600' }
  ]

  // Mock templates data
  useEffect(() => {
    const mockTemplates = [
      {
        id: 1,
        name: 'Welcome Email',
        type: 'email',
        subject: 'Welcome to {{company}} - {{name}}',
        message: 'Dear {{name}}, Welcome to {{company}}! Your employee ID is {{employeeId}}.',
        usedCount: 150,
        successRate: 98,
        status: 'active',
        variables: ['name', 'company', 'employeeId']
      },
      {
        id: 2,
        name: 'Meeting Reminder',
        type: 'sms',
        subject: 'Meeting Reminder',
        message: 'Reminder: {{meetingTitle}} at {{time}} in {{location}}.',
        usedCount: 200,
        successRate: 95,
        status: 'active',
        variables: ['meetingTitle', 'time', 'location']
      },
      {
        id: 3,
        name: 'System Alert',
        type: 'push',
        subject: 'System Alert',
        message: 'System maintenance scheduled for {{date}} at {{time}}.',
        usedCount: 50,
        successRate: 100,
        status: 'active',
        variables: ['date', 'time']
      },
      {
        id: 4,
        name: 'Payroll Notification',
        type: 'email',
        subject: 'Payroll Notification - {{month}}',
        message: 'Your salary for {{month}} has been processed. Amount: {{amount}}',
        usedCount: 300,
        successRate: 97,
        status: 'active',
        variables: ['month', 'amount']
      },
      {
        id: 5,
        name: 'Attendance Alert',
        type: 'sms',
        subject: 'Attendance Alert',
        message: 'You have not checked in today. Please check in at {{location}}.',
        usedCount: 100,
        successRate: 92,
        status: 'active',
        variables: ['location']
      }
    ]
    setTemplates(mockTemplates)
  }, [])

  // Get status color
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
      case 'inactive':
        return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
      case 'draft':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400'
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
        return Copy
    }
  }

  // Create template
  const createTemplate = async () => {
    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      alert('Template created successfully!')
      setNewTemplate({ name: '', type: 'email', subject: '', message: '', variables: '' })
    } catch (error) {
      alert('Failed to create template. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  // View template
  const viewTemplate = (id: number) => {
    router.push(`/notifications/templates/${id}`)
  }

  // Edit template
  const editTemplate = (id: number) => {
    router.push(`/notifications/templates/${id}/edit`)
  }

  // Delete template
  const deleteTemplate = (id: number) => {
    if (confirm('Are you sure you want to delete this template?')) {
      alert('Template deleted successfully!')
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
                  <div className="w-10 h-10 bg-gradient-to-br from-green-600 to-teal-600 rounded-xl flex items-center justify-center">
                    <Copy className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">📝 Notification Templates</h1>
                    <p className="text-gray-600 dark:text-gray-300">Manage notification templates and content</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Button
                  onClick={() => router.push('/notifications/send')}
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Create Template
                </Button>
              </div>
            </div>
          </div>

          {/* Template Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {templateStats.map((stat, index) => {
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

          {/* Create Template */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Create Template</CardTitle>
              <CardDescription>Create a new notification template</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Template Name</label>
                    <Input
                      value={newTemplate.name}
                      onChange={(e) => setNewTemplate({ ...newTemplate, name: e.target.value })}
                      placeholder="Enter template name"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Template Type</label>
                    <select
                      value={newTemplate.type}
                      onChange={(e) => setNewTemplate({ ...newTemplate, type: e.target.value })}
                      className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    >
                      {templateTypes.map(type => (
                        <option key={type.id} value={type.id}>{type.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Subject Template</label>
                  <Input
                    value={newTemplate.subject}
                    onChange={(e) => setNewTemplate({ ...newTemplate, subject: e.target.value })}
                    placeholder="Enter subject template"
                    required
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Message Template</label>
                  <textarea
                    value={newTemplate.message}
                    onChange={(e) => setNewTemplate({ ...newTemplate, message: e.target.value })}
                    placeholder="Enter message template"
                    className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    rows={4}
                    required
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Variables</label>
                  <Input
                    value={newTemplate.variables}
                    onChange={(e) => setNewTemplate({ ...newTemplate, variables: e.target.value })}
                    placeholder="Add variables like {{name}}, {{date}}, {{company}}"
                  />
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Use {'{{'}variable{'}}'} syntax for dynamic content</p>
                </div>

                <Button
                  onClick={createTemplate}
                  disabled={isLoading}
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                >
                  {isLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Creating...
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4 mr-2" />
                      Create Template
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Templates Table */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Templates</CardTitle>
              <CardDescription>Manage your notification templates</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {templates.map((template) => {
                  const TypeIcon = getTypeIcon(template.type)
                  return (
                    <div key={template.id} className="flex items-center justify-between p-4 bg-gray-50/50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100/50 dark:hover:bg-gray-600/50 transition-colors">
                      <div className="flex items-center space-x-4">
                        <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                          <TypeIcon className="h-4 w-4 text-blue-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-white">{template.name}</h3>
                          <p className="text-sm text-gray-500 dark:text-gray-400">{template.type.toUpperCase()} • {template.subject}</p>
                          <p className="text-xs text-gray-400 dark:text-gray-500">Variables: {Array.isArray(template.variables) ? template.variables.join(', ') : 'None'}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-6">
                        <div className="text-right">
                          <p className="text-sm text-gray-500 dark:text-gray-400">Used</p>
                          <p className="font-semibold text-gray-900 dark:text-white">{template.usedCount}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-500 dark:text-gray-400">Success Rate</p>
                          <p className="font-semibold text-gray-900 dark:text-white">{template.successRate}%</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge className={getStatusColor(template.status)}>
                            {template.status.toUpperCase()}
                          </Badge>
                          <div className="flex items-center space-x-2">
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => viewTemplate(template.id)}
                              className="text-blue-600 hover:text-blue-700"
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => editTemplate(template.id)}
                              className="text-green-600 hover:text-green-700"
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => deleteTemplate(template.id)}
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
              
              {templates.length === 0 && (
                <div className="text-center py-12">
                  <Copy className="h-16 w-16 mx-auto mb-3 text-gray-400" />
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No templates found</h3>
                  <p className="text-gray-500 dark:text-gray-400 mb-4">
                    Create your first notification template to get started
                  </p>
                  <Button onClick={() => router.push('/notifications/send')} className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white">
                    <Plus className="h-4 w-4 mr-2" />
                    Create Template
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
