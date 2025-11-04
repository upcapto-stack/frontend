'use client'

import { useState, useEffect } from 'react'
import { Link, Plus, Search, Download, RefreshCw, Eye, Edit, Trash2, ArrowRight, CheckCircle, AlertTriangle, Clock, X, Filter, Settings, BarChart3, Package, User, Calendar, DollarSign, TrendingUp, TrendingDown, Activity, Truck, MapPin, ArrowUpDown } from 'lucide-react'

interface InventoryTransfer {
  id: string
  transferNumber: string
  type: 'inter_warehouse' | 'branch_transfer' | 'return_transfer' | 'emergency_transfer' | 'consignment_transfer'
  status: 'pending' | 'approved' | 'in_transit' | 'delivered' | 'cancelled' | 'completed'
  priority: 'low' | 'medium' | 'high' | 'urgent'
  fromWarehouse: string
  toWarehouse: string
  fromLocation: string
  toLocation: string
  requestedBy: string
  approvedBy: string
  assignedTo: string
  requestDate: string
  approvalDate: string
  scheduledDate: string
  deliveryDate: string
  totalItems: number
  totalValue: number
  shippingCost: number
  trackingNumber: string
  notes: string
  createdDate: string
  lastModified: string
}

interface TransferItem {
  id: string
  transferId: string
  itemId: string
  itemName: string
  itemCode: string
  quantity: number
  unitCost: number
  totalCost: number
  condition: 'new' | 'used' | 'refurbished' | 'damaged'
  status: 'pending' | 'packed' | 'shipped' | 'delivered' | 'returned'
  notes: string
}

interface TransferRoute {
  id: string
  transferId: string
  fromLocation: string
  toLocation: string
  distance: number
  estimatedTime: number
  actualTime: number
  route: string[]
  status: 'planned' | 'in_progress' | 'completed' | 'delayed'
  notes: string
}

export default function InventoryTransfers() {
  const [transfers, setTransfers] = useState<InventoryTransfer[]>([])
  const [transferItems, setTransferItems] = useState<TransferItem[]>([])
  const [transferRoutes, setTransferRoutes] = useState<TransferRoute[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [typeFilter, setTypeFilter] = useState('all')
  const [selectedTransfers, setSelectedTransfers] = useState<string[]>([])
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingTransfer, setEditingTransfer] = useState<InventoryTransfer | null>(null)
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list')
  const [showItems, setShowItems] = useState(false)
  const [selectedTransferId, setSelectedTransferId] = useState<string | null>(null)

  // Mock data
  useEffect(() => {
    const mockTransfers: InventoryTransfer[] = [
      {
        id: '1',
        transferNumber: 'TRF-2024-001',
        type: 'inter_warehouse',
        status: 'in_transit',
        priority: 'high',
        fromWarehouse: 'Main Warehouse',
        toWarehouse: 'Branch Warehouse - Delhi',
        fromLocation: 'Zone A',
        toLocation: 'Zone B',
        requestedBy: 'Rajesh Kumar',
        approvedBy: 'Manager',
        assignedTo: 'Logistics Team',
        requestDate: '2024-01-15',
        approvalDate: '2024-01-15',
        scheduledDate: '2024-01-16',
        deliveryDate: '',
        totalItems: 15,
        totalValue: 250000,
        shippingCost: 5000,
        trackingNumber: 'TRK123456789',
        notes: 'Urgent transfer for branch stock',
        createdDate: '2024-01-15T10:30:00Z',
        lastModified: '2024-01-18T14:20:00Z'
      },
      {
        id: '2',
        transferNumber: 'TRF-2024-002',
        type: 'branch_transfer',
        status: 'delivered',
        priority: 'medium',
        fromWarehouse: 'Main Warehouse',
        toWarehouse: 'Storage Facility - Bangalore',
        fromLocation: 'Zone B',
        toLocation: 'Zone A',
        requestedBy: 'Priya Sharma',
        approvedBy: 'Manager',
        assignedTo: 'Logistics Team',
        requestDate: '2024-01-10',
        approvalDate: '2024-01-10',
        scheduledDate: '2024-01-12',
        deliveryDate: '2024-01-14',
        totalItems: 8,
        totalValue: 120000,
        shippingCost: 3000,
        trackingNumber: 'TRK987654321',
        notes: 'Regular branch transfer',
        createdDate: '2024-01-10T09:00:00Z',
        lastModified: '2024-01-14T16:30:00Z'
      },
      {
        id: '3',
        transferNumber: 'TRF-2024-003',
        type: 'return_transfer',
        status: 'pending',
        priority: 'low',
        fromWarehouse: 'Branch Warehouse - Delhi',
        toWarehouse: 'Main Warehouse',
        fromLocation: 'Zone C',
        toLocation: 'Zone A',
        requestedBy: 'Amit Patel',
        approvedBy: '',
        assignedTo: '',
        requestDate: '2024-01-18',
        approvalDate: '',
        scheduledDate: '',
        deliveryDate: '',
        totalItems: 5,
        totalValue: 75000,
        shippingCost: 0,
        trackingNumber: '',
        notes: 'Return damaged items',
        createdDate: '2024-01-18T11:15:00Z',
        lastModified: '2024-01-18T11:15:00Z'
      }
    ]
    setTransfers(mockTransfers)

    const mockTransferItems: TransferItem[] = [
      {
        id: '1',
        transferId: '1',
        itemId: 'ITEM001',
        itemName: 'Laptop Dell XPS 13',
        itemCode: 'LP-DELL-XPS13',
        quantity: 5,
        unitCost: 50000,
        totalCost: 250000,
        condition: 'new',
        status: 'shipped',
        notes: 'High-performance laptops'
      },
      {
        id: '2',
        transferId: '1',
        itemId: 'ITEM002',
        itemName: 'Office Chair',
        itemCode: 'OC-CHAIR-001',
        quantity: 10,
        unitCost: 5000,
        totalCost: 50000,
        condition: 'new',
        status: 'shipped',
        notes: 'Ergonomic office chairs'
      }
    ]
    setTransferItems(mockTransferItems)

    const mockTransferRoutes: TransferRoute[] = [
      {
        id: '1',
        transferId: '1',
        fromLocation: 'Main Warehouse, Mumbai',
        toLocation: 'Branch Warehouse, Delhi',
        distance: 1400,
        estimatedTime: 24,
        actualTime: 0,
        route: ['Mumbai', 'Pune', 'Indore', 'Delhi'],
        status: 'in_progress',
        notes: 'Route via NH48'
      }
    ]
    setTransferRoutes(mockTransferRoutes)
  }, [])

  const handleRefresh = async () => {
    setIsRefreshing(true)
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsRefreshing(false)
  }

  const handleSearch = (term: string) => {
    setSearchTerm(term)
  }

  const handleSelectTransfer = (id: string) => {
    setSelectedTransfers(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    )
  }

  const handleSelectAll = () => {
    if (selectedTransfers.length === transfers.length) {
      setSelectedTransfers([])
    } else {
      setSelectedTransfers(transfers.map(transfer => transfer.id))
    }
  }

  const handleDeleteTransfer = (id: string) => {
    if (confirm('Are you sure you want to delete this transfer?')) {
      setTransfers(prev => prev.filter(transfer => transfer.id !== id))
    }
  }

  const handleEditTransfer = (transfer: InventoryTransfer) => {
    setEditingTransfer(transfer)
    setShowAddForm(true)
  }

  const handleViewItems = (transferId: string) => {
    setSelectedTransferId(transferId)
    setShowItems(true)
  }

  const approveTransfer = (id: string) => {
    console.log(`Approving transfer: ${id}`)
    // Implement approval logic
  }

  const startTransfer = (id: string) => {
    console.log(`Starting transfer: ${id}`)
    // Implement start logic
  }

  const completeTransfer = (id: string) => {
    console.log(`Completing transfer: ${id}`)
    // Implement complete logic
  }

  const cancelTransfer = (id: string) => {
    console.log(`Cancelling transfer: ${id}`)
    // Implement cancel logic
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      case 'approved':
        return 'bg-blue-100 text-blue-800'
      case 'in_transit':
        return 'bg-purple-100 text-purple-800'
      case 'delivered':
        return 'bg-green-100 text-green-800'
      case 'cancelled':
        return 'bg-red-100 text-red-800'
      case 'completed':
        return 'bg-green-100 text-green-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-4 h-4 text-yellow-500" />
      case 'approved':
        return <CheckCircle className="w-4 h-4 text-blue-500" />
      case 'in_transit':
        return <Truck className="w-4 h-4 text-purple-500" />
      case 'delivered':
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case 'cancelled':
        return <X className="w-4 h-4 text-red-500" />
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-500" />
      default:
        return <ArrowRight className="w-4 h-4 text-gray-500" />
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'inter_warehouse':
        return 'bg-blue-100 text-blue-800'
      case 'branch_transfer':
        return 'bg-green-100 text-green-800'
      case 'return_transfer':
        return 'bg-orange-100 text-orange-800'
      case 'emergency_transfer':
        return 'bg-red-100 text-red-800'
      case 'consignment_transfer':
        return 'bg-purple-100 text-purple-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'low':
        return 'bg-green-100 text-green-800'
      case 'medium':
        return 'bg-yellow-100 text-yellow-800'
      case 'high':
        return 'bg-orange-100 text-orange-800'
      case 'urgent':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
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

  const filteredTransfers = transfers.filter(transfer => {
    const matchesSearch = transfer.transferNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transfer.fromWarehouse.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transfer.toWarehouse.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transfer.requestedBy.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transfer.trackingNumber.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = statusFilter === 'all' || transfer.status === statusFilter
    const matchesType = typeFilter === 'all' || transfer.type === typeFilter
    
    return matchesSearch && matchesStatus && matchesType
  })

  const types = ['inter_warehouse', 'branch_transfer', 'return_transfer', 'emergency_transfer', 'consignment_transfer']

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      {/* Page Header */}
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 dark:bg-blue-500 rounded-lg flex items-center justify-center shadow-lg">
              <Truck className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Inventory Transfers</h1>
              <p className="text-sm text-gray-600 dark:text-gray-400">Inter-warehouse transfers and logistics</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
              {isRefreshing ? 'Refreshing...' : 'Refresh'}
            </button>
            <button
              onClick={() => setShowAddForm(true)}
              className="flex items-center gap-2 px-4 py-2 bg-green-600 dark:bg-green-500 text-white rounded-lg hover:bg-green-700 dark:hover:bg-green-600 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">New Transfer</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="space-y-6">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 sm:p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Transfers</p>
                <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">{transfers.length}</p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-500 dark:bg-blue-600 rounded-lg flex items-center justify-center">
                <Truck className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 sm:p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">In Transit</p>
                <p className="text-xl sm:text-2xl font-bold text-purple-600 dark:text-purple-400">{transfers.filter(t => t.status === 'in_transit').length}</p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-500 dark:bg-purple-600 rounded-lg flex items-center justify-center">
                <Truck className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 sm:p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Delivered</p>
                <p className="text-xl sm:text-2xl font-bold text-green-600 dark:text-green-400">{transfers.filter(t => t.status === 'delivered' || t.status === 'completed').length}</p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-500 dark:bg-green-600 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 sm:p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Value</p>
                <p className="text-xl sm:text-2xl font-bold text-purple-600 dark:text-purple-400">{formatCurrency(transfers.reduce((sum, t) => sum + t.totalValue, 0))}</p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-500 dark:bg-purple-600 rounded-lg flex items-center justify-center">
                <DollarSign className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Transfers List */}
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm">
          <div className="px-4 sm:px-6 py-4 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Inventory Transfers</h2>
              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
                  <button
                    onClick={() => setViewMode('list')}
                    className={`px-3 py-1 rounded text-sm transition-colors ${
                      viewMode === 'list' ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow-sm' : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
                    }`}
                  >
                    List View
                  </button>
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`px-3 py-1 rounded text-sm transition-colors ${
                      viewMode === 'grid' ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow-sm' : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
                    }`}
                  >
                    Grid View
                  </button>
                </div>
                <button className="flex items-center gap-2 px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                  <Filter className="w-4 h-4" />
                  Filter
                </button>
                <button className="flex items-center gap-2 px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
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
                      placeholder="Search transfers..."
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <div className="w-48">
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="all">All Status</option>
                    <option value="pending">Pending</option>
                    <option value="approved">Approved</option>
                    <option value="in_transit">In Transit</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>
                <div className="w-48">
                  <select
                    value={typeFilter}
                    onChange={(e) => setTypeFilter(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="all">All Types</option>
                    {types.map(type => (
                      <option key={type} value={type}>{type.replace('_', ' ').toUpperCase()}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Transfers Display */}
            {viewMode === 'list' ? (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50/50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        <input
                          type="checkbox"
                          checked={selectedTransfers.length === transfers.length}
                          onChange={handleSelectAll}
                          className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Transfer</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Priority</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Route</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Items</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Value</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tracking</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200/20">
                    {filteredTransfers.map((transfer) => (
                      <tr key={transfer.id} className="hover:bg-gray-50/50 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <input
                            type="checkbox"
                            checked={selectedTransfers.includes(transfer.id)}
                            onChange={() => handleSelectTransfer(transfer.id)}
                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div>
                            <div className="text-sm font-medium text-gray-900">{transfer.transferNumber}</div>
                            <div className="text-sm text-gray-500">{transfer.requestedBy}</div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getTypeColor(transfer.type)}`}>
                            {transfer.type.replace('_', ' ').toUpperCase()}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            {getStatusIcon(transfer.status)}
                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(transfer.status)}`}>
                              {transfer.status.toUpperCase()}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getPriorityColor(transfer.priority)}`}>
                            {transfer.priority.toUpperCase()}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{transfer.fromWarehouse}</div>
                          <div className="text-sm text-gray-500">→ {transfer.toWarehouse}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{transfer.totalItems}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{formatCurrency(transfer.totalValue)}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{transfer.trackingNumber || 'N/A'}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex items-center gap-2">
                            <button className="text-blue-600 hover:text-blue-900 p-1 rounded hover:bg-blue-50" title="View">
                              <Eye className="w-4 h-4" />
                            </button>
                            <button 
                              onClick={() => handleEditTransfer(transfer)}
                              className="text-green-600 hover:text-green-900 p-1 rounded hover:bg-green-50" 
                              title="Edit"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button 
                              onClick={() => handleViewItems(transfer.id)}
                              className="text-purple-600 hover:text-purple-900 p-1 rounded hover:bg-purple-50" 
                              title="View Items"
                            >
                              <Package className="w-4 h-4" />
                            </button>
                            {transfer.status === 'pending' && (
                              <button 
                                onClick={() => approveTransfer(transfer.id)}
                                className="text-blue-600 hover:text-blue-900 p-1 rounded hover:bg-blue-50" 
                                title="Approve"
                              >
                                <CheckCircle className="w-4 h-4" />
                              </button>
                            )}
                            {transfer.status === 'approved' && (
                              <button 
                                onClick={() => startTransfer(transfer.id)}
                                className="text-green-600 hover:text-green-900 p-1 rounded hover:bg-green-50" 
                                title="Start"
                              >
                                <Truck className="w-4 h-4" />
                              </button>
                            )}
                            {transfer.status === 'in_transit' && (
                              <button 
                                onClick={() => completeTransfer(transfer.id)}
                                className="text-green-600 hover:text-green-900 p-1 rounded hover:bg-green-50" 
                                title="Complete"
                              >
                                <CheckCircle className="w-4 h-4" />
                              </button>
                            )}
                            <button 
                              onClick={() => handleDeleteTransfer(transfer.id)}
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
                {filteredTransfers.map((transfer) => (
                  <div key={transfer.id} className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-semibold text-gray-900">{transfer.transferNumber}</h3>
                        <p className="text-sm text-gray-500">{transfer.type.replace('_', ' ').toUpperCase()}</p>
                        <p className="text-sm text-gray-500">Requested by: {transfer.requestedBy}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        {getStatusIcon(transfer.status)}
                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(transfer.status)}`}>
                          {transfer.status.toUpperCase()}
                        </span>
                      </div>
                    </div>
                    
                    <div className="space-y-3 mb-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Type</span>
                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getTypeColor(transfer.type)}`}>
                          {transfer.type.replace('_', ' ').toUpperCase()}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Priority</span>
                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getPriorityColor(transfer.priority)}`}>
                          {transfer.priority.toUpperCase()}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Route</span>
                        <div className="text-right">
                          <div className="text-sm text-gray-900">{transfer.fromWarehouse}</div>
                          <div className="text-sm text-gray-500">→ {transfer.toWarehouse}</div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Items</span>
                        <span className="text-sm text-gray-900">{transfer.totalItems}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Value</span>
                        <span className="text-sm font-medium text-gray-900">{formatCurrency(transfer.totalValue)}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Tracking</span>
                        <span className="text-sm text-gray-500">{transfer.trackingNumber || 'N/A'}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">{transfer.assignedTo}</span>
                      <div className="flex items-center gap-2">
                        <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="View">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleEditTransfer(transfer)}
                          className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors" 
                          title="Edit"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleViewItems(transfer.id)}
                          className="p-2 text-gray-400 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors" 
                          title="View Items"
                        >
                          <Package className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Bulk Actions */}
            {selectedTransfers.length > 0 && (
              <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                <div className="flex items-center gap-4">
                  <span className="text-sm font-medium text-blue-900">
                    {selectedTransfers.length} transfers selected
                  </span>
                  <div className="flex gap-2">
                    <button className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 transition-colors">
                      Approve
                    </button>
                    <button className="px-3 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700 transition-colors">
                      Start
                    </button>
                    <button className="px-3 py-1 bg-red-600 text-white rounded text-sm hover:bg-red-700 transition-colors">
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Pagination */}
            <div className="mt-6 flex items-center justify-between">
              <div className="text-sm text-gray-700">
                Showing 1-{filteredTransfers.length} of {transfers.length} transfers
              </div>
              <div className="flex items-center gap-2">
                <button className="px-3 py-2 text-gray-500 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed">
                  Previous
                </button>
                <button className="px-3 py-2 bg-blue-600 text-white rounded">1</button>
                <button className="px-3 py-2 text-gray-500 hover:text-gray-700">2</button>
                <button className="px-3 py-2 text-gray-500 hover:text-gray-700">3</button>
                <button className="px-3 py-2 text-gray-500 hover:text-gray-700">Next</button>
              </div>
            </div>
          </div>
        </div>

        {/* Add/Edit Transfer Form */}
        {showAddForm && (
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm">
            <div className="px-4 sm:px-6 py-4 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {editingTransfer ? 'Edit Transfer' : 'Add New Transfer'}
                </h2>
                <button
                  onClick={() => {
                    setShowAddForm(false)
                    setEditingTransfer(null)
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Transfer Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    defaultValue={editingTransfer?.transferNumber || ''}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter transfer number"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
                  <select 
                    defaultValue={editingTransfer?.type || ''}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select Type</option>
                    {types.map(type => (
                      <option key={type} value={type}>{type.replace('_', ' ').toUpperCase()}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">From Warehouse</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option value="">Select From Warehouse</option>
                    <option value="Main Warehouse">Main Warehouse</option>
                    <option value="Branch Warehouse - Delhi">Branch Warehouse - Delhi</option>
                    <option value="Storage Facility - Bangalore">Storage Facility - Bangalore</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">To Warehouse</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option value="">Select To Warehouse</option>
                    <option value="Main Warehouse">Main Warehouse</option>
                    <option value="Branch Warehouse - Delhi">Branch Warehouse - Delhi</option>
                    <option value="Storage Facility - Bangalore">Storage Facility - Bangalore</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
                  <select 
                    defaultValue={editingTransfer?.priority || 'medium'}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="urgent">Urgent</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Assigned To</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option value="">Select Person</option>
                    <option value="Logistics Team">Logistics Team</option>
                    <option value="Transport Team">Transport Team</option>
                    <option value="Warehouse Team">Warehouse Team</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Request Date</label>
                  <input
                    type="date"
                    defaultValue={editingTransfer?.requestDate || ''}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Scheduled Date</label>
                  <input
                    type="date"
                    defaultValue={editingTransfer?.scheduledDate || ''}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Tracking Number</label>
                  <input
                    type="text"
                    defaultValue={editingTransfer?.trackingNumber || ''}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter tracking number"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Shipping Cost</label>
                  <input
                    type="number"
                    defaultValue={editingTransfer?.shippingCost || ''}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter shipping cost"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                  <textarea
                    rows={3}
                    defaultValue={editingTransfer?.notes || ''}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter notes"
                  />
                </div>
              </div>
              <div className="mt-6 flex justify-end gap-4">
                <button
                  onClick={() => {
                    setShowAddForm(false)
                    setEditingTransfer(null)
                  }}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
                <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                  {editingTransfer ? 'Update Transfer' : 'Add Transfer'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Items Modal */}
        {showItems && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl shadow-lg max-w-4xl w-full mx-4 max-h-[80vh] overflow-y-auto">
              <div className="px-6 py-4 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-gray-900">Transfer Items</h2>
                  <button
                    onClick={() => setShowItems(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {transferItems.filter(item => item.transferId === selectedTransferId).map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                          <Package className="w-4 h-4 text-blue-600" />
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">{item.itemName}</div>
                          <div className="text-sm text-gray-500">{item.itemCode}</div>
                          <div className="text-sm text-gray-500">Condition: {item.condition}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium text-gray-900">Qty: {item.quantity}</div>
                        <div className="text-sm text-gray-500">{formatCurrency(item.totalCost)}</div>
                        <div className="text-sm text-gray-500">Status: {item.status}</div>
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
