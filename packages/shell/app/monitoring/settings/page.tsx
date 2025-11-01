'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft,
  Settings,
  Bell,
  Shield,
  Database,
  Cpu,
  HardDrive,
  CheckCircle,
  AlertCircle,
  Clock,
  Eye,
  RefreshCw,
  Plus,
  Minus,
  X,
  Check,
  Home,
  Workflow,
  Activity,
  Zap,
  Crown,
  Heart,
  Gift,
  Star,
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
  FileText,
  Download,
  Share,
  Copy,
  ExternalLink,
  ArrowRight,
  ArrowUp,
  ArrowDown,
  TrendingUp,
  TrendingDown,
  BarChart3,
  Search,
  Zap as ZapIcon,
  Edit,
  Save,
  Link} from 'lucide-react'

export default function MonitoringSettings() {
  const router = useRouter()
  const [alertSettings, setAlertSettings] = useState({
    email: true,
    sms: false,
    slack: true,
    webhook: false
  })
  const [thresholds, setThresholds] = useState({
    cpu: 80,
    memory: 85,
    disk: 90,
    responseTime: 2000
  })
  const [retention, setRetention] = useState({
    logs: 30,
    metrics: 90,
    alerts: 365
  })

  // Alert Channels
  const alertChannels = [
    {
      id: 1,
      name: 'Email Notifications',
      type: 'email',
      status: 'active',
      recipients: 5,
      icon: Bell,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      id: 2,
      name: 'Slack Integration',
      type: 'slack',
      status: 'active',
      recipients: 3,
      icon: Shield,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      id: 3,
      name: 'SMS Alerts',
      type: 'sms',
      status: 'inactive',
      recipients: 2,
      icon: Smartphone,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      id: 4,
      name: 'Webhook',
      type: 'webhook',
      status: 'inactive',
      recipients: 1,
      icon: Zap,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  // Monitoring Rules
  const monitoringRules = [
    {
      id: 1,
      name: 'High CPU Usage',
      condition: 'CPU > 80%',
      severity: 'warning',
      enabled: true,
      actions: ['email', 'slack']
    },
    {
      id: 2,
      name: 'Memory Exhaustion',
      condition: 'Memory > 90%',
      severity: 'critical',
      enabled: true,
      actions: ['email', 'sms', 'slack']
    },
    {
      id: 3,
      name: 'Disk Space Low',
      condition: 'Disk < 10%',
      severity: 'warning',
      enabled: true,
      actions: ['email', 'slack']
    },
    {
      id: 4,
      name: 'Service Down',
      condition: 'Service Status = Down',
      severity: 'critical',
      enabled: true,
      actions: ['email', 'sms', 'slack', 'webhook']
    },
    {
      id: 5,
      name: 'Slow Response',
      condition: 'Response Time > 5s',
      severity: 'warning',
      enabled: false,
      actions: ['email']
    }
  ]

  // Get severity color
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'
      case 'warning':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400'
      case 'info':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400'
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
    }
  }

  // Get status color
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
      case 'inactive':
        return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
    }
  }

  // Toggle alert channel
  const toggleAlertChannel = (channelId: number) => {
    alert(`Toggling alert channel ${channelId}...`)
  }

  // Configure alert channel
  const configureAlertChannel = (channelId: number) => {
    alert(`Configuring alert channel ${channelId}...`)
  }

  // Toggle monitoring rule
  const toggleMonitoringRule = (ruleId: number) => {
    alert(`Toggling monitoring rule ${ruleId}...`)
  }

  // Edit monitoring rule
  const editMonitoringRule = (ruleId: number) => {
    alert(`Editing monitoring rule ${ruleId}...`)
  }

  // Delete monitoring rule
  const deleteMonitoringRule = (ruleId: number) => {
    alert(`Deleting monitoring rule ${ruleId}...`)
  }

  // Save settings
  const saveSettings = () => {
    alert('Settings saved successfully!')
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
                  onClick={() => router.push('/monitoring')}
                  className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Monitoring</span>
                </Button>
                <div className="h-6 w-px bg-gray-300 dark:bg-gray-600"></div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center">
                    <Settings className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">⚙️ Monitoring Settings</h1>
                    <p className="text-gray-600 dark:text-gray-300">Configure monitoring alerts and thresholds</p>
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
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft,
  Settings,
  Bell,
  Shield,
  Database,
  Cpu,
  HardDrive,
  CheckCircle,
  AlertCircle,
  Clock,
  Eye,
  RefreshCw,
  Plus,
  Minus,
  X,
  Check,
  Home,
  Workflow,
  Activity,
  Zap,
  Crown,
  Heart,
  Gift,
  Star,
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
  FileText,
  Download,
  Share,
  Copy,
  ExternalLink,
  ArrowRight,
  ArrowUp,
  ArrowDown,
  TrendingUp,
  TrendingDown,
  BarChart3,
  Search,
  Zap as ZapIcon,
  Edit,
  Save,
  Link} from 'lucide-react'

