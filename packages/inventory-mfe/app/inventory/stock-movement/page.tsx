'use client'

import { useState, useEffect } from 'react'
import { Link, Plus, Search, Download, RefreshCw, Eye, Edit, Trash2, ArrowUp, ArrowDown, ArrowRight, Package, Truck, Building, User, Calendar, Filter, Clock, CheckCircle, AlertTriangle, X, TrendingUp, TrendingDown, BarChart3 } from 'lucide-react'

interface StockMovement {
  id: string
  itemId: string
  itemName: string
  itemCode: string
  type: 'in' | 'out' | 'transfer' | 'adjustment' | 'return'
  quantity: number
  fromWarehouse: string
  toWarehouse: string
  fromLocation: string
  toLocation: string
  reason: string
  reference: string
  referenceType: 'purchase' | 'sale' | 'transfer' | 'adjustment' | 'return'
  userId: string
  userName: string
  timestamp: string
  status: 'pending' | 'completed' | 'cancelled'
  notes: string
  cost: number
  unitPrice: number
  totalValue: number
}

interface MovementSummary {
  totalMovements: number
  inMovements: number
  outMovements: number
  transferMovements: number
  adjustmentMovements: number
  totalValue: number
  pendingMovements: number
}

export default function StockMovementTracking() {
  const [movements, setMovements] = useState<StockMovement[]>([])
  const [summary, setSummary] = useState<MovementSummary>({
    totalMovements: 0,
    inMovements: 0,
    outMovements: 0,
    transferMovements: 0,
    adjustmentMovements: 0,
    totalValue: 0,
    pendingMovements: 0
  })
  const [searchTerm, setSearchTerm] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [dateFilter, setDateFilter] = useState('all')
  const [selectedMovements, setSelectedMovements] = useState<string[]>([])
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingMovement, setEditingMovement] = useState<StockMovement | null>(null)
  const [viewMode, setViewMode] = useState<'list' | 'timeline'>('list')

  // Mock data
  useEffect(() => {
    const mockMovements: StockMovement[] = [
      {
        id: '1',
        itemId: 'ITEM001',
        itemName: 'Laptop Dell XPS 13',
        itemCode: 'LP-DELL-XPS13',
        type: 'in',
        quantity: 10,
        fromWarehouse: '',
        toWarehouse: 'Main Warehouse',
        fromLocation: '',
        toLocation: 'Zone A - Aisle 1',
        reason: 'Purchase Order #PO-2024-001',
        reference: 'PO-2024-001',
        referenceType: 'purchase',
        userId: 'user1',
        userName: 'Rajesh Kumar',
        timestamp: '2024-01-15T10:30:00Z',
        status: 'completed',
        notes: 'Received from supplier',
        cost: 50000,
        unitPrice: 50000,
        totalValue: 500000
      },
      {
        id: '2',
        itemId: 'ITEM002',
        itemName: 'Office Chair',
        itemCode: 'OC-CHAIR-001',
        type: 'out',
        quantity: 5,
        fromWarehouse: 'Main Warehouse',
        toWarehouse: '',
        fromLocation: 'Zone B - Aisle 2',
        toLocation: '',
        reason: 'Sale Order #SO-2024-001',
        reference: 'SO-2024-001',
        referenceType: 'sale',
        userId: 'user2',
        userName: 'Priya Sharma',
        timestamp: '2024-01-15T14:20:00Z',
        status: 'completed',
        notes: 'Delivered to customer',
        cost: 5000,
        unitPrice: 5000,
        totalValue: 25000
      },
      {
        id: '3',
        itemId: 'ITEM003',
        itemName: 'Printer HP LaserJet',
        itemCode: 'PR-HP-LJ001',
        type: 'transfer',
        quantity: 3,
        fromWarehouse: 'Main Warehouse',
        toWarehouse: 'Branch Warehouse - Delhi',
        fromLocation: 'Zone C - Aisle 3',
        toLocation: 'Zone A - Aisle 1',
        reason: 'Inter-warehouse transfer',
        reference: 'TR-2024-001',
        referenceType: 'transfer',
        userId: 'user3',
        userName: 'Amit Patel',
        timestamp: '2024-01-15T16:45:00Z',
        status: 'pending',
        notes: 'Transfer to Delhi branch',
        cost: 15000,
        unitPrice: 15000,
        totalValue: 45000
      },
      {
        id: '4',
        itemId: 'ITEM004',
        itemName: 'Monitor Samsung 24"',
        itemCode: 'MN-SAM-24',
        type: 'adjustment',
        quantity: -2,
        fromWarehouse: 'Main Warehouse',
        toWarehouse: 'Main Warehouse',
        fromLocation: 'Zone A - Aisle 1',
        toLocation: 'Zone A - Aisle 1',
        reason: 'Physical count adjustment',
        reference: 'ADJ-2024-001',
        referenceType: 'adjustment',
        userId: 'user4',
        userName: 'Suresh Reddy',
        timestamp: '2024-01-15T18:30:00Z',
        status: 'completed',
        notes: 'Found 2 units damaged during count',
        cost: 8000,
        unitPrice: 8000,
        totalValue: -16000
      },
      {
        id: '5',
        itemId: 'ITEM005',
        itemName: 'Keyboard Logitech',
        itemCode: 'KB-LOG-001',
        type: 'return',
        quantity: 15,
        fromWarehouse: '',
        toWarehouse: 'Main Warehouse',
        fromLocation: '',
        toLocation: 'Zone D - Aisle 4',
        reason: 'Customer return',
        reference: 'RT-2024-001',
        referenceType: 'return',
        userId: 'user5',
        userName: 'Neha Gupta',
        timestamp: '2024-01-15T20:15:00Z',
        status: 'completed',
        notes: 'Returned due to quality issues',
        cost: 1000,
        unitPrice: 1000,
        totalValue: 15000
      }
    ]
    setMovements(mockMovements)

    // Calculate summary
    const calculatedSummary: MovementSummary = {
      totalMovements: mockMovements.length,
      inMovements: mockMovements.filter(m => m.type === 'in').length,
      outMovements: mockMovements.filter(m => m.type === 'out').length,
      transferMovements: mockMovements.filter(m => m.type === 'transfer').length,
      adjustmentMovements: mockMovements.filter(m => m.type === 'adjustment').length,
      totalValue: mockMovements.reduce((sum, m) => sum + m.totalValue, 0),
      pendingMovements: mockMovements.filter(m => m.status === 'pending').length
    }
    setSummary(calculatedSummary)
  }, [])

  const handleRefresh = async () => {
    setIsRefreshing(true)
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsRefreshing(false)
  }

  const handleSearch = (term: string) => {
    setSearchTerm(term)
  }

  const handleSelectMovement = (id: string) => {
    setSelectedMovements(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    )
  }

  const handleSelectAll = () => {
    if (selectedMovements.length === movements.length) {
      setSelectedMovements([])
    } else {
      setSelectedMovements(movements.map(movement => movement.id))
    }
  }

  const handleDeleteMovement = (id: string) => {
    if (confirm('Are you sure you want to delete this movement?')) {
      setMovements(prev => prev.filter(movement => movement.id !== id))
    }
  }

  const handleEditMovement = (movement: StockMovement) => {
    setEditingMovement(movement)
    setShowAddForm(true)
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'in':
        return <ArrowDown className="w-4 h-4 text-green-500" />
      case 'out':
        return <ArrowUp className="w-4 h-4 text-red-500" />
      case 'transfer':
        return <ArrowRight className="w-4 h-4 text-blue-500" />
      case 'adjustment':
        return <Package className="w-4 h-4 text-yellow-500" />
      case 'return':
        return <ArrowDown className="w-4 h-4 text-purple-500" />
      default:
        return <Package className="w-4 h-4 text-gray-500 dark:text-gray-400" />
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'in':
        return 'bg-green-100 text-green-800'
      case 'out':
        return 'bg-red-100 text-red-800'
      case 'transfer':
        return 'bg-blue-100 text-blue-800'
      case 'adjustment':
        return 'bg-yellow-100 text-yellow-800'
      case 'return':
        return 'bg-purple-100 text-purple-800'
      default:
        return 'bg-gray-100 dark:bg-gray-700 text-gray-800'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      case 'cancelled':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 dark:bg-gray-700 text-gray-800'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case 'pending':
        return <Clock className="w-4 h-4 text-yellow-500" />
      case 'cancelled':
        return <X className="w-4 h-4 text-red-500" />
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
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const filteredMovements = movements.filter(movement => {
    const matchesSearch = movement.itemName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         movement.itemCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         movement.reference.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         movement.userName.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesType = typeFilter === 'all' || movement.type === typeFilter
    const matchesStatus = statusFilter === 'all' || movement.status === statusFilter
    
    return matchesSearch && matchesType && matchesStatus
  })

  const types = ['in', 'out', 'transfer', 'adjustment', 'return']

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-700/50 dark:bg-gray-900 transition-colors">
        {/* Header */}
      <div className="bg-white dark:bg-gray-800 backdrop-blur-sm border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 py-4 sm:py-0 sm:h-16">
            <div className="flex items-center gap-3 sm:gap-4 min-w-0 flex-1">
              <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-blue-600 dark:bg-blue-500 rounded-lg flex items-center justify-center shadow-lg flex-shrink-0">
                  <span className="text-white text-lg sm:text-xl">📦</span>
                </div>
                <div className="min-w-0">
                  <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white dark:text-white truncate">Stock Movement Tracking</h1>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 dark:text-gray-400 hidden sm:block">Track all inventory movements and transfers</p>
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
                <span className="hidden sm:inline">Add Movement</span>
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
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400 dark:text-gray-400">Total Movements</p>
                <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white dark:text-white">{summary.totalMovements}</p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-500 dark:bg-blue-600 rounded-lg flex items-center justify-center">
                <BarChart3 className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 sm:p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400 dark:text-gray-400">In Movements</p>
                <p className="text-xl sm:text-2xl font-bold text-green-600 dark:text-green-400">{summary.inMovements}</p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-500 dark:bg-green-600 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 sm:p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400 dark:text-gray-400">Out Movements</p>
                <p className="text-xl sm:text-2xl font-bold text-red-600 dark:text-red-400">{summary.outMovements}</p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-red-500 dark:bg-red-600 rounded-lg flex items-center justify-center">
                <TrendingDown className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 sm:p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400 dark:text-gray-400">Total Value</p>
                <p className="text-xl sm:text-2xl font-bold text-purple-600 dark:text-purple-400">{formatCurrency(summary.totalValue)}</p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-500 dark:bg-purple-600 rounded-lg flex items-center justify-center">
                <Package className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Movement Types Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 shadow-lg">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                <ArrowDown className="w-4 h-4 text-green-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">In</p>
                <p className="text-lg font-bold text-green-600">{summary.inMovements}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 shadow-lg">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                <ArrowUp className="w-4 h-4 text-red-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Out</p>
                <p className="text-lg font-bold text-red-600">{summary.outMovements}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 shadow-lg">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                <ArrowRight className="w-4 h-4 text-blue-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Transfer</p>
                <p className="text-lg font-bold text-blue-600">{summary.transferMovements}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 shadow-lg">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Package className="w-4 h-4 text-yellow-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Adjustment</p>
                <p className="text-lg font-bold text-yellow-600">{summary.adjustmentMovements}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 shadow-lg">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                <ArrowDown className="w-4 h-4 text-purple-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Return</p>
                <p className="text-lg font-bold text-purple-600">1</p>
              </div>
            </div>
          </div>
        </div>

        {/* Movements List */}
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg mb-6">
          <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Stock Movements</h2>
              <div className="flex items-center gap-2">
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
                    onClick={() => setViewMode('timeline')}
                    className={`px-3 py-1 rounded text-sm transition-colors ${
                      viewMode === 'timeline' ? 'bg-white text-gray-900 dark:text-white shadow-sm' : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:text-white'
                    }`}
                  >
                    Timeline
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
                      placeholder="Search movements..."
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <div className="w-48">
                  <select
                    value={typeFilter}
                    onChange={(e) => setTypeFilter(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="all">All Types</option>
                    {types.map(type => (
                      <option key={type} value={type}>{type.charAt(0).toUpperCase() + type.slice(1)}</option>
                    ))}
                  </select>
                </div>
                <div className="w-48">
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="all">All Status</option>
                    <option value="completed">Completed</option>
                    <option value="pending">Pending</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
                <div className="w-48">
                  <select
                    value={dateFilter}
                    onChange={(e) => setDateFilter(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="all">All Dates</option>
                    <option value="today">Today</option>
                    <option value="week">This Week</option>
                    <option value="month">This Month</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Movements Display */}
            {viewMode === 'list' ? (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 dark:bg-gray-700/50 dark:bg-gray-900/50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        <input
                          type="checkbox"
                          checked={selectedMovements.length === movements.length}
                          onChange={handleSelectAll}
                          className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Type</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Item</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Quantity</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">From/To</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Reference</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">User</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Value</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200/20">
                    {filteredMovements.map((movement) => (
                      <tr key={movement.id} className="hover:bg-gray-50 dark:bg-gray-700/50 dark:bg-gray-900/50 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <input
                            type="checkbox"
                            checked={selectedMovements.includes(movement.id)}
                            onChange={() => handleSelectMovement(movement.id)}
                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            {getTypeIcon(movement.type)}
                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getTypeColor(movement.type)}`}>
                              {movement.type.toUpperCase()}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div>
                            <div className="text-sm font-medium text-gray-900 dark:text-white">{movement.itemName}</div>
                            <div className="text-sm text-gray-500 dark:text-gray-400">{movement.itemCode}</div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className={`text-sm font-medium ${movement.quantity > 0 ? 'text-green-600' : 'text-red-600'}`}>
                            {movement.quantity > 0 ? '+' : ''}{movement.quantity}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900 dark:text-white">
                            {movement.fromWarehouse && (
                              <div className="text-red-600">From: {movement.fromWarehouse}</div>
                            )}
                            {movement.toWarehouse && (
                              <div className="text-green-600">To: {movement.toWarehouse}</div>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900 dark:text-white">{movement.reference}</div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">{movement.reason}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900 dark:text-white">{movement.userName}</div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">{formatDate(movement.timestamp)}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            {getStatusIcon(movement.status)}
                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(movement.status)}`}>
                              {movement.status.toUpperCase()}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                          {formatCurrency(movement.totalValue)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex items-center gap-2">
                            <button className="text-blue-600 hover:text-blue-900 p-1 rounded hover:bg-blue-50" title="View">
                              <Eye className="w-4 h-4" />
                            </button>
                            <button 
                              onClick={() => handleEditMovement(movement)}
                              className="text-green-600 hover:text-green-900 p-1 rounded hover:bg-green-50" 
                              title="Edit"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button 
                              onClick={() => handleDeleteMovement(movement.id)}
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
              <div className="space-y-4">
                {filteredMovements.map((movement) => (
                  <div key={movement.id} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center">
                          {getTypeIcon(movement.type)}
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-white">{movement.itemName}</h3>
                          <p className="text-sm text-gray-500 dark:text-gray-400">{movement.itemCode}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {getStatusIcon(movement.status)}
                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(movement.status)}`}>
                          {movement.status.toUpperCase()}
                        </span>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Quantity</div>
                        <div className={`text-lg font-semibold ${movement.quantity > 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {movement.quantity > 0 ? '+' : ''}{movement.quantity}
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Value</div>
                        <div className="text-lg font-semibold text-gray-900 dark:text-white">{formatCurrency(movement.totalValue)}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Reference</div>
                        <div className="text-sm text-gray-900 dark:text-white">{movement.reference}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">User</div>
                        <div className="text-sm text-gray-900 dark:text-white">{movement.userName}</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="text-sm text-gray-500 dark:text-gray-400">{formatDate(movement.timestamp)}</div>
                      <div className="flex items-center gap-2">
                        <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="View">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleEditMovement(movement)}
                          className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors" 
                          title="Edit"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleDeleteMovement(movement.id)}
                          className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" 
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Bulk Actions */}
            {selectedMovements.length > 0 && (
              <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                <div className="flex items-center gap-4">
                  <span className="text-sm font-medium text-blue-900">
                    {selectedMovements.length} movements selected
                  </span>
                  <div className="flex gap-2">
                    <button className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 transition-colors">
                      Export
                    </button>
                    <button className="px-3 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700 transition-colors">
                      Update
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
                Showing 1-{filteredMovements.length} of {movements.length} movements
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
              
        {/* Add/Edit Movement Form */}
        {showAddForm && (
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg">
            <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {editingMovement ? 'Edit Movement' : 'Add New Movement'}
                </h2>
                <button
                  onClick={() => {
                    setShowAddForm(false)
                    setEditingMovement(null)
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
                    Movement Type <span className="text-red-500">*</span>
                  </label>
                  <select 
                    defaultValue={editingMovement?.type || ''}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select Type</option>
                    {types.map(type => (
                      <option key={type} value={type}>{type.charAt(0).toUpperCase() + type.slice(1)}</option>
                    ))}
                  </select>
                </div>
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
                    Quantity <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    defaultValue={editingMovement?.quantity || ''}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter quantity"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">From Warehouse</label>
                  <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option value="">Select Warehouse</option>
                    <option value="WH001">Main Warehouse</option>
                    <option value="WH002">Branch Warehouse - Delhi</option>
                    <option value="WH003">Storage Facility - Bangalore</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">To Warehouse</label>
                  <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option value="">Select Warehouse</option>
                    <option value="WH001">Main Warehouse</option>
                    <option value="WH002">Branch Warehouse - Delhi</option>
                    <option value="WH003">Storage Facility - Bangalore</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Reference</label>
                  <input
                    type="text"
                    defaultValue={editingMovement?.reference || ''}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter reference"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Reason</label>
                  <input
                    type="text"
                    defaultValue={editingMovement?.reason || ''}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter reason"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Status</label>
                  <select 
                    defaultValue={editingMovement?.status || 'pending'}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="pending">Pending</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Notes</label>
                  <textarea
                    rows={3}
                    defaultValue={editingMovement?.notes || ''}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter notes"
                  />
                </div>
              </div>
              <div className="mt-6 flex justify-end gap-4">
                <button
                  onClick={() => {
                    setShowAddForm(false)
                    setEditingMovement(null)
                  }}
                  className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
                <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                  {editingMovement ? 'Update Movement' : 'Add Movement'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}