'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '../../../components/layout/AdminLayout'
import DataGrid from '../../../components/shared/DataGrid'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Badge } from '../../../components/ui/badge'
import { Input } from '../../../components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../../components/ui/select'
import {
  ShoppingCart,
  Plus,
  Download,
  Upload,
  TrendingUp,
  DollarSign,
  Package,
  Truck,
  CheckCircle,
  Clock,
  AlertTriangle,
  Building2,
  FileText,
  Edit,
  Eye,
  Check,
  X,
  Search,
  Filter,
  RefreshCw,
  MoreVertical,
  Printer,
  Mail,
  Calendar
} from 'lucide-react'
import { procurementApi, PurchaseOrder, PurchaseOrderStats, PurchaseOrderFilters } from '../../../lib/procurement-api'

export default function PurchaseOrdersPage() {
  const router = useRouter()
  const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrder[]>([])
  const [stats, setStats] = useState<PurchaseOrderStats>({
    totalPOs: 0,
    pendingApproval: 0,
    approved: 0,
    received: 0,
    totalValue: 0,
    avgPOValue: 0,
    onTimeDelivery: 0
  })
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [activeTab, setActiveTab] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [priorityFilter, setPriorityFilter] = useState<string>('all')
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 25,
    total: 0,
    totalPages: 0
  })

  // Update status filter when tab changes
  useEffect(() => {
    if (activeTab === 'pending') {
      setStatusFilter('Pending')
    } else if (activeTab === 'approved') {
      setStatusFilter('Approved')
    } else if (activeTab === 'received') {
      setStatusFilter('Received')
    } else {
      setStatusFilter('all')
    }
  }, [activeTab])

  const fetchPurchaseOrders = useCallback(async () => {
    try {
      setLoading(true)
      const filters: PurchaseOrderFilters = {
        page: pagination.page,
        limit: pagination.limit,
        search: searchTerm || undefined,
        status: statusFilter !== 'all' ? statusFilter : undefined,
        priority: priorityFilter !== 'all' ? priorityFilter : undefined,
      }

      const response = await procurementApi.getPurchaseOrders(filters)
      setPurchaseOrders(response.data || [])
      setPagination(prev => ({
        ...prev,
        total: response.pagination.total,
        totalPages: response.pagination.totalPages
      }))
    } catch (error) {
      console.error('Error fetching purchase orders:', error)
      // Fallback to empty array on error
      setPurchaseOrders([])
    } finally {
      setLoading(false)
    }
  }, [searchTerm, statusFilter, priorityFilter, pagination.page, pagination.limit])

  // Fetch data from backend
  useEffect(() => {
    fetchPurchaseOrders()
    fetchStats()
  }, [fetchPurchaseOrders])

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      setPagination(prev => ({ ...prev, page: 1 }))
    }, 500)

    return () => clearTimeout(timer)
  }, [searchTerm])

  const fetchStats = async () => {
    try {
      const statsData = await procurementApi.getPurchaseOrderStats()
      setStats(statsData)
    } catch (error) {
      console.error('Error fetching stats:', error)
      // Keep default stats on error
    }
  }

  const handleRefresh = async () => {
    setRefreshing(true)
    await Promise.all([fetchPurchaseOrders(), fetchStats()])
    setRefreshing(false)
  }

  const handleCreateNew = () => {
    router.push('/procurement/purchase-orders/create')
  }

  const handleView = (id: string) => {
    router.push(`/procurement/purchase-orders/${id}`)
  }

  const handleEdit = (id: string) => {
    router.push(`/procurement/purchase-orders/${id}/edit`)
  }

  const handleApprove = async (id: string) => {
    try {
      await procurementApi.approvePurchaseOrder(id)
      await fetchPurchaseOrders()
      await fetchStats()
    } catch (error) {
      console.error('Error approving purchase order:', error)
      alert('Failed to approve purchase order')
    }
  }

  const handleReceive = async (id: string) => {
    try {
      await procurementApi.receivePurchaseOrder(id)
      await fetchPurchaseOrders()
      await fetchStats()
    } catch (error) {
      console.error('Error receiving purchase order:', error)
      alert('Failed to receive purchase order')
    }
  }

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this purchase order?')) {
      try {
        await procurementApi.deletePurchaseOrder(id)
        await fetchPurchaseOrders()
        await fetchStats()
      } catch (error) {
        console.error('Error deleting purchase order:', error)
        alert('Failed to delete purchase order')
      }
    }
  }

  const handleExport = async (format: 'excel' | 'pdf' = 'excel') => {
    try {
      const filters: PurchaseOrderFilters = {
        search: searchTerm || undefined,
        status: statusFilter !== 'all' ? statusFilter : undefined,
        priority: priorityFilter !== 'all' ? priorityFilter : undefined,
      }
      const blob = await procurementApi.exportPurchaseOrders(filters, format)
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `purchase-orders.${format === 'excel' ? 'xlsx' : 'pdf'}`
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
    } catch (error) {
      console.error('Error exporting purchase orders:', error)
      alert('Failed to export purchase orders')
    }
  }

  const getStatusBadge = (status: string) => {
    const styles: Record<string, string> = {
      'Draft': 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400',
      'Pending': 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
      'Approved': 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
      'Ordered': 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
      'Received': 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
      'Cancelled': 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
    }
    const labels: Record<string, string> = {
      'Draft': 'Draft',
      'Pending': 'Pending',
      'Approved': 'Approved',
      'Ordered': 'Ordered',
      'Received': 'Received',
      'Cancelled': 'Cancelled'
    }
    return (
      <Badge className={styles[status] || styles['Draft']}>
        {labels[status] || status}
      </Badge>
    )
  }

  const getPriorityBadge = (priority?: string) => {
    if (!priority) return null
    const styles: Record<string, string> = {
      'Low': 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-200',
      'Medium': 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
      'High': 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
      'Critical': 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
    }
    return (
      <Badge variant="outline" className={`text-xs ${styles[priority] || styles['Medium']}`}>
        {priority}
      </Badge>
    )
  }

  // Orders are already filtered by backend API based on statusFilter
  // No need for additional client-side filtering
  const filteredOrders = purchaseOrders

  const columns = [
    {
      key: 'orderNumber',
      header: 'PO Number',
      sortable: true,
      render: (value: string, row: PurchaseOrder) => (
        <div>
          <div className="font-semibold text-gray-900 dark:text-white cursor-pointer hover:text-blue-600 dark:hover:text-blue-400 transition-colors" onClick={() => handleView(row.id)}>
            {value}
          </div>
          {row.reference && (
            <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">Ref: {row.reference}</div>
          )}
        </div>
      )
    },
    {
      key: 'supplierName',
      header: 'Vendor/Supplier',
      sortable: true,
      render: (value: string, row: PurchaseOrder) => (
        <div>
          <div className="flex items-center gap-2">
            <Building2 className="h-4 w-4 text-blue-600 dark:text-blue-400" />
            <span className="font-semibold text-gray-900 dark:text-white">{value || 'N/A'}</span>
          </div>
          {getPriorityBadge(row.priority)}
        </div>
      )
    },
    {
      key: 'orderDate',
      header: 'Order Date',
      sortable: true,
      render: (value: string) => (
        <div className="text-sm text-gray-700 dark:text-gray-200">
          {value ? new Date(value).toLocaleDateString('en-IN') : 'N/A'}
        </div>
      )
    },
    {
      key: 'expectedDate',
      header: 'Expected Date',
      sortable: true,
      render: (value: string | undefined, row: PurchaseOrder) => {
        const isOverdue = value && new Date(value) < new Date() && row.status !== 'Received'
        return (
          <div className={`text-sm font-semibold ${isOverdue ? 'text-red-600 dark:text-red-400' : 'text-gray-700 dark:text-gray-200'}`}>
            {value ? new Date(value).toLocaleDateString('en-IN') : 'N/A'}
            {isOverdue && <AlertTriangle className="h-3 w-3 inline-block ml-1" />}
          </div>
        )
      }
    },
    {
      key: 'itemsCount',
      header: 'Items',
      sortable: true,
      render: (value: number | undefined, row: PurchaseOrder) => (
        <div className="flex items-center gap-2">
          <Package className="h-4 w-4 text-purple-600 dark:text-purple-400" />
          <span className="font-semibold text-gray-900 dark:text-white">{value || row.items?.length || 0}</span>
        </div>
      )
    },
    {
      key: 'totalAmount',
      header: 'Amount',
      sortable: true,
      render: (value: number, row: PurchaseOrder) => (
        <div>
          <div className="font-semibold text-gray-900 dark:text-white">
            {row.currency || '₹'}{value.toLocaleString('en-IN')}
          </div>
          {row.discountAmount && row.discountAmount > 0 && (
            <div className="text-xs text-green-600 dark:text-green-400">Discount: {row.currency || '₹'}{row.discountAmount.toLocaleString('en-IN')}</div>
          )}
        </div>
      )
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (value: string) => getStatusBadge(value)
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (_: any, row: PurchaseOrder) => (
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={(e) => {
              e.stopPropagation()
              handleView(row.id)
            }}
            className="h-8 w-8 p-0 hover:bg-blue-100 dark:hover:bg-blue-900/30"
            title="View Details"
          >
            <Eye className="h-4 w-4 text-gray-700 dark:text-gray-300" />
          </Button>
          {row.status === 'Pending' && (
            <Button
              variant="ghost"
              size="sm"
              onClick={(e) => {
                e.stopPropagation()
                handleApprove(row.id)
              }}
              className="h-8 w-8 p-0 text-green-600 dark:text-green-400 hover:bg-green-100 dark:hover:bg-green-900/30"
              title="Approve"
            >
              <Check className="h-4 w-4" />
            </Button>
          )}
          {row.status === 'Approved' && (
            <Button
              variant="ghost"
              size="sm"
              onClick={(e) => {
                e.stopPropagation()
                handleReceive(row.id)
              }}
              className="h-8 w-8 p-0 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30"
              title="Mark as Received"
            >
              <Truck className="h-4 w-4" />
            </Button>
          )}
          {(row.status === 'Draft' || row.status === 'Pending') && (
            <Button
              variant="ghost"
              size="sm"
              onClick={(e) => {
                e.stopPropagation()
                handleEdit(row.id)
              }}
              className="h-8 w-8 p-0 hover:bg-purple-100 dark:hover:bg-purple-900/30"
              title="Edit"
            >
              <Edit className="h-4 w-4 text-gray-700 dark:text-gray-300" />
            </Button>
          )}
          {(row.status === 'Draft' || row.status === 'Pending') && (
            <Button
              variant="ghost"
              size="sm"
              onClick={(e) => {
                e.stopPropagation()
                handleDelete(row.id)
              }}
              className="h-8 w-8 p-0 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30"
              title="Delete"
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>
      )
    }
  ]

  return (
    <AdminLayout>
      <div className="p-6 bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-900/10 dark:to-purple-900/10 min-h-screen">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent flex items-center">
                <ShoppingCart className="w-8 h-8 mr-3 text-blue-600 dark:text-blue-400" />
                Purchase Orders
              </h1>
              <p className="text-gray-600 dark:text-gray-200 mt-2 text-lg">
                Manage procurement, vendors, GRN, and 3-way matching
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button 
                variant="outline" 
                onClick={handleRefresh} 
                disabled={refreshing}
                className="border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                <RefreshCw className={`h-4 w-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
                Refresh
              </Button>
              <Button 
                variant="outline" 
                onClick={() => handleExport('excel')}
                className="border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button 
                onClick={handleCreateNew}
                className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white"
              >
                <Plus className="h-4 w-4 mr-2" />
                Create PO
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-blue-200 dark:border-blue-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-blue-600 dark:text-blue-400">Total POs</p>
                  <p className="text-3xl font-bold text-blue-900 dark:text-blue-100 mt-1">{stats.totalPOs}</p>
                </div>
                <FileText className="h-10 w-10 text-blue-600 dark:text-blue-400 opacity-50" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 border-yellow-200 dark:border-yellow-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-yellow-600 dark:text-yellow-400">Pending Approval</p>
                  <p className="text-3xl font-bold text-yellow-900 dark:text-yellow-100 mt-1">{stats.pendingApproval}</p>
                </div>
                <Clock className="h-10 w-10 text-yellow-600 dark:text-yellow-400 opacity-50" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border-green-200 dark:border-green-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-green-600 dark:text-green-400">Received</p>
                  <p className="text-3xl font-bold text-green-900 dark:text-green-100 mt-1">{stats.received}</p>
                </div>
                <CheckCircle className="h-10 w-10 text-green-600 dark:text-green-400 opacity-50" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border-purple-200 dark:border-purple-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-purple-600 dark:text-purple-400">Total Value</p>
                  <p className="text-2xl font-bold text-purple-900 dark:text-purple-100 mt-1">
                    ₹{stats.totalValue.toLocaleString('en-IN')}
                  </p>
                </div>
                <DollarSign className="h-10 w-10 text-purple-600 dark:text-purple-400 opacity-50" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Additional Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Approved</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{stats.approved}</p>
                </div>
                <CheckCircle className="h-8 w-8 text-gray-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Avg PO Value</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                    ₹{stats.avgPOValue.toLocaleString('en-IN')}
                  </p>
                </div>
                <TrendingUp className="h-8 w-8 text-gray-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">On-Time Delivery</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{stats.onTimeDelivery}%</p>
                </div>
                <Truck className="h-8 w-8 text-gray-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Search */}
        <Card className="mb-6 bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardContent className="p-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search by PO number, vendor, reference..."
                    value={searchTerm}
                    onChange={(e) => {
                      setSearchTerm(e.target.value)
                    }}
                    className="pl-10"
                  />
                </div>
              </div>
              <Select value={statusFilter} onValueChange={(value) => {
                setStatusFilter(value)
                setPagination(prev => ({ ...prev, page: 1 }))
              }}>
                <SelectTrigger className="w-full md:w-[180px]">
                  <SelectValue placeholder="Filter by Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="Draft">Draft</SelectItem>
                  <SelectItem value="Pending">Pending</SelectItem>
                  <SelectItem value="Approved">Approved</SelectItem>
                  <SelectItem value="Ordered">Ordered</SelectItem>
                  <SelectItem value="Received">Received</SelectItem>
                  <SelectItem value="Cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
              <Select value={priorityFilter} onValueChange={(value) => {
                setPriorityFilter(value)
                setPagination(prev => ({ ...prev, page: 1 }))
              }}>
                <SelectTrigger className="w-full md:w-[180px]">
                  <SelectValue placeholder="Filter by Priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Priority</SelectItem>
                  <SelectItem value="Low">Low</SelectItem>
                  <SelectItem value="Medium">Medium</SelectItem>
                  <SelectItem value="High">High</SelectItem>
                  <SelectItem value="Critical">Critical</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Card className="mb-6 bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardContent className="p-4">
            <div className="flex gap-4 border-b border-gray-200 dark:border-gray-700">
              <button
                onClick={() => setActiveTab('all')}
                className={`px-4 py-2 font-medium border-b-2 transition-colors ${
                  activeTab === 'all'
                    ? 'border-blue-600 text-blue-600 dark:text-blue-400'
                    : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                }`}
              >
                All ({pagination.total})
              </button>
              <button
                onClick={() => setActiveTab('pending')}
                className={`px-4 py-2 font-medium border-b-2 transition-colors ${
                  activeTab === 'pending'
                    ? 'border-yellow-600 text-yellow-600 dark:text-yellow-400'
                    : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                }`}
              >
                Pending ({stats.pendingApproval})
              </button>
              <button
                onClick={() => setActiveTab('approved')}
                className={`px-4 py-2 font-medium border-b-2 transition-colors ${
                  activeTab === 'approved'
                    ? 'border-blue-600 text-blue-600 dark:text-blue-400'
                    : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                }`}
              >
                Approved ({stats.approved})
              </button>
              <button
                onClick={() => setActiveTab('received')}
                className={`px-4 py-2 font-medium border-b-2 transition-colors ${
                  activeTab === 'received'
                    ? 'border-green-600 text-green-600 dark:text-green-400'
                    : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                }`}
              >
                Received ({stats.received})
              </button>
            </div>
          </CardContent>
        </Card>

        {/* Data Grid */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardContent className="p-6">
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <RefreshCw className="h-8 w-8 animate-spin text-blue-600" />
                <span className="ml-3 text-gray-600 dark:text-gray-400">Loading purchase orders...</span>
              </div>
            ) : filteredOrders.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12">
                <Package className="h-12 w-12 text-gray-400 mb-4" />
                <p className="text-gray-600 dark:text-gray-400">No purchase orders found</p>
                <Button onClick={handleCreateNew} className="mt-4">
                  <Plus className="h-4 w-4 mr-2" />
                  Create First PO
                </Button>
              </div>
            ) : (
              <>
                <DataGrid
                  data={filteredOrders}
                  columns={columns}
                  loading={loading}
                />
                {/* Pagination */}
                {pagination.totalPages > 1 && (
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Showing {((pagination.page - 1) * pagination.limit) + 1} to{' '}
                      {Math.min(pagination.page * pagination.limit, pagination.total)} of{' '}
                      {pagination.total} results
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setPagination(prev => ({ ...prev, page: prev.page - 1 }))}
                        disabled={pagination.page === 1}
                      >
                        Previous
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setPagination(prev => ({ ...prev, page: prev.page + 1 }))}
                        disabled={pagination.page >= pagination.totalPages}
                      >
                        Next
                      </Button>
                    </div>
                  </div>
                )}
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}
