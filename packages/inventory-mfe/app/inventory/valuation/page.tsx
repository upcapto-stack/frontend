'use client'

import { useState, useEffect } from 'react'
import { Link, Plus, Search, Download, RefreshCw, Eye, Edit, Trash2, DollarSign, TrendingUp, TrendingDown, BarChart3, Calculator, Filter, ArrowRight, Settings, Package, AlertTriangle, CheckCircle, Clock, X, Users, Calendar, Target, Activity } from 'lucide-react'

interface ValuationItem {
  id: string
  itemId: string
  itemName: string
  itemCode: string
  category: string
  currentStock: number
  unitCost: number
  totalValue: number
  valuationMethod: 'fifo' | 'lifo' | 'weighted_average' | 'standard_cost'
  lastValuation: string
  valuationDate: string
  previousValue: number
  valueChange: number
  valueChangePercentage: number
  status: 'active' | 'inactive' | 'review'
  notes: string
}

interface ValuationMethod {
  id: string
  name: string
  type: 'fifo' | 'lifo' | 'weighted_average' | 'standard_cost'
  description: string
  isActive: boolean
  accuracy: number
  createdDate: string
  lastUsed: string
}

interface ValuationReport {
  id: string
  reportName: string
  reportType: 'inventory' | 'category' | 'warehouse' | 'cost_analysis'
  totalItems: number
  totalValue: number
  averageValue: number
  highestValue: number
  lowestValue: number
  generatedDate: string
  generatedBy: string
  status: 'draft' | 'final' | 'archived'
}

interface CostAnalysis {
  id: string
  itemId: string
  itemName: string
  directCost: number
  indirectCost: number
  overheadCost: number
  totalCost: number
  sellingPrice: number
  profitMargin: number
  profitPercentage: number
  analysisDate: string
}

