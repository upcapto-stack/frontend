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
  CircleStop as Stop,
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
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}