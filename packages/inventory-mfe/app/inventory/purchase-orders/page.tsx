'use client'

import { useState, useEffect } from 'react'
import { Link, Plus, Search, Download, RefreshCw, Eye, Edit, Trash2, FileText, CheckCircle, AlertTriangle, Clock, X, Filter, ArrowRight, Settings, BarChart3, Package, User, Calendar, DollarSign, Truck, Building } from 'lucide-react'

interface PurchaseOrder {
  id: string
  poNumber: string
  supplierId: string
  supplierName: string
  supplierEmail: string
  supplierPhone: string
  status: 'draft' | 'sent' | 'acknowledged' | 'partial' | 'completed' | 'cancelled'
  priority: 'low' | 'medium' | 'high' | 'urgent'
  orderDate: string
  expectedDate: string
  receivedDate: string
  totalAmount: number
  taxAmount: number
  discountAmount: number
  finalAmount: number
  currency: string
  paymentTerms: string
  shippingTerms: string
  notes: string
  createdBy: string
  approvedBy: string
  approvedDate: string
  lastModified: string
}

interface PurchaseOrderItem {
  id: string
  poId: string
  itemId: string
  itemName: string
  itemCode: string
  description: string
  quantity: number
  receivedQuantity: number
  pendingQuantity: number
  unitPrice: number
  totalPrice: number
  taxRate: number
  taxAmount: number
  discountRate: number
  discountAmount: number
  finalPrice: number
  status: 'pending' | 'partial' | 'received' | 'cancelled'
  notes: string
}

interface PurchaseOrderApproval {
  id: string
  poId: string
  approverId: string
  approverName: string
  level: number
  status: 'pending' | 'approved' | 'rejected'
  comments: string
  approvalDate: string
  dueDate: string
}

