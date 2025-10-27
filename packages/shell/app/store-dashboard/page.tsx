'use client'

import { useState } from 'react'
import { ShoppingCart, Package, Users, DollarSign, TrendingUp, Clock, Star, AlertTriangle, CheckCircle, Eye, Plus, BarChart3, Settings, Bell, Zap, User, X, Check, Store, X as XIcon, Settings as SettingsIcon, Eye as EyeIcon, Plus as PlusIcon, User as UserIcon, Users as UsersIcon, Package as PackageIcon, ShoppingCart as ShoppingCartIcon, DollarSign as DollarIcon, BarChart3 as BarChartIcon, Clock as ClockIcon, Bell as BellIcon, Zap as ZapIcon, Star as StarIcon, Check as CheckIcon } from 'lucide-react'
import { cn } from '../../utils/cn'

export default function StoreDashboard() {
  const [activeTab, setActiveTab] = useState('overview')

  // Store-specific KPIs
  const storeKPIs = [
    {
      title: 'Today\'s Sales',
      value: '₹45,230',
      change: '+12.5%',
      changeType: 'positive',
      icon: DollarSign,
      color: 'text-green-400',
      description: 'vs yesterday'
    },
    {
      title: 'Orders Today',
      value: '127',
      change: '+8.2%',
      changeType: 'positive',
      icon: ShoppingCart,
      color: 'text-blue-400',
      description: 'vs yesterday'
    },
    {
      title: 'Customers Served',
      value: '89',
      change: '+15.3%',
      changeType: 'positive',
      icon: Users,
      color: 'text-purple-400',
      description: 'vs yesterday'
    },
    {
      title: 'Inventory Alert',
      value: '3',
      change: '-2 items',
      changeType: 'negative',
      icon: AlertTriangle,
      color: 'text-orange-400',
      description: 'low stock items'
    }
  ]

  // Recent transactions
  const recentTransactions = [
    {
      id: 'TXN-001',
      customer: 'Alice Johnson',
      amount: '₹2,350',
      time: '2 minutes ago',
      status: 'completed',
      items: 3
    },
    {
      id: 'TXN-002',
      customer: 'Bob Smith',
      amount: '₹1,250',
      time: '5 minutes ago',
      status: 'completed',
      items: 2
    },
    {
      id: 'TXN-003',
      customer: 'Carol Davis',
      amount: '₹3,100',
      time: '12 minutes ago',
      status: 'processing',
      items: 5
    },
    {
      id: 'TXN-004',
      customer: 'David Wilson',
      amount: '₹850',
      time: '18 minutes ago',
      status: 'completed',
      items: 1
    }
  ]

  // Low stock items
  const lowStockItems = [
    { name: 'Aviator Sunglasses', sku: 'SG-AVI-001', stock: 5, minStock: 10, status: 'critical' },
    { name: 'Blue Light Glasses', sku: 'SG-BLU-002', stock: 8, minStock: 15, status: 'warning' },
    { name: 'Contact Lens Solution', sku: 'CL-SOL-003', stock: 12, minStock: 20, status: 'warning' }
  ]

  // Top selling products
  const topProducts = [
    { name: 'Aviator Sunglasses', sales: 23, revenue: '₹45,850', growth: '+18%' },
    { name: 'Blue Light Glasses', sales: 18, revenue: '₹23,400', growth: '+12%' },
    { name: 'Kids Eyeglasses', sales: 15, revenue: '₹37,500', growth: '+8%' },
    { name: 'Contact Lens Solution', sales: 12, revenue: '₹5,400', growth: '+15%' }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50/30 to-blue-50/30 dark:from-gray-900/10 dark:to-gray-800/10">
      {/* Header */}
      <div className="bg-white/10 backdrop-blur-sm border-b border-white/20 sticky top-0 z-30">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Left Section */}
            <div className="flex items-center space-x-4">
              <div className="w-8 h-8 bg-gradient-to-r from-green-600 to-emerald-600 rounded-lg flex items-center justify-center">
                <Store className="h-5 w-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">Store Dashboard</h1>
                <p className="text-sm text-gray-200">Store Operations Center</p>
              </div>
            </div>

            {/* Right Section */}
            <div className="flex items-center space-x-4">
              <button className="relative p-2 text-gray-200 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
                <Bell className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 h-5 w-5 bg-red-400 text-white text-xs rounded-full flex items-center justify-center">
                  3
                </span>
              </button>
              <button className="p-2 text-gray-200 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
                <Settings className="h-5 w-5" />
              </button>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center">
                  <Store className="h-4 w-4 text-green-400" />
                </div>
                <span className="text-sm font-medium text-white">Store Manager</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {storeKPIs.map((kpi, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 p-6 hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-lg bg-white/5">
                  <kpi.icon className={`h-6 w-6 ${kpi.color}`} />
                </div>
                <div className="flex items-center space-x-1">
                  {kpi.changeType === 'positive' ? (
                    <TrendingUp className="h-4 w-4 text-green-400" />
                  ) : (
                    <TrendingUp className="h-4 w-4 text-red-400 rotate-180" />
                  )}
                  <span className={cn(
                    "text-sm font-medium",
                    kpi.changeType === 'positive' ? "text-green-400" : "text-red-400"
                  )}>
                    {kpi.change}
                  </span>
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-1">
                  {kpi.value}
                </h3>
                <p className="text-sm text-gray-200 mb-2">
                  {kpi.title}
                </p>
                <p className="text-xs text-gray-300 dark:text-gray-300">
                  {kpi.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="space-y-6">
          <div className="flex space-x-1 bg-white/10 p-1 rounded-lg w-fit">
            {[
              { id: 'overview', label: 'Overview', icon: BarChart3 },
              { id: 'pos', label: 'POS Terminal', icon: ShoppingCart },
              { id: 'inventory', label: 'Inventory', icon: Package },
              { id: 'customers', label: 'Customers', icon: Users }
            ].map((tab) => {
              const IconComponent = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "flex items-center space-x-2 px-4 py-2 rounded-md transition-all duration-200",
                    activeTab === tab.id
                      ? "bg-white/10 backdrop-blur-sm shadow-sm text-white"
                      : "text-gray-200 hover:text-gray-900 dark:hover:text-white"
                  )}
                >
                  <IconComponent className="h-4 w-4" />
                  <span className="font-medium">{tab.label}</span>
                </button>
              )
            })}
          </div>

          {/* Tab Content */}
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Transactions */}
              <div className="bg-white/10 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-white">Recent Transactions</h3>
                  <button className="text-sm text-blue-400 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300">
                    View All
                  </button>
                </div>
                <div className="space-y-4">
                  {recentTransactions.map((transaction) => (
                    <div key={transaction.id} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
                          <ShoppingCart className="h-5 w-5 text-blue-400" />
                        </div>
                        <div>
                          <p className="font-medium text-white">{transaction.customer}</p>
                          <p className="text-sm text-gray-200">{transaction.id} • {transaction.items} items</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-white">{transaction.amount}</p>
                        <div className="flex items-center space-x-2">
                          <span className={cn(
                            "text-xs px-2 py-1 rounded-full",
                            transaction.status === 'completed' 
                              ? "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400"
                              : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400"
                          )}>
                            {transaction.status}
                          </span>
                          <span className="text-xs text-gray-300">{transaction.time}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Low Stock Alert */}
              <div className="bg-white/10 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-white">Low Stock Alert</h3>
                  <button className="text-sm text-blue-400 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300">
                    Manage
                  </button>
                </div>
                <div className="space-y-4">
                  {lowStockItems.map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className={cn(
                          "w-10 h-10 rounded-lg flex items-center justify-center",
                          item.status === 'critical' ? "bg-red-100 dark:bg-red-900/20" : "bg-yellow-100 dark:bg-yellow-900/20"
                        )}>
                          <Package className={cn(
                            "h-5 w-5",
                            item.status === 'critical' ? "text-red-400" : "text-yellow-600"
                          )} />
                        </div>
                        <div>
                          <p className="font-medium text-white">{item.name}</p>
                          <p className="text-sm text-gray-200">{item.sku}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-white">{item.stock} left</p>
                        <p className="text-xs text-gray-300">Min: {item.minStock}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'pos' && (
            <div className="bg-white/10 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 p-6">
              <div className="text-center py-12">
                <ShoppingCart className="w-16 h-16 mx-auto mb-4 text-gray-200" />
                <h3 className="text-xl font-semibold text-white mb-2">POS Terminal</h3>
                <p className="text-gray-200 mb-6">Start a new transaction or manage existing ones</p>
                <button className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-6 py-3 rounded-lg font-medium transition-all duration-200 shadow-lg hover:shadow-xl">
                  <Plus className="w-5 h-5 mr-2 inline" />
                  Start New Transaction
                </button>
              </div>
            </div>
          )}

          {activeTab === 'inventory' && (
            <div className="bg-white/10 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 p-6">
              <div className="text-center py-12">
                <Package className="w-16 h-16 mx-auto mb-4 text-gray-200" />
                <h3 className="text-xl font-semibold text-white mb-2">Inventory Management</h3>
                <p className="text-gray-200 mb-6">Manage stock levels, track movements, and handle suppliers</p>
                <button className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white px-6 py-3 rounded-lg font-medium transition-all duration-200 shadow-lg hover:shadow-xl">
                  <Package className="w-5 h-5 mr-2 inline" />
                  Manage Inventory
                </button>
              </div>
            </div>
          )}

          {activeTab === 'customers' && (
            <div className="bg-white/10 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 p-6">
              <div className="text-center py-12">
                <Users className="w-16 h-16 mx-auto mb-4 text-gray-200" />
                <h3 className="text-xl font-semibold text-white mb-2">Customer Management</h3>
                <p className="text-gray-200 mb-6">View customer profiles, loyalty programs, and service history</p>
                <button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-6 py-3 rounded-lg font-medium transition-all duration-200 shadow-lg hover:shadow-xl">
                  <Users className="w-5 h-5 mr-2 inline" />
                  Manage Customers
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="mt-8 bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Quick Actions</h3>
            <Zap className="h-5 w-5" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button className="bg-white/20 hover:bg-white/30 rounded-lg p-4 text-left transition-colors">
              <ShoppingCart className="h-6 w-6 mb-2" />
              <p className="font-medium">New Sale</p>
              <p className="text-sm opacity-80">Start POS transaction</p>
            </button>
            <button className="bg-white/20 hover:bg-white/30 rounded-lg p-4 text-left transition-colors">
              <Package className="h-6 w-6 mb-2" />
              <p className="font-medium">Check Stock</p>
              <p className="text-sm opacity-80">Inventory levels</p>
            </button>
            <button className="bg-white/20 hover:bg-white/30 rounded-lg p-4 text-left transition-colors">
              <Users className="h-6 w-6 mb-2" />
              <p className="font-medium">Customer Lookup</p>
              <p className="text-sm opacity-80">Find customer</p>
            </button>
            <button className="bg-white/20 hover:bg-white/30 rounded-lg p-4 text-left transition-colors">
              <BarChart3 className="h-6 w-6 mb-2" />
              <p className="font-medium">Sales Report</p>
              <p className="text-sm opacity-80">View analytics</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
