'use client'

import { useState, useEffect } from 'react'
import { Link, Menu, X, Search, Filter, Download, RefreshCw, AlertTriangle, CheckCircle, TrendingUp, BarChart3, Settings, Sync, Database, FileText, Users, Package, Store, Calendar, Clock, ArrowRight, Plus, Eye, Edit, Trash2, ShoppingCart, DollarSign, TrendingDown } from 'lucide-react'

interface MobileInventoryCard {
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

interface InventoryItem {
  id: string
  sku: string
  name: string
  category: string
  stock: number
  price: string
  status: 'in-stock' | 'low-stock' | 'out-of-stock'
  location: string
}

export default function MobileInventory() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('dashboard')
  const [searchTerm, setSearchTerm] = useState('')
  const [isRefreshing, setIsRefreshing] = useState(false)

  // Mock data
  const [mobileCards, setMobileCards] = useState<MobileInventoryCard[]>([])
  const [quickActions, setQuickActions] = useState<QuickAction[]>([])
  const [recentActivities, setRecentActivities] = useState<RecentActivity[]>([])
  const [inventoryItems, setInventoryItems] = useState<InventoryItem[]>([])

  useEffect(() => {
    const mockCards: MobileInventoryCard[] = [
      {
        id: '1',
        title: 'Total Items',
        value: '1,350',
        change: '+12%',
        trend: 'up',
        icon: '📦',
        color: 'bg-blue-500'
      },
      {
        id: '2',
        title: 'In Stock',
        value: '1,250',
        change: '+8%',
        trend: 'up',
        icon: '✅',
        color: 'bg-green-500'
      },
      {
        id: '3',
        title: 'Low Stock',
        value: '45',
        change: '-5',
        trend: 'down',
        icon: '⚠️',
        color: 'bg-yellow-500'
      },
      {
        id: '4',
        title: 'Out of Stock',
        value: '55',
        change: '+3',
        trend: 'up',
        icon: '❌',
        color: 'bg-red-500'
      }
    ]
    setMobileCards(mockCards)

    const mockQuickActions: QuickAction[] = [
      {
        id: '1',
        title: 'Add Item',
        description: 'Add new inventory item',
        icon: '➕',
        color: 'bg-green-500',
        link: '/inventory/add'
      },
      {
        id: '2',
        title: 'Low Stock',
        description: 'View low stock items',
        icon: '⚠️',
        color: 'bg-yellow-500',
        link: '/inventory/low-stock'
      },
      {
        id: '3',
        title: 'Product Master',
        description: 'Manage products',
        icon: '📋',
        color: 'bg-purple-500',
        link: '/inventory/product-master'
      },
      {
        id: '4',
        title: 'Analytics',
        description: 'View analytics',
        icon: '📈',
        color: 'bg-indigo-500',
        link: '/inventory/analytics'
      },
      {
        id: '5',
        title: 'Search',
        description: 'Search inventory',
        icon: '🔍',
        color: 'bg-blue-500',
        link: '/inventory/search'
      },
      {
        id: '6',
        title: 'Reports',
        description: 'Generate reports',
        icon: '📊',
        color: 'bg-orange-500',
        link: '/inventory/reports'
      }
    ]
    setQuickActions(mockQuickActions)

    const mockActivities: RecentActivity[] = [
      {
        id: '1',
        title: 'New Item Added',
        description: 'Dell Laptop XPS 13 added to inventory',
        timestamp: '2 minutes ago',
        status: 'success',
        icon: '✅'
      },
      {
        id: '2',
        title: 'Low Stock Alert',
        description: 'Mouse stock is running low',
        timestamp: '15 minutes ago',
        status: 'warning',
        icon: '⚠️'
      },
      {
        id: '3',
        title: 'Stock Updated',
        description: 'Office Chair stock updated',
        timestamp: '1 hour ago',
        status: 'info',
        icon: '📦'
      },
      {
        id: '4',
        title: 'Item Removed',
        description: 'Old keyboard removed from inventory',
        timestamp: '2 hours ago',
        status: 'info',
        icon: '🗑️'
      }
    ]
    setRecentActivities(mockActivities)

    const mockItems: InventoryItem[] = [
      {
        id: '1',
        sku: 'LAP001',
        name: 'Dell Laptop XPS 13',
        category: 'Electronics',
        stock: 45,
        price: '₹65K',
        status: 'in-stock',
        location: 'Warehouse A'
      },
      {
        id: '2',
        sku: 'CHR001',
        name: 'Office Chair',
        category: 'Furniture',
        stock: 120,
        price: '₹8K',
        status: 'in-stock',
        location: 'Warehouse B'
      },
      {
        id: '3',
        sku: 'KEY001',
        name: 'Keyboard',
        category: 'Electronics',
        stock: 0,
        price: '₹2K',
        status: 'out-of-stock',
        location: 'Warehouse A'
      },
      {
        id: '4',
        sku: 'MOU001',
        name: 'Mouse',
        category: 'Electronics',
        stock: 5,
        price: '₹500',
        status: 'low-stock',
        location: 'Warehouse A'
      }
    ]
    setInventoryItems(mockItems)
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
      case 'in-stock':
        return 'text-green-600 bg-green-100'
      case 'low-stock':
        return 'text-yellow-600 bg-yellow-100'
      case 'out-of-stock':
        return 'text-red-600 bg-red-100'
      default:
        return 'text-gray-600 bg-gray-100'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'in-stock':
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case 'low-stock':
        return <AlertTriangle className="w-4 h-4 text-yellow-500" />
      case 'out-of-stock':
        return <AlertTriangle className="w-4 h-4 text-red-500" />
      default:
        return <Package className="w-4 h-4 text-gray-500" />
    }
  }

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="w-4 h-4 text-green-500" />
      case 'down':
        return <TrendingDown className="w-4 h-4 text-red-500" />
      default:
        return <TrendingUp className="w-4 h-4 text-gray-500" />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      {/* Page Header - Mobile View */}
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              <Menu className="w-6 h-6 text-gray-700 dark:text-gray-300" />
            </button>
            <div className="w-10 h-10 bg-blue-600 dark:bg-blue-500 rounded-lg flex items-center justify-center shadow-lg">
              <Package className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">Inventory Mobile</h1>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Stock Management</p>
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

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50">
          <div className="bg-white h-full w-80 max-w-[80vw] shadow-xl">
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">Inventory Navigation</h2>
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <X className="w-5 h-5 text-gray-700" />
                </button>
              </div>
            </div>
            <div className="p-4 space-y-2">
              <Link href="/inventory" className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                  <span className="text-white text-sm">🏠</span>
                </div>
                <span className="text-gray-900">Dashboard</span>
              </Link>
              <Link href="/inventory/add" className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
                  <span className="text-white text-sm">➕</span>
                </div>
                <span className="text-gray-900">Add Item</span>
              </Link>
              <Link href="/inventory/low-stock" className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="w-8 h-8 bg-yellow-500 rounded-lg flex items-center justify-center">
                  <span className="text-white text-sm">⚠️</span>
                </div>
                <span className="text-gray-900">Low Stock</span>
              </Link>
              <Link href="/inventory/product-master" className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center">
                  <span className="text-white text-sm">📋</span>
                </div>
                <span className="text-gray-900">Product Master</span>
              </Link>
              <Link href="/inventory/analytics" className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center">
                  <span className="text-white text-sm">📈</span>
                </div>
                <span className="text-gray-900">Analytics</span>
              </Link>
              <Link href="/inventory/search" className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                  <span className="text-white text-sm">🔍</span>
                </div>
                <span className="text-gray-900">Search</span>
              </Link>
              <Link href="/inventory/reports" className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
                  <span className="text-white text-sm">📊</span>
                </div>
                <span className="text-gray-900">Reports</span>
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
            placeholder="Search inventory..."
            className="w-full pl-9 sm:pl-10 pr-4 py-2.5 sm:py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 text-sm sm:text-base"
          />
        </div>