export default function MonitoringSettings() {
  const router = useRouter()
  const [alertSettings, setAlertSettings] = useState({
    email: true,
    sms: false,
    slack: true,
    webhook: false
  })
  const [thresholds, setThresholds] = useState({
    cpu: 80,
    memory: 85,
    disk: 90,
    responseTime: 2000
  })
  const [retention, setRetention] = useState({
    logs: 30,
    metrics: 90,
    alerts: 365
  })

  // Alert Channels
  const alertChannels = [
    {
      id: 1,
      name: 'Email Notifications',
      type: 'email',
      status: 'active',
      recipients: 5,
      icon: Bell,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      id: 2,
      name: 'Slack Integration',
      type: 'slack',
      status: 'active',
      recipients: 3,
      icon: Shield,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      id: 3,
      name: 'SMS Alerts',
      type: 'sms',
      status: 'inactive',
      recipients: 2,
      icon: Smartphone,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      id: 4,
      name: 'Webhook',
      type: 'webhook',
      status: 'inactive',
      recipients: 1,
      icon: Zap,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  // Monitoring Rules
  const monitoringRules = [
    {
      id: 1,
      name: 'High CPU Usage',
      condition: 'CPU > 80%',
      severity: 'warning',
      enabled: true,
      actions: ['email', 'slack']
    },
    {
      id: 2,
      name: 'Memory Exhaustion',
      condition: 'Memory > 90%',
      severity: 'critical',
      enabled: true,
      actions: ['email', 'sms', 'slack']
    },
    {
      id: 3,
      name: 'Disk Space Low',
      condition: 'Disk < 10%',
      severity: 'warning',
      enabled: true,
      actions: ['email', 'slack']
    },
    {
      id: 4,
      name: 'Service Down',
      condition: 'Service Status = Down',
      severity: 'critical',
      enabled: true,
      actions: ['email', 'sms', 'slack', 'webhook']
    },
    {
      id: 5,
      name: 'Slow Response',
      condition: 'Response Time > 5s',
      severity: 'warning',
      enabled: false,
      actions: ['email']
    }
  ]

  // Get severity color
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'
      case 'warning':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400'
      case 'info':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400'
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
    }
  }

  // Get status color
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
      case 'inactive':
        return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
    }
  }

  // Toggle alert channel
  const toggleAlertChannel = (channelId: number) => {
    alert(`Toggling alert channel ${channelId}...`)
  }

  // Configure alert channel
  const configureAlertChannel = (channelId: number) => {
    alert(`Configuring alert channel ${channelId}...`)
  }

  // Toggle monitoring rule
  const toggleMonitoringRule = (ruleId: number) => {
    alert(`Toggling monitoring rule ${ruleId}...`)
  }

  // Edit monitoring rule
  const editMonitoringRule = (ruleId: number) => {
    alert(`Editing monitoring rule ${ruleId}...`)
  }

  // Delete monitoring rule
  const deleteMonitoringRule = (ruleId: number) => {
    alert(`Deleting monitoring rule ${ruleId}...`)
  }

  // Save settings
  const saveSettings = () => {
    alert('Settings saved successfully!')
  }

  
  const handleRefreshCwclassNameh4w4spanResetspan = () => {
    console.log('<RefreshCw className="h-4 w-4" />
                  <span>Reset</span> clicked');
    // TODO: Implement <RefreshCw className="h-4 w-4" />
                  <span>Reset</span> functionality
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
                  onClick={() => router.push('/monitoring')}
                  className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Monitoring</span>
                </Button>
                <div className="h-6 w-px bg-gray-300 dark:bg-gray-600"></div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center">
                    <Settings className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">⚙️ Monitoring Settings</h1>
                    <p className="text-gray-600 dark:text-gray-300">Configure monitoring alerts and thresholds</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Buttonvariant="outline" className="flex items-center space-x-2" onClick={handleRefreshCwclassNameh4w4spanResetspan}>
                  <RefreshCw className="h-4 w-4" />
                  <span>Reset</span>
                </Button>
                <Button onClick={saveSettings} className="bg-blue-600 hover:bg-blue-700 text-white">
                  <Check className="h-4 w-4 mr-2" />
                  Save Settings
                </Button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Alert Channels */}
            <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                <CardTitle className="text-gray-900 dark:text-white">Alert Channels</CardTitle>
                <CardDescription>Configure notification channels for alerts</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  {alertChannels.map((channel) => {
                    const IconComponent = channel.icon
                    return (
                      <div key={channel.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className={`p-2 rounded-lg ${channel.bgColor}`}>
                            <IconComponent className={`h-5 w-5 ${channel.color}`} />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">{channel.name}</p>
                            <p className="text-sm text-gray-600 dark:text-gray-300">{channel.recipients} recipients</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge className={getStatusColor(channel.status)}>
                            {channel.status.toUpperCase()}
                          </Badge>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => toggleAlertChannel(channel.id)}
                            className="text-blue-600 hover:text-blue-700"
                          >
                            <Settings className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => configureAlertChannel(channel.id)}
                            className="text-green-600 hover:text-green-700"
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Monitoring Rules */}
            <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
              <CardHeader className="bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20">
                <CardTitle className="text-gray-900 dark:text-white">Monitoring Rules</CardTitle>
                <CardDescription>Define alert conditions and actions</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  {monitoringRules.map((rule) => (
                    <div key={rule.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                          <Activity className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">{rule.name}</p>
                          <p className="text-sm text-gray-600 dark:text-gray-300">{rule.condition}</p>
                          <div className="flex items-center space-x-2 mt-1">
                            <Badge className={getSeverityColor(rule.severity)}>
                              {rule.severity.toUpperCase()}
                            </Badge>
                            <span className="text-xs text-gray-500 dark:text-gray-400">
                              {rule.actions.join(', ')}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => toggleMonitoringRule(rule.id)}
                          className={rule.enabled ? "text-green-600 hover:text-green-700" : "text-gray-600 hover:text-gray-700"}
                        >
                          {rule.enabled ? <CheckCircle className="h-4 w-4" /> : <X className="h-4 w-4" />}
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => editMonitoringRule(rule.id)}
                          className="text-blue-600 hover:text-blue-700"
                        >
                          <Settings className="h-4 w-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => deleteMonitoringRule(rule.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Thresholds Configuration */}
          <Card className="mt-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Alert Thresholds</CardTitle>
              <CardDescription>Configure alert thresholds for system metrics</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">CPU Usage (%)</label>
                  <input
                    type="number"
                    value={thresholds.cpu}
                    onChange={(e) => setThresholds({...thresholds, cpu: parseInt(e.target.value)})}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Memory Usage (%)</label>
                  <input
                    type="number"
                    value={thresholds.memory}
                    onChange={(e) => setThresholds({...thresholds, memory: parseInt(e.target.value)})}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Disk Usage (%)</label>
                  <input
                    type="number"
                    value={thresholds.disk}
                    onChange={(e) => setThresholds({...thresholds, disk: parseInt(e.target.value)})}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Response Time (ms)</label>
                  <input
                    type="number"
                    value={thresholds.responseTime}
                    onChange={(e) => setThresholds({...thresholds, responseTime: parseInt(e.target.value)})}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Data Retention */}
          <Card className="mt-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Data Retention</CardTitle>
              <CardDescription>Configure data retention periods for different types of data</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Logs (days)</label>
                  <input
                    type="number"
                    value={retention.logs}
                    onChange={(e) => setRetention({...retention, logs: parseInt(e.target.value)})}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Metrics (days)</label>
                  <input
                    type="number"
                    value={retention.metrics}
                    onChange={(e) => setRetention({...retention, metrics: parseInt(e.target.value)})}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Alerts (days)</label>
                  <input
                    type="number"
                    value={retention.alerts}
                    onChange={(e) => setRetention({...retention, alerts: parseInt(e.target.value)})}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}

                <Button onClick={saveSettings} className="bg-blue-600 hover:bg-blue-700 text-white">
                  <Check className="h-4 w-4 mr-2" />
                  Save Settings
                </Button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Alert Channels */}
            <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                <CardTitle className="text-gray-900 dark:text-white">Alert Channels</CardTitle>
                <CardDescription>Configure notification channels for alerts</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  {alertChannels.map((channel) => {
                    const IconComponent = channel.icon
                    return (
                      <div key={channel.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className={`p-2 rounded-lg ${channel.bgColor}`}>
                            <IconComponent className={`h-5 w-5 ${channel.color}`} />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">{channel.name}</p>
                            <p className="text-sm text-gray-600 dark:text-gray-300">{channel.recipients} recipients</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge className={getStatusColor(channel.status)}>
                            {channel.status.toUpperCase()}
                          </Badge>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => toggleAlertChannel(channel.id)}
                            className="text-blue-600 hover:text-blue-700"
                          >
                            <Settings className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => configureAlertChannel(channel.id)}
                            className="text-green-600 hover:text-green-700"
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Monitoring Rules */}
            <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
              <CardHeader className="bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20">
                <CardTitle className="text-gray-900 dark:text-white">Monitoring Rules</CardTitle>
                <CardDescription>Define alert conditions and actions</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  {monitoringRules.map((rule) => (
                    <div key={rule.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                          <Activity className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">{rule.name}</p>
                          <p className="text-sm text-gray-600 dark:text-gray-300">{rule.condition}</p>
                          <div className="flex items-center space-x-2 mt-1">
                            <Badge className={getSeverityColor(rule.severity)}>
                              {rule.severity.toUpperCase()}
                            </Badge>
                            <span className="text-xs text-gray-500 dark:text-gray-400">
                              {rule.actions.join(', ')}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => toggleMonitoringRule(rule.id)}
                          className={rule.enabled ? "text-green-600 hover:text-green-700" : "text-gray-600 hover:text-gray-700"}
                        >
                          {rule.enabled ? <CheckCircle className="h-4 w-4" /> : <X className="h-4 w-4" />}
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => editMonitoringRule(rule.id)}
                          className="text-blue-600 hover:text-blue-700"
                        >
                          <Settings className="h-4 w-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => deleteMonitoringRule(rule.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Thresholds Configuration */}
          <Card className="mt-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Alert Thresholds</CardTitle>
              <CardDescription>Configure alert thresholds for system metrics</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">CPU Usage (%)</label>
                  <input
                    type="number"
                    value={thresholds.cpu}
                    onChange={(e) => setThresholds({...thresholds, cpu: parseInt(e.target.value)})}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Memory Usage (%)</label>
                  <input
                    type="number"
                    value={thresholds.memory}
                    onChange={(e) => setThresholds({...thresholds, memory: parseInt(e.target.value)})}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Disk Usage (%)</label>
                  <input
                    type="number"
                    value={thresholds.disk}
                    onChange={(e) => setThresholds({...thresholds, disk: parseInt(e.target.value)})}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Response Time (ms)</label>
                  <input
                    type="number"
                    value={thresholds.responseTime}
                    onChange={(e) => setThresholds({...thresholds, responseTime: parseInt(e.target.value)})}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Data Retention */}
          <Card className="mt-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Data Retention</CardTitle>
              <CardDescription>Configure data retention periods for different types of data</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Logs (days)</label>
                  <input
                    type="number"
                    value={retention.logs}
                    onChange={(e) => setRetention({...retention, logs: parseInt(e.target.value)})}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Metrics (days)</label>
                  <input
                    type="number"
                    value={retention.metrics}
                    onChange={(e) => setRetention({...retention, metrics: parseInt(e.target.value)})}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Alerts (days)</label>
                  <input
                    type="number"
                    value={retention.alerts}
                    onChange={(e) => setRetention({...retention, alerts: parseInt(e.target.value)})}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}
