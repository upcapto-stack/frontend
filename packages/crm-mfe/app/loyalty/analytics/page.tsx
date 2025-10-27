'use client'

import { useState, useEffect } from 'react'
import { 
  BarChart3, 
  TrendingUp,
  Users,
  Award,
  Plus,
  Edit,
  Trash2,
  Eye,
  ArrowLeft,
  Sun,
  Moon,
  Crown,
  Target,
  CheckCircle,
  Settings,
  Star,
  DollarSign,
  Calendar
} from 'lucide-react'
import SimpleLayout from '../../../components/SimpleLayout'

export default function LoyaltyAnalyticsPage() {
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

  const analyticsStats = [
    {
      title: 'Program ROI',
      value: '300%',
      change: '+50% from last month',
      color: 'green',
      icon: TrendingUp
    },
    {
      title: 'Member Retention',
      value: '90%',
      change: '+5% from last month',
      color: 'blue',
      icon: Users
    },
    {
      title: 'Engagement Rate',
      value: '85%',
      change: '+10% from last month',
      color: 'purple',
      icon: Target
    },
    {
      title: 'Customer Satisfaction',
      value: '4.8/5',
      change: '+0.3 from last month',
      color: 'orange',
      icon: Star
    }
  ]

  const performanceStats = [
    {
      title: 'Total Revenue',
      value: '₹2,500,000',
      change: '+₹500,000 from last month',
      color: 'green',
      icon: DollarSign
    },
    {
      title: 'Points Value',
      value: '₹500,000',
      change: '+₹100,000 from last month',
      color: 'blue',
      icon: Award
    },
    {
      title: 'Redemption Rate',
      value: '25%',
      change: '+5% from last month',
      color: 'purple',
      icon: BarChart3
    },
    {
      title: 'Average Order Value',
      value: '₹1,200',
      change: '+₹200 from last month',
      color: 'orange',
      icon: Crown
    }
  ]

  const tierPerformance = [
    {
      tier: 'Bronze',
      members: '1,500',
      revenue: '₹750,000',
      avgOrderValue: '₹800',
      retention: '85%',
      engagement: '70%'
    },
    {
      tier: 'Silver',
      members: '800',
      revenue: '₹1,200,000',
      avgOrderValue: '₹1,500',
      retention: '92%',
      engagement: '85%'
    },
    {
      tier: 'Gold',
      members: '300',
      revenue: '₹900,000',
      avgOrderValue: '₹3,000',
      retention: '95%',
      engagement: '90%'
    },
    {
      tier: 'Platinum',
      members: '50',
      revenue: '₹600,000',
      avgOrderValue: '₹12,000',
      retention: '98%',
      engagement: '95%'
    }
  ]

  const topRewards = [
    {
      reward: 'Discount Voucher',
      redemptions: '500',
      value: '₹50,000',
      popularity: '25%',
      satisfaction: '4.5/5'
    },
    {
      reward: 'Free Shipping',
      redemptions: '300',
      value: '₹15,000',
      popularity: '15%',
      satisfaction: '4.8/5'
    },
    {
      reward: 'Product Sample',
      redemptions: '200',
      value: '₹15,000',
      popularity: '10%',
      satisfaction: '4.2/5'
    },
    {
      reward: 'Premium Support',
      redemptions: '100',
      value: '₹20,000',
      popularity: '5%',
      satisfaction: '4.9/5'
    },
    {
      reward: 'Exclusive Access',
      redemptions: '50',
      value: '₹7,500',
      popularity: '2.5%',
      satisfaction: '4.7/5'
    }
  ]

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'Bronze': return 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-300'
      case 'Silver': return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300'
      case 'Gold': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300'
      case 'Platinum': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-300'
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
                  📊 Loyalty Analytics
                </h1>
                <p className="text-lg text-gray-600 dark:text-gray-400">
                  Comprehensive analytics and performance insights for loyalty program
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
                  Generate Report
                </button>
              </div>
            </div>
          </div>

          {/* Analytics Overview */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Analytics Overview</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {analyticsStats.map((stat, index) => (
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

          {/* Performance Overview */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Performance Overview</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
          </div>

          {/* Tier Performance */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Tier Performance</h2>
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
              <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Tier Analysis</h3>
                  <div className="flex items-center gap-2">
                    <button className="flex items-center gap-2 px-3 py-1.5 text-sm bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-900/30">
                      <BarChart3 className="w-4 h-4" />
                      View Chart
                    </button>
                    <button className="flex items-center gap-2 px-3 py-1.5 text-sm bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-300 rounded-lg hover:bg-green-200 dark:hover:bg-green-900/30">
                      <Settings className="w-4 h-4" />
                      Settings
                    </button>
                  </div>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 dark:bg-gray-700">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Tier</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Members</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Revenue</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Avg Order Value</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Retention</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Engagement</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                    {tierPerformance.map((tier, index) => (
                      <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getTierColor(tier.tier)}`}>
                            {tier.tier}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{tier.members}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{tier.revenue}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{tier.avgOrderValue}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{tier.retention}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{tier.engagement}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex items-center space-x-2">
                            <button className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300">
                              <Eye className="w-4 h-4" />
                            </button>
                            <button className="text-green-600 dark:text-green-400 hover:text-green-800 dark:hover:text-green-300">
                              <Edit className="w-4 h-4" />
                            </button>
                            <button className="text-purple-600 dark:text-purple-400 hover:text-purple-800 dark:hover:text-purple-300">
                              <BarChart3 className="w-4 h-4" />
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

          {/* Top Rewards */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Top Rewards</h2>
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
              <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Reward Performance</h3>
                  <div className="flex items-center gap-2">
                    <button className="flex items-center gap-2 px-3 py-1.5 text-sm bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-900/30">
                      <BarChart3 className="w-4 h-4" />
                      View Chart
                    </button>
                    <button className="flex items-center gap-2 px-3 py-1.5 text-sm bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-300 rounded-lg hover:bg-green-200 dark:hover:bg-green-900/30">
                      <Settings className="w-4 h-4" />
                      Settings
                    </button>
                  </div>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 dark:bg-gray-700">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Reward</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Redemptions</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Value</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Popularity</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Satisfaction</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                    {topRewards.map((reward, index) => (
                      <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">{reward.reward}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{reward.redemptions}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{reward.value}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{reward.popularity}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{reward.satisfaction}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex items-center space-x-2">
                            <button className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300">
                              <Eye className="w-4 h-4" />
                            </button>
                            <button className="text-green-600 dark:text-green-400 hover:text-green-800 dark:hover:text-green-300">
                              <Edit className="w-4 h-4" />
                            </button>
                            <button className="text-purple-600 dark:text-purple-400 hover:text-purple-800 dark:hover:text-purple-300">
                              <BarChart3 className="w-4 h-4" />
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
