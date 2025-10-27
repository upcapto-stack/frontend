'use client'

import { useState, useEffect } from 'react'
import { 
  Users, 
  Star, 
  TrendingUp,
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
  Share2,
  Gift,
  DollarSign
} from 'lucide-react'
import SimpleLayout from '../../../components/SimpleLayout'

export default function ReferralProgramPage() {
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

  const referralStats = [
    {
      title: 'Total Referrals',
      value: '100',
      change: '+15 from last month',
      color: 'green',
      icon: Users
    },
    {
      title: 'Successful Referrals',
      value: '75',
      change: '+10 from last month',
      color: 'blue',
      icon: CheckCircle
    },
    {
      title: 'Referral Rate',
      value: '75%',
      change: '+5% from last month',
      color: 'purple',
      icon: TrendingUp
    },
    {
      title: 'Referral Value',
      value: '₹50,000',
      change: '+₹10,000 from last month',
      color: 'orange',
      icon: DollarSign
    }
  ]

  const rewardsStats = [
    {
      title: 'Referrer Rewards',
      value: '₹200',
      change: 'Per successful referral',
      color: 'green',
      icon: Gift
    },
    {
      title: 'Referee Rewards',
      value: '₹100',
      change: 'Welcome bonus',
      color: 'blue',
      icon: Award
    },
    {
      title: 'Total Payouts',
      value: '₹15,000',
      change: '+₹3,000 from last month',
      color: 'purple',
      icon: Crown
    },
    {
      title: 'Pending Payouts',
      value: '₹2,500',
      change: 'To be processed',
      color: 'orange',
      icon: Target
    }
  ]

  const referralList = [
    {
      id: 'REF-001',
      referrer: 'John Doe',
      referee: 'Jane Smith',
      status: '✅ Completed',
      reward: '₹200',
      date: '2024-01-15',
      source: 'Email',
      conversionTime: '2 days'
    },
    {
      id: 'REF-002',
      referrer: 'Mike Johnson',
      referee: 'Sarah Wilson',
      status: '✅ Completed',
      reward: '₹200',
      date: '2024-01-14',
      source: 'Social Media',
      conversionTime: '1 day'
    },
    {
      id: 'REF-003',
      referrer: 'David Brown',
      referee: 'Lisa Davis',
      status: '⏳ Pending',
      reward: '₹200',
      date: '2024-01-13',
      source: 'Direct Link',
      conversionTime: '3 days'
    },
    {
      id: 'REF-004',
      referrer: 'Emma Wilson',
      referee: 'Tom Anderson',
      status: '✅ Completed',
      reward: '₹200',
      date: '2024-01-12',
      source: 'WhatsApp',
      conversionTime: '1 day'
    },
    {
      id: 'REF-005',
      referrer: 'Alex Smith',
      referee: 'Maria Garcia',
      status: '❌ Failed',
      reward: '₹0',
      date: '2024-01-11',
      source: 'Email',
      conversionTime: '7 days'
    }
  ]

  const topReferrers = [
    {
      name: 'John Doe',
      referrals: '15',
      successful: '12',
      reward: '₹2,400',
      rank: '1'
    },
    {
      name: 'Mike Johnson',
      referrals: '12',
      successful: '10',
      reward: '₹2,000',
      rank: '2'
    },
    {
      name: 'Sarah Wilson',
      referrals: '10',
      successful: '8',
      reward: '₹1,600',
      rank: '3'
    },
    {
      name: 'David Brown',
      referrals: '8',
      successful: '6',
      reward: '₹1,200',
      rank: '4'
    },
    {
      name: 'Emma Wilson',
      referrals: '6',
      successful: '5',
      reward: '₹1,000',
      rank: '5'
    }
  ]

  const getStatusColor = (status: string) => {
    if (status.includes('✅')) {
      return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300'
    } else if (status.includes('⏳')) {
      return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300'
    } else if (status.includes('❌')) {
      return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300'
    }
    return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300'
  }

  const getSourceColor = (source: string) => {
    switch (source) {
      case 'Email': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300'
      case 'Social Media': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-300'
      case 'Direct Link': return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300'
      case 'WhatsApp': return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300'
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
                  🤝 Referral Program
                </h1>
                <p className="text-lg text-gray-600 dark:text-gray-400">
                  Manage referral program and track referral performance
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
                  Add Referral
                </button>
              </div>
            </div>
          </div>

          {/* Referral Overview */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Referral Overview</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {referralStats.map((stat, index) => (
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

          {/* Rewards Overview */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Rewards Overview</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {rewardsStats.map((stat, index) => (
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

          {/* Referral List */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Recent Referrals</h2>
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
              <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Referral History</h3>
                  <div className="flex items-center gap-2">
                    <button className="flex items-center gap-2 px-3 py-1.5 text-sm bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-900/30">
                      <Plus className="w-4 h-4" />
                      Add Referral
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
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Referral</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Referrer</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Referee</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Reward</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Source</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Date</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                    {referralList.map((referral, index) => (
                      <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">{referral.id}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{referral.referrer}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{referral.referee}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(referral.status)}`}>
                            {referral.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{referral.reward}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getSourceColor(referral.source)}`}>
                            {referral.source}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{referral.date}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex items-center space-x-2">
                            <button className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300">
                              <Eye className="w-4 h-4" />
                            </button>
                            <button className="text-green-600 dark:text-green-400 hover:text-green-800 dark:hover:text-green-300">
                              <Edit className="w-4 h-4" />
                            </button>
                            <button className="text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300">
                              <Trash2 className="w-4 h-4" />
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

          {/* Top Referrers */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Top Referrers</h2>
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
              <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Leaderboard</h3>
                  <div className="flex items-center gap-2">
                    <button className="flex items-center gap-2 px-3 py-1.5 text-sm bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-900/30">
                      <Share2 className="w-4 h-4" />
                      Share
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
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Rank</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Name</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Referrals</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Successful</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Reward</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                    {topReferrers.map((referrer, index) => (
                      <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <span className="text-2xl font-bold text-yellow-500">#{referrer.rank}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">{referrer.name}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{referrer.referrals}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{referrer.successful}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{referrer.reward}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex items-center space-x-2">
                            <button className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300">
                              <Eye className="w-4 h-4" />
                            </button>
                            <button className="text-green-600 dark:text-green-400 hover:text-green-800 dark:hover:text-green-300">
                              <Edit className="w-4 h-4" />
                            </button>
                            <button className="text-purple-600 dark:text-purple-400 hover:text-purple-800 dark:hover:text-purple-300">
                              <Gift className="w-4 h-4" />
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