        {/* Mobile Cards */}
        <div className="grid grid-cols-2 gap-4">
          {mobileCards.map((card) => (
            <div key={card.id} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-3 sm:p-4 shadow-sm">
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
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      activity.status === 'success' ? 'bg-green-100 text-green-800' :
                      activity.status === 'warning' ? 'bg-yellow-100 text-yellow-800' :
                      activity.status === 'error' ? 'bg-red-100 text-red-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {activity.status.toUpperCase()}
                    </span>
                    <span className="text-xs text-gray-500">{activity.timestamp}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Inventory Items */}
        <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-4 shadow-lg">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Inventory Items</h3>
          <div className="space-y-3">
            {inventoryItems.map((item) => (
              <div key={item.id} className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors border border-gray-200/20">
                <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                  <Package className="w-5 h-5 text-gray-600" />
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-medium text-gray-900">{item.name}</h4>
                  <p className="text-xs text-gray-600">{item.sku} • {item.category}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-gray-500">Stock: {item.stock}</span>
                    <span className="text-xs text-gray-500">•</span>
                    <span className="text-xs text-gray-500">{item.price}</span>
                    <span className="text-xs text-gray-500">•</span>
                    <span className="text-xs text-gray-500">{item.location}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {getStatusIcon(item.status)}
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(item.status)}`}>
                    {item.status.replace('-', ' ').toUpperCase()}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 text-center">
            <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">
              View All Items
            </button>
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
              onClick={() => setActiveTab('items')}
              className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
                activeTab === 'items' 
                  ? 'bg-blue-600 text-white' 
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              Items
            </button>
            <button
              onClick={() => setActiveTab('alerts')}
              className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
                activeTab === 'alerts' 
                  ? 'bg-blue-600 text-white' 
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              Alerts
            </button>
          </div>
          
          {activeTab === 'dashboard' && (
            <div className="space-y-4">
              <div className="text-center">
                <h4 className="text-lg font-semibold text-gray-900 mb-2">Inventory Dashboard</h4>
                <p className="text-sm text-gray-600">Monitor your inventory status</p>
              </div>
            </div>
          )}
          
          {activeTab === 'items' && (
            <div className="space-y-4">
              <div className="text-center">
                <h4 className="text-lg font-semibold text-gray-900 mb-2">Inventory Items</h4>
                <p className="text-sm text-gray-600">Manage your inventory items</p>
              </div>
            </div>
          )}
          
          {activeTab === 'alerts' && (
            <div className="space-y-4">
              <div className="text-center">
                <h4 className="text-lg font-semibold text-gray-900 mb-2">Stock Alerts</h4>
                <p className="text-sm text-gray-600">View low stock and out of stock items</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
