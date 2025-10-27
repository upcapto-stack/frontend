'use client'

import { useState, useEffect } from 'react'
import { 
  Megaphone, 
  Mail, 
  MessageSquare, 
  Share2, 
  Globe,
  TrendingUp,
  Users,
  Target,
  DollarSign,
  BarChart3,
  Calendar,
  Settings,
  Plus,
  Eye,
  Edit,
  Play,
  Pause,
  Square,
  ArrowLeft,
  Sun,
  Moon
} from 'lucide-react'
import SimpleLayout from '../../components/SimpleLayout'

export default function CampaignsDashboard() {
  const [darkMode, setDarkMode] = useState(false)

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

  const campaignStats = [
    {
      title: 'Total Campaigns',
      value: '25',
      change: '+5 from last month',
      color: 'blue',
      icon: Megaphone
    },
    {
      title: 'Active Campaigns',
      value: '8',
      change: '+2 from last month',
      color: 'green',
      icon: Play
    },
    {
      title: 'Completed Campaigns',
      value: '15',
      change: '+3 from last month',
      color: 'purple',
      icon: Target
    },
    {
      title: 'Draft Campaigns',
      value: '2',
      change: 'No change',
      color: 'gray',
      icon: Edit
    }
  ]

  const campaignTypes = [
    {
      title: 'Email Campaigns',
      value: '15 Campaigns',
      change: '+3 from last month',
      color: 'blue',
      icon: Mail
    },
    {
      title: 'SMS Campaigns',
      value: '5 Campaigns',
      change: '+1 from last month',
      color: 'green',
      icon: MessageSquare
    },
    {
      title: 'Social Media',
      value: '3 Campaigns',
      change: '+1 from last month',
      color: 'purple',
      icon: Share2
    },
    {
      title: 'Web Campaigns',
      value: '2 Campaigns',
      change: 'No change',
      color: 'orange',
      icon: Globe
    }
  ]

  const performanceStats = [
    {
      title: 'Total Reach',
      value: '50,000',
      change: '+12% from last month',
      color: 'blue',
      icon: Users
    },
    {
      title: 'Open Rate',
      value: '25%',
      change: '+3% from last month',
      color: 'green',
      icon: Eye
    },
    {
      title: 'Click Rate',
      value: '5%',
      change: '+1% from last month',
      color: 'purple',
      icon: Target
    },
    {
      title: 'Conversion Rate',
      value: '2.5%',
      change: '+0.5% from last month',
      color: 'orange',
      icon: TrendingUp
    }
  ]

  const engagementStats = [
    {
      title: 'Engagement Rate',
      value: '15%',
      change: '+2% from last month',
      color: 'blue',
      icon: BarChart3
    },
    {
      title: 'ROI',
      value: '300%',
      change: '+50% from last month',
      color: 'green',
      icon: DollarSign
    },
    {
      title: 'Cost per Lead',
      value: '₹500',
      change: '-₹50 from last month',
      color: 'purple',
      icon: Target
    },
    {
      title: 'Revenue Generated',
      value: '₹1,500,000',
      change: '+₹200,000 from last month',
      color: 'orange',
      icon: TrendingUp
    }
  ]

  const recentCampaigns = [
    {
      id: 'CAMP-001',
      name: 'Welcome Series',
      type: 'Email',
      status: 'Active',
      reach: '5,000',
      openRate: '25%',
      clickRate: '5%',
      date: '2024-01-15'
    },
    {
      id: 'CAMP-002',
      name: 'Product Launch',
      type: 'SMS',
      status: 'Active',
      reach: '2,000',
      openRate: '90%',
      clickRate: '15%',
      date: '2024-01-20'
    },
    {
      id: 'CAMP-003',
      name: 'Social Media',
      type: 'Social',
      status: 'Active',
      reach: '10,000',
      openRate: '20%',
      clickRate: '8%',
      date: '2024-01-25'
    },
    {
      id: 'CAMP-004',
      name: 'Newsletter',
      type: 'Email',
      status: 'Completed',
      reach: '8,000',
      openRate: '30%',
      clickRate: '6%',
      date: '2024-01-10'
    },
    {
      id: 'CAMP-005',
      name: 'Promotional',
      type: 'SMS',
      status: 'Draft',
      reach: '1,500',
      openRate: '0%',
      clickRate: '0%',
      date: '2024-01-30'
    }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300'
      case 'Completed': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300'
      case 'Draft': return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300'
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Email': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300'
      case 'SMS': return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300'
      case 'Social': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-300'
      case 'Web': return 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-300'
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
                  📢 Campaigns & Marketing
                </h1>
                <p className="text-lg text-gray-600 dark:text-gray-400">
                  Complete marketing automation and campaign management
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
                <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold transition-all duration-300 shadow-lg hover:bg-blue-700 hover:scale-105">
                  <Plus className="w-4 h-4" />
                  Create Campaign
                </button>
              </div>
            </div>
          </div>

          {/* Campaign Overview */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Campaign Overview</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {campaignStats.map((stat, index) => (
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

          {/* Campaign Types */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Campaign Types</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {campaignTypes.map((type, index) => (
                <div key={index} className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">{type.title}</h3>
                    <type.icon className={`h-5 w-5 text-${type.color}-600`} />
                  </div>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{type.value}</div>
                  <p className={`text-xs text-${type.color}-600 dark:text-${type.color}-400`}>{type.change}</p>
                  <button className={`text-xs text-${type.color}-600 dark:text-${type.color}-400 hover:text-${type.color}-800 dark:hover:text-${type.color}-300 mt-2`}>
                    [View {type.title}]
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Performance Overview */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Performance Overview</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              {performanceStats.map((stat, index) => (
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
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {engagementStats.map((stat, index) => (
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

          {/* Quick Actions */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Quick Actions</h2>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
              <div className="flex flex-wrap gap-4">
                <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  <Mail className="w-4 h-4" />
                  Create Email
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                  <MessageSquare className="w-4 h-4" />
                  Create SMS
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
                  <Share2 className="w-4 h-4" />
                  Social Media
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors">
                  <Settings className="w-4 h-4" />
                  Settings
                </button>
              </div>
            </div>
          </div>

          {/* Recent Campaigns */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Recent Campaigns</h2>
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
              <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Campaign List</h3>
                  <div className="flex items-center gap-2">
                    <button className="flex items-center gap-2 px-3 py-1.5 text-sm bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-900/30">
                      <Play className="w-4 h-4" />
                      Start
                    </button>
                    <button className="flex items-center gap-2 px-3 py-1.5 text-sm bg-yellow-100 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-300 rounded-lg hover:bg-yellow-200 dark:hover:bg-yellow-900/30">
                      <Pause className="w-4 h-4" />
                      Pause
                    </button>
                    <button className="flex items-center gap-2 px-3 py-1.5 text-sm bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-300 rounded-lg hover:bg-red-200 dark:hover:bg-red-900/30">
                      <Square className="w-4 h-4" />
                      Stop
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
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Type</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Reach</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Open Rate</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Click Rate</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                    {recentCampaigns.map((campaign) => (
                      <tr key={campaign.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">{campaign.id}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{campaign.name}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getTypeColor(campaign.type)}`}>
                            {campaign.type}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(campaign.status)}`}>
                            {campaign.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{campaign.reach}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{campaign.openRate}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{campaign.clickRate}</td>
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
          </div>
        </div>
      </SimpleLayout>
    </div>
  )
}