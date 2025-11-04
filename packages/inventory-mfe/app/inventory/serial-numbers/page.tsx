'use client'

import { useState, useEffect } from 'react'
import { Link, Plus, Search, Download, RefreshCw, Eye, Edit, Trash2, Hash, Package, CheckCircle, AlertTriangle, Clock, X, Filter, ArrowRight, Settings, BarChart3, Tag, MapPin, Calendar, User, Building, QrCode } from 'lucide-react'

interface SerialNumber {
  id: string
  itemId: string
  itemName: string
  itemCode: string
  serialNumber: string
  batchNumber: string
  lotNumber: string
  manufacturer: string
  model: string
  warrantyStart: string
  warrantyEnd: string
  warrantyStatus: 'active' | 'expired' | 'void'
  status: 'available' | 'assigned' | 'maintenance' | 'retired' | 'lost'
  location: string
  warehouse: string
  assignedTo: string
  assignedDate: string
  purchaseDate: string
  purchasePrice: number
  currentValue: number
  depreciationRate: number
  lastMaintenance: string
  nextMaintenance: string
  maintenanceCount: number
  notes: string
  createdDate: string
  lastModified: string
}

interface SerialNumberHistory {
  id: string
  serialNumberId: string
  action: 'created' | 'assigned' | 'transferred' | 'maintenance' | 'retired' | 'lost' | 'found'
  fromLocation: string
  toLocation: string
  fromUser: string
  toUser: string
  timestamp: string
  notes: string
  performedBy: string
}

interface SerialNumberSearch {
  id: string
  searchTerm: string
  searchType: 'serial' | 'batch' | 'lot' | 'item' | 'location'
  results: number
  timestamp: string
  performedBy: string
}

