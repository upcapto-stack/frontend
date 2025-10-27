'use client'

import { useState, useEffect } from 'react'
import { 
  MessageSquare, 
  Search, 
  Filter, 
  Plus,
  Play,
  Pause,
  Square,
  BarChart3,
  Download,
  Eye,
  Edit,
  ArrowLeft,
  Sun,
  Moon,
  Send,
  Users,
  Target,
  TrendingUp
} from 'lucide-react'
import SimpleLayout from '../../../components/SimpleLayout'

export default function SMSCampaignsPage() {
  const [darkMode, setDarkMode] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  // Initialize theme on component mount
  useEffect(() => {
    // Check if dark mode is already applied
    const isDark = document.documentElement.classList.contains('dark')
    setDarkMode(isDark)
  }, [])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
    // Apply dark class to document element for Tailwind dark mode
    if (!darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }

  const smsStats = [
    {
      title: 'Total SMS',
      value: '5,000',
      change: '+500 from last month',
      color: 'blue',
      icon: MessageSquare
    },
    {
      title: 'Sent SMS',
      value: '4,800',
      change: '+480 from last month',
      color: 'green',
      icon: Send
    },
    {
      title: 'Delivered SMS',
      value: '4,600',
      change: '+460 from last month',
      color: 'purple',
      icon: Users
    },
    {
      title: 'Failed SMS',
      value: '200',
      change: '+20 from last month',
      color: 'red',
      icon: Target
    }
  ]

  const smsMetrics = [
    {
      title: 'Delivery Rate',
      value: '95%',
      change: '+2% from last month',
      color: 'blue',
      icon: Target
    },
    {
      title: 'Read Rate',
      value: '90%',
      change: '+3% from last month',
      color: 'green',
      icon: Eye
    },
    {
      title: 'Response Rate',
      value: '15%',
      change: '+2% from last month',
      color: 'purple',
      icon: TrendingUp
    },
    {
      title: 'Opt-out Rate',
      value: '1%',
      change: '-0.2% from last month',
      color: 'red',
      icon: BarChart3
    }
  ]

  const smsCampaigns = [
    {
      id: 'SMS-001',
      name: 'Welcome',
      message: 'Welcome to our service',
      recipients: '2,000',
      deliveryRate: '95%',
      readRate: '90%',
      status: 'Active',
      date: '2024-01-15'
    },
    {
      id: 'SMS-002',
      name: 'Promotional',
      message: 'Special offer for you',
      recipients: '1,500',
      deliveryRate: '98%',
      readRate: '85%',
      status: 'Active',
      date: '2024-01-20'
    },
    {
      id: 'SMS-003',
      name: 'Reminder',
      message: 'Don\'t forget your appointment',
      recipients: '800',
      deliveryRate: '92%',
      readRate: '88%',
      status: 'Active',
      date: '2024-01-25'
    },
    {
      id: 'SMS-004',
      name: 'Follow-up',
      message: 'How was your experience',
      recipients: '500',
      deliveryRate: '96%',
      readRate: '92%',
      status: 'Active',
      date: '2024-01-28'
    },
    {
      id: 'SMS-005',
      name: 'Alert',
      message: 'Important update',
      recipients: '1,200',
      deliveryRate: '94%',
      readRate: '87%',
      status: 'Active',
      date: '2024-01-30'
    }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300'
      case 'Completed': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300'
      case 'Draft': return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300'
      case 'Paused': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300'
    }
  }

  return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-gray-900' : 'bg-white'}`}>
      <SimpleLayout>
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center space-x-4 mb-2">
                  <button 
                    onClick={() => window.history.back()}
                    className="flex items-center gap-2 px-3 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back
                  </button>
                </div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                  📱 SMS Campaigns
                </h1>
                <p className="text-lg text-gray-600 dark:text-gray-400">
                  SMS marketing with delivery tracking and analytics
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <button 
                  onClick={toggleDarkMode}
                  className="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-lg font-semibold transition-all duration-300 shadow-lg hover:bg-gray-700 hover:scale-105"
                >
                  {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                  {darkMode ? 'Light' : 'Dark'}
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg font-semibold transition-all duration-300 shadow-lg hover:bg-green-700 hover:scale-105">
                  <Plus className="w-4 h-4" />
                  Create SMS
                </button>
              </div>
            </div>
          </div>

          {/* SMS Campaign Overview */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">SMS Campaign Overview</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {smsStats.map((stat, index) => (
                <div key={index} className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">{stat.title}</h3>
                    <stat.icon className={`h-5 w-5 text-${stat.color}-600`} />
                  </div>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{stat.value}</div>
                  <p className={`text-xs text-${stat.color}-600 dark:text-${stat.color}-400`}>{stat.change}</p>
                  <button className={`text-xs text-${stat.color}-600 dark:text-${stat.color}-400 hover:text-${stat.color}-800 dark:hover:text-${stat.color}-300 mt-2`}>
                    [View Details]
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* SMS Metrics */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">SMS Performance Metrics</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {smsMetrics.map((metric, index) => (
                <div key={index} className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">{metric.title}</h3>
                    <metric.icon className={`h-5 w-5 text-${metric.color}-600`} />
                  </div>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{metric.value}</div>
                  <p className={`text-xs text-${metric.color}-600 dark:text-${metric.color}-400`}>{metric.change}</p>
                  <button className={`text-xs text-${metric.color}-600 dark:text-${metric.color}-400 hover:text-${metric.color}-800 dark:hover:text-${metric.color}-300 mt-2`}>
                    [View Details]
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* SMS Campaign Filters */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 mb-8">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search SMS campaigns..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
              <div className="flex gap-4">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="completed">Completed</option>
                  <option value="draft">Draft</option>
                  <option value="paused">Paused</option>
                </select>
                <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  <Filter className="w-4 h-4" />
                  Apply
                </button>
              </div>
            </div>
          </div>

          {/* SMS Campaign List */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 mb-8">
            <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">SMS Campaign List</h3>
                <div className="flex items-center gap-2">
                  <button className="flex items-center gap-2 px-3 py-1.5 text-sm bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-900/30">
                    <MessageSquare className="w-4 h-4" />
                    SMS
                  </button>
                  <button className="flex items-center gap-2 px-3 py-1.5 text-sm bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-300 rounded-lg hover:bg-green-200 dark:hover:bg-green-900/30">
                    <Send className="w-4 h-4" />
                    Send Test
                  </button>
                  <button className="flex items-center gap-2 px-3 py-1.5 text-sm bg-purple-100 dark:bg-purple-900/20 text-purple-700 dark:text-purple-300 rounded-lg hover:bg-purple-200 dark:hover:bg-purple-900/30">
                    <BarChart3 className="w-4 h-4" />
                    Analytics
                  </button>
                </div>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 dark:bg-gray-700">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Campaign</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Name</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Message</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Recipients</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Delivery Rate</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Read Rate</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                  {smsCampaigns.map((campaign) => (
                    <tr key={campaign.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">{campaign.id}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{campaign.name}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white max-w-xs truncate">{campaign.message}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{campaign.recipients}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{campaign.deliveryRate}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{campaign.readRate}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(campaign.status)}`}>
                          {campaign.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex items-center space-x-2">
                          <button className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300">
                            <Eye className="w-4 h-4" />
                          </button>
                          <button className="text-green-600 dark:text-green-400 hover:text-green-800 dark:hover:text-green-300">
                            <Edit className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* SMS Campaign Actions */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">SMS Campaign Actions</h3>
            <div className="flex flex-wrap gap-4">
              <button className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                <MessageSquare className="w-4 h-4" />
                Create SMS
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                <Send className="w-4 h-4" />
                Send Test
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
                <Play className="w-4 h-4" />
                Start
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors">
                <Pause className="w-4 h-4" />
                Pause
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
                <Square className="w-4 h-4" />
                Stop
              </button>
            </div>
          </div>
        </div>
      </SimpleLayout>
    </div>
  )
}
