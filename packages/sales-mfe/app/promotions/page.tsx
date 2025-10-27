'use client'

import { useState } from 'react'
import { Plus, Search, Tag, Calendar, TrendingUp, Eye, Edit, Trash2, Play, Pause, Eye as EyeIcon, Edit as EditIcon, Trash2 as TrashIcon, Search as SearchIcon, Calendar as CalendarIcon } from 'lucide-react'

export default function PromotionsPage() {
  const [promotions] = useState([
    { id: 'PROMO-001', name: 'Summer Sale 2024', code: 'SUMMER24', discount: 25, type: 'percentage', start: '2024-06-01', end: '2024-08-31', usage: 450, limit: 1000, status: 'active' },
    { id: 'PROMO-002', name: 'First Purchase Discount', code: 'FIRST10', discount: 10, type: 'percentage', start: '2024-01-01', end: '2024-12-31', usage: 1245, limit: null, status: 'active' },
    { id: 'PROMO-003', name: 'Ray-Ban Offer', code: 'RAYBAN500', discount: 500, type: 'fixed', start: '2024-09-01', end: '2024-10-31', usage: 234, limit: 500, status: 'active' },
    { id: 'PROMO-004', name: 'Diwali Special', code: 'DIWALI30', discount: 30, type: 'percentage', start: '2024-11-01', end: '2024-11-15', usage: 0, limit: 2000, status: 'scheduled' }
  ])

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'active': return 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400'
      case 'scheduled': return 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400'
      case 'expired': return 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400'
      default: return 'bg-gray-100 dark:bg-gray-900/30 text-gray-800 dark:text-gray-200'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-white">Promotions & Offers</h1>
          <p className="text-gray-200 mt-1">Manage promotional campaigns and discount codes</p>
        </div>
        <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          <Plus className="h-5 w-5" />
          <span>Create Promotion</span>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-300">Total Promotions</p>
              <p className="text-2xl font-bold text-white mt-1">{promotions.length}</p>
            </div>
            <Tag className="h-8 w-8 text-blue-400" />
          </div>
        </div>
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-300">Active</p>
              <p className="text-2xl font-bold text-green-400 mt-1">{promotions.filter(p => p.status === 'active').length}</p>
            </div>
            <Play className="h-8 w-8 text-green-400" />
          </div>
        </div>
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-300">Total Usage</p>
              <p className="text-2xl font-bold text-purple-400 mt-1">{promotions.reduce((sum, p) => sum + p.usage, 0)}</p>
            </div>
            <TrendingUp className="h-8 w-8 text-purple-400" />
          </div>
        </div>
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-300">Scheduled</p>
              <p className="text-2xl font-bold text-blue-400 mt-1">{promotions.filter(p => p.status === 'scheduled').length}</p>
            </div>
            <Calendar className="h-8 w-8 text-blue-400" />
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 mb-6 border border-white/20">
        <div className="flex space-x-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-200" />
            <input type="text" placeholder="Search promotions..." className="w-full pl-10 pr-4 py-2 border border-white/30 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white/20 text-white" />
          </div>
          <select className="px-4 py-2 border border-white/30 rounded-lg bg-white/20 text-white">
            <option>All Status</option>
            <option>Active</option>
            <option>Scheduled</option>
            <option>Expired</option>
          </select>
        </div>
      </div>

      {/* Promotions Table */}
      <div className="bg-white/10 backdrop-blur-sm rounded-xl shadow-sm border border-white/20 overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-900">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-200 uppercase">Promotion</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-200 uppercase">Code</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-200 uppercase">Discount</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-200 uppercase">Duration</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-200 uppercase">Usage</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-200 uppercase">Status</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-200 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {promotions.map((promo) => (
              <tr key={promo.id} className="hover:bg-white/10">
                <td className="px-6 py-4">
                  <div>
                    <div className="text-sm font-medium text-white">{promo.name}</div>
                    <div className="text-sm text-gray-200">{promo.id}</div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="px-2 py-1 text-xs font-mono font-semibold rounded bg-gray-100 dark:bg-gray-900 text-white border border-white/30">
                    {promo.code}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm font-semibold text-green-400">
                    {promo.type === 'percentage' ? `${promo.discount}%` : `₹${promo.discount}`}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-white flex items-center">
                    <Calendar className="h-4 w-4 mr-2 text-gray-200" />
                    {promo.start} to {promo.end}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-white">
                    {promo.usage} {promo.limit ? `/ ${promo.limit}` : ''}
                  </div>
                  {promo.limit && (
                    <div className="w-24 bg-gray-600 rounded-full h-1 mt-1">
                      <div className="bg-blue-600 h-1 rounded-full" style={{ width: `${(promo.usage / promo.limit) * 100}%` }} />
                    </div>
                  )}
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusBadge(promo.status)}`}>
                    {promo.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end space-x-2">
                    <button className="p-2 text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg"><Eye className="h-4 w-4" /></button>
                    <button className="p-2 text-green-400 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-lg"><Edit className="h-4 w-4" /></button>
                    {promo.status === 'active' ? (
                      <button className="p-2 text-yellow-600 hover:bg-yellow-50 dark:hover:bg-yellow-900/20 rounded-lg"><Pause className="h-4 w-4" /></button>
                    ) : (
                      <button className="p-2 text-green-400 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-lg"><Play className="h-4 w-4" /></button>
                    )}
                    <button className="p-2 text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg"><Trash2 className="h-4 w-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

