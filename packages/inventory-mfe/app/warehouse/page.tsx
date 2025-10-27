'use client'

import { useState } from 'react'
import { Warehouse, Package, TrendingUp, TrendingDown, AlertTriangle, MapPin, Search, Monitor, Search as SearchIcon, Package as PackageIcon, MapPin as MapPinIcon, Monitor as MonitorIcon } from 'lucide-react'

export default function WarehousePage() {
  const [warehouses] = useState([
    { id: 'WH001', name: 'Mumbai Main Warehouse', location: 'Andheri, Mumbai', capacity: 10000, occupied: 7500, products: 450, value: 45000000, status: 'active' },
    { id: 'WH002', name: 'Delhi Distribution Center', location: 'Dwarka, Delhi', capacity: 8000, occupied: 6200, products: 380, value: 35000000, status: 'active' },
    { id: 'WH003', name: 'Bangalore Storage', location: 'Whitefield, Bangalore', capacity: 6000, occupied: 3800, products: 290, value: 28000000, status: 'active' },
    { id: 'WH004', name: 'Hyderabad Depot', location: 'HITEC City, Hyderabad', capacity: 5000, occupied: 4900, products: 320, value: 31000000, status: 'critical' }
  ])

  const getCapacityColor = (occupied: number, capacity: number) => {
    const percentage = (occupied / capacity) * 100
    if (percentage >= 90) return 'text-red-400'
    if (percentage >= 70) return 'text-yellow-600'
    return 'text-green-400'
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-white">Warehouse Management</h1>
          <p className="text-gray-200 mt-1">Monitor and manage your warehouses</p>
        </div>
        <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          <Warehouse className="h-5 w-5" />
          <span>Add Warehouse</span>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-300">Total Warehouses</p>
              <p className="text-2xl font-bold text-white mt-1">{warehouses.length}</p>
            </div>
            <Warehouse className="h-8 w-8 text-blue-400" />
          </div>
        </div>
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-300">Total Capacity</p>
              <p className="text-2xl font-bold text-purple-400 mt-1">{warehouses.reduce((sum, w) => sum + w.capacity, 0).toLocaleString()}</p>
            </div>
            <Package className="h-8 w-8 text-purple-400" />
          </div>
        </div>
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-300">Total Products</p>
              <p className="text-2xl font-bold text-green-400 mt-1">{warehouses.reduce((sum, w) => sum + w.products, 0)}</p>
            </div>
            <TrendingUp className="h-8 w-8 text-green-400" />
          </div>
        </div>
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-300">Inventory Value</p>
              <p className="text-2xl font-bold text-orange-400 mt-1">₹{(warehouses.reduce((sum, w) => sum + w.value, 0) / 10000000).toFixed(1)}Cr</p>
            </div>
            <TrendingUp className="h-8 w-8 text-orange-400" />
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 mb-6 border border-white/20">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-200" />
          <input type="text" placeholder="Search warehouses..." className="w-full pl-10 pr-4 py-2 border border-white/30 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white/20 text-white" />
        </div>
      </div>

      {/* Warehouses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {warehouses.map((warehouse) => {
          const capacityPercent = (warehouse.occupied / warehouse.capacity) * 100
          return (
            <div key={warehouse.id} className="bg-white/10 backdrop-blur-sm rounded-xl shadow-sm border border-white/20 hover:shadow-lg transition-shadow p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="h-12 w-12 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                    <Warehouse className="h-6 w-6 text-blue-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">{warehouse.name}</h3>
                    <p className="text-sm text-gray-200 flex items-center">
                      <MapPin className="h-3 w-3 mr-1" />
                      {warehouse.location}
                    </p>
                  </div>
                </div>
                {warehouse.status === 'critical' && (
                  <span className="flex items-center space-x-1 px-2 py-1 text-xs font-medium rounded-full bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400">
                    <AlertTriangle className="h-3 w-3" />
                    <span>Critical</span>
                  </span>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-3">
                  <p className="text-sm text-gray-300">Products</p>
                  <p className="text-xl font-bold text-white mt-1">{warehouse.products}</p>
                </div>
                <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-3">
                  <p className="text-sm text-gray-300">Value</p>
                  <p className="text-xl font-bold text-green-400 mt-1">₹{(warehouse.value / 10000000).toFixed(1)}Cr</p>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-300">Capacity Utilization</span>
                  <span className={`text-sm font-semibold ${getCapacityColor(warehouse.occupied, warehouse.capacity)}`}>
                    {capacityPercent.toFixed(0)}%
                  </span>
                </div>
                <div className="w-full bg-gray-600 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${capacityPercent >= 90 ? 'bg-red-600' : capacityPercent >= 70 ? 'bg-yellow-600' : 'bg-green-600'}`}
                    style={{ width: `${capacityPercent}%` }}
                  />
                </div>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-xs text-gray-200">{warehouse.occupied.toLocaleString()} / {warehouse.capacity.toLocaleString()} sq.ft</span>
                  <span className="text-xs text-gray-200">{(warehouse.capacity - warehouse.occupied).toLocaleString()} available</span>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

