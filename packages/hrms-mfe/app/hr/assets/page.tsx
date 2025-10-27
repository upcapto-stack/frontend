'use client'

import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  User, 
  MapPin, 
  Calendar,
  DollarSign,
  CheckCircle,
  XCircle,
  AlertCircle,
  Download,
  Filter,
  Search,
  Plus,
  Eye,
  Edit,
  Trash2,
  Wrench,
  Archive
} from 'lucide-react'

export default function AssetManagementPage() {
  const [assets, setAssets] = useState([])
  const [loading, setLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterCategory, setFilterCategory] = useState('all')

  // Mock data for demonstration
  const mockAssets = [
    {
      id: '1',
      assetId: 'AST001',
      assetName: 'Dell Laptop - OptiPlex 7090',
      category: 'IT Equipment',
      description: 'High-performance laptop for store operations',
      purchaseDate: '2023-01-15',
      purchaseValue: 75000,
      assignedTo: 'Ramesh Gupta',
      location: 'Mumbai Central Store',
      status: 'ACTIVE',
      lastMaintenance: '2024-01-10',
      nextMaintenance: '2024-04-10'
    },
    {
      id: '2',
      assetId: 'AST002',
      assetName: 'Canon Camera - EOS R5',
      category: 'Photography Equipment',
      description: 'Professional camera for product photography',
      purchaseDate: '2023-03-20',
      purchaseValue: 250000,
      assignedTo: 'Kavita Singh',
      location: 'Delhi NCR Store',
      status: 'ACTIVE',
      lastMaintenance: '2024-01-05',
      nextMaintenance: '2024-04-05'
    },
    {
      id: '3',
      assetId: 'AST003',
      assetName: 'HP Printer - LaserJet Pro',
      category: 'Office Equipment',
      description: 'High-speed laser printer for documents',
      purchaseDate: '2022-11-10',
      purchaseValue: 35000,
      assignedTo: 'Suresh Kumar',
      location: 'Bangalore Central Store',
      status: 'MAINTENANCE',
      lastMaintenance: '2024-01-12',
      nextMaintenance: '2024-01-20'
    },
    {
      id: '4',
      assetId: 'AST004',
      assetName: 'Apple iPad Pro 12.9"',
      category: 'IT Equipment',
      description: 'Tablet for customer demonstrations',
      purchaseDate: '2023-06-15',
      purchaseValue: 120000,
      assignedTo: 'Anita Desai',
      location: 'Chennai Express Store',
      status: 'ACTIVE',
      lastMaintenance: '2023-12-15',
      nextMaintenance: '2024-03-15'
    },
    {
      id: '5',
      assetId: 'AST005',
      assetName: 'Samsung Monitor - 27" 4K',
      category: 'IT Equipment',
      description: 'High-resolution monitor for design work',
      purchaseDate: '2022-08-20',
      purchaseValue: 45000,
      assignedTo: '-',
      location: 'Warehouse',
      status: 'DISPOSED',
      lastMaintenance: '2023-10-20',
      nextMaintenance: '-'
    }
  ]

  useEffect(() => {
    setAssets(mockAssets)
  }, [])

  const filteredAssets = assets.filter(asset => {
    const matchesSearch = asset.assetName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         asset.assetId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         asset.assignedTo.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         asset.location.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'all' || asset.status === filterStatus
    const matchesCategory = filterCategory === 'all' || asset.category === filterCategory
    return matchesSearch && matchesStatus && matchesCategory
  })

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'ACTIVE': return { bg: 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400', icon: CheckCircle }
      case 'INACTIVE': return { bg: 'bg-gray-100 dark:bg-gray-900/30 text-gray-800 dark:text-gray-400', icon: XCircle }
      case 'MAINTENANCE': return { bg: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-400', icon: AlertCircle }
      case 'DISPOSED': return { bg: 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400', icon: XCircle }
      default: return { bg: 'bg-gray-100 dark:bg-gray-900/30 text-gray-800 dark:text-gray-400', icon: AlertCircle }
    }
  }

  const handleViewAsset = (asset: any) => {
    console.log('View asset:', asset)
  }

  const handleEditAsset = (asset: any) => {
    console.log('Edit asset:', asset)
  }

  const handleAssignAsset = (asset: any) => {
    console.log('Assign asset:', asset)
  }

  const handleMaintenanceAsset = (asset: any) => {
    console.log('Maintenance asset:', asset)
  }

  const handleDisposeAsset = (asset: any) => {
    console.log('Dispose asset:', asset)
  }

  const handleDeleteAsset = (asset: any) => {
    if (confirm('Are you sure you want to delete this asset?')) {
      setAssets(assets.filter(a => a.id !== asset.id))
    }
  }

  const activeCount = assets.filter(a => a.status === 'ACTIVE').length
  const maintenanceCount = assets.filter(a => a.status === 'MAINTENANCE').length
  const disposedCount = assets.filter(a => a.status === 'DISPOSED').length
  const totalValue = assets.reduce((sum, asset) => sum + asset.purchaseValue, 0)

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Asset Management</h1>
            <p className="text-gray-200 mt-1">Track and manage company assets</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Add Asset
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <Package className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-300">Total Assets</p>
                  <p className="text-2xl font-bold text-white">{assets.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <CheckCircle className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-300">Active</p>
                  <p className="text-2xl font-bold text-white">{activeCount}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <AlertCircle className="h-8 w-8 text-yellow-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-300">Maintenance</p>
                  <p className="text-2xl font-bold text-white">{maintenanceCount}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <DollarSign className="h-8 w-8 text-purple-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-300">Total Value</p>
                  <p className="text-2xl font-bold text-white">₹{(totalValue / 100000).toFixed(1)}L</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    placeholder="Search by asset name, ID, or assigned to..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 bg-white/20 border-white/30 text-white placeholder-gray-400"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="px-4 py-2 border border-white/30 rounded-lg bg-white/20 text-white"
                >
                  <option value="all">All Status</option>
                  <option value="ACTIVE">Active</option>
                  <option value="INACTIVE">Inactive</option>
                  <option value="MAINTENANCE">Maintenance</option>
                  <option value="DISPOSED">Disposed</option>
                </select>
                <select
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  className="px-4 py-2 border border-white/30 rounded-lg bg-white/20 text-white"
                >
                  <option value="all">All Categories</option>
                  <option value="IT Equipment">IT Equipment</option>
                  <option value="Photography Equipment">Photography Equipment</option>
                  <option value="Office Equipment">Office Equipment</option>
                  <option value="Furniture">Furniture</option>
                </select>
                <Button variant="outline">
                  <Filter className="h-4 w-4 mr-2" />
                  More Filters
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Asset Data Grid */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardHeader>
            <CardTitle className="text-white">Asset Directory</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredAssets.map((asset) => {
                const StatusIcon = getStatusBadge(asset.status).icon
                return (
                  <div key={asset.id} className="bg-white/5 rounded-lg p-4 border border-white/10">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900 rounded-full flex items-center justify-center">
                          <Package className="w-6 h-6 text-orange-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-white">{asset.assetName}</h3>
                          <div className="flex items-center space-x-4 text-sm text-gray-300">
                            <div className="flex items-center space-x-1">
                              <span>ID: {asset.assetId}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <span>{asset.category}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <User className="w-3 h-3" />
                              <span>{asset.assignedTo}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <MapPin className="w-3 h-3" />
                              <span>{asset.location}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-6">
                        <div className="text-center">
                          <p className="text-sm text-gray-300">Purchase Date</p>
                          <p className="font-semibold text-blue-400">{asset.purchaseDate}</p>
                        </div>
                        <div className="text-center">
                          <p className="text-sm text-gray-300">Value</p>
                          <p className="font-semibold text-green-400">₹{asset.purchaseValue.toLocaleString()}</p>
                        </div>
                        <div className="text-center">
                          <p className="text-sm text-gray-300">Last Maintenance</p>
                          <p className="font-semibold text-purple-400">{asset.lastMaintenance}</p>
                        </div>
                        <div className="text-center">
                          <p className="text-sm text-gray-300">Next Maintenance</p>
                          <p className="font-semibold text-orange-400">{asset.nextMaintenance}</p>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <span className={`flex items-center space-x-1 px-2 py-1 text-xs font-medium rounded-full ${getStatusBadge(asset.status).bg}`}>
                            <StatusIcon className="h-3 w-3" />
                            <span>{asset.status}</span>
                          </span>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleViewAsset(asset)}
                          >
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleEditAsset(asset)}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleAssignAsset(asset)}
                          >
                            <User className="w-4 h-4" />
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleMaintenanceAsset(asset)}
                          >
                            <Wrench className="w-4 h-4" />
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleDisposeAsset(asset)}
                          >
                            <Archive className="w-4 h-4" />
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleDeleteAsset(asset)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

