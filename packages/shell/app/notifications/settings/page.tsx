'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { useAuthStore } from '@etelios/shared'
import { getNavTierForUser, canSeeNavItem } from '@etelios/shared/lib/hrms-nav-access'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { 
  ArrowLeft,
  Settings,
  Mail,
  MessageSquare,
  Bell,
  Megaphone,
  Save,
  X,
  Check,
  AlertCircle,
  Clock,
  Eye,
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
  User,
  Link} from 'lucide-react'

export default function NotificationSettings() {
  const router = useRouter()
  const authUser = useAuthStore((s) => s.user)
  const tier = getNavTierForUser(authUser ?? null)
  const canAccess = canSeeNavItem(tier, 'admin')
  const [isLoading, setIsLoading] = useState(false)
  const [settings, setSettings] = useState({
    // General Settings
    dailyLimit: '1000',
    hourlyLimit: '100',
    perUserLimit: '10',
    maxRetries: '3',
    retryInterval: '5',
    retryBackoff: '10',
    deliveryTimeout: '30',
    batchSize: '50',
    queueSize: '1000',
    
    // Email Settings
    smtpServer: 'smtp.gmail.com',
    smtpPort: '587',
    smtpUsername: '',
    smtpPassword: '',
    fromAddress: 'noreply@company.com',
    
    // SMS Settings
    smsProvider: 'twilio',
    smsApiKey: '',
    smsApiSecret: '',
    smsSenderId: 'COMPANY',
    
    // Push Settings
    firebaseKey: '',
    firebaseSecret: '',
    appId: ''
  })

  const smsProviders = [
    { id: 'twilio', name: 'Twilio' },
    { id: 'aws-sns', name: 'AWS SNS' },
    { id: 'sendgrid', name: 'SendGrid' },
    { id: 'messagebird', name: 'MessageBird' }
  ]

  // Save settings
  const saveSettings = async () => {
    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      alert('Settings saved successfully!')
    } catch (error) {
      alert('Failed to save settings. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  // Test connection
  const testConnection = (type: string) => {
    alert(`Testing ${type} connection...`)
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
              Notification system settings are available for admin tier only.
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
                  <div className="w-10 h-10 bg-gradient-to-br from-gray-600 to-slate-600 rounded-xl flex items-center justify-center">
                    <Settings className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">⚙️ Notification Settings</h1>
                    <p className="text-gray-600 dark:text-gray-300">Configure notification system settings</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Button
                  onClick={saveSettings}
                  disabled={isLoading}
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                >
                  {isLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="h-4 w-4 mr-2" />
                      Save Settings
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>

          {/* General Settings */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
              <CardTitle className="text-gray-900 dark:text-white">General Settings</CardTitle>
              <CardDescription>Configure general notification system settings</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Notification Limits</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Daily Limit</label>
                      <Input
                        type="number"
                        value={settings.dailyLimit}
                        onChange={(e) => setSettings({ ...settings, dailyLimit: e.target.value })}
                        placeholder="Enter daily limit"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Hourly Limit</label>
                      <Input
                        type="number"
                        value={settings.hourlyLimit}
                        onChange={(e) => setSettings({ ...settings, hourlyLimit: e.target.value })}
                        placeholder="Enter hourly limit"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Per User Limit</label>
                      <Input
                        type="number"
                        value={settings.perUserLimit}
                        onChange={(e) => setSettings({ ...settings, perUserLimit: e.target.value })}
                        placeholder="Enter per user limit"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Retry Settings</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Max Retries</label>
                      <Input
                        type="number"
                        value={settings.maxRetries}
                        onChange={(e) => setSettings({ ...settings, maxRetries: e.target.value })}
                        placeholder="Enter max retries"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Retry Interval (minutes)</label>
                      <Input
                        type="number"
                        value={settings.retryInterval}
                        onChange={(e) => setSettings({ ...settings, retryInterval: e.target.value })}
                        placeholder="Enter retry interval"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Retry Backoff (minutes)</label>
                      <Input
                        type="number"
                        value={settings.retryBackoff}
                        onChange={(e) => setSettings({ ...settings, retryBackoff: e.target.value })}
                        placeholder="Enter retry backoff"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Delivery Settings</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Delivery Timeout (seconds)</label>
                      <Input
                        type="number"
                        value={settings.deliveryTimeout}
                        onChange={(e) => setSettings({ ...settings, deliveryTimeout: e.target.value })}
                        placeholder="Enter delivery timeout"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Batch Size</label>
                      <Input
                        type="number"
                        value={settings.batchSize}
                        onChange={(e) => setSettings({ ...settings, batchSize: e.target.value })}
                        placeholder="Enter batch size"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Queue Size</label>
                      <Input
                        type="number"
                        value={settings.queueSize}
                        onChange={(e) => setSettings({ ...settings, queueSize: e.target.value })}
                        placeholder="Enter queue size"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Email Settings */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20">
              <CardTitle className="text-gray-900 dark:text-white flex items-center space-x-2">
                <Mail className="h-5 w-5 text-green-600" />
                <span>Email Settings</span>
              </CardTitle>
              <CardDescription>Configure email notification settings</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">SMTP Server</label>
                    <Input
                      value={settings.smtpServer}
                      onChange={(e) => setSettings({ ...settings, smtpServer: e.target.value })}
                      placeholder="Enter SMTP server"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">SMTP Port</label>
                    <Input
                      type="number"
                      value={settings.smtpPort}
                      onChange={(e) => setSettings({ ...settings, smtpPort: e.target.value })}
                      placeholder="Enter SMTP port"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Username</label>
                    <Input
                      value={settings.smtpUsername}
                      onChange={(e) => setSettings({ ...settings, smtpUsername: e.target.value })}
                      placeholder="Enter SMTP username"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Password</label>
                    <Input
                      type="password"
                      value={settings.smtpPassword}
                      onChange={(e) => setSettings({ ...settings, smtpPassword: e.target.value })}
                      placeholder="Enter SMTP password"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">From Address</label>
                  <Input
                    type="email"
                    value={settings.fromAddress}
                    onChange={(e) => setSettings({ ...settings, fromAddress: e.target.value })}
                    placeholder="Enter from address"
                  />
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    onClick={() => testConnection('email')}
                    variant="outline"
                    className="border-green-300 text-green-700 hover:bg-green-50"
                  >
                    <Check className="h-4 w-4 mr-2" />
                    Test Connection
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* SMS Settings */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
              <CardTitle className="text-gray-900 dark:text-white flex items-center space-x-2">
                <MessageSquare className="h-5 w-5 text-purple-600" />
                <span>SMS Settings</span>
              </CardTitle>
              <CardDescription>Configure SMS notification settings</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">SMS Provider</label>
                  <select
                    value={settings.smsProvider}
                    onChange={(e) => setSettings({ ...settings, smsProvider: e.target.value })}
                    className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    {smsProviders.map(provider => (
                      <option key={provider.id} value={provider.id}>{provider.name}</option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">API Key</label>
                    <Input
                      value={settings.smsApiKey}
                      onChange={(e) => setSettings({ ...settings, smsApiKey: e.target.value })}
                      placeholder="Enter API key"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">API Secret</label>
                    <Input
                      type="password"
                      value={settings.smsApiSecret}
                      onChange={(e) => setSettings({ ...settings, smsApiSecret: e.target.value })}
                      placeholder="Enter API secret"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Sender ID</label>
                  <Input
                    value={settings.smsSenderId}
                    onChange={(e) => setSettings({ ...settings, smsSenderId: e.target.value })}
                    placeholder="Enter sender ID"
                  />
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    onClick={() => testConnection('sms')}
                    variant="outline"
                    className="border-purple-300 text-purple-700 hover:bg-purple-50"
                  >
                    <Check className="h-4 w-4 mr-2" />
                    Test Connection
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Push Settings */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20">
              <CardTitle className="text-gray-900 dark:text-white flex items-center space-x-2">
                <Bell className="h-5 w-5 text-orange-600" />
                <span>Push Settings</span>
              </CardTitle>
              <CardDescription>Configure push notification settings</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Firebase Key</label>
                    <Input
                      value={settings.firebaseKey}
                      onChange={(e) => setSettings({ ...settings, firebaseKey: e.target.value })}
                      placeholder="Enter Firebase key"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Firebase Secret</label>
                    <Input
                      type="password"
                      value={settings.firebaseSecret}
                      onChange={(e) => setSettings({ ...settings, firebaseSecret: e.target.value })}
                      placeholder="Enter Firebase secret"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">App ID</label>
                  <Input
                    value={settings.appId}
                    onChange={(e) => setSettings({ ...settings, appId: e.target.value })}
                    placeholder="Enter app ID"
                  />
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    onClick={() => testConnection('push')}
                    variant="outline"
                    className="border-orange-300 text-orange-700 hover:bg-orange-50"
                  >
                    <Check className="h-4 w-4 mr-2" />
                    Test Connection
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Save Settings */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20">
              <CardTitle className="text-gray-900 dark:text-white">Save Settings</CardTitle>
              <CardDescription>Save all notification settings</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="text-center">
                <Button
                  onClick={saveSettings}
                  disabled={isLoading}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                >
                  {isLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Saving Settings...
                    </>
                  ) : (
                    <>
                      <Save className="h-4 w-4 mr-2" />
                      Save Settings
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}
