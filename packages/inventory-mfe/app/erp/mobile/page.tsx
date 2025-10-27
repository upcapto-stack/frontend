'use client'

import { useState, useEffect } from 'react'
import { Link, Menu, X, Search, Filter, Download, RefreshCw, AlertTriangle, CheckCircle, TrendingUp, BarChart3, Settings, Sync, Database, FileText, Users, Package, Store, Calendar, Clock, ArrowRight, Plus, Eye, Edit, Trash2 } from 'lucide-react'

interface MobileERPCard {
  id: string
  title: string
  value: string
  change: string
  trend: 'up' | 'down' | 'neutral'
  icon: string
  color: string
}

interface QuickAction {
  id: string
  title: string
  description: string
  icon: string
  color: string
  link: string
}

interface RecentActivity {
  id: string
  title: string
  description: string
  timestamp: string
  status: 'success' | 'warning' | 'error' | 'info'
  icon: string
}

export default function MobileERP() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('dashboard')
  const [searchTerm, setSearchTerm] = useState('')
  const [isRefreshing, setIsRefreshing] = useState(false)

  // Mock data
  const [mobileCards, setMobileCards] = useState<MobileERPCard[]>([])
  const [quickActions, setQuickActions] = useState<QuickAction[]>([])
  const [recentActivities, setRecentActivities] = useState<RecentActivity[]>([])

  useEffect(() => {
    const mockCards: MobileERPCard[] = [
      {
        id: '1',
        title: 'Total Products',
        value: '2,847',
        change: '+12%',
        trend: 'up',
        icon: '📦',
        color: 'bg-blue-500'
      },
      {
        id: '2',
        title: 'Active Stores',
        value: '15',
        change: '+2',
        trend: 'up',
        icon: '🏪',
        color: 'bg-green-500'
      },
      {
        id: '3',
        title: 'Sync Status',
        value: '98%',
        change: '+3%',
        trend: 'up',
        icon: '🔄',
        color: 'bg-purple-500'
      },
      {
        id: '4',
        title: 'Pending Issues',
        value: '3',
        change: '-5',
        trend: 'down',
        icon: '⚠️',
        color: 'bg-red-500'
      }
    ]
    setMobileCards(mockCards)

    const mockQuickActions: QuickAction[] = [
      {
        id: '1',
        title: 'Sync Now',
        description: 'Start immediate sync',
        icon: '🔄',
        color: 'bg-blue-500',
        link: '/erp/sync'
      },
      {
        id: '2',
        title: 'View Reports',
        description: 'Check aging reports',
        icon: '📊',
        color: 'bg-green-500',
        link: '/erp/reports'
      },
      {
        id: '3',
        title: 'Error Logs',
        description: 'View system errors',
        icon: '📋',
        color: 'bg-red-500',
        link: '/erp/logs'
      },
      {
        id: '4',
        title: 'Analytics',
        description: 'View analytics',
        icon: '📈',
        color: 'bg-purple-500',
        link: '/erp/analytics'
      },
      {
        id: '5',
        title: 'Configuration',
        description: 'System settings',
        icon: '⚙️',
        color: 'bg-gray-500',
        link: '/erp/config'
      },
      {
        id: '6',
        title: 'Data Mapping',
        description: 'Field mappings',
        icon: '🔗',
        color: 'bg-indigo-500',
        link: '/erp/mapping'
      }
    ]
    setQuickActions(mockQuickActions)

    const mockActivities: RecentActivity[] = [
      {
        id: '1',
        title: 'Product Sync Completed',
        description: '500 products synchronized successfully',
        timestamp: '2 minutes ago',
        status: 'success',
        icon: '✅'
      },
      {
        id: '2',
        title: 'Data Validation Warning',
        description: '3 products have invalid data',
        timestamp: '15 minutes ago',
        status: 'warning',
        icon: '⚠️'
      },
      {
        id: '3',
        title: 'ERP Connection Error',
        description: 'Failed to connect to SAP system',
        timestamp: '1 hour ago',
        status: 'error',
        icon: '❌'
      },
      {
        id: '4',
        title: 'Aging Report Generated',
        description: 'Monthly aging report created',
        timestamp: '2 hours ago',
        status: 'info',
        icon: '📊'
      }
    ]
    setRecentActivities(mockActivities)
  }, [])

  const handleRefresh = async () => {
    setIsRefreshing(true)
    // Simulate refresh
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsRefreshing(false)
  }

  const handleSearch = (term: string) => {
    setSearchTerm(term)
    // Implement search logic
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success':
        return 'text-green-600 bg-green-100'
      case 'warning':
        return 'text-yellow-600 bg-yellow-100'
      case 'error':
        return 'text-red-600 bg-red-100'
      case 'info':
        return 'text-blue-600 bg-blue-100'
      default:
        return 'text-gray-600 bg-gray-100'
    }
  }

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="w-4 h-4 text-green-500" />
      case 'down':
        return <TrendingUp className="w-4 h-4 text-red-500 rotate-180" />
      default:
        return <TrendingUp className="w-4 h-4 text-gray-500" />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Mobile Header */}
      <div className="bg-white/90 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <Menu className="w-6 h-6 text-gray-700" />
              </button>
              <div>
                <h1 className="text-lg font-bold text-gray-900">ERP Mobile</h1>
                <p className="text-xs text-gray-600">Inventory Management</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handleRefresh}
                disabled={isRefreshing}
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors disabled:opacity-50"
              >
                <RefreshCw className={`w-5 h-5 text-gray-700 ${isRefreshing ? 'animate-spin' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50">
          <div className="bg-white h-full w-80 max-w-[80vw] shadow-xl">
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">ERP Navigation</h2>
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <X className="w-5 h-5 text-gray-700" />
                </button>
              </div>
            </div>
            <div className="p-4 space-y-2">
              <Link href="/erp" className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                  <span className="text-white text-sm">🏠</span>
                </div>
                <span className="text-gray-900">Dashboard</span>
              </Link>
              <Link href="/erp/aging" className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
                  <span className="text-white text-sm">📊</span>
                </div>
                <span className="text-gray-900">Aging Analysis</span>
              </Link>
              <Link href="/erp/reports" className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center">
                  <span className="text-white text-sm">📋</span>
                </div>
                <span className="text-gray-900">Reports</span>
              </Link>
              <Link href="/erp/analytics" className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center">
                  <span className="text-white text-sm">📈</span>
                </div>
                <span className="text-gray-900">Analytics</span>
              </Link>
              <Link href="/erp/sync" className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
                  <span className="text-white text-sm">🔄</span>
                </div>
                <span className="text-gray-900">Sync Status</span>
              </Link>
              <Link href="/erp/config" className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="w-8 h-8 bg-gray-500 rounded-lg flex items-center justify-center">
                  <span className="text-white text-sm">⚙️</span>
                </div>
                <span className="text-gray-900">Configuration</span>
              </Link>
              <Link href="/erp/mapping" className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="w-8 h-8 bg-teal-500 rounded-lg flex items-center justify-center">
                  <span className="text-white text-sm">🔗</span>
                </div>
                <span className="text-gray-900">Data Mapping</span>
              </Link>
              <Link href="/erp/logs" className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center">
                  <span className="text-white text-sm">📋</span>
                </div>
                <span className="text-gray-900">Error Logs</span>
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="px-4 py-6 space-y-6">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder="Search ERP data..."
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/80 backdrop-blur-sm"
          />
        </div>

        {/* Mobile Cards */}
        <div className="grid grid-cols-2 gap-4">
          {mobileCards.map((card) => (
            <div key={card.id} className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-4 shadow-lg">
              <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 ${card.color} rounded-lg flex items-center justify-center`}>
                  <span className="text-white text-lg">{card.icon}</span>
                </div>
                {getTrendIcon(card.trend)}
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-600 mb-1">{card.title}</h3>
                <p className="text-2xl font-bold text-gray-900 mb-1">{card.value}</p>
                <p className={`text-xs font-medium ${
                  card.trend === 'up' ? 'text-green-600' : 
                  card.trend === 'down' ? 'text-red-600' : 'text-gray-600'
                }`}>
                  {card.change}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-4 shadow-lg">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            {quickActions.map((action) => (
              <Link
                key={action.id}
                href={action.link}
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors border border-gray-200/20"
              >
                <div className={`w-8 h-8 ${action.color} rounded-lg flex items-center justify-center`}>
                  <span className="text-white text-sm">{action.icon}</span>
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-medium text-gray-900">{action.title}</h4>
                  <p className="text-xs text-gray-600">{action.description}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-gray-400" />
              </Link>
            ))}
          </div>
        </div>

        {/* Recent Activities */}
        <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-4 shadow-lg">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activities</h3>
          <div className="space-y-3">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                  <span className="text-sm">{activity.icon}</span>
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-medium text-gray-900">{activity.title}</h4>
                  <p className="text-xs text-gray-600 mb-1">{activity.description}</p>
                  <div className="flex items-center gap-2">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(activity.status)}`}>
                      {activity.status.toUpperCase()}
                    </span>
                    <span className="text-xs text-gray-500">{activity.timestamp}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Tabs */}
        <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-4 shadow-lg">
          <div className="flex space-x-1 mb-4">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
                activeTab === 'dashboard' 
                  ? 'bg-blue-600 text-white' 
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              Dashboard
            </button>
            <button
              onClick={() => setActiveTab('sync')}
              className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
                activeTab === 'sync' 
                  ? 'bg-blue-600 text-white' 
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              Sync
            </button>
            <button
              onClick={() => setActiveTab('reports')}
              className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
                activeTab === 'reports' 
                  ? 'bg-blue-600 text-white' 
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              Reports
            </button>
          </div>
          
          {activeTab === 'dashboard' && (
            <div className="space-y-4">
              <div className="text-center">
                <h4 className="text-lg font-semibold text-gray-900 mb-2">ERP Dashboard</h4>
                <p className="text-sm text-gray-600">Monitor your ERP integration status</p>
              </div>
            </div>
          )}
          
          {activeTab === 'sync' && (
            <div className="space-y-4">
              <div className="text-center">
                <h4 className="text-lg font-semibold text-gray-900 mb-2">Sync Status</h4>
                <p className="text-sm text-gray-600">Check synchronization status</p>
              </div>
            </div>
          )}
          
          {activeTab === 'reports' && (
            <div className="space-y-4">
              <div className="text-center">
                <h4 className="text-lg font-semibold text-gray-900 mb-2">Reports</h4>
                <p className="text-sm text-gray-600">View aging and analytics reports</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