export default function PurchaseOrderManagement() {
  const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrder[]>([])
  const [poItems, setPoItems] = useState<PurchaseOrderItem[]>([])
  const [approvals, setApprovals] = useState<PurchaseOrderApproval[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [priorityFilter, setPriorityFilter] = useState('all')
  const [selectedOrders, setSelectedOrders] = useState<string[]>([])
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingOrder, setEditingOrder] = useState<PurchaseOrder | null>(null)
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list')
  const [showItems, setShowItems] = useState(false)
  const [selectedPoId, setSelectedPoId] = useState<string | null>(null)

  // Mock data
  useEffect(() => {
    const mockPurchaseOrders: PurchaseOrder[] = [
      {
        id: '1',
        poNumber: 'PO-2024-001',
        supplierId: 'SUP001',
        supplierName: 'Tech Solutions Ltd',
        supplierEmail: 'orders@techsolutions.com',
        supplierPhone: '+91-9876543210',
        status: 'sent',
        priority: 'high',
        orderDate: '2024-01-15',
        expectedDate: '2024-01-25',
        receivedDate: '',
        totalAmount: 500000,
        taxAmount: 90000,
        discountAmount: 25000,
        finalAmount: 565000,
        currency: 'INR',
        paymentTerms: 'Net 30',
        shippingTerms: 'FOB',
        notes: 'Urgent order for new project',
        createdBy: 'Rajesh Kumar',
        approvedBy: 'Manager',
        approvedDate: '2024-01-15',
        lastModified: '2024-01-15T10:30:00Z'
      },
      {
        id: '2',
        poNumber: 'PO-2024-002',
        supplierId: 'SUP002',
        supplierName: 'Office Depot',
        supplierEmail: 'orders@officedepot.com',
        supplierPhone: '+91-9876543211',
        status: 'partial',
        priority: 'medium',
        orderDate: '2024-01-10',
        expectedDate: '2024-01-20',
        receivedDate: '2024-01-18',
        totalAmount: 150000,
        taxAmount: 27000,
        discountAmount: 5000,
        finalAmount: 172000,
        currency: 'INR',
        paymentTerms: 'Net 15',
        shippingTerms: 'CIF',
        notes: 'Office supplies order',
        createdBy: 'Priya Sharma',
        approvedBy: 'Admin',
        approvedDate: '2024-01-10',
        lastModified: '2024-01-18T14:20:00Z'
      },
      {
        id: '3',
        poNumber: 'PO-2024-003',
        supplierId: 'SUP003',
        supplierName: 'Global Electronics',
        supplierEmail: 'orders@globalelectronics.com',
        supplierPhone: '+91-9876543212',
        status: 'draft',
        priority: 'low',
        orderDate: '2024-01-20',
        expectedDate: '2024-02-05',
        receivedDate: '',
        totalAmount: 300000,
        taxAmount: 54000,
        discountAmount: 15000,
        finalAmount: 339000,
        currency: 'INR',
        paymentTerms: 'Net 45',
        shippingTerms: 'FOB',
        notes: 'Electronics equipment',
        createdBy: 'Amit Patel',
        approvedBy: '',
        approvedDate: '',
        lastModified: '2024-01-20T16:45:00Z'
      }
    ]
    setPurchaseOrders(mockPurchaseOrders)

    const mockPoItems: PurchaseOrderItem[] = [
      {
        id: '1',
        poId: '1',
        itemId: 'ITEM001',
        itemName: 'Laptop Dell XPS 13',
        itemCode: 'LP-DELL-XPS13',
        description: 'High-performance laptop for development',
        quantity: 10,
        receivedQuantity: 0,
        pendingQuantity: 10,
        unitPrice: 50000,
        totalPrice: 500000,
        taxRate: 18,
        taxAmount: 90000,
        discountRate: 5,
        discountAmount: 25000,
        finalPrice: 565000,
        status: 'pending',
        notes: 'Urgent delivery required'
      },
      {
        id: '2',
        poId: '2',
        itemId: 'ITEM002',
        itemName: 'Office Chair',
        itemCode: 'OC-CHAIR-001',
        description: 'Ergonomic office chair',
        quantity: 25,
        receivedQuantity: 15,
        pendingQuantity: 10,
        unitPrice: 5000,
        totalPrice: 125000,
        taxRate: 18,
        taxAmount: 22500,
        discountRate: 2,
        discountAmount: 2500,
        finalPrice: 145000,
        status: 'partial',
        notes: 'Remaining chairs pending'
      }
    ]
    setPoItems(mockPoItems)

    const mockApprovals: PurchaseOrderApproval[] = [
      {
        id: '1',
        poId: '1',
        approverId: 'MGR001',
        approverName: 'Manager',
        level: 1,
        status: 'approved',
        comments: 'Approved for urgent project',
        approvalDate: '2024-01-15',
        dueDate: '2024-01-17'
      }
    ]
    setApprovals(mockApprovals)
  }, [])

  const handleRefresh = async () => {
    setIsRefreshing(true)
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsRefreshing(false)
  }

  const handleSearch = (term: string) => {
    setSearchTerm(term)
  }

  const handleSelectOrder = (id: string) => {
    setSelectedOrders(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    )
  }

  const handleSelectAll = () => {
    if (selectedOrders.length === purchaseOrders.length) {
      setSelectedOrders([])
    } else {
      setSelectedOrders(purchaseOrders.map(order => order.id))
    }
  }

  const handleDeleteOrder = (id: string) => {
    if (confirm('Are you sure you want to delete this purchase order?')) {
      setPurchaseOrders(prev => prev.filter(order => order.id !== id))
    }
  }

  const handleEditOrder = (order: PurchaseOrder) => {
    setEditingOrder(order)
    setShowAddForm(true)
  }

  const handleViewItems = (poId: string) => {
    setSelectedPoId(poId)
    setShowItems(true)
  }

  const approveOrder = (id: string) => {
    console.log(`Approving purchase order: ${id}`)
    // Implement approval logic
  }

  const sendOrder = (id: string) => {
    console.log(`Sending purchase order: ${id}`)
    // Implement send logic
  }

  const receiveOrder = (id: string) => {
    console.log(`Receiving purchase order: ${id}`)
    // Implement receive logic
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'draft':
        return 'bg-gray-100 text-gray-800'
      case 'sent':
        return 'bg-blue-100 text-blue-800'
      case 'acknowledged':
        return 'bg-yellow-100 text-yellow-800'
      case 'partial':
        return 'bg-orange-100 text-orange-800'
      case 'completed':
        return 'bg-green-100 text-green-800'
      case 'cancelled':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'draft':
        return <FileText className="w-4 h-4 text-gray-500" />
      case 'sent':
        return <Truck className="w-4 h-4 text-blue-500" />
      case 'acknowledged':
        return <CheckCircle className="w-4 h-4 text-yellow-500" />
      case 'partial':
        return <Clock className="w-4 h-4 text-orange-500" />
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case 'cancelled':
        return <X className="w-4 h-4 text-red-500" />
      default:
        return <FileText className="w-4 h-4 text-gray-500" />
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

  const filteredOrders = purchaseOrders.filter(order => {
    const matchesSearch = order.poNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.supplierName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.createdBy.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter
    const matchesPriority = priorityFilter === 'all' || order.priority === priorityFilter
    
    return matchesSearch && matchesStatus && matchesPriority
  })

  const priorities = ['low', 'medium', 'high', 'urgent']

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 backdrop-blur-sm border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 py-4 sm:py-0 sm:h-16">
            <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-blue-600 dark:bg-blue-500 rounded-lg flex items-center justify-center shadow-lg flex-shrink-0">
                <span className="text-white text-lg sm:text-xl">📋</span>
              </div>
              <div className="min-w-0">
                <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 dark:text-white truncate">Purchase Orders</h1>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 hidden sm:block">Manage purchase orders and procurement</p>
              </div>
            </div>
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                onClick={handleRefresh}
                disabled={isRefreshing}
                className="flex items-center gap-1 sm:gap-2 px-3 sm:px-4 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
              >
                <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
                <span className="hidden sm:inline">{isRefreshing ? 'Refreshing...' : 'Refresh'}</span>
              </button>
              <button
                onClick={() => setShowAddForm(true)}
                className="flex items-center gap-1 sm:gap-2 px-3 sm:px-4 py-2 bg-green-600 dark:bg-green-500 text-white rounded-lg hover:bg-green-700 dark:hover:bg-green-600 transition-colors text-sm sm:text-base"
              >
                <Plus className="w-4 h-4" />
                <span className="hidden sm:inline">New PO</span>
                <span className="sm:hidden">New</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-6">
        {/* Stats Overview */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 mb-4 sm:mb-8">
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 sm:p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">Total POs</p>
                <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">{purchaseOrders.length}</p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-500 dark:bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <FileText className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 sm:p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">Pending</p>
                <p className="text-xl sm:text-2xl font-bold text-yellow-600 dark:text-yellow-400">{purchaseOrders.filter(po => po.status === 'sent' || po.status === 'acknowledged').length}</p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-yellow-500 dark:bg-yellow-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <Clock className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 sm:p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">Completed</p>
                <p className="text-xl sm:text-2xl font-bold text-green-600 dark:text-green-400">{purchaseOrders.filter(po => po.status === 'completed').length}</p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-500 dark:bg-green-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 sm:p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">Total Value</p>
                <p className="text-xl sm:text-2xl font-bold text-purple-600 dark:text-purple-400">{formatCurrency(purchaseOrders.reduce((sum, po) => sum + po.finalAmount, 0))}</p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-500 dark:bg-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <DollarSign className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Purchase Orders List */}
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg mb-4 sm:mb-6">
          <div className="px-3 sm:px-4 lg:px-6 py-3 sm:py-4 border-b border-gray-200 dark:border-gray-700">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
              <h2 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">Purchase Orders</h2>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 sm:gap-2 bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
                  <button
                    onClick={() => setViewMode('list')}
                    className={`px-2 sm:px-3 py-1 rounded text-xs sm:text-sm transition-colors ${
                      viewMode === 'list' ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow-sm' : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
                    }`}
                  >
                    <span className="hidden sm:inline">List View</span>
                    <span className="sm:hidden">List</span>
                  </button>
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`px-2 sm:px-3 py-1 rounded text-xs sm:text-sm transition-colors ${
                      viewMode === 'grid' ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow-sm' : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
                    }`}
                  >
                    <span className="hidden sm:inline">Grid View</span>
                    <span className="sm:hidden">Grid</span>
                  </button>
                </div>
                <button className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors text-sm">
                  <Filter className="w-4 h-4" />
                  <span className="hidden sm:inline">Filter</span>
                </button>
                <button className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors text-sm">
                  <Download className="w-4 h-4" />
                  <span className="hidden sm:inline">Export</span>
                </button>
              </div>
            </div>
          </div>
          
          <div className="p-4 sm:p-6">
            {/* Search and Filters */}
            <div className="mb-4 sm:mb-6 space-y-3 sm:space-y-4">
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500 w-4 h-4 sm:w-5 sm:h-5" />
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={(e) => handleSearch(e.target.value)}
                      placeholder="Search purchase orders..."
                      className="w-full pl-9 sm:pl-10 pr-4 py-2 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <div className="w-full sm:w-48">
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="all">All Status</option>
                    <option value="draft">Draft</option>
                    <option value="sent">Sent</option>
                    <option value="acknowledged">Acknowledged</option>
                    <option value="partial">Partial</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
                <div className="w-full sm:w-48">
                  <select
                    value={priorityFilter}
                    onChange={(e) => setPriorityFilter(e.target.value)}
                    className="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="all">All Priority</option>
                    {priorities.map(priority => (
                      <option key={priority} value={priority}>{priority.charAt(0).toUpperCase() + priority.slice(1)}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Orders Display */}
            {viewMode === 'list' ? (
              <div className="overflow-x-auto -mx-4 sm:mx-0">
                <div className="inline-block min-w-full align-middle px-4 sm:px-0">
                  <div className="overflow-hidden">
                    <table className="w-full min-w-[800px] divide-y divide-gray-200 dark:divide-gray-700">
                  <thead className="bg-gray-50 dark:bg-gray-900/50">
                    <tr>
                      <th className="px-3 sm:px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        <input
                          type="checkbox"
                          checked={selectedOrders.length === purchaseOrders.length}
                          onChange={handleSelectAll}
                          className="rounded border-gray-300 dark:border-gray-600 text-blue-600 dark:text-blue-400 focus:ring-blue-500"
                        />
                      </th>
                      <th className="px-3 sm:px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">PO Number</th>
                      <th className="px-3 sm:px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider hidden sm:table-cell">Supplier</th>
                      <th className="px-3 sm:px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                      <th className="px-3 sm:px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider hidden md:table-cell">Priority</th>
                      <th className="px-3 sm:px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Amount</th>
                      <th className="px-3 sm:px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider hidden lg:table-cell">Order Date</th>
                      <th className="px-3 sm:px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider hidden lg:table-cell">Expected</th>
                      <th className="px-3 sm:px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                    {filteredOrders.map((order) => (
                      <tr key={order.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                        <td className="px-3 sm:px-4 lg:px-6 py-4 whitespace-nowrap">
                          <input
                            type="checkbox"
                            checked={selectedOrders.includes(order.id)}
                            onChange={() => handleSelectOrder(order.id)}
                            className="rounded border-gray-300 dark:border-gray-600 text-blue-600 dark:text-blue-400 focus:ring-blue-500"
                          />
                        </td>
                        <td className="px-3 sm:px-4 lg:px-6 py-4 whitespace-nowrap">
                          <div>
                            <div className="text-sm font-medium text-gray-900 dark:text-white">{order.poNumber}</div>
                            <div className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1">
                              <span className="sm:hidden">{order.supplierName}</span>
                              <span className="hidden sm:inline">Created by: {order.createdBy}</span>
                            </div>
                          </div>
                        </td>
                        <td className="px-3 sm:px-4 lg:px-6 py-4 whitespace-nowrap hidden sm:table-cell">
                          <div>
                            <div className="text-sm font-medium text-gray-900 dark:text-white">{order.supplierName}</div>
                            <div className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">{order.supplierEmail}</div>
                          </div>
                        </td>
                        <td className="px-3 sm:px-4 lg:px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            {getStatusIcon(order.status)}
                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(order.status)}`}>
                              {order.status.toUpperCase()}
                            </span>
                          </div>
                        </td>
                        <td className="px-3 sm:px-4 lg:px-6 py-4 whitespace-nowrap hidden md:table-cell">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getPriorityColor(order.priority)}`}>
                            {order.priority.toUpperCase()}
                          </span>
                        </td>
                        <td className="px-3 sm:px-4 lg:px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(order.finalAmount)}</td>
                        <td className="px-3 sm:px-4 lg:px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400 hidden lg:table-cell">{formatDate(order.orderDate)}</td>
                        <td className="px-3 sm:px-4 lg:px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400 hidden lg:table-cell">{formatDate(order.expectedDate)}</td>
                        <td className="px-3 sm:px-4 lg:px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex items-center gap-1 sm:gap-2">
                            <button className="text-blue-600 dark:text-blue-400 hover:text-blue-900 dark:hover:text-blue-300 p-1 rounded hover:bg-blue-50 dark:hover:bg-blue-900/20" title="View">
                              <Eye className="w-4 h-4" />
                            </button>
                            <button 
                              onClick={() => handleEditOrder(order)}
                              className="text-green-600 dark:text-green-400 hover:text-green-900 dark:hover:text-green-300 p-1 rounded hover:bg-green-50 dark:hover:bg-green-900/20" 
                              title="Edit"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button 
                              onClick={() => handleViewItems(order.id)}
                              className="text-purple-600 dark:text-purple-400 hover:text-purple-900 dark:hover:text-purple-300 p-1 rounded hover:bg-purple-50 dark:hover:bg-purple-900/20 hidden sm:inline-flex items-center" 
                              title="View Items"
                            >
                              <Package className="w-4 h-4" />
                            </button>
                            {order.status === 'draft' && (
                              <button 
                                onClick={() => sendOrder(order.id)}
                                className="text-blue-600 dark:text-blue-400 hover:text-blue-900 dark:hover:text-blue-300 p-1 rounded hover:bg-blue-50 dark:hover:bg-blue-900/20 hidden sm:inline-flex items-center" 
                                title="Send"
                              >
                                <Truck className="w-4 h-4" />
                              </button>
                            )}
                            {order.status === 'sent' && (
                              <button 
                                onClick={() => receiveOrder(order.id)}
                                className="text-green-600 dark:text-green-400 hover:text-green-900 dark:hover:text-green-300 p-1 rounded hover:bg-green-50 dark:hover:bg-green-900/20 hidden sm:inline-flex items-center" 
                                title="Receive"
                              >
                                <CheckCircle className="w-4 h-4" />
                              </button>
                            )}
                            <button 
                              onClick={() => handleDeleteOrder(order.id)}
                              className="text-red-600 dark:text-red-400 hover:text-red-900 dark:hover:text-red-300 p-1 rounded hover:bg-red-50 dark:hover:bg-red-900/20" 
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
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {filteredOrders.map((order) => (
                  <div key={order.id} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 sm:p-6 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-3 sm:mb-4">
                      <div className="min-w-0 flex-1">
                        <h3 className="text-sm sm:text-base font-semibold text-gray-900 dark:text-white truncate">{order.poNumber}</h3>
                        <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 truncate">{order.supplierName}</p>
                        <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 hidden sm:block">Created by: {order.createdBy}</p>
                      </div>
                      <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0 ml-2">
                        {getStatusIcon(order.status)}
                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(order.status)}`}>
                          <span className="hidden sm:inline">{order.status.toUpperCase()}</span>
                          <span className="sm:hidden">{order.status.charAt(0).toUpperCase()}</span>
                        </span>
                      </div>
                    </div>
                    
                    <div className="space-y-2 sm:space-y-3 mb-3 sm:mb-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Amount</span>
                        <span className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(order.finalAmount)}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Priority</span>
                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getPriorityColor(order.priority)}`}>
                          {order.priority.toUpperCase()}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Order Date</span>
                        <span className="text-xs sm:text-sm text-gray-900 dark:text-white">{formatDate(order.orderDate)}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Expected</span>
                        <span className="text-xs sm:text-sm text-gray-900 dark:text-white">{formatDate(order.expectedDate)}</span>
                      </div>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-0 pt-3 sm:pt-0 border-t border-gray-200 dark:border-gray-700 sm:border-t-0">
                      <span className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 truncate w-full sm:w-auto">Payment: {order.paymentTerms}</span>
                      <div className="flex items-center gap-1 sm:gap-2 w-full sm:w-auto justify-end sm:justify-start">
                        <button className="p-1.5 sm:p-2 text-gray-400 dark:text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors" title="View">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleEditOrder(order)}
                          className="p-1.5 sm:p-2 text-gray-400 dark:text-gray-500 hover:text-green-600 dark:hover:text-green-400 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-lg transition-colors" 
                          title="Edit"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleViewItems(order.id)}
                          className="p-1.5 sm:p-2 text-gray-400 dark:text-gray-500 hover:text-purple-600 dark:hover:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/20 rounded-lg transition-colors" 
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
            {selectedOrders.length > 0 && (
              <div className="mt-4 p-3 sm:p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
                  <span className="text-xs sm:text-sm font-medium text-blue-900 dark:text-blue-200">
                    {selectedOrders.length} orders selected
                  </span>
                  <div className="flex flex-wrap gap-2">
                    <button className="px-3 py-1.5 text-xs sm:text-sm bg-blue-600 dark:bg-blue-500 text-white rounded hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors">
                      Send
                    </button>
                    <button className="px-3 py-1.5 text-xs sm:text-sm bg-green-600 dark:bg-green-500 text-white rounded hover:bg-green-700 dark:hover:bg-green-600 transition-colors">
                      Approve
                    </button>
                    <button className="px-3 py-1.5 text-xs sm:text-sm bg-red-600 dark:bg-red-500 text-white rounded hover:bg-red-700 dark:hover:bg-red-600 transition-colors">
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Pagination */}
            <div className="mt-4 sm:mt-6 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
              <div className="text-xs sm:text-sm text-gray-700 dark:text-gray-300">
                Showing 1-{filteredOrders.length} of {purchaseOrders.length} orders
              </div>
              <div className="flex items-center gap-1 sm:gap-2">
                <button className="px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 disabled:opacity-50 disabled:cursor-not-allowed">
                  <span className="hidden sm:inline">Previous</span>
                  <span className="sm:hidden">Prev</span>
                </button>
                <button className="px-2 sm:px-3 py-1.5 sm:py-2 bg-blue-600 dark:bg-blue-500 text-white rounded text-xs sm:text-sm">1</button>
                <button className="px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hidden sm:inline-block">2</button>
                <button className="px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hidden sm:inline-block">3</button>
                <button className="px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200">Next</button>
              </div>
            </div>
          </div>
        </div>

        {/* Add/Edit Purchase Order Form */}
        {showAddForm && (
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg mt-4 sm:mt-6">
            <div className="px-3 sm:px-4 lg:px-6 py-3 sm:py-4 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <h2 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">
                  {editingOrder ? 'Edit Purchase Order' : 'Add New Purchase Order'}
                </h2>
                <button
                  onClick={() => {
                    setShowAddForm(false)
                    setEditingOrder(null)
                  }}
                  className="text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300"
                >
                  <X className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>
              </div>
            </div>
            <div className="p-4 sm:p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    PO Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    defaultValue={editingOrder?.poNumber || ''}
                    className="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter PO number"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Supplier <span className="text-red-500">*</span>
                  </label>
                  <select className="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option value="">Select Supplier</option>
                    <option value="SUP001">Tech Solutions Ltd</option>
                    <option value="SUP002">Office Depot</option>
                    <option value="SUP003">Global Electronics</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Priority</label>
                  <select 
                    defaultValue={editingOrder?.priority || 'medium'}
                    className="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {priorities.map(priority => (
                      <option key={priority} value={priority}>{priority.charAt(0).toUpperCase() + priority.slice(1)}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Order Date</label>
                  <input
                    type="date"
                    defaultValue={editingOrder?.orderDate || ''}
                    className="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Expected Date</label>
                  <input
                    type="date"
                    defaultValue={editingOrder?.expectedDate || ''}
                    className="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Payment Terms</label>
                  <select 
                    defaultValue={editingOrder?.paymentTerms || ''}
                    className="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select Payment Terms</option>
                    <option value="Net 15">Net 15</option>
                    <option value="Net 30">Net 30</option>
                    <option value="Net 45">Net 45</option>
                    <option value="Cash">Cash</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Shipping Terms</label>
                  <select 
                    defaultValue={editingOrder?.shippingTerms || ''}
                    className="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select Shipping Terms</option>
                    <option value="FOB">FOB</option>
                    <option value="CIF">CIF</option>
                    <option value="EXW">EXW</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Currency</label>
                  <select 
                    defaultValue={editingOrder?.currency || 'INR'}
                    className="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="INR">INR</option>
                    <option value="USD">USD</option>
                    <option value="EUR">EUR</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Notes</label>
                  <textarea
                    rows={3}
                    defaultValue={editingOrder?.notes || ''}
                    className="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter notes"
                  />
                </div>
              </div>
              <div className="mt-4 sm:mt-6 flex flex-col sm:flex-row justify-end gap-3 sm:gap-4">
                <button
                  onClick={() => {
                    setShowAddForm(false)
                    setEditingOrder(null)
                  }}
                  className="px-4 sm:px-6 py-2.5 sm:py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors text-sm sm:text-base text-center"
                >
                  Cancel
                </button>
                <button className="px-4 sm:px-6 py-2.5 sm:py-2 bg-green-600 dark:bg-green-500 text-white rounded-lg hover:bg-green-700 dark:hover:bg-green-600 transition-colors text-sm sm:text-base text-center">
                  <span className="hidden sm:inline">{editingOrder ? 'Update Purchase Order' : 'Add Purchase Order'}</span>
                  <span className="sm:hidden">{editingOrder ? 'Update' : 'Add'}</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Items Modal */}
        {showItems && (
          <div className="fixed inset-0 bg-black bg-opacity-50 dark:bg-opacity-70 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg max-w-4xl w-full max-h-[80vh] overflow-y-auto">
              <div className="px-4 sm:px-6 py-3 sm:py-4 border-b border-gray-200 dark:border-gray-700 sticky top-0 bg-white dark:bg-gray-800 z-10">
                <div className="flex items-center justify-between">
                  <h2 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">Purchase Order Items</h2>
                  <button
                    onClick={() => setShowItems(false)}
                    className="text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300"
                  >
                    <X className="w-5 h-5 sm:w-6 sm:h-6" />
                  </button>
                </div>
              </div>
              <div className="p-4 sm:p-6">
                <div className="space-y-3 sm:space-y-4">
                  {poItems.filter(item => item.poId === selectedPoId).map((item) => (
                    <div key={item.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 p-3 sm:p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                      <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
                        <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Package className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-sm sm:text-base font-medium text-gray-900 dark:text-white truncate">{item.itemName}</div>
                          <div className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">{item.itemCode}</div>
                          <div className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 truncate">{item.description}</div>
                        </div>
                      </div>
                      <div className="text-left sm:text-right flex-shrink-0">
                        <div className="text-sm sm:text-base font-medium text-gray-900 dark:text-white">{formatCurrency(item.finalPrice)}</div>
                        <div className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">Qty: {item.quantity}</div>
                        <div className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">Received: {item.receivedQuantity}</div>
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