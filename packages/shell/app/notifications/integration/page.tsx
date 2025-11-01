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
  Settings,
  Code,
  Zap,
  Link,
  CheckCircle,
  AlertCircle,
  Clock,
  Eye,
  Plus,
  RefreshCw,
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
  Mail,
  MessageSquare,
  Bell,
  Save} from 'lucide-react'

export default function NotificationIntegration() {
  const router = useRouter()
  const [isConnecting, setIsConnecting] = useState(false)
  const [selectedIntegration, setSelectedIntegration] = useState('webhook')
  const [selectedChannel, setSelectedChannel] = useState('email')
  const [selectedProvider, setSelectedProvider] = useState('sendgrid')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [selectedType, setSelectedType] = useState('all')
  const [selectedFormat, setSelectedFormat] = useState('json')

  // Integration Types
  const integrationTypes = [
    {
      id: 'webhook',
      name: 'Webhook Integration',
      description: 'Connect with external systems via webhooks',
      icon: Link,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      id: 'api',
      name: 'API Integration',
      description: 'Integrate with REST APIs and services',
      icon: Code,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      id: 'sdk',
      name: 'SDK Integration',
      description: 'Use our SDKs for seamless integration',
      icon: Zap,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      id: 'plugin',
      name: 'Plugin Integration',
      description: 'Install plugins for popular platforms',
      icon: Settings,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  // Available Integrations
  const availableIntegrations = [
    {
      id: 1,
      name: 'SendGrid',
      description: 'Email delivery service',
      type: 'Email',
      status: 'connected',
      icon: Mail,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      id: 2,
      name: 'Twilio',
      description: 'SMS and voice messaging',
      type: 'SMS',
      status: 'connected',
      icon: MessageSquare,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      id: 3,
      name: 'Firebase',
      description: 'Push notifications for mobile',
      type: 'Push',
      status: 'connected',
      icon: Bell,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    },
    {
      id: 4,
      name: 'Slack',
      description: 'Team communication platform',
      type: 'Chat',
      status: 'connected',
      icon: MessageSquare,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      id: 5,
      name: 'Discord',
      description: 'Gaming and community platform',
      type: 'Chat',
      status: 'available',
      icon: MessageSquare,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50 dark:bg-indigo-900/20'
    },
    {
      id: 6,
      name: 'Microsoft Teams',
      description: 'Business communication platform',
      type: 'Chat',
      status: 'available',
      icon: MessageSquare,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      id: 7,
      name: 'WhatsApp Business',
      description: 'Business messaging platform',
      type: 'SMS',
      status: 'available',
      icon: MessageSquare,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      id: 8,
      name: 'Telegram',
      description: 'Secure messaging platform',
      type: 'SMS',
      status: 'available',
      icon: MessageSquare,
      color: 'text-cyan-600',
      bgColor: 'bg-cyan-50 dark:bg-cyan-900/20'
    }
  ]

  // Integration Statistics
  const integrationStats = [
    {
      name: 'Total Integrations',
      value: '8',
      change: '+2 this month',
      icon: Link,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      name: 'Active Integrations',
      value: '4',
      change: '+1 this week',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      name: 'Failed Integrations',
      value: '0',
      change: 'No failures',
      icon: AlertCircle,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20'
    },
    {
      name: 'API Calls Today',
      value: '1,250',
      change: '+15% from yesterday',
      icon: Activity,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    }
  ]

  // Get status color
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'connected':
        return 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
      case 'available':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400'
      case 'failed':
        return 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'
      case 'pending':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400'
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
    }
  }

  // Connect integration
  const connectIntegration = async (integrationId: number) => {
    setIsConnecting(true)
    try {
      // Simulate connection
      await new Promise(resolve => setTimeout(resolve, 2000))
      alert('Integration connected successfully!')
    } catch (error) {
      alert('Failed to connect integration. Please try again.')
    } finally {
      setIsConnecting(false)
    }
  }

  // Disconnect integration
  const disconnectIntegration = (integrationId: number) => {
    if (confirm('Are you sure you want to disconnect this integration?')) {
      alert(`Integration ${integrationId} disconnected`)
    }
  }

  // Test integration
  const testIntegration = (integrationId: number) => {
    alert(`Testing integration ${integrationId}...`)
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
                  <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center">
                    <Settings className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">🔗 Notification Integration</h1>
                    <p className="text-gray-600 dark:text-gray-300">Connect and manage notification integrations</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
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
  Settings,
  Code,
  Zap,
  Link,
  CheckCircle,
  AlertCircle,
  Clock,
  Eye,
  Plus,
  RefreshCw,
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
  Mail,
  MessageSquare,
  Bell,
  Save} from 'lucide-react'

export default function NotificationIntegration() {
  const router = useRouter()
  const [isConnecting, setIsConnecting] = useState(false)
  const [selectedIntegration, setSelectedIntegration] = useState('webhook')
  const [selectedChannel, setSelectedChannel] = useState('email')
  const [selectedProvider, setSelectedProvider] = useState('sendgrid')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [selectedType, setSelectedType] = useState('all')
  const [selectedFormat, setSelectedFormat] = useState('json')

  // Integration Types
  const integrationTypes = [
    {
      id: 'webhook',
      name: 'Webhook Integration',
      description: 'Connect with external systems via webhooks',
      icon: Link,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      id: 'api',
      name: 'API Integration',
      description: 'Integrate with REST APIs and services',
      icon: Code,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      id: 'sdk',
      name: 'SDK Integration',
      description: 'Use our SDKs for seamless integration',
      icon: Zap,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      id: 'plugin',
      name: 'Plugin Integration',
      description: 'Install plugins for popular platforms',
      icon: Settings,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  // Available Integrations
  const availableIntegrations = [
    {
      id: 1,
      name: 'SendGrid',
      description: 'Email delivery service',
      type: 'Email',
      status: 'connected',
      icon: Mail,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      id: 2,
      name: 'Twilio',
      description: 'SMS and voice messaging',
      type: 'SMS',
      status: 'connected',
      icon: MessageSquare,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      id: 3,
      name: 'Firebase',
      description: 'Push notifications for mobile',
      type: 'Push',
      status: 'connected',
      icon: Bell,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    },
    {
      id: 4,
      name: 'Slack',
      description: 'Team communication platform',
      type: 'Chat',
      status: 'connected',
      icon: MessageSquare,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      id: 5,
      name: 'Discord',
      description: 'Gaming and community platform',
      type: 'Chat',
      status: 'available',
      icon: MessageSquare,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50 dark:bg-indigo-900/20'
    },
    {
      id: 6,
      name: 'Microsoft Teams',
      description: 'Business communication platform',
      type: 'Chat',
      status: 'available',
      icon: MessageSquare,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      id: 7,
      name: 'WhatsApp Business',
      description: 'Business messaging platform',
      type: 'SMS',
      status: 'available',
      icon: MessageSquare,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      id: 8,
      name: 'Telegram',
      description: 'Secure messaging platform',
      type: 'SMS',
      status: 'available',
      icon: MessageSquare,
      color: 'text-cyan-600',
      bgColor: 'bg-cyan-50 dark:bg-cyan-900/20'
    }
  ]

  // Integration Statistics
  const integrationStats = [
    {
      name: 'Total Integrations',
      value: '8',
      change: '+2 this month',
      icon: Link,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      name: 'Active Integrations',
      value: '4',
      change: '+1 this week',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      name: 'Failed Integrations',
      value: '0',
      change: 'No failures',
      icon: AlertCircle,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20'
    },
    {
      name: 'API Calls Today',
      value: '1,250',
      change: '+15% from yesterday',
      icon: Activity,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    }
  ]

  // Get status color
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'connected':
        return 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
      case 'available':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400'
      case 'failed':
        return 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'
      case 'pending':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400'
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
    }
  }

  // Connect integration
  const connectIntegration = async (integrationId: number) => {
    setIsConnecting(true)
    try {
      // Simulate connection
      await new Promise(resolve => setTimeout(resolve, 2000))
      alert('Integration connected successfully!')
    } catch (error) {
      alert('Failed to connect integration. Please try again.')
    } finally {
      setIsConnecting(false)
    }
  }

  // Disconnect integration
  const disconnectIntegration = (integrationId: number) => {
    if (confirm('Are you sure you want to disconnect this integration?')) {
      alert(`Integration ${integrationId} disconnected`)
    }
  }

  // Test integration
  const testIntegration = (integrationId: number) => {
    alert(`Testing integration ${integrationId}...`)
  }

  
  const handleRefreshCwclassNameh4w4spanRefreshspan = () => {
    console.log('<RefreshCw className="h-4 w-4" />
                  <span>Refresh</span> clicked');
    // TODO: Implement <RefreshCw className="h-4 w-4" />
                  <span>Refresh</span> functionality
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
                  <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center">
                    <Settings className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">🔗 Notification Integration</h1>
                    <p className="text-gray-600 dark:text-gray-300">Connect and manage notification integrations</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Buttonvariant="outline" className="flex items-center space-x-2" onClick={handleRefreshCwclassNameh4w4spanRefreshspan}>
                  <RefreshCw className="h-4 w-4" />
                  <span>Refresh</span>
                </Button>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Integration
                </Button>
              </div>
            </div>
          </div>

          {/* Integration Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {integrationStats.map((stat, index) => {
              const IconComponent = stat.icon
              return (
                <Card key={index} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-300">{stat.name}</p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{stat.change}</p>
                      </div>
                      <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                        <IconComponent className={`h-6 w-6 ${stat.color}`} />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Integration Types */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Integration Types</CardTitle>
              <CardDescription>Choose the type of integration you want to set up</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {integrationTypes.map((type) => {
                  const IconComponent = type.icon
                  return (
                    <Button
                      key={type.id}
                      variant="ghost"
                      onClick={() => setSelectedIntegration(type.id)}
                      className={`h-auto p-4 flex flex-col items-center space-y-3 ${type.bgColor} hover:shadow-lg transition-all duration-300 transform hover:scale-105 ${
                        selectedIntegration === type.id ? 'ring-2 ring-blue-500' : ''
                      }`}
                    >
                      <div className={`p-3 rounded-lg ${type.bgColor}`}>
                        <IconComponent className={`h-6 w-6 ${type.color}`} />
                      </div>
                      <div className="text-center">
                        <h3 className="font-semibold text-gray-900 dark:text-white">{type.name}</h3>
                        <p className="text-xs text-gray-600 dark:text-gray-300">{type.description}</p>
                      </div>
                    </Button>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Available Integrations */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Available Integrations</CardTitle>
              <CardDescription>Connect with popular services and platforms</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {availableIntegrations.map((integration) => {
                  const IconComponent = integration.icon
                  return (
                    <Card key={integration.id} className="bg-gray-50/50 dark:bg-gray-700/50 hover:bg-gray-100/50 dark:hover:bg-gray-600/50 transition-colors">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-3">
                          <div className={`p-2 rounded-lg ${integration.bgColor}`}>
                            <IconComponent className={`h-5 w-5 ${integration.color}`} />
                          </div>
                          <Badge className={getStatusColor(integration.status)}>
                            {integration.status.toUpperCase()}
                          </Badge>
                        </div>
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-1">{integration.name}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">{integration.description}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">{integration.type}</p>
                        <div className="flex space-x-2">
                          {integration.status === 'connected' ? (
                            <>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => testIntegration(integration.id)}
                                className="flex-1"
                              >
                                Test
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => disconnectIntegration(integration.id)}
                                className="flex-1 text-red-600 hover:text-red-700"
                              >
                                Disconnect
                              </Button>
                            </>
                          ) : (
                            <Button
                              size="sm"
                              onClick={() => connectIntegration(integration.id)}
                              disabled={isConnecting}
                              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                            >
                              {isConnecting ? (
                                <>
                                  <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-white mr-1"></div>
                                  Connecting...
                                </>
                              ) : (
                                'Connect'
                              )}
                            </Button>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Integration Configuration */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Integration Configuration</CardTitle>
              <CardDescription>Configure your notification integrations</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Integration Type</label>
                    <select
                      value={selectedIntegration}
                      onChange={(e) => setSelectedIntegration(e.target.value)}
                      className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    >
                      <option value="webhook">Webhook Integration</option>
                      <option value="api">API Integration</option>
                      <option value="sdk">SDK Integration</option>
                      <option value="plugin">Plugin Integration</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Channel</label>
                    <select
                      value={selectedChannel}
                      onChange={(e) => setSelectedChannel(e.target.value)}
                      className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    >
                      <option value="email">Email</option>
                      <option value="sms">SMS</option>
                      <option value="push">Push</option>
                      <option value="chat">Chat</option>
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Provider</label>
                    <select
                      value={selectedProvider}
                      onChange={(e) => setSelectedProvider(e.target.value)}
                      className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    >
                      <option value="sendgrid">SendGrid</option>
                      <option value="twilio">Twilio</option>
                      <option value="firebase">Firebase</option>
                      <option value="slack">Slack</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Format</label>
                    <select
                      value={selectedFormat}
                      onChange={(e) => setSelectedFormat(e.target.value)}
                      className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    >
                      <option value="json">JSON</option>
                      <option value="xml">XML</option>
                      <option value="form">Form Data</option>
                      <option value="text">Plain Text</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Webhook URL</label>
                  <Input
                    type="url"
                    placeholder="https://your-domain.com/webhook"
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">API Key</label>
                  <Input
                    type="password"
                    placeholder="Enter your API key"
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Secret Key</label>
                  <Input
                    type="password"
                    placeholder="Enter your secret key"
                    className="w-full"
                  />
                </div>
                <div className="flex space-x-4">
                  <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white">
                    <Check className="h-4 w-4 mr-2" />
                    Save Configuration
                  </Button>
                  <Button variant="outline" className="flex items-center space-x-2">
                    <ExternalLink className="h-4 w-4" />
                    <span>Test Connection</span>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}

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
  Settings,
  Code,
  Zap,
  Link,
  CheckCircle,
  AlertCircle,
  Clock,
  Eye,
  Plus,
  RefreshCw,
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
  Mail,
  MessageSquare,
  Bell,
  Save} from 'lucide-react'

export default function NotificationIntegration() {
  const router = useRouter()
  const [isConnecting, setIsConnecting] = useState(false)
  const [selectedIntegration, setSelectedIntegration] = useState('webhook')
  const [selectedChannel, setSelectedChannel] = useState('email')
  const [selectedProvider, setSelectedProvider] = useState('sendgrid')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [selectedType, setSelectedType] = useState('all')
  const [selectedFormat, setSelectedFormat] = useState('json')

  // Integration Types
  const integrationTypes = [
    {
      id: 'webhook',
      name: 'Webhook Integration',
      description: 'Connect with external systems via webhooks',
      icon: Link,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      id: 'api',
      name: 'API Integration',
      description: 'Integrate with REST APIs and services',
      icon: Code,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      id: 'sdk',
      name: 'SDK Integration',
      description: 'Use our SDKs for seamless integration',
      icon: Zap,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      id: 'plugin',
      name: 'Plugin Integration',
      description: 'Install plugins for popular platforms',
      icon: Settings,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  // Available Integrations
  const availableIntegrations = [
    {
      id: 1,
      name: 'SendGrid',
      description: 'Email delivery service',
      type: 'Email',
      status: 'connected',
      icon: Mail,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      id: 2,
      name: 'Twilio',
      description: 'SMS and voice messaging',
      type: 'SMS',
      status: 'connected',
      icon: MessageSquare,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      id: 3,
      name: 'Firebase',
      description: 'Push notifications for mobile',
      type: 'Push',
      status: 'connected',
      icon: Bell,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    },
    {
      id: 4,
      name: 'Slack',
      description: 'Team communication platform',
      type: 'Chat',
      status: 'connected',
      icon: MessageSquare,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      id: 5,
      name: 'Discord',
      description: 'Gaming and community platform',
      type: 'Chat',
      status: 'available',
      icon: MessageSquare,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50 dark:bg-indigo-900/20'
    },
    {
      id: 6,
      name: 'Microsoft Teams',
      description: 'Business communication platform',
      type: 'Chat',
      status: 'available',
      icon: MessageSquare,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      id: 7,
      name: 'WhatsApp Business',
      description: 'Business messaging platform',
      type: 'SMS',
      status: 'available',
      icon: MessageSquare,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      id: 8,
      name: 'Telegram',
      description: 'Secure messaging platform',
      type: 'SMS',
      status: 'available',
      icon: MessageSquare,
      color: 'text-cyan-600',
      bgColor: 'bg-cyan-50 dark:bg-cyan-900/20'
    }
  ]

  // Integration Statistics
  const integrationStats = [
    {
      name: 'Total Integrations',
      value: '8',
      change: '+2 this month',
      icon: Link,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      name: 'Active Integrations',
      value: '4',
      change: '+1 this week',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      name: 'Failed Integrations',
      value: '0',
      change: 'No failures',
      icon: AlertCircle,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20'
    },
    {
      name: 'API Calls Today',
      value: '1,250',
      change: '+15% from yesterday',
      icon: Activity,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    }
  ]

  // Get status color
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'connected':
        return 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
      case 'available':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400'
      case 'failed':
        return 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'
      case 'pending':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400'
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
    }
  }

  // Connect integration
  const connectIntegration = async (integrationId: number) => {
    setIsConnecting(true)
    try {
      // Simulate connection
      await new Promise(resolve => setTimeout(resolve, 2000))
      alert('Integration connected successfully!')
    } catch (error) {
      alert('Failed to connect integration. Please try again.')
    } finally {
      setIsConnecting(false)
    }
  }

  // Disconnect integration
  const disconnectIntegration = (integrationId: number) => {
    if (confirm('Are you sure you want to disconnect this integration?')) {
      alert(`Integration ${integrationId} disconnected`)
    }
  }

  // Test integration
  const testIntegration = (integrationId: number) => {
    alert(`Testing integration ${integrationId}...`)
  }

  
  const handlePlusclassNameh4w4mr2AddIntegration = () => {
    console.log('<Plus className="h-4 w-4 mr-2" />
                  Add Integration clicked');
    // TODO: Implement <Plus className="h-4 w-4 mr-2" />
                  Add Integration functionality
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
                  <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center">
                    <Settings className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">🔗 Notification Integration</h1>
                    <p className="text-gray-600 dark:text-gray-300">Connect and manage notification integrations</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Button variant="outline" className="flex items-center space-x-2">
                  <RefreshCw className="h-4 w-4" />
                  <span>Refresh</span>
                </Button>
                <ButtonclassName="bg-blue-600 hover:bg-blue-700 text-white" onClick={handlePlusclassNameh4w4mr2AddIntegration}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Integration
                </Button>
              </div>
            </div>
          </div>

          {/* Integration Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {integrationStats.map((stat, index) => {
              const IconComponent = stat.icon
              return (
                <Card key={index} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-300">{stat.name}</p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{stat.change}</p>
                      </div>
                      <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                        <IconComponent className={`h-6 w-6 ${stat.color}`} />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Integration Types */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Integration Types</CardTitle>
              <CardDescription>Choose the type of integration you want to set up</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {integrationTypes.map((type) => {
                  const IconComponent = type.icon
                  return (
                    <Button
                      key={type.id}
                      variant="ghost"
                      onClick={() => setSelectedIntegration(type.id)}
                      className={`h-auto p-4 flex flex-col items-center space-y-3 ${type.bgColor} hover:shadow-lg transition-all duration-300 transform hover:scale-105 ${
                        selectedIntegration === type.id ? 'ring-2 ring-blue-500' : ''
                      }`}
                    >
                      <div className={`p-3 rounded-lg ${type.bgColor}`}>
                        <IconComponent className={`h-6 w-6 ${type.color}`} />
                      </div>
                      <div className="text-center">
                        <h3 className="font-semibold text-gray-900 dark:text-white">{type.name}</h3>
                        <p className="text-xs text-gray-600 dark:text-gray-300">{type.description}</p>
                      </div>
                    </Button>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Available Integrations */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Available Integrations</CardTitle>
              <CardDescription>Connect with popular services and platforms</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {availableIntegrations.map((integration) => {
                  const IconComponent = integration.icon
                  return (
                    <Card key={integration.id} className="bg-gray-50/50 dark:bg-gray-700/50 hover:bg-gray-100/50 dark:hover:bg-gray-600/50 transition-colors">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-3">
                          <div className={`p-2 rounded-lg ${integration.bgColor}`}>
                            <IconComponent className={`h-5 w-5 ${integration.color}`} />
                          </div>
                          <Badge className={getStatusColor(integration.status)}>
                            {integration.status.toUpperCase()}
                          </Badge>
                        </div>
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-1">{integration.name}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">{integration.description}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">{integration.type}</p>
                        <div className="flex space-x-2">
                          {integration.status === 'connected' ? (
                            <>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => testIntegration(integration.id)}
                                className="flex-1"
                              >
                                Test
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => disconnectIntegration(integration.id)}
                                className="flex-1 text-red-600 hover:text-red-700"
                              >
                                Disconnect
                              </Button>
                            </>
                          ) : (
                            <Button
                              size="sm"
                              onClick={() => connectIntegration(integration.id)}
                              disabled={isConnecting}
                              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                            >
                              {isConnecting ? (
                                <>
                                  <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-white mr-1"></div>
                                  Connecting...
                                </>
                              ) : (
                                'Connect'
                              )}
                            </Button>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Integration Configuration */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Integration Configuration</CardTitle>
              <CardDescription>Configure your notification integrations</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Integration Type</label>
                    <select
                      value={selectedIntegration}
                      onChange={(e) => setSelectedIntegration(e.target.value)}
                      className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    >
                      <option value="webhook">Webhook Integration</option>
                      <option value="api">API Integration</option>
                      <option value="sdk">SDK Integration</option>
                      <option value="plugin">Plugin Integration</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Channel</label>
                    <select
                      value={selectedChannel}
                      onChange={(e) => setSelectedChannel(e.target.value)}
                      className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    >
                      <option value="email">Email</option>
                      <option value="sms">SMS</option>
                      <option value="push">Push</option>
                      <option value="chat">Chat</option>
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Provider</label>
                    <select
                      value={selectedProvider}
                      onChange={(e) => setSelectedProvider(e.target.value)}
                      className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    >
                      <option value="sendgrid">SendGrid</option>
                      <option value="twilio">Twilio</option>
                      <option value="firebase">Firebase</option>
                      <option value="slack">Slack</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Format</label>
                    <select
                      value={selectedFormat}
                      onChange={(e) => setSelectedFormat(e.target.value)}
                      className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    >
                      <option value="json">JSON</option>
                      <option value="xml">XML</option>
                      <option value="form">Form Data</option>
                      <option value="text">Plain Text</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Webhook URL</label>
                  <Input
                    type="url"
                    placeholder="https://your-domain.com/webhook"
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">API Key</label>
                  <Input
                    type="password"
                    placeholder="Enter your API key"
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Secret Key</label>
                  <Input
                    type="password"
                    placeholder="Enter your secret key"
                    className="w-full"
                  />
                </div>
                <div className="flex space-x-4">
                  <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white">
                    <Check className="h-4 w-4 mr-2" />
                    Save Configuration
                  </Button>
                  <Button variant="outline" className="flex items-center space-x-2">
                    <ExternalLink className="h-4 w-4" />
                    <span>Test Connection</span>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}

              </div>
            </div>
          </div>

          {/* Integration Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {integrationStats.map((stat, index) => {
              const IconComponent = stat.icon
              return (
                <Card key={index} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-300">{stat.name}</p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{stat.change}</p>
                      </div>
                      <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                        <IconComponent className={`h-6 w-6 ${stat.color}`} />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Integration Types */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Integration Types</CardTitle>
              <CardDescription>Choose the type of integration you want to set up</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {integrationTypes.map((type) => {
                  const IconComponent = type.icon
                  return (
                    <Button
                      key={type.id}
                      variant="ghost"
                      onClick={() => setSelectedIntegration(type.id)}
                      className={`h-auto p-4 flex flex-col items-center space-y-3 ${type.bgColor} hover:shadow-lg transition-all duration-300 transform hover:scale-105 ${
                        selectedIntegration === type.id ? 'ring-2 ring-blue-500' : ''
                      }`}
                    >
                      <div className={`p-3 rounded-lg ${type.bgColor}`}>
                        <IconComponent className={`h-6 w-6 ${type.color}`} />
                      </div>
                      <div className="text-center">
                        <h3 className="font-semibold text-gray-900 dark:text-white">{type.name}</h3>
                        <p className="text-xs text-gray-600 dark:text-gray-300">{type.description}</p>
                      </div>
                    </Button>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Available Integrations */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Available Integrations</CardTitle>
              <CardDescription>Connect with popular services and platforms</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {availableIntegrations.map((integration) => {
                  const IconComponent = integration.icon
                  return (
                    <Card key={integration.id} className="bg-gray-50/50 dark:bg-gray-700/50 hover:bg-gray-100/50 dark:hover:bg-gray-600/50 transition-colors">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-3">
                          <div className={`p-2 rounded-lg ${integration.bgColor}`}>
                            <IconComponent className={`h-5 w-5 ${integration.color}`} />
                          </div>
                          <Badge className={getStatusColor(integration.status)}>
                            {integration.status.toUpperCase()}
                          </Badge>
                        </div>
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-1">{integration.name}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">{integration.description}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">{integration.type}</p>
                        <div className="flex space-x-2">
                          {integration.status === 'connected' ? (
                            <>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => testIntegration(integration.id)}
                                className="flex-1"
                              >
                                Test
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => disconnectIntegration(integration.id)}
                                className="flex-1 text-red-600 hover:text-red-700"
                              >
                                Disconnect
                              </Button>
                            </>
                          ) : (
                            <Button
                              size="sm"
                              onClick={() => connectIntegration(integration.id)}
                              disabled={isConnecting}
                              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                            >
                              {isConnecting ? (
                                <>
                                  <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-white mr-1"></div>
                                  Connecting...
                                </>
                              ) : (
                                'Connect'
                              )}
                            </Button>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Integration Configuration */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Integration Configuration</CardTitle>
              <CardDescription>Configure your notification integrations</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Integration Type</label>
                    <select
                      value={selectedIntegration}
                      onChange={(e) => setSelectedIntegration(e.target.value)}
                      className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    >
                      <option value="webhook">Webhook Integration</option>
                      <option value="api">API Integration</option>
                      <option value="sdk">SDK Integration</option>
                      <option value="plugin">Plugin Integration</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Channel</label>
                    <select
                      value={selectedChannel}
                      onChange={(e) => setSelectedChannel(e.target.value)}
                      className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    >
                      <option value="email">Email</option>
                      <option value="sms">SMS</option>
                      <option value="push">Push</option>
                      <option value="chat">Chat</option>
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Provider</label>
                    <select
                      value={selectedProvider}
                      onChange={(e) => setSelectedProvider(e.target.value)}
                      className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    >
                      <option value="sendgrid">SendGrid</option>
                      <option value="twilio">Twilio</option>
                      <option value="firebase">Firebase</option>
                      <option value="slack">Slack</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Format</label>
                    <select
                      value={selectedFormat}
                      onChange={(e) => setSelectedFormat(e.target.value)}
                      className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    >
                      <option value="json">JSON</option>
                      <option value="xml">XML</option>
                      <option value="form">Form Data</option>
                      <option value="text">Plain Text</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Webhook URL</label>
                  <Input
                    type="url"
                    placeholder="https://your-domain.com/webhook"
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">API Key</label>
                  <Input
                    type="password"
                    placeholder="Enter your API key"
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Secret Key</label>
                  <Input
                    type="password"
                    placeholder="Enter your secret key"
                    className="w-full"
                  />
                </div>
                <div className="flex space-x-4">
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
  Settings,
  Code,
  Zap,
  Link,
  CheckCircle,
  AlertCircle,
  Clock,
  Eye,
  Plus,
  RefreshCw,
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
  Mail,
  MessageSquare,
  Bell,
  Save} from 'lucide-react'

export default function NotificationIntegration() {
  const router = useRouter()
  const [isConnecting, setIsConnecting] = useState(false)
  const [selectedIntegration, setSelectedIntegration] = useState('webhook')
  const [selectedChannel, setSelectedChannel] = useState('email')
  const [selectedProvider, setSelectedProvider] = useState('sendgrid')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [selectedType, setSelectedType] = useState('all')
  const [selectedFormat, setSelectedFormat] = useState('json')

  // Integration Types
  const integrationTypes = [
    {
      id: 'webhook',
      name: 'Webhook Integration',
      description: 'Connect with external systems via webhooks',
      icon: Link,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      id: 'api',
      name: 'API Integration',
      description: 'Integrate with REST APIs and services',
      icon: Code,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      id: 'sdk',
      name: 'SDK Integration',
      description: 'Use our SDKs for seamless integration',
      icon: Zap,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      id: 'plugin',
      name: 'Plugin Integration',
      description: 'Install plugins for popular platforms',
      icon: Settings,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  // Available Integrations
  const availableIntegrations = [
    {
      id: 1,
      name: 'SendGrid',
      description: 'Email delivery service',
      type: 'Email',
      status: 'connected',
      icon: Mail,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      id: 2,
      name: 'Twilio',
      description: 'SMS and voice messaging',
      type: 'SMS',
      status: 'connected',
      icon: MessageSquare,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      id: 3,
      name: 'Firebase',
      description: 'Push notifications for mobile',
      type: 'Push',
      status: 'connected',
      icon: Bell,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    },
    {
      id: 4,
      name: 'Slack',
      description: 'Team communication platform',
      type: 'Chat',
      status: 'connected',
      icon: MessageSquare,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      id: 5,
      name: 'Discord',
      description: 'Gaming and community platform',
      type: 'Chat',
      status: 'available',
      icon: MessageSquare,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50 dark:bg-indigo-900/20'
    },
    {
      id: 6,
      name: 'Microsoft Teams',
      description: 'Business communication platform',
      type: 'Chat',
      status: 'available',
      icon: MessageSquare,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      id: 7,
      name: 'WhatsApp Business',
      description: 'Business messaging platform',
      type: 'SMS',
      status: 'available',
      icon: MessageSquare,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      id: 8,
      name: 'Telegram',
      description: 'Secure messaging platform',
      type: 'SMS',
      status: 'available',
      icon: MessageSquare,
      color: 'text-cyan-600',
      bgColor: 'bg-cyan-50 dark:bg-cyan-900/20'
    }
  ]

  // Integration Statistics
  const integrationStats = [
    {
      name: 'Total Integrations',
      value: '8',
      change: '+2 this month',
      icon: Link,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      name: 'Active Integrations',
      value: '4',
      change: '+1 this week',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      name: 'Failed Integrations',
      value: '0',
      change: 'No failures',
      icon: AlertCircle,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20'
    },
    {
      name: 'API Calls Today',
      value: '1,250',
      change: '+15% from yesterday',
      icon: Activity,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    }
  ]

  // Get status color
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'connected':
        return 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
      case 'available':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400'
      case 'failed':
        return 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'
      case 'pending':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400'
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
    }
  }

  // Connect integration
  const connectIntegration = async (integrationId: number) => {
    setIsConnecting(true)
    try {
      // Simulate connection
      await new Promise(resolve => setTimeout(resolve, 2000))
      alert('Integration connected successfully!')
    } catch (error) {
      alert('Failed to connect integration. Please try again.')
    } finally {
      setIsConnecting(false)
    }
  }

  // Disconnect integration
  const disconnectIntegration = (integrationId: number) => {
    if (confirm('Are you sure you want to disconnect this integration?')) {
      alert(`Integration ${integrationId} disconnected`)
    }
  }

  // Test integration
  const testIntegration = (integrationId: number) => {
    alert(`Testing integration ${integrationId}...`)
  }

  
  const handleCheckclassNameh4w4mr2SaveConfiguration = () => {
    console.log('<Check className="h-4 w-4 mr-2" />
                    Save Configuration clicked');
    // TODO: Implement <Check className="h-4 w-4 mr-2" />
                    Save Configuration functionality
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
                  <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center">
                    <Settings className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">🔗 Notification Integration</h1>
                    <p className="text-gray-600 dark:text-gray-300">Connect and manage notification integrations</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Button variant="outline" className="flex items-center space-x-2">
                  <RefreshCw className="h-4 w-4" />
                  <span>Refresh</span>
                </Button>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Integration
                </Button>
              </div>
            </div>
          </div>

          {/* Integration Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {integrationStats.map((stat, index) => {
              const IconComponent = stat.icon
              return (
                <Card key={index} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-300">{stat.name}</p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{stat.change}</p>
                      </div>
                      <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                        <IconComponent className={`h-6 w-6 ${stat.color}`} />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Integration Types */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Integration Types</CardTitle>
              <CardDescription>Choose the type of integration you want to set up</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {integrationTypes.map((type) => {
                  const IconComponent = type.icon
                  return (
                    <Button
                      key={type.id}
                      variant="ghost"
                      onClick={() => setSelectedIntegration(type.id)}
                      className={`h-auto p-4 flex flex-col items-center space-y-3 ${type.bgColor} hover:shadow-lg transition-all duration-300 transform hover:scale-105 ${
                        selectedIntegration === type.id ? 'ring-2 ring-blue-500' : ''
                      }`}
                    >
                      <div className={`p-3 rounded-lg ${type.bgColor}`}>
                        <IconComponent className={`h-6 w-6 ${type.color}`} />
                      </div>
                      <div className="text-center">
                        <h3 className="font-semibold text-gray-900 dark:text-white">{type.name}</h3>
                        <p className="text-xs text-gray-600 dark:text-gray-300">{type.description}</p>
                      </div>
                    </Button>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Available Integrations */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Available Integrations</CardTitle>
              <CardDescription>Connect with popular services and platforms</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {availableIntegrations.map((integration) => {
                  const IconComponent = integration.icon
                  return (
                    <Card key={integration.id} className="bg-gray-50/50 dark:bg-gray-700/50 hover:bg-gray-100/50 dark:hover:bg-gray-600/50 transition-colors">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-3">
                          <div className={`p-2 rounded-lg ${integration.bgColor}`}>
                            <IconComponent className={`h-5 w-5 ${integration.color}`} />
                          </div>
                          <Badge className={getStatusColor(integration.status)}>
                            {integration.status.toUpperCase()}
                          </Badge>
                        </div>
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-1">{integration.name}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">{integration.description}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">{integration.type}</p>
                        <div className="flex space-x-2">
                          {integration.status === 'connected' ? (
                            <>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => testIntegration(integration.id)}
                                className="flex-1"
                              >
                                Test
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => disconnectIntegration(integration.id)}
                                className="flex-1 text-red-600 hover:text-red-700"
                              >
                                Disconnect
                              </Button>
                            </>
                          ) : (
                            <Button
                              size="sm"
                              onClick={() => connectIntegration(integration.id)}
                              disabled={isConnecting}
                              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                            >
                              {isConnecting ? (
                                <>
                                  <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-white mr-1"></div>
                                  Connecting...
                                </>
                              ) : (
                                'Connect'
                              )}
                            </Button>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Integration Configuration */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Integration Configuration</CardTitle>
              <CardDescription>Configure your notification integrations</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Integration Type</label>
                    <select
                      value={selectedIntegration}
                      onChange={(e) => setSelectedIntegration(e.target.value)}
                      className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    >
                      <option value="webhook">Webhook Integration</option>
                      <option value="api">API Integration</option>
                      <option value="sdk">SDK Integration</option>
                      <option value="plugin">Plugin Integration</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Channel</label>
                    <select
                      value={selectedChannel}
                      onChange={(e) => setSelectedChannel(e.target.value)}
                      className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    >
                      <option value="email">Email</option>
                      <option value="sms">SMS</option>
                      <option value="push">Push</option>
                      <option value="chat">Chat</option>
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Provider</label>
                    <select
                      value={selectedProvider}
                      onChange={(e) => setSelectedProvider(e.target.value)}
                      className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    >
                      <option value="sendgrid">SendGrid</option>
                      <option value="twilio">Twilio</option>
                      <option value="firebase">Firebase</option>
                      <option value="slack">Slack</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Format</label>
                    <select
                      value={selectedFormat}
                      onChange={(e) => setSelectedFormat(e.target.value)}
                      className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    >
                      <option value="json">JSON</option>
                      <option value="xml">XML</option>
                      <option value="form">Form Data</option>
                      <option value="text">Plain Text</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Webhook URL</label>
                  <Input
                    type="url"
                    placeholder="https://your-domain.com/webhook"
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">API Key</label>
                  <Input
                    type="password"
                    placeholder="Enter your API key"
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Secret Key</label>
                  <Input
                    type="password"
                    placeholder="Enter your secret key"
                    className="w-full"
                  />
                </div>
                <div className="flex space-x-4">
                  <ButtonclassName="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white" onClick={handleCheckclassNameh4w4mr2SaveConfiguration}>
                    <Check className="h-4 w-4 mr-2" />
                    Save Configuration
                  </Button>
                  <Button variant="outline" className="flex items-center space-x-2">
                    <ExternalLink className="h-4 w-4" />
                    <span>Test Connection</span>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}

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
  Settings,
  Code,
  Zap,
  Link,
  CheckCircle,
  AlertCircle,
  Clock,
  Eye,
  Plus,
  RefreshCw,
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
  Mail,
  MessageSquare,
  Bell,
  Save} from 'lucide-react'

export default function NotificationIntegration() {
  const router = useRouter()
  const [isConnecting, setIsConnecting] = useState(false)
  const [selectedIntegration, setSelectedIntegration] = useState('webhook')
  const [selectedChannel, setSelectedChannel] = useState('email')
  const [selectedProvider, setSelectedProvider] = useState('sendgrid')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [selectedType, setSelectedType] = useState('all')
  const [selectedFormat, setSelectedFormat] = useState('json')

  // Integration Types
  const integrationTypes = [
    {
      id: 'webhook',
      name: 'Webhook Integration',
      description: 'Connect with external systems via webhooks',
      icon: Link,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      id: 'api',
      name: 'API Integration',
      description: 'Integrate with REST APIs and services',
      icon: Code,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      id: 'sdk',
      name: 'SDK Integration',
      description: 'Use our SDKs for seamless integration',
      icon: Zap,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      id: 'plugin',
      name: 'Plugin Integration',
      description: 'Install plugins for popular platforms',
      icon: Settings,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  // Available Integrations
  const availableIntegrations = [
    {
      id: 1,
      name: 'SendGrid',
      description: 'Email delivery service',
      type: 'Email',
      status: 'connected',
      icon: Mail,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      id: 2,
      name: 'Twilio',
      description: 'SMS and voice messaging',
      type: 'SMS',
      status: 'connected',
      icon: MessageSquare,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      id: 3,
      name: 'Firebase',
      description: 'Push notifications for mobile',
      type: 'Push',
      status: 'connected',
      icon: Bell,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    },
    {
      id: 4,
      name: 'Slack',
      description: 'Team communication platform',
      type: 'Chat',
      status: 'connected',
      icon: MessageSquare,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      id: 5,
      name: 'Discord',
      description: 'Gaming and community platform',
      type: 'Chat',
      status: 'available',
      icon: MessageSquare,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50 dark:bg-indigo-900/20'
    },
    {
      id: 6,
      name: 'Microsoft Teams',
      description: 'Business communication platform',
      type: 'Chat',
      status: 'available',
      icon: MessageSquare,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      id: 7,
      name: 'WhatsApp Business',
      description: 'Business messaging platform',
      type: 'SMS',
      status: 'available',
      icon: MessageSquare,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      id: 8,
      name: 'Telegram',
      description: 'Secure messaging platform',
      type: 'SMS',
      status: 'available',
      icon: MessageSquare,
      color: 'text-cyan-600',
      bgColor: 'bg-cyan-50 dark:bg-cyan-900/20'
    }
  ]

  // Integration Statistics
  const integrationStats = [
    {
      name: 'Total Integrations',
      value: '8',
      change: '+2 this month',
      icon: Link,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      name: 'Active Integrations',
      value: '4',
      change: '+1 this week',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      name: 'Failed Integrations',
      value: '0',
      change: 'No failures',
      icon: AlertCircle,
      color: 'text-red-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20'
    },
    {
      name: 'API Calls Today',
      value: '1,250',
      change: '+15% from yesterday',
      icon: Activity,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    }
  ]

  // Get status color
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'connected':
        return 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
      case 'available':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400'
      case 'failed':
        return 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'
      case 'pending':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400'
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
    }
  }

  // Connect integration
  const connectIntegration = async (integrationId: number) => {
    setIsConnecting(true)
    try {
      // Simulate connection
      await new Promise(resolve => setTimeout(resolve, 2000))
      alert('Integration connected successfully!')
    } catch (error) {
      alert('Failed to connect integration. Please try again.')
    } finally {
      setIsConnecting(false)
    }
  }

  // Disconnect integration
  const disconnectIntegration = (integrationId: number) => {
    if (confirm('Are you sure you want to disconnect this integration?')) {
      alert(`Integration ${integrationId} disconnected`)
    }
  }

  // Test integration
  const testIntegration = (integrationId: number) => {
    alert(`Testing integration ${integrationId}...`)
  }

  
  const handleExternalLinkclassNameh4w4spanTestConnectionspan = () => {
    console.log('<ExternalLink className="h-4 w-4" />
                    <span>Test Connection</span> clicked');
    // TODO: Implement <ExternalLink className="h-4 w-4" />
                    <span>Test Connection</span> functionality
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
                  <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center">
                    <Settings className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">🔗 Notification Integration</h1>
                    <p className="text-gray-600 dark:text-gray-300">Connect and manage notification integrations</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Button variant="outline" className="flex items-center space-x-2">
                  <RefreshCw className="h-4 w-4" />
                  <span>Refresh</span>
                </Button>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Integration
                </Button>
              </div>
            </div>
          </div>

          {/* Integration Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {integrationStats.map((stat, index) => {
              const IconComponent = stat.icon
              return (
                <Card key={index} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-300">{stat.name}</p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{stat.change}</p>
                      </div>
                      <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                        <IconComponent className={`h-6 w-6 ${stat.color}`} />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Integration Types */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Integration Types</CardTitle>
              <CardDescription>Choose the type of integration you want to set up</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {integrationTypes.map((type) => {
                  const IconComponent = type.icon
                  return (
                    <Button
                      key={type.id}
                      variant="ghost"
                      onClick={() => setSelectedIntegration(type.id)}
                      className={`h-auto p-4 flex flex-col items-center space-y-3 ${type.bgColor} hover:shadow-lg transition-all duration-300 transform hover:scale-105 ${
                        selectedIntegration === type.id ? 'ring-2 ring-blue-500' : ''
                      }`}
                    >
                      <div className={`p-3 rounded-lg ${type.bgColor}`}>
                        <IconComponent className={`h-6 w-6 ${type.color}`} />
                      </div>
                      <div className="text-center">
                        <h3 className="font-semibold text-gray-900 dark:text-white">{type.name}</h3>
                        <p className="text-xs text-gray-600 dark:text-gray-300">{type.description}</p>
                      </div>
                    </Button>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Available Integrations */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Available Integrations</CardTitle>
              <CardDescription>Connect with popular services and platforms</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {availableIntegrations.map((integration) => {
                  const IconComponent = integration.icon
                  return (
                    <Card key={integration.id} className="bg-gray-50/50 dark:bg-gray-700/50 hover:bg-gray-100/50 dark:hover:bg-gray-600/50 transition-colors">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-3">
                          <div className={`p-2 rounded-lg ${integration.bgColor}`}>
                            <IconComponent className={`h-5 w-5 ${integration.color}`} />
                          </div>
                          <Badge className={getStatusColor(integration.status)}>
                            {integration.status.toUpperCase()}
                          </Badge>
                        </div>
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-1">{integration.name}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">{integration.description}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">{integration.type}</p>
                        <div className="flex space-x-2">
                          {integration.status === 'connected' ? (
                            <>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => testIntegration(integration.id)}
                                className="flex-1"
                              >
                                Test
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => disconnectIntegration(integration.id)}
                                className="flex-1 text-red-600 hover:text-red-700"
                              >
                                Disconnect
                              </Button>
                            </>
                          ) : (
                            <Button
                              size="sm"
                              onClick={() => connectIntegration(integration.id)}
                              disabled={isConnecting}
                              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                            >
                              {isConnecting ? (
                                <>
                                  <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-white mr-1"></div>
                                  Connecting...
                                </>
                              ) : (
                                'Connect'
                              )}
                            </Button>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Integration Configuration */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Integration Configuration</CardTitle>
              <CardDescription>Configure your notification integrations</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Integration Type</label>
                    <select
                      value={selectedIntegration}
                      onChange={(e) => setSelectedIntegration(e.target.value)}
                      className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    >
                      <option value="webhook">Webhook Integration</option>
                      <option value="api">API Integration</option>
                      <option value="sdk">SDK Integration</option>
                      <option value="plugin">Plugin Integration</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Channel</label>
                    <select
                      value={selectedChannel}
                      onChange={(e) => setSelectedChannel(e.target.value)}
                      className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    >
                      <option value="email">Email</option>
                      <option value="sms">SMS</option>
                      <option value="push">Push</option>
                      <option value="chat">Chat</option>
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Provider</label>
                    <select
                      value={selectedProvider}
                      onChange={(e) => setSelectedProvider(e.target.value)}
                      className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    >
                      <option value="sendgrid">SendGrid</option>
                      <option value="twilio">Twilio</option>
                      <option value="firebase">Firebase</option>
                      <option value="slack">Slack</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Format</label>
                    <select
                      value={selectedFormat}
                      onChange={(e) => setSelectedFormat(e.target.value)}
                      className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    >
                      <option value="json">JSON</option>
                      <option value="xml">XML</option>
                      <option value="form">Form Data</option>
                      <option value="text">Plain Text</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Webhook URL</label>
                  <Input
                    type="url"
                    placeholder="https://your-domain.com/webhook"
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">API Key</label>
                  <Input
                    type="password"
                    placeholder="Enter your API key"
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Secret Key</label>
                  <Input
                    type="password"
                    placeholder="Enter your secret key"
                    className="w-full"
                  />
                </div>
                <div className="flex space-x-4">
                  <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white">
                    <Check className="h-4 w-4 mr-2" />
                    Save Configuration
                  </Button>
                  <Buttonvariant="outline" className="flex items-center space-x-2" onClick={handleExternalLinkclassNameh4w4spanTestConnectionspan}>
                    <ExternalLink className="h-4 w-4" />
                    <span>Test Connection</span>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}

                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}