export default function InventoryValuation() {
  const [valuationItems, setValuationItems] = useState<ValuationItem[]>([])
  const [valuationMethods, setValuationMethods] = useState<ValuationMethod[]>([])
  const [valuationReports, setValuationReports] = useState<ValuationReport[]>([])
  const [costAnalysis, setCostAnalysis] = useState<CostAnalysis[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [methodFilter, setMethodFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [selectedItems, setSelectedItems] = useState<string[]>([])
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingItem, setEditingItem] = useState<ValuationItem | null>(null)
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list')
  const [showReport, setShowReport] = useState(false)

  // Mock data
  useEffect(() => {
    const mockValuationItems: ValuationItem[] = [
      {
        id: '1',
        itemId: 'ITEM001',
        itemName: 'Laptop Dell XPS 13',
        itemCode: 'LP-DELL-XPS13',
        category: 'Electronics',
        currentStock: 15,
        unitCost: 50000,
        totalValue: 750000,
        valuationMethod: 'fifo',
        lastValuation: '2024-01-15T10:30:00Z',
        valuationDate: '2024-01-15',
        previousValue: 720000,
        valueChange: 30000,
        valueChangePercentage: 4.17,
        status: 'active',
        notes: 'High-value electronics item'
      },
      {
        id: '2',
        itemId: 'ITEM002',
        itemName: 'Office Chair',
        itemCode: 'OC-CHAIR-001',
        category: 'Furniture',
        currentStock: 45,
        unitCost: 5000,
        totalValue: 225000,
        valuationMethod: 'weighted_average',
        lastValuation: '2024-01-15T14:20:00Z',
        valuationDate: '2024-01-15',
        previousValue: 230000,
        valueChange: -5000,
        valueChangePercentage: -2.17,
        status: 'active',
        notes: 'Standard office furniture'
      },
      {
        id: '3',
        itemId: 'ITEM003',
        itemName: 'Printer HP LaserJet',
        itemCode: 'PR-HP-LJ001',
        category: 'Electronics',
        currentStock: 8,
        unitCost: 15000,
        totalValue: 120000,
        valuationMethod: 'standard_cost',
        lastValuation: '2024-01-15T16:45:00Z',
        valuationDate: '2024-01-15',
        previousValue: 125000,
        valueChange: -5000,
        valueChangePercentage: -4.00,
        status: 'review',
        notes: 'Under review for cost adjustment'
      }
    ]
    setValuationItems(mockValuationItems)

    const mockValuationMethods: ValuationMethod[] = [
      {
        id: '1',
        name: 'FIFO - First In First Out',
        type: 'fifo',
        description: 'Values inventory using the cost of the oldest items first',
        isActive: true,
        accuracy: 95.5,
        createdDate: '2024-01-01',
        lastUsed: '2024-01-15'
      },
      {
        id: '2',
        name: 'Weighted Average',
        type: 'weighted_average',
        description: 'Values inventory using the average cost of all items',
        isActive: true,
        accuracy: 92.3,
        createdDate: '2024-01-05',
        lastUsed: '2024-01-15'
      }
    ]
    setValuationMethods(mockValuationMethods)

    const mockValuationReports: ValuationReport[] = [
      {
        id: '1',
        reportName: 'Monthly Inventory Valuation',
        reportType: 'inventory',
        totalItems: 68,
        totalValue: 1095000,
        averageValue: 16103,
        highestValue: 50000,
        lowestValue: 1000,
        generatedDate: '2024-01-15',
        generatedBy: 'Admin',
        status: 'final'
      }
    ]
    setValuationReports(mockValuationReports)

    const mockCostAnalysis: CostAnalysis[] = [
      {
        id: '1',
        itemId: 'ITEM001',
        itemName: 'Laptop Dell XPS 13',
        directCost: 40000,
        indirectCost: 5000,
        overheadCost: 5000,
        totalCost: 50000,
        sellingPrice: 60000,
        profitMargin: 10000,
        profitPercentage: 16.67,
        analysisDate: '2024-01-15'
      }
    ]
    setCostAnalysis(mockCostAnalysis)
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
    if (selectedItems.length === valuationItems.length) {
      setSelectedItems([])
    } else {
      setSelectedItems(valuationItems.map(item => item.id))
    }
  }

  const handleDeleteItem = (id: string) => {
    if (confirm('Are you sure you want to delete this valuation item?')) {
      setValuationItems(prev => prev.filter(item => item.id !== id))
    }
  }

  const handleEditItem = (item: ValuationItem) => {
    setEditingItem(item)
    setShowAddForm(true)
  }

  const runValuation = (itemId: string) => {
    console.log(`Running valuation for item: ${itemId}`)
    // Implement valuation logic
  }

  const generateReport = () => {
    setShowReport(true)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800'
      case 'inactive':
        return 'bg-yellow-100 text-yellow-800'
      case 'review':
        return 'bg-blue-100 text-blue-800'
      default:
        return 'bg-gray-100 dark:bg-gray-700 text-gray-800'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case 'inactive':
        return <Clock className="w-4 h-4 text-yellow-500" />
      case 'review':
        return <AlertTriangle className="w-4 h-4 text-blue-500" />
      default:
        return <Package className="w-4 h-4 text-gray-500 dark:text-gray-400" />
    }
  }

  const getMethodColor = (method: string) => {
    switch (method) {
      case 'fifo':
        return 'bg-blue-100 text-blue-800'
      case 'lifo':
        return 'bg-green-100 text-green-800'
      case 'weighted_average':
        return 'bg-purple-100 text-purple-800'
      case 'standard_cost':
        return 'bg-orange-100 text-orange-800'
      default:
        return 'bg-gray-100 dark:bg-gray-700 text-gray-800'
    }
  }

  const getValueChangeColor = (change: number) => {
    if (change > 0) return 'text-green-600'
    if (change < 0) return 'text-red-600'
    return 'text-gray-600 dark:text-gray-400'
  }

  const getValueChangeIcon = (change: number) => {
    if (change > 0) return <TrendingUp className="w-4 h-4 text-green-500" />
    if (change < 0) return <TrendingDown className="w-4 h-4 text-red-500" />
    return <Activity className="w-4 h-4 text-gray-500 dark:text-gray-400" />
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

  const filteredItems = valuationItems.filter(item => {
    const matchesSearch = item.itemName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.itemCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.category.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesMethod = methodFilter === 'all' || item.valuationMethod === methodFilter
    const matchesStatus = statusFilter === 'all' || item.status === statusFilter
    
    return matchesSearch && matchesMethod && matchesStatus
  })

  const methods = ['fifo', 'lifo', 'weighted_average', 'standard_cost']

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
        {/* Header */}
      <div className="bg-white dark:bg-gray-800 backdrop-blur-sm border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 py-4 sm:py-0 sm:h-16">
            <div className="flex items-center gap-3 sm:gap-4 min-w-0 flex-1">
              <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-blue-600 dark:bg-blue-500 rounded-lg flex items-center justify-center shadow-lg flex-shrink-0">
                  <span className="text-white text-lg sm:text-xl">💰</span>
                </div>
                <div className="min-w-0">
                  <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white dark:text-white truncate">Inventory Valuation</h1>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 dark:text-gray-400 hidden sm:block">Inventory valuation and costing methods</p>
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
                <span className="hidden sm:inline">Add Valuation</span>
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
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400 dark:text-gray-400">Total Items</p>
                <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white dark:text-white">{valuationItems.length}</p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-500 dark:bg-blue-600 rounded-lg flex items-center justify-center">
                <Package className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 sm:p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400 dark:text-gray-400">Total Value</p>
                <p className="text-xl sm:text-2xl font-bold text-green-600 dark:text-green-400">{formatCurrency(valuationItems.reduce((sum, v) => sum + v.totalValue, 0))}</p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-500 dark:bg-green-600 rounded-lg flex items-center justify-center">
                <DollarSign className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 sm:p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400 dark:text-gray-400">Avg Value</p>
                <p className="text-xl sm:text-2xl font-bold text-purple-600 dark:text-purple-400">{formatCurrency(valuationItems.reduce((sum, v) => sum + v.totalValue, 0) / valuationItems.length)}</p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-500 dark:bg-purple-600 rounded-lg flex items-center justify-center">
                <BarChart3 className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 sm:p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400 dark:text-gray-400">Value Change</p>
                <p className="text-xl sm:text-2xl font-bold text-orange-600 dark:text-orange-400">{formatCurrency(valuationItems.reduce((sum, v) => sum + v.valueChange, 0))}</p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-orange-500 dark:bg-orange-600 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Valuation Methods */}
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg mb-6">
          <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Valuation Methods</h2>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {valuationMethods.map((method) => (
                <div key={method.id} className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium text-gray-900 dark:text-white">{method.name}</h3>
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getMethodColor(method.type)}`}>
                      {method.type.toUpperCase()}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{method.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500 dark:text-gray-400">Accuracy: {method.accuracy}%</span>
                    <span className={`text-sm ${method.isActive ? 'text-green-600' : 'text-gray-500 dark:text-gray-400'}`}>
                      {method.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Valuation Items */}
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg mb-6">
          <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Valuation Items</h2>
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
                <button 
                  onClick={generateReport}
                  className="flex items-center gap-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <BarChart3 className="w-4 h-4" />
                  Generate Report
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
                      placeholder="Search valuation items..."
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <div className="w-48">
                  <select
                    value={methodFilter}
                    onChange={(e) => setMethodFilter(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="all">All Methods</option>
                    {methods.map(method => (
                      <option key={method} value={method}>{method.toUpperCase()}</option>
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
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                    <option value="review">Review</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Items Display */}
            {viewMode === 'list' ? (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 dark:bg-gray-900/50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        <input
                          type="checkbox"
                          checked={selectedItems.length === valuationItems.length}
                          onChange={handleSelectAll}
                          className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Item</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Stock</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Unit Cost</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Total Value</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Method</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Value Change</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200/20">
                    {filteredItems.map((item) => (
                      <tr key={item.id} className="hover:bg-gray-50 dark:bg-gray-900/50 transition-colors">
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
                            <div className="text-sm font-medium text-gray-900 dark:text-white">{item.itemName}</div>
                            <div className="text-sm text-gray-500 dark:text-gray-400">{item.itemCode}</div>
                            <div className="text-sm text-gray-500 dark:text-gray-400">{item.category}</div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{item.currentStock}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{formatCurrency(item.unitCost)}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(item.totalValue)}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getMethodColor(item.valuationMethod)}`}>
                            {item.valuationMethod.toUpperCase()}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            {getValueChangeIcon(item.valueChange)}
                            <span className={`text-sm font-medium ${getValueChangeColor(item.valueChange)}`}>
                              {item.valueChange > 0 ? '+' : ''}{formatCurrency(item.valueChange)}
                            </span>
                            <span className={`text-xs ${getValueChangeColor(item.valueChange)}`}>
                              ({item.valueChange > 0 ? '+' : ''}{item.valueChangePercentage.toFixed(2)}%)
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            {getStatusIcon(item.status)}
                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(item.status)}`}>
                              {item.status.toUpperCase()}
                            </span>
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
                              onClick={() => runValuation(item.id)}
                              className="text-purple-600 hover:text-purple-900 p-1 rounded hover:bg-purple-50" 
                              title="Run Valuation"
                            >
                              <Calculator className="w-4 h-4" />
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
                  <div key={item.id} className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">{item.itemName}</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{item.itemCode}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{item.category}</p>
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
                        <span className="text-sm text-gray-600 dark:text-gray-400">Stock</span>
                        <span className="text-sm text-gray-900 dark:text-white">{item.currentStock}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Unit Cost</span>
                        <span className="text-sm text-gray-900 dark:text-white">{formatCurrency(item.unitCost)}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Total Value</span>
                        <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(item.totalValue)}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Method</span>
                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getMethodColor(item.valuationMethod)}`}>
                          {item.valuationMethod.toUpperCase()}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Value Change</span>
                        <div className="flex items-center gap-1">
                          {getValueChangeIcon(item.valueChange)}
                          <span className={`text-sm font-medium ${getValueChangeColor(item.valueChange)}`}>
                            {item.valueChange > 0 ? '+' : ''}{formatCurrency(item.valueChange)}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500 dark:text-gray-400">Updated: {formatDate(item.lastValuation)}</span>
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
                          onClick={() => runValuation(item.id)}
                          className="p-2 text-gray-400 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors" 
                          title="Run Valuation"
                        >
                          <Calculator className="w-4 h-4" />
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
                      Run Valuation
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
                Showing 1-{filteredItems.length} of {valuationItems.length} items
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
              
        {/* Add/Edit Valuation Form */}
        {showAddForm && (
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg">
            <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {editingItem ? 'Edit Valuation Item' : 'Add New Valuation Item'}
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
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Valuation Method</label>
                  <select 
                    defaultValue={editingItem?.valuationMethod || ''}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select Method</option>
                    {methods.map(method => (
                      <option key={method} value={method}>{method.toUpperCase()}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Unit Cost</label>
                  <input
                    type="number"
                    defaultValue={editingItem?.unitCost || ''}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter unit cost"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Current Stock</label>
                  <input
                    type="number"
                    defaultValue={editingItem?.currentStock || ''}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter current stock"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Previous Value</label>
                  <input
                    type="number"
                    defaultValue={editingItem?.previousValue || ''}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter previous value"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Status</label>
                  <select 
                    defaultValue={editingItem?.status || 'active'}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                    <option value="review">Review</option>
                  </select>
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
                  {editingItem ? 'Update Valuation' : 'Add Valuation'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Report Modal */}
        {showReport && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl shadow-lg max-w-4xl w-full mx-4 max-h-[80vh] overflow-y-auto">
              <div className="px-6 py-4 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Valuation Report</h2>
                  <button
                    onClick={() => setShowReport(false)}
                    className="text-gray-400 hover:text-gray-600 dark:text-gray-400"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div className="bg-blue-50 rounded-lg p-4">
                    <h3 className="font-medium text-gray-900 dark:text-white mb-2">Total Inventory Value</h3>
                    <p className="text-2xl font-bold text-blue-600">{formatCurrency(valuationItems.reduce((sum, v) => sum + v.totalValue, 0))}</p>
                  </div>
                  <div className="bg-green-50 rounded-lg p-4">
                    <h3 className="font-medium text-gray-900 dark:text-white mb-2">Total Items</h3>
                    <p className="text-2xl font-bold text-green-600">{valuationItems.length}</p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h3 className="font-medium text-gray-900 dark:text-white">Top Valued Items</h3>
                  {valuationItems
                    .sort((a, b) => b.totalValue - a.totalValue)
                    .slice(0, 5)
                    .map((item, index) => (
                      <div key={item.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <span className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-medium">
                            {index + 1}
                          </span>
                          <div>
                            <div className="font-medium text-gray-900 dark:text-white">{item.itemName}</div>
                            <div className="text-sm text-gray-500 dark:text-gray-400">{item.itemCode}</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-medium text-gray-900 dark:text-white">{formatCurrency(item.totalValue)}</div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">Stock: {item.currentStock}</div>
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