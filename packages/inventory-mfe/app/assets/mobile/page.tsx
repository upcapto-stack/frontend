'use client'

import { useState, useEffect } from 'react'
import { Search, Plus, Eye, Edit, Upload, RotateCcw, Wrench, Filter, Menu, X } from 'lucide-react'

interface Asset {
  id: string
  name: string
  category: string
  condition: string
  status: string
  assignedTo?: string
  location: string
  purchaseDate: string
  purchasePrice: number
  serialNumber: string
}

export default function MobileAssetsView() {
  const [assets, setAssets] = useState<Asset[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [showFilters, setShowFilters] = useState(false)
  const [showMenu, setShowMenu] = useState(false)
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null)

  // Mock data
  useEffect(() => {
    const mockAssets: Asset[] = [
      {
        id: 'AST001',
        name: 'Dell Laptop XPS 13',
        category: 'IT Equipment',
        condition: 'Excellent',
        status: 'Available',
        location: 'Head Office',
        purchaseDate: '2024-01-15',
        purchasePrice: 85000,
        serialNumber: 'DL123456789'
      },
      {
        id: 'AST002',
        name: 'Office Chair',
        category: 'Furniture',
        condition: 'Good',
        status: 'Assigned',
        assignedTo: 'John Doe',
        location: 'Head Office',
        purchaseDate: '2024-01-10',
        purchasePrice: 15000,
        serialNumber: 'OC789012345'
      },
      {
        id: 'AST003',
        name: 'Printer HP LaserJet',
        category: 'IT Equipment',
        condition: 'Fair',
        status: 'Maintenance',
        location: 'Head Office',
        purchaseDate: '2023-12-01',
        purchasePrice: 25000,
        serialNumber: 'HP456789123'
      },
      {
        id: 'AST004',
        name: 'Projector Epson',
        category: 'IT Equipment',
        condition: 'Excellent',
        status: 'Available',
        location: 'Conference Room',
        purchaseDate: '2024-01-20',
        purchasePrice: 45000,
        serialNumber: 'EP987654321'
      },
      {
        id: 'AST005',
        name: 'Desk Wooden',
        category: 'Furniture',
        condition: 'Good',
        status: 'Assigned',
        assignedTo: 'Jane Smith',
        location: 'Head Office',
        purchaseDate: '2023-11-15',
        purchasePrice: 12000,
        serialNumber: 'WD345678901'
      }
    ]
    setAssets(mockAssets)
  }, [])

  const filteredAssets = assets.filter(asset => {
    return asset.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
           asset.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
           asset.serialNumber.toLowerCase().includes(searchTerm.toLowerCase())
  })

  const totalAssets = assets.length
  const availableAssets = assets.filter(a => a.status === 'Available').length
  const assignedAssets = assets.filter(a => a.status === 'Assigned').length
  const maintenanceAssets = assets.filter(a => a.status === 'Maintenance').length
  const retiredAssets = assets.filter(a => a.status === 'Retired').length

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Available': return 'bg-green-100 text-green-800'
      case 'Assigned': return 'bg-blue-100 text-blue-800'
      case 'Maintenance': return 'bg-yellow-100 text-yellow-800'
      case 'Retired': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getConditionColor = (condition: string) => {
    switch (condition) {
      case 'Excellent': return 'bg-green-100 text-green-800'
      case 'Good': return 'bg-blue-100 text-blue-800'
      case 'Fair': return 'bg-yellow-100 text-yellow-800'
      case 'Poor': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Mobile Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg">
                <span className="text-white text-sm">🏢</span>
              </div>
              <div>
                <h1 className="text-lg font-bold text-gray-900">Assets</h1>
                <p className="text-xs text-gray-600">Management</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowMenu(!showMenu)}
                className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
              >
                {showMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {showMenu && (
        <div className="bg-white/95 backdrop-blur-sm border-b border-gray-200/20 px-4 py-3">
          <div className="flex flex-wrap gap-2">
            <button className="flex items-center gap-2 px-3 py-2 bg-blue-600 text-white rounded-lg text-sm">
              <Plus className="w-4 h-4" />
              Add Asset
            </button>
            <button className="flex items-center gap-2 px-3 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm">
              <Filter className="w-4 h-4" />
              Filters
            </button>
            <button className="flex items-center gap-2 px-3 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm">
              <Search className="w-4 h-4" />
              Search
            </button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="px-4 py-4">
        {/* Mobile Summary Cards */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-lg p-4 shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xs font-medium text-gray-900">Available</h3>
              <span className="text-sm">📦</span>
            </div>
            <div className="text-xl font-bold text-gray-900">{availableAssets}</div>
          </div>

          <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-lg p-4 shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xs font-medium text-gray-900">Assigned</h3>
              <span className="text-sm">👥</span>
            </div>
            <div className="text-xl font-bold text-gray-900">{assignedAssets}</div>
          </div>

          <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-lg p-4 shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xs font-medium text-gray-900">Maintenance</h3>
              <span className="text-sm">🔧</span>
            </div>
            <div className="text-xl font-bold text-gray-900">{maintenanceAssets}</div>
          </div>

          <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-lg p-4 shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xs font-medium text-gray-900">Retired</h3>
              <span className="text-sm">🗑️</span>
            </div>
            <div className="text-xl font-bold text-gray-900">{retiredAssets}</div>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-lg p-4 shadow-lg mb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search assets..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            />
          </div>
        </div>

        {/* Mobile Assets List */}
        <div className="space-y-3">
          {filteredAssets.map((asset) => (
            <div
              key={asset.id}
              className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-lg p-4 shadow-lg"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-medium text-gray-900 text-sm">{asset.name}</h3>
                    <span className="text-xs text-gray-500">{asset.id}</span>
                  </div>
                  <p className="text-xs text-gray-600 mb-2">{asset.category} • {asset.location}</p>
                  <div className="flex items-center gap-2">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getConditionColor(asset.condition)}`}>
                      {asset.condition}
                    </span>
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(asset.status)}`}>
                      {asset.status}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setSelectedAsset(asset)}
                    className="p-1 text-blue-600 hover:text-blue-900 hover:bg-blue-50 rounded"
                    title="View Details"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  <button className="p-1 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded" title="Edit">
                    <Edit className="w-4 h-4" />
                  </button>
                  {asset.status === 'Available' ? (
                    <button className="p-1 text-green-600 hover:text-green-900 hover:bg-green-50 rounded" title="Assign">
                      <Upload className="w-4 h-4" />
                    </button>
                  ) : asset.status === 'Assigned' ? (
                    <button className="p-1 text-orange-600 hover:text-orange-900 hover:bg-orange-50 rounded" title="Return">
                      <RotateCcw className="w-4 h-4" />
                    </button>
                  ) : (
                    <button className="p-1 text-yellow-600 hover:text-yellow-900 hover:bg-yellow-50 rounded" title="Maintenance">
                      <Wrench className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
              
              {asset.assignedTo && (
                <div className="text-xs text-gray-600 mb-2">
                  Assigned to: {asset.assignedTo}
                </div>
              )}
              
              <div className="text-xs text-gray-500">
                Serial: {asset.serialNumber} • ₹{asset.purchasePrice.toLocaleString()}
              </div>
            </div>
          ))}
        </div>

        {/* Load More Button */}
        <div className="mt-6 text-center">
          <button className="px-6 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm">
            Load More...
          </button>
        </div>
      </div>

      {/* Mobile Asset Details Modal */}
      {selectedAsset && (
        <div className="fixed inset-0 bg-black/50 flex items-end z-50">
          <div className="bg-white rounded-t-xl w-full max-h-[80vh] overflow-y-auto">
            <div className="p-4">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-gray-900">Asset Details</h2>
                <button
                  onClick={() => setSelectedAsset(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>
              
              <div className="space-y-4">
                <div className="bg-gray-50 rounded-lg p-3">
                  <h3 className="font-medium text-gray-900 mb-2">Basic Information</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Asset ID:</span>
                      <span className="font-medium">{selectedAsset.id}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Name:</span>
                      <span className="font-medium">{selectedAsset.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Category:</span>
                      <span className="font-medium">{selectedAsset.category}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Serial Number:</span>
                      <span className="font-medium">{selectedAsset.serialNumber}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Purchase Date:</span>
                      <span className="font-medium">{selectedAsset.purchaseDate}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Purchase Price:</span>
                      <span className="font-medium">₹{selectedAsset.purchasePrice.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Status:</span>
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(selectedAsset.status)}`}>
                        {selectedAsset.status}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Condition:</span>
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getConditionColor(selectedAsset.condition)}`}>
                        {selectedAsset.condition}
                      </span>
                    </div>
                  </div>
                </div>

                {selectedAsset.assignedTo && (
                  <div className="bg-blue-50 rounded-lg p-3">
                    <h3 className="font-medium text-gray-900 mb-2">Assignment</h3>
                    <div className="text-sm text-gray-700">
                      Assigned to: {selectedAsset.assignedTo}
                    </div>
                  </div>
                )}

                <div className="flex gap-2">
                  <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
                    Assign Asset
                  </button>
                  <button className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm">
                    Edit
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