export default function SerialNumberTracking() {
  const [serialNumbers, setSerialNumbers] = useState<SerialNumber[]>([])
  const [history, setHistory] = useState<SerialNumberHistory[]>([])
  const [searchHistory, setSearchHistory] = useState<SerialNumberSearch[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [warrantyFilter, setWarrantyFilter] = useState('all')
  const [selectedItems, setSelectedItems] = useState<string[]>([])
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingItem, setEditingItem] = useState<SerialNumber | null>(null)
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list')
  const [showHistory, setShowHistory] = useState(false)
  const [selectedSerialId, setSelectedSerialId] = useState<string | null>(null)

  // Mock data
  useEffect(() => {
    const mockSerialNumbers: SerialNumber[] = [
      {
        id: '1',
        itemId: 'ITEM001',
        itemName: 'Laptop Dell XPS 13',
        itemCode: 'LP-DELL-XPS13',
        serialNumber: 'SN-DELL-001-2024',
        batchNumber: 'BATCH-001-2024',
        lotNumber: 'LOT-001-2024',
        manufacturer: 'Dell Technologies',
        model: 'XPS 13 9320',
        warrantyStart: '2024-01-01',
        warrantyEnd: '2027-01-01',
        warrantyStatus: 'active',
        status: 'assigned',
        location: 'Office Floor 2',
        warehouse: 'Main Warehouse',
        assignedTo: 'Rajesh Kumar',
        assignedDate: '2024-01-15',
        purchaseDate: '2024-01-01',
        purchasePrice: 50000,
        currentValue: 45000,
        depreciationRate: 10,
        lastMaintenance: '2024-01-10',
        nextMaintenance: '2024-04-10',
        maintenanceCount: 2,
        notes: 'High-performance laptop for development',
        createdDate: '2024-01-01',
        lastModified: '2024-01-15'
      },
      {
        id: '2',
        itemId: 'ITEM001',
        itemName: 'Laptop Dell XPS 13',
        itemCode: 'LP-DELL-XPS13',
        serialNumber: 'SN-DELL-002-2024',
        batchNumber: 'BATCH-001-2024',
        lotNumber: 'LOT-001-2024',
        manufacturer: 'Dell Technologies',
        model: 'XPS 13 9320',
        warrantyStart: '2024-01-01',
        warrantyEnd: '2027-01-01',
        warrantyStatus: 'active',
        status: 'available',
        location: 'Zone A - Aisle 1',
        warehouse: 'Main Warehouse',
        assignedTo: '',
        assignedDate: '',
        purchaseDate: '2024-01-01',
        purchasePrice: 50000,
        currentValue: 45000,
        depreciationRate: 10,
        lastMaintenance: '',
        nextMaintenance: '2024-04-01',
        maintenanceCount: 0,
        notes: 'Available for assignment',
        createdDate: '2024-01-01',
        lastModified: '2024-01-01'
      },
      {
        id: '3',
        itemId: 'ITEM003',
        itemName: 'Printer HP LaserJet',
        itemCode: 'PR-HP-LJ001',
        serialNumber: 'SN-HP-001-2024',
        batchNumber: 'BATCH-002-2024',
        lotNumber: 'LOT-002-2024',
        manufacturer: 'HP Inc.',
        model: 'LaserJet Pro 400',
        warrantyStart: '2024-01-15',
        warrantyEnd: '2025-01-15',
        warrantyStatus: 'active',
        status: 'maintenance',
        location: 'Service Center',
        warehouse: 'Main Warehouse',
        assignedTo: 'IT Department',
        assignedDate: '2024-01-10',
        purchaseDate: '2024-01-15',
        purchasePrice: 15000,
        currentValue: 12000,
        depreciationRate: 20,
        lastMaintenance: '2024-01-20',
        nextMaintenance: '2024-02-20',
        maintenanceCount: 1,
        notes: 'Under maintenance for paper jam issue',
        createdDate: '2024-01-15',
        lastModified: '2024-01-20'
      }
    ]
    setSerialNumbers(mockSerialNumbers)

    const mockHistory: SerialNumberHistory[] = [
      {
        id: '1',
        serialNumberId: '1',
        action: 'created',
        fromLocation: '',
        toLocation: 'Main Warehouse',
        fromUser: '',
        toUser: 'System',
        timestamp: '2024-01-01T00:00:00Z',
        notes: 'Serial number created',
        performedBy: 'System'
      },
      {
        id: '2',
        serialNumberId: '1',
        action: 'assigned',
        fromLocation: 'Main Warehouse',
        toLocation: 'Office Floor 2',
        fromUser: 'System',
        toUser: 'Rajesh Kumar',
        timestamp: '2024-01-15T10:30:00Z',
        notes: 'Assigned to Rajesh Kumar',
        performedBy: 'Admin'
      },
      {
        id: '3',
        serialNumberId: '3',
        action: 'maintenance',
        fromLocation: 'Office Floor 1',
        toLocation: 'Service Center',
        fromUser: 'IT Department',
        toUser: 'Service Center',
        timestamp: '2024-01-20T14:00:00Z',
        notes: 'Sent for maintenance - paper jam issue',
        performedBy: 'IT Manager'
      }
    ]
    setHistory(mockHistory)

    const mockSearchHistory: SerialNumberSearch[] = [
      {
        id: '1',
        searchTerm: 'SN-DELL-001',
        searchType: 'serial',
        results: 1,
        timestamp: '2024-01-15T10:30:00Z',
        performedBy: 'Rajesh Kumar'
      },
      {
        id: '2',
        searchTerm: 'BATCH-001',
        searchType: 'batch',
        results: 2,
        timestamp: '2024-01-15T11:00:00Z',
        performedBy: 'Admin'
      }
    ]
    setSearchHistory(mockSearchHistory)
  }, [])

  const handleRefresh = async () => {
    setIsRefreshing(true)
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsRefreshing(false)
  }

  const handleSearch = (term: string) => {
    setSearchTerm(term)
  }

  const handleSelectItem = (id: string) => {
    setSelectedItems(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    )
  }

  const handleSelectAll = () => {
    if (selectedItems.length === serialNumbers.length) {
      setSelectedItems([])
    } else {
      setSelectedItems(serialNumbers.map(item => item.id))
    }
  }

  const handleDeleteItem = (id: string) => {
    if (confirm('Are you sure you want to delete this serial number?')) {
      setSerialNumbers(prev => prev.filter(item => item.id !== id))
    }
  }

  const handleEditItem = (item: SerialNumber) => {
    setEditingItem(item)
    setShowAddForm(true)
  }

  const handleViewHistory = (serialId: string) => {
    setSelectedSerialId(serialId)
    setShowHistory(true)
  }

  const assignSerialNumber = (id: string) => {
    console.log(`Assigning serial number: ${id}`)
    // Implement assignment logic
  }

  const transferSerialNumber = (id: string) => {
    console.log(`Transferring serial number: ${id}`)
    // Implement transfer logic
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available':
        return 'bg-green-100 text-green-800'
      case 'assigned':
        return 'bg-blue-100 text-blue-800'
      case 'maintenance':
        return 'bg-yellow-100 text-yellow-800'
      case 'retired':
        return 'bg-gray-100 dark:bg-gray-700 text-gray-800'
      case 'lost':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 dark:bg-gray-700 text-gray-800'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'available':
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case 'assigned':
        return <User className="w-4 h-4 text-blue-500" />
      case 'maintenance':
        return <Settings className="w-4 h-4 text-yellow-500" />
      case 'retired':
        return <X className="w-4 h-4 text-gray-500 dark:text-gray-400" />
      case 'lost':
        return <AlertTriangle className="w-4 h-4 text-red-500" />
      default:
        return <Package className="w-4 h-4 text-gray-500 dark:text-gray-400" />
    }
  }

  const getWarrantyColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800'
      case 'expired':
        return 'bg-red-100 text-red-800'
      case 'void':
        return 'bg-gray-100 dark:bg-gray-700 text-gray-800'
      default:
        return 'bg-gray-100 dark:bg-gray-700 text-gray-800'
    }
  }

  const getWarrantyIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case 'expired':
        return <X className="w-4 h-4 text-red-500" />
      case 'void':
        return <AlertTriangle className="w-4 h-4 text-gray-500 dark:text-gray-400" />
      default:
        return <Package className="w-4 h-4 text-gray-500 dark:text-gray-400" />
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const filteredItems = serialNumbers.filter(item => {
    const matchesSearch = item.serialNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.batchNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.lotNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.itemName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.manufacturer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.assignedTo.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = statusFilter === 'all' || item.status === statusFilter
    const matchesWarranty = warrantyFilter === 'all' || item.warrantyStatus === warrantyFilter
    
    return matchesSearch && matchesStatus && matchesWarranty
  })

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-700/50 dark:bg-gray-900 transition-colors">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 backdrop-blur-sm border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 py-4 sm:py-0 sm:h-16">
            <div className="flex items-center gap-3 sm:gap-4 min-w-0 flex-1">
              <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-blue-600 dark:bg-blue-500 rounded-lg flex items-center justify-center shadow-lg flex-shrink-0">
                  <span className="text-white text-lg sm:text-xl">🔢</span>
                </div>
                <div className="min-w-0">
                  <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white dark:text-white truncate">Serial Number Tracking</h1>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 dark:text-gray-400 hidden sm:block">Track individual assets with serial numbers</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                onClick={handleRefresh}
                disabled={isRefreshing}
                className="flex items-center gap-2 px-3 sm:px-4 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
              >
                <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
                <span className="hidden sm:inline">{isRefreshing ? 'Refreshing...' : 'Refresh'}</span>
              </button>
              <button
                onClick={() => setShowAddForm(true)}
                className="flex items-center gap-2 px-3 sm:px-4 py-2 bg-green-600 dark:bg-green-500 text-white rounded-lg hover:bg-green-700 dark:hover:bg-green-600 transition-colors text-sm sm:text-base"
              >
                <Plus className="w-4 h-4" />
                <span className="hidden sm:inline">Add Serial Number</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-6">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 sm:p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400 dark:text-gray-400">Total Serial Numbers</p>
                <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white dark:text-white">{serialNumbers.length}</p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-500 dark:bg-blue-600 rounded-lg flex items-center justify-center">
                <Hash className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 sm:p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400 dark:text-gray-400">Available</p>
                <p className="text-xl sm:text-2xl font-bold text-green-600 dark:text-green-400">{serialNumbers.filter(s => s.status === 'available').length}</p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-500 dark:bg-green-600 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 sm:p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400 dark:text-gray-400">Assigned</p>
                <p className="text-xl sm:text-2xl font-bold text-blue-600 dark:text-blue-400">{serialNumbers.filter(s => s.status === 'assigned').length}</p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-500 dark:bg-blue-600 rounded-lg flex items-center justify-center">
                <User className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 sm:p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400 dark:text-gray-400">Under Maintenance</p>
                <p className="text-xl sm:text-2xl font-bold text-yellow-600 dark:text-yellow-400">{serialNumbers.filter(s => s.status === 'maintenance').length}</p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-yellow-500 dark:bg-yellow-600 rounded-lg flex items-center justify-center">
                <Settings className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Serial Numbers List */}
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm mb-6">
          <div className="px-4 sm:px-6 py-4 border-b border-gray-200 dark:border-gray-700">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white dark:text-white">Serial Numbers</h2>
              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
                  <button
                    onClick={() => setViewMode('list')}
                    className={`px-3 py-1 rounded text-sm transition-colors ${
                      viewMode === 'list' ? 'bg-white text-gray-900 dark:text-white shadow-sm' : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:text-white'
                    }`}
                  >
                    List View
                  </button>
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`px-3 py-1 rounded text-sm transition-colors ${
                      viewMode === 'grid' ? 'bg-white text-gray-900 dark:text-white shadow-sm' : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:text-white'
                    }`}
                  >
                    Grid View
                  </button>
                </div>
                <button className="flex items-center gap-2 px-3 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 transition-colors">
                  <Filter className="w-4 h-4" />
                  Filter
                </button>
                <button className="flex items-center gap-2 px-3 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 transition-colors">
                  <Download className="w-4 h-4" />
                  Export
                </button>
              </div>
            </div>
          </div>
          
          <div className="p-6">
            {/* Search and Filters */}
            <div className="mb-6 space-y-4">
              <div className="flex gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={(e) => handleSearch(e.target.value)}
                      placeholder="Search serial numbers..."
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <div className="w-48">
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="all">All Status</option>
                    <option value="available">Available</option>
                    <option value="assigned">Assigned</option>
                    <option value="maintenance">Maintenance</option>
                    <option value="retired">Retired</option>
                    <option value="lost">Lost</option>
                  </select>
                </div>
                <div className="w-48">
                  <select
                    value={warrantyFilter}
                    onChange={(e) => setWarrantyFilter(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="all">All Warranty</option>
                    <option value="active">Active</option>
                    <option value="expired">Expired</option>
                    <option value="void">Void</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Items Display */}
            {viewMode === 'list' ? (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 dark:bg-gray-700/50 dark:bg-gray-900/50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        <input
                          type="checkbox"
                          checked={selectedItems.length === serialNumbers.length}
                          onChange={handleSelectAll}
                          className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Serial Number</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Item</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Manufacturer</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Warranty</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Location</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Assigned To</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200/20">
                    {filteredItems.map((item) => (
                      <tr key={item.id} className="hover:bg-gray-50 dark:bg-gray-700/50 dark:bg-gray-900/50 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <input
                            type="checkbox"
                            checked={selectedItems.includes(item.id)}
                            onChange={() => handleSelectItem(item.id)}
                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div>
                            <div className="text-sm font-medium text-gray-900 dark:text-white">{item.serialNumber}</div>
                            <div className="text-sm text-gray-500 dark:text-gray-400">Batch: {item.batchNumber}</div>
                            <div className="text-sm text-gray-500 dark:text-gray-400">Lot: {item.lotNumber}</div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div>
                            <div className="text-sm font-medium text-gray-900 dark:text-white">{item.itemName}</div>
                            <div className="text-sm text-gray-500 dark:text-gray-400">{item.itemCode}</div>
                            <div className="text-sm text-gray-500 dark:text-gray-400">{item.model}</div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900 dark:text-white">{item.manufacturer}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            {getStatusIcon(item.status)}
                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(item.status)}`}>
                              {item.status.toUpperCase()}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            {getWarrantyIcon(item.warrantyStatus)}
                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getWarrantyColor(item.warrantyStatus)}`}>
                              {item.warrantyStatus.toUpperCase()}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div>
                            <div className="text-sm text-gray-900 dark:text-white">{item.location}</div>
                            <div className="text-sm text-gray-500 dark:text-gray-400">{item.warehouse}</div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div>
                            <div className="text-sm text-gray-900 dark:text-white">{item.assignedTo || 'Unassigned'}</div>
                            {item.assignedDate && (
                              <div className="text-sm text-gray-500 dark:text-gray-400">{formatDate(item.assignedDate)}</div>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex items-center gap-2">
                            <button className="text-blue-600 hover:text-blue-900 p-1 rounded hover:bg-blue-50" title="View">
                              <Eye className="w-4 h-4" />
                            </button>
                            <button 
                              onClick={() => handleEditItem(item)}
                              className="text-green-600 hover:text-green-900 p-1 rounded hover:bg-green-50" 
                              title="Edit"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button 
                              onClick={() => handleViewHistory(item.id)}
                              className="text-purple-600 hover:text-purple-900 p-1 rounded hover:bg-purple-50" 
                              title="History"
                            >
                              <Clock className="w-4 h-4" />
                            </button>
                            {item.status === 'available' && (
                              <button 
                                onClick={() => assignSerialNumber(item.id)}
                                className="text-blue-600 hover:text-blue-900 p-1 rounded hover:bg-blue-50" 
                                title="Assign"
                              >
                                <User className="w-4 h-4" />
                              </button>
                            )}
                            <button 
                              onClick={() => transferSerialNumber(item.id)}
                              className="text-orange-600 hover:text-orange-900 p-1 rounded hover:bg-orange-50" 
                              title="Transfer"
                            >
                              <ArrowRight className="w-4 h-4" />
                            </button>
                            <button 
                              onClick={() => handleDeleteItem(item.id)}
                              className="text-red-600 hover:text-red-900 p-1 rounded hover:bg-red-50" 
                              title="Delete"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredItems.map((item) => (
                  <div key={item.id} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">{item.serialNumber}</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{item.itemName}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{item.model}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        {getStatusIcon(item.status)}
                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(item.status)}`}>
                          {item.status.toUpperCase()}
                        </span>
                      </div>
                    </div>
                    
                    <div className="space-y-3 mb-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Manufacturer</span>
                        <span className="text-sm text-gray-900 dark:text-white">{item.manufacturer}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Warranty</span>
                        <div className="flex items-center gap-1">
                          {getWarrantyIcon(item.warrantyStatus)}
                          <span className={`text-xs font-semibold ${getWarrantyColor(item.warrantyStatus)}`}>
                            {item.warrantyStatus.toUpperCase()}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Location</span>
                        <span className="text-sm text-gray-900 dark:text-white">{item.location}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Assigned To</span>
                        <span className="text-sm text-gray-900 dark:text-white">{item.assignedTo || 'Unassigned'}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Value</span>
                        <span className="text-sm text-gray-900 dark:text-white">{formatCurrency(item.currentValue)}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500 dark:text-gray-400">Updated: {formatDate(item.lastModified)}</span>
                      <div className="flex items-center gap-2">
                        <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="View">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleEditItem(item)}
                          className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors" 
                          title="Edit"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleViewHistory(item.id)}
                          className="p-2 text-gray-400 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors" 
                          title="History"
                        >
                          <Clock className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Bulk Actions */}
            {selectedItems.length > 0 && (
              <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                <div className="flex items-center gap-4">
                  <span className="text-sm font-medium text-blue-900">
                    {selectedItems.length} items selected
                  </span>
                  <div className="flex gap-2">
                    <button className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 transition-colors">
                      Export
                    </button>
                    <button className="px-3 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700 transition-colors">
                      Assign
                    </button>
                    <button className="px-3 py-1 bg-orange-600 text-white rounded text-sm hover:bg-orange-700 transition-colors">
                      Transfer
                    </button>
                    <button className="px-3 py-1 bg-red-600 text-white rounded text-sm hover:bg-red-700 transition-colors">
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Pagination */}
            <div className="mt-6 flex items-center justify-between">
              <div className="text-sm text-gray-700 dark:text-gray-300">
                Showing 1-{filteredItems.length} of {serialNumbers.length} items
              </div>
              <div className="flex items-center gap-2">
                <button className="px-3 py-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:text-gray-300 disabled:opacity-50 disabled:cursor-not-allowed">
                  Previous
                </button>
                <button className="px-3 py-2 bg-blue-600 text-white rounded">1</button>
                <button className="px-3 py-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:text-gray-300">2</button>
                <button className="px-3 py-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:text-gray-300">3</button>
                <button className="px-3 py-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:text-gray-300">Next</button>
              </div>
            </div>
          </div>
        </div>

        {/* Add/Edit Serial Number Form */}
        {showAddForm && (
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg">
            <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {editingItem ? 'Edit Serial Number' : 'Add New Serial Number'}
                </h2>
                <button
                  onClick={() => {
                    setShowAddForm(false)
                    setEditingItem(null)
                  }}
                  className="text-gray-400 hover:text-gray-600 dark:text-gray-400"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Item <span className="text-red-500">*</span>
                  </label>
                  <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option value="">Select Item</option>
                    <option value="ITEM001">Laptop Dell XPS 13</option>
                    <option value="ITEM002">Office Chair</option>
                    <option value="ITEM003">Printer HP LaserJet</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Serial Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    defaultValue={editingItem?.serialNumber || ''}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter serial number"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Batch Number</label>
                  <input
                    type="text"
                    defaultValue={editingItem?.batchNumber || ''}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter batch number"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Lot Number</label>
                  <input
                    type="text"
                    defaultValue={editingItem?.lotNumber || ''}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter lot number"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Manufacturer</label>
                  <input
                    type="text"
                    defaultValue={editingItem?.manufacturer || ''}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter manufacturer"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Model</label>
                  <input
                    type="text"
                    defaultValue={editingItem?.model || ''}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter model"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Warranty Start</label>
                  <input
                    type="date"
                    defaultValue={editingItem?.warrantyStart || ''}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Warranty End</label>
                  <input
                    type="date"
                    defaultValue={editingItem?.warrantyEnd || ''}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Status</label>
                  <select 
                    defaultValue={editingItem?.status || 'available'}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="available">Available</option>
                    <option value="assigned">Assigned</option>
                    <option value="maintenance">Maintenance</option>
                    <option value="retired">Retired</option>
                    <option value="lost">Lost</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Location</label>
                  <input
                    type="text"
                    defaultValue={editingItem?.location || ''}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter location"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Purchase Price</label>
                  <input
                    type="number"
                    defaultValue={editingItem?.purchasePrice || ''}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter purchase price"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Current Value</label>
                  <input
                    type="number"
                    defaultValue={editingItem?.currentValue || ''}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter current value"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Notes</label>
                  <textarea
                    rows={3}
                    defaultValue={editingItem?.notes || ''}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter notes"
                  />
                </div>
              </div>
              <div className="mt-6 flex justify-end gap-4">
                <button
                  onClick={() => {
                    setShowAddForm(false)
                    setEditingItem(null)
                  }}
                  className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
                <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                  {editingItem ? 'Update Serial Number' : 'Add Serial Number'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* History Modal */}
        {showHistory && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl shadow-lg max-w-4xl w-full mx-4 max-h-[80vh] overflow-y-auto">
              <div className="px-6 py-4 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Serial Number History</h2>
                  <button
                    onClick={() => setShowHistory(false)}
                    className="text-gray-400 hover:text-gray-600 dark:text-gray-400"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {history.filter(h => h.serialNumberId === selectedSerialId).map((entry) => (
                    <div key={entry.id} className="flex items-start gap-4 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                      <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Clock className="w-4 h-4 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium text-gray-900 dark:text-white">{entry.action.toUpperCase()}</span>
                          <span className="text-sm text-gray-500 dark:text-gray-400">{formatDate(entry.timestamp)}</span>
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                          {entry.fromLocation && entry.toLocation && (
                            <span>From {entry.fromLocation} to {entry.toLocation}</span>
                          )}
                          {entry.fromUser && entry.toUser && (
                            <span> • {entry.fromUser} → {entry.toUser}</span>
                          )}
                        </div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">{entry.notes}</div>
                        <div className="text-xs text-gray-400 mt-1">Performed by: {entry.performedBy}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}