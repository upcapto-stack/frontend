'use client'

import { useState, useEffect } from 'react'
import { 
  Gift, 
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
  Calendar,
  Clock,
  Percent
} from 'lucide-react'
import SimpleLayout from '../../../components/SimpleLayout'

export default function SpecialOffersPage() {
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

  const offersStats = [
    {
      title: 'Total Offers',
      value: '25',
      change: '+5 from last month',
      color: 'green',
      icon: Gift
    },
    {
      title: 'Active Offers',
      value: '15',
      change: '+3 from last month',
      color: 'blue',
      icon: Target
    },
    {
      title: 'Expired Offers',
      value: '8',
      change: '+2 from last month',
      color: 'purple',
      icon: Clock
    },
    {
      title: 'Offer Value',
      value: '₹100,000',
      change: '+₹20,000 from last month',
      color: 'orange',
      icon: Crown
    }
  ]

  const performanceStats = [
    {
      title: 'Total Redemptions',
      value: '1,500',
      change: '+300 from last month',
      color: 'green',
      icon: TrendingUp
    },
    {
      title: 'Redemption Rate',
      value: '12%',
      change: '+2% from last month',
      color: 'blue',
      icon: Percent
    },
    {
      title: 'Average Value',
      value: '₹500',
      change: '+₹50 from last month',
      color: 'purple',
      icon: Award
    },
    {
      title: 'Customer Satisfaction',
      value: '4.8/5',
      change: '+0.2 from last month',
      color: 'orange',
      icon: Star
    }
  ]

  const specialOffers = [
    {
      id: 'OFFER-001',
      name: 'New Year Special',
      description: '20% off on all products',
      type: 'Discount',
      value: '20%',
      startDate: '2024-01-01',
      endDate: '2024-01-31',
      status: '✅ Active',
      redemptions: '150',
      maxRedemptions: '500',
      targetAudience: 'All Customers'
    },
    {
      id: 'OFFER-002',
      name: 'VIP Exclusive',
      description: 'Free shipping on orders above ₹1000',
      type: 'Shipping',
      value: '₹100',
      startDate: '2024-01-15',
      endDate: '2024-02-15',
      status: '✅ Active',
      redemptions: '75',
      maxRedemptions: '200',
      targetAudience: 'VIP Members'
    },
    {
      id: 'OFFER-003',
      name: 'Birthday Bonus',
      description: 'Double points on birthday purchases',
      type: 'Points',
      value: '2x',
      startDate: '2024-01-01',
      endDate: '2024-12-31',
      status: '✅ Active',
      redemptions: '50',
      maxRedemptions: 'Unlimited',
      targetAudience: 'All Members'
    },
    {
      id: 'OFFER-004',
      name: 'Referral Reward',
      description: '₹200 cashback for successful referrals',
      type: 'Cashback',
      value: '₹200',
      startDate: '2024-01-01',
      endDate: '2024-06-30',
      status: '✅ Active',
      redemptions: '25',
      maxRedemptions: '100',
      targetAudience: 'All Members'
    },
    {
      id: 'OFFER-005',
      name: 'Flash Sale',
      description: '50% off on selected items',
      type: 'Discount',
      value: '50%',
      startDate: '2024-01-10',
      endDate: '2024-01-12',
      status: '⚠️ Expired',
      redemptions: '200',
      maxRedemptions: '300',
      targetAudience: 'All Customers'
    }
  ]

  const getStatusColor = (status: string) => {
    if (status.includes('✅')) {
      return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300'
    } else if (status.includes('⚠️')) {
      return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300'
    }
    return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300'
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Discount': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300'
      case 'Shipping': return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300'
      case 'Points': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-300'
      case 'Cashback': return 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-300'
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
                  🎯 Special Offers
                </h1>
                <p className="text-lg text-gray-600 dark:text-gray-400">
                  Manage special offers and promotional campaigns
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
                  Create Offer
                </button>
              </div>
            </div>
          </div>

          {/* Offers Overview */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Offers Overview</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {offersStats.map((stat, index) => (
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

          {/* Special Offers List */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Special Offers</h2>
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
              <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Active Offers</h3>
                  <div className="flex items-center gap-2">
                    <button className="flex items-center gap-2 px-3 py-1.5 text-sm bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-900/30">
                      <Plus className="w-4 h-4" />
                      Create Offer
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
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Offer</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Description</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Type</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Value</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Duration</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Redemptions</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                    {specialOffers.map((offer, index) => (
                      <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900 dark:text-white">{offer.name}</div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">{offer.id}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{offer.description}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getTypeColor(offer.type)}`}>
                            {offer.type}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{offer.value}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {offer.startDate} - {offer.endDate}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                          {offer.redemptions} / {offer.maxRedemptions}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(offer.status)}`}>
                            {offer.status}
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
        </div>
      </SimpleLayout>
    </div>
  )
}
