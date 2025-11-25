'use client'

import { useState, useEffect } from 'react'
import { 
  Share2, 
  Search, 
  Filter, 
  Plus,
  Play,
  Pause,
  Square,
  BarChart3,
  Eye,
  Edit,
  ArrowLeft,
  Sun,
  Moon,
  Send,
  Users,
  Heart,
  MessageCircle,
  Share} from 'lucide-react'
import SimpleLayout from '../../../components/SimpleLayout'

// Social media icons - using Share2 as placeholder since lucide-react doesn't have specific social icons
const Facebook = Share2
const Twitter = Share2
const Linkedin = Share2

export default function SocialMediaPage() {
  const [darkMode, setDarkMode] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [platformFilter, setPlatformFilter] = useState('all')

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

  const socialStats = [
    {
      title: 'Total Posts',
      value: '50',
      change: '+5 from last month',
      color: 'blue',
      icon: Share2
    },
    {
      title: 'Facebook Posts',
      value: '20',
      change: '+2 from last month',
      color: 'blue',
      icon: Facebook
    },
    {
      title: 'Twitter Posts',
      value: '15',
      change: '+3 from last month',
      color: 'blue',
      icon: Twitter
    },
    {
      title: 'LinkedIn Posts',
      value: '15',
      change: '+1 from last month',
      color: 'blue',
      icon: Linkedin
    }
  ]

  const engagementStats = [
    {
      title: 'Total Reach',
      value: '100,000',
      change: '+15,000 from last month',
      color: 'blue',
      icon: Users
    },
    {
      title: 'Total Likes',
      value: '5,000',
      change: '+800 from last month',
      color: 'red',
      icon: Heart
    },
    {
      title: 'Total Shares',
      value: '1,000',
      change: '+200 from last month',
      color: 'green',
      icon: Share2
    },
    {
      title: 'Total Comments',
      value: '500',
      change: '+100 from last month',
      color: 'purple',
      icon: MessageCircle
    }
  ]

  const socialPosts = [
    {
      id: 'POST-001',
      platform: 'Facebook',
      content: 'Product Launch',
      reach: '10,000',
      likes: '500',
      shares: '50',
      comments: '25',
      status: 'Active',
      date: '2024-01-15'
    },
    {
      id: 'POST-002',
      platform: 'Twitter',
      content: 'Company News',
      reach: '5,000',
      likes: '200',
      shares: '30',
      comments: '15',
      status: 'Active',
      date: '2024-01-20'
    },
    {
      id: 'POST-003',
      platform: 'LinkedIn',
      content: 'Industry Update',
      reach: '8,000',
      likes: '300',
      shares: '40',
      comments: '20',
      status: 'Active',
      date: '2024-01-25'
    },
    {
      id: 'POST-004',
      platform: 'Facebook',
      content: 'Customer Story',
      reach: '12,000',
      likes: '600',
      shares: '60',
      comments: '35',
      status: 'Active',
      date: '2024-01-28'
    },
    {
      id: 'POST-005',
      platform: 'Twitter',
      content: 'Event Announcement',
      reach: '3,000',
      likes: '150',
      shares: '20',
      comments: '10',
      status: 'Active',
      date: '2024-01-30'
    }
  ]

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case 'Facebook': return Facebook
      case 'Twitter': return Twitter
      case 'LinkedIn': return Linkedin
      default: return Share2
    }
  }

  const getPlatformColor = (platform: string) => {
    switch (platform) {
      case 'Facebook': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300'
      case 'Twitter': return 'bg-sky-100 text-sky-800 dark:bg-sky-900/20 dark:text-sky-300'
      case 'LinkedIn': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300'
    }
  }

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
                  📱 Social Media
                </h1>
                <p className="text-lg text-gray-600 dark:text-gray-400">
                  Social media management with multi-platform posting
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
                <button className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg font-semibold transition-all duration-300 shadow-lg hover:bg-purple-700 hover:scale-105">
                  <Plus className="w-4 h-4" />
                  Create Post
                </button>
              </div>
            </div>
          </div>

          {/* Social Media Overview */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Social Media Overview</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {socialStats.map((stat, index) => (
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

          {/* Engagement Stats */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Engagement Statistics</h2>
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

          {/* Social Media Filters */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 mb-8">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search social media posts..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
              <div className="flex gap-4">
                <select
                  value={platformFilter}
                  onChange={(e) => setPlatformFilter(e.target.value)}
                  className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Platforms</option>
                  <option value="facebook">Facebook</option>
                  <option value="twitter">Twitter</option>
                  <option value="linkedin">LinkedIn</option>
                </select>
                <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  <Filter className="w-4 h-4" />
                  Apply
                </button>
              </div>
            </div>
          </div>

          {/* Social Media Posts */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 mb-8">
            <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Social Media Posts</h3>
                <div className="flex items-center gap-2">
                  <button className="flex items-center gap-2 px-3 py-1.5 text-sm bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-900/30">
                    <Share2 className="w-4 h-4" />
                    Create Post
                  </button>
                  <button className="flex items-center gap-2 px-3 py-1.5 text-sm bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-300 rounded-lg hover:bg-green-200 dark:hover:bg-green-900/30">
                    <Send className="w-4 h-4" />
                    Schedule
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
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Post</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Platform</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Content</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Reach</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Likes</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Shares</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Comments</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                  {socialPosts.map((post) => {
                    const PlatformIcon = getPlatformIcon(post.platform)
                    return (
                      <tr key={post.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">{post.id}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center space-x-2">
                            <PlatformIcon className="w-4 h-4" />
                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getPlatformColor(post.platform)}`}>
                              {post.platform}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white max-w-xs truncate">{post.content}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{post.reach}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{post.likes}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{post.shares}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{post.comments}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(post.status)}`}>
                            {post.status}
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
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Social Media Actions */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Social Media Actions</h3>
            <div className="flex flex-wrap gap-4">
              <button className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
                <Share2 className="w-4 h-4" />
                Create Post
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                <Send className="w-4 h-4" />
                Schedule
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                <Play className="w-4 h-4" />
                Publish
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
