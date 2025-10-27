'use client'

import { useState } from 'react'
import { Plus, Search, Globe, ShoppingCart, Eye, Settings, Share2, TrendingUp, Settings as SettingsIcon, Eye as EyeIcon, Search as SearchIcon, ShoppingCart as ShoppingCartIcon, Globe as GlobeIcon } from 'lucide-react'

export default function StorefrontPage() {
  const [stores] = useState([
    { id: 'ST-001', name: 'Lenstrack India Store', url: 'lenstrack.store', products: 456, orders: 2847, revenue: 45000000, visitors: 125000, status: 'live', theme: 'modern' },
    { id: 'ST-002', name: 'Eyekra Official', url: 'eyekra.shop', products: 289, orders: 1534, revenue: 28900000, visitors: 78000, status: 'live', theme: 'classic' },
    { id: 'ST-003', name: 'Watt Living Shop', url: 'watt.store', products: 145, orders: 892, revenue: 15600000, visitors: 45000, status: 'live', theme: 'minimal' },
    { id: 'ST-004', name: 'Vision Plus B2B', url: 'visionplus.shop', products: 78, orders: 0, revenue: 0, visitors: 0, status: 'draft', theme: 'modern' }
  ])

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-white">E-commerce Storefront</h1>
          <p className="text-gray-200 mt-1">Manage your online stores and websites</p>
        </div>
        <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          <Plus className="h-5 w-5" />
          <span>Create Store</span>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-300">Active Stores</p>
              <p className="text-2xl font-bold text-white mt-1">{stores.filter(s => s.status === 'live').length}</p>
            </div>
            <Globe className="h-8 w-8 text-blue-400" />
          </div>
        </div>
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-300">Total Products</p>
              <p className="text-2xl font-bold text-purple-400 mt-1">{stores.reduce((sum, s) => sum + s.products, 0)}</p>
            </div>
            <ShoppingCart className="h-8 w-8 text-purple-400" />
          </div>
        </div>
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-300">Total Revenue</p>
              <p className="text-2xl font-bold text-green-400 mt-1">₹{(stores.reduce((sum, s) => sum + s.revenue, 0) / 10000000).toFixed(1)}Cr</p>
            </div>
            <TrendingUp className="h-8 w-8 text-green-400" />
          </div>
        </div>
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-300">Total Visitors</p>
              <p className="text-2xl font-bold text-orange-400 mt-1">{(stores.reduce((sum, s) => sum + s.visitors, 0) / 1000).toFixed(0)}K</p>
            </div>
            <Eye className="h-8 w-8 text-orange-400" />
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 mb-6 border border-white/20">
        <div className="flex space-x-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-200" />
            <input type="text" placeholder="Search stores..." className="w-full pl-10 pr-4 py-2 border border-white/30 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white/20 text-white" />
          </div>
          <select className="px-4 py-2 border border-white/30 rounded-lg bg-white/20 text-white">
            <option>All Status</option>
            <option>Live</option>
            <option>Draft</option>
          </select>
        </div>
      </div>

      {/* Stores Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {stores.map((store) => (
          <div key={store.id} className="bg-white/10 backdrop-blur-sm rounded-xl shadow-sm border border-white/20 hover:shadow-lg transition-shadow overflow-hidden">
            <div className="h-32 bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
              <Globe className="h-16 w-16 text-white opacity-50" />
            </div>
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-white">{store.name}</h3>
                  <p className="text-sm text-blue-400 flex items-center mt-1">
                    <Globe className="h-3 w-3 mr-1" />
                    {store.url}
                  </p>
                </div>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${store.status === 'live' ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400' : 'bg-gray-100 dark:bg-gray-900/30 text-gray-800 dark:text-gray-200'}`}>
                  {store.status}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-4">
                <div className="text-center">
                  <p className="text-xs text-gray-300">Products</p>
                  <p className="text-lg font-bold text-white">{store.products}</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-gray-300">Orders</p>
                  <p className="text-lg font-bold text-white">{store.orders}</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-gray-300">Visitors</p>
                  <p className="text-lg font-bold text-white">{(store.visitors / 1000).toFixed(0)}K</p>
                </div>
              </div>

              <div className="mb-4">
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="text-gray-300">Revenue</span>
                  <span className="font-semibold text-green-400">₹{(store.revenue / 10000000).toFixed(2)}Cr</span>
                </div>
                <div className="w-full bg-gray-600 rounded-full h-2">
                  <div className="bg-green-600 h-2 rounded-full" style={{ width: `${Math.min((store.revenue / 50000000) * 100, 100)}%` }} />
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-white/20">
                <span className="text-xs text-gray-300">Theme: {store.theme}</span>
                <div className="flex items-center space-x-2">
                  <button className="p-2 text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg"><Eye className="h-4 w-4" /></button>
                  <button className="p-2 text-green-400 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-lg"><Settings className="h-4 w-4" /></button>
                  <button className="p-2 text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/20 rounded-lg"><Share2 className="h-4 w-4" /></button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

