'use client'

import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { 
  CheckCircle, 
  Search,
  Filter,
  Eye,
  Check,
  X,
  Clock,
  AlertCircle,
  ArrowLeft,
  RefreshCw,
  Download,
  FileText,
  User,
  Building,
  DollarSign,
  Calendar,
  Star,
  TrendingUp,
  TrendingDown,
  Package,
  ShoppingCart
} from 'lucide-react'

interface ApprovalOrder {
  id: string
  orderNumber: string
  customer: string
  customerCompany: string
  amount: number
  type: 'sales' | 'purchase'
  priority: 'low' | 'medium' | 'high' | 'critical'
  status: 'pending' | 'approved' | 'rejected' | 'overdue'
  submittedBy: string
  submittedDate: string
  dueDate: string
  approver: string
  items: number
  description: string
}

export default function OrderApprovalWorkflow() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedType, setSelectedType] = useState('all')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [selectedPriority, setSelectedPriority] = useState('all')
  const [selectedApprover, setSelectedApprover] = useState('all')

  const [orders] = useState<ApprovalOrder[]>([
    {
      id: '1',
      orderNumber: 'SO-2024-001',
      customer: 'ABC Corp',
      customerCompany: 'ABC Corporation',
      amount: 250000,
      type: 'sales',
      priority: 'high',
      status: 'pending',
      submittedBy: 'John Smith',
      submittedDate: '2024-01-15',
      dueDate: '2024-01-20',
      approver: 'Manager',
      items: 4,
      description: 'High-value order from enterprise customer'
    },
    {
      id: '2',
      orderNumber: 'PO-2024-002',
      customer: 'XYZ Suppliers',
      customerCompany: 'XYZ Suppliers Ltd',
      amount: 180000,
      type: 'purchase',
      priority: 'medium',
      status: 'pending',
      submittedBy: 'Mike Johnson',
      submittedDate: '2024-01-14',
      dueDate: '2024-01-19',
      approver: 'Manager',
      items: 3,
      description: 'Office equipment purchase'
    },
    {
      id: '3',
      orderNumber: 'SO-2024-003',
      customer: 'Tech Solutions',
      customerCompany: 'Tech Solutions Inc',
      amount: 320000,
      type: 'sales',
      priority: 'critical',
      status: 'overdue',
      submittedBy: 'Sarah Brown',
      submittedDate: '2024-01-10',
      dueDate: '2024-01-15',
      approver: 'Manager',
      items: 6,
      description: 'Critical order for major client'
    },
    {
      id: '4',
      orderNumber: 'PO-2024-004',
      customer: 'Global Materials',
      customerCompany: 'Global Materials Co',
      amount: 95000,
      type: 'purchase',
      priority: 'low',
      status: 'approved',
      submittedBy: 'Tom Davis',
      submittedDate: '2024-01-12',
      dueDate: '2024-01-17',
      approver: 'Manager',
      items: 2,
      description: 'Regular inventory purchase'
    },
    {
      id: '5',
      orderNumber: 'SO-2024-005',
      customer: 'Mega Corp',
      customerCompany: 'Mega Corporation',
      amount: 450000,
      type: 'sales',
      priority: 'critical',
      status: 'pending',
      submittedBy: 'Lisa Wilson',
      submittedDate: '2024-01-16',
      dueDate: '2024-01-21',
      approver: 'Manager',
      items: 8,
      description: 'Large enterprise order'
    }
  ])

  const [selectedOrders, setSelectedOrders] = useState<string[]>([])
  const [showApprovalModal, setShowApprovalModal] = useState(false)
  const [selectedOrder, setSelectedOrder] = useState<ApprovalOrder | null>(null)
  const [approvalDecision, setApprovalDecision] = useState<'approve' | 'reject' | 'more_info'>('approve')
  const [approvalComments, setApprovalComments] = useState('')

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
      case 'approved': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'rejected': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      case 'overdue': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return <Clock className="h-4 w-4 text-yellow-600" />
      case 'approved': return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'rejected': return <X className="h-4 w-4 text-red-600" />
      case 'overdue': return <AlertCircle className="h-4 w-4 text-red-600" />
      default: return <Clock className="h-4 w-4 text-gray-600" />
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'sales': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
      case 'purchase': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'low': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
      case 'high': return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200'
      case 'critical': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'sales': return <ShoppingCart className="h-4 w-4 text-blue-600" />
      case 'purchase': return <Package className="h-4 w-4 text-green-600" />
      default: return <FileText className="h-4 w-4 text-gray-600" />
    }
  }

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.customerCompany.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesType = selectedType === 'all' || order.type === selectedType
    const matchesStatus = selectedStatus === 'all' || order.status === selectedStatus
    const matchesPriority = selectedPriority === 'all' || order.priority === selectedPriority
    const matchesApprover = selectedApprover === 'all' || order.approver === selectedApprover

    return matchesSearch && matchesType && matchesStatus && matchesPriority && matchesApprover
  })

  const handleSelectOrder = (orderId: string) => {
    setSelectedOrders(prev => 
      prev.includes(orderId) 
        ? prev.filter(id => id !== orderId)
        : [...prev, orderId]
    )
  }

  const handleSelectAll = () => {
    if (selectedOrders.length === filteredOrders.length) {
      setSelectedOrders([])
    } else {
      setSelectedOrders(filteredOrders.map(o => o.id))
    }
  }

  const handleApproval = (order: ApprovalOrder) => {
    setSelectedOrder(order)
    setShowApprovalModal(true)
  }

  const handleSubmitApproval = () => {
    // Handle approval submission logic here
    console.log('Approval submitted:', {
      order: selectedOrder,
      decision: approvalDecision,
      comments: approvalComments
    })
    setShowApprovalModal(false)
    setSelectedOrder(null)
    setApprovalComments('')
  }

  const stats = {
    totalOrders: orders.length,
    pendingOrders: orders.filter(o => o.status === 'pending').length,
    approvedOrders: orders.filter(o => o.status === 'approved').length,
    rejectedOrders: orders.filter(o => o.status === 'rejected').length,
    overdueOrders: orders.filter(o => o.status === 'overdue').length
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-4 mb-2">
                <Button 
                  variant="outline" 
                  className="flex items-center gap-2"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </Button>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                  <CheckCircle className="h-8 w-8 text-green-600" />
                  Order Approval Workflow
                </h1>
              </div>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                📊 Sales Management &gt; ✅ Order Approvals
              </p>
            </div>
            <div className="flex gap-2 items-center">
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button variant="outline">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>
        </div>

        {/* Approval Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Pending</p>
                  <p className="text-2xl font-bold text-yellow-600">{stats.pendingOrders}</p>
                </div>
                <div className="p-3 bg-yellow-100 dark:bg-yellow-900/20 rounded-full">
                  <Clock className="h-6 w-6 text-yellow-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Approved</p>
                  <p className="text-2xl font-bold text-green-600">{stats.approvedOrders}</p>
                </div>
                <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-full">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Rejected</p>
                  <p className="text-2xl font-bold text-red-600">{stats.rejectedOrders}</p>
                </div>
                <div className="p-3 bg-red-100 dark:bg-red-900/20 rounded-full">
                  <X className="h-6 w-6 text-red-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Overdue</p>
                  <p className="text-2xl font-bold text-red-600">{stats.overdueOrders}</p>
                </div>
                <div className="p-3 bg-red-100 dark:bg-red-900/20 rounded-full">
                  <AlertCircle className="h-6 w-6 text-red-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.totalOrders}</p>
                </div>
                <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-full">
                  <FileText className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search & Filters */}
        <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm mb-6">
          <CardContent className="p-6">
            <div className="space-y-4">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <Label htmlFor="search">Search</Label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      id="search"
                      placeholder="Order #/Customer/Company"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-32">
                    <Label htmlFor="type">Type</Label>
                    <select
                      id="type"
                      value={selectedType}
                      onChange={(e) => setSelectedType(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    >
                      <option value="all">All</option>
                      <option value="sales">Sales</option>
                      <option value="purchase">Purchase</option>
                    </select>
                  </div>
                  <div className="w-32">
                    <Label htmlFor="status">Status</Label>
                    <select
                      id="status"
                      value={selectedStatus}
                      onChange={(e) => setSelectedStatus(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    >
                      <option value="all">All</option>
                      <option value="pending">Pending</option>
                      <option value="approved">Approved</option>
                      <option value="rejected">Rejected</option>
                      <option value="overdue">Overdue</option>
                    </select>
                  </div>
                  <div className="w-32">
                    <Label htmlFor="priority">Priority</Label>
                    <select
                      id="priority"
                      value={selectedPriority}
                      onChange={(e) => setSelectedPriority(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    >
                      <option value="all">All</option>
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                      <option value="critical">Critical</option>
                    </select>
                  </div>
                  <div className="w-32">
                    <Label htmlFor="approver">Approver</Label>
                    <select
                      id="approver"
                      value={selectedApprover}
                      onChange={(e) => setSelectedApprover(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    >
                      <option value="all">All</option>
                      <option value="Manager">Manager</option>
                      <option value="Director">Director</option>
                      <option value="CEO">CEO</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Orders List */}
        <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-600" />
                Pending Approvals (Total: {filteredOrders.length} orders)
              </CardTitle>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleSelectAll}
                >
                  {selectedOrders.length === filteredOrders.length ? 'Deselect All' : 'Select All'}
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <th className="text-left py-3 px-4">
                      <input
                        type="checkbox"
                        checked={selectedOrders.length === filteredOrders.length && filteredOrders.length > 0}
                        onChange={handleSelectAll}
                        className="rounded border-gray-300 dark:border-gray-600"
                      />
                    </th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Order ID</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Customer/Supplier</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Amount</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Type</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Priority</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Status</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Due Date</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.map((order) => (
                    <tr key={order.id} className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700">
                      <td className="py-3 px-4">
                        <input
                          type="checkbox"
                          checked={selectedOrders.includes(order.id)}
                          onChange={() => handleSelectOrder(order.id)}
                          className="rounded border-gray-300 dark:border-gray-600"
                        />
                      </td>
                      <td className="py-3 px-4">
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">{order.orderNumber}</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{order.items} items</p>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">{order.customer}</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{order.customerCompany}</p>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <p className="font-bold text-gray-900 dark:text-white">{formatCurrency(order.amount)}</p>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          {getTypeIcon(order.type)}
                          <Badge className={getTypeColor(order.type)}>
                            {order.type.toUpperCase()}
                          </Badge>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <Badge className={getPriorityColor(order.priority)}>
                          {order.priority.toUpperCase()}
                        </Badge>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          {getStatusIcon(order.status)}
                          <Badge className={getStatusColor(order.status)}>
                            {order.status.toUpperCase()}
                          </Badge>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div>
                          <p className="text-gray-900 dark:text-white">{order.dueDate}</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">By {order.approver}</p>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <Button size="sm" variant="outline" onClick={() => handleApproval(order)}>
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => handleApproval(order)}>
                            <Check className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => handleApproval(order)}>
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between mt-6">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Showing 1-{filteredOrders.length} of {filteredOrders.length} orders
              </p>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm">
                  Previous
                </Button>
                <Button variant="outline" size="sm">
                  1
                </Button>
                <Button variant="outline" size="sm">
                  2
                </Button>
                <Button variant="outline" size="sm">
                  3
                </Button>
                <Button variant="outline" size="sm">
                  Next
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Approval Modal */}
        {showApprovalModal && selectedOrder && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <Card className="w-full max-w-2xl mx-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  Approve Order - {selectedOrder.orderNumber}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Order Number</Label>
                    <p className="font-medium">{selectedOrder.orderNumber}</p>
                  </div>
                  <div>
                    <Label>Customer/Supplier</Label>
                    <p className="font-medium">{selectedOrder.customer}</p>
                  </div>
                  <div>
                    <Label>Amount</Label>
                    <p className="font-medium">{formatCurrency(selectedOrder.amount)}</p>
                  </div>
                  <div>
                    <Label>Type</Label>
                    <p className="font-medium">{selectedOrder.type.toUpperCase()}</p>
                  </div>
                  <div>
                    <Label>Priority</Label>
                    <Badge className={getPriorityColor(selectedOrder.priority)}>
                      {selectedOrder.priority.toUpperCase()}
                    </Badge>
                  </div>
                  <div>
                    <Label>Items</Label>
                    <p className="font-medium">{selectedOrder.items} items</p>
                  </div>
                </div>

                <div>
                  <Label>Description</Label>
                  <p className="text-gray-600 dark:text-gray-400">{selectedOrder.description}</p>
                </div>

                <div>
                  <Label>Approval Decision</Label>
                  <div className="flex gap-4 mt-2">
                    <label className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="decision"
                        value="approve"
                        checked={approvalDecision === 'approve'}
                        onChange={(e) => setApprovalDecision(e.target.value as 'approve')}
                        className="rounded border-gray-300"
                      />
                      <span className="text-green-600">Approve</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="decision"
                        value="reject"
                        checked={approvalDecision === 'reject'}
                        onChange={(e) => setApprovalDecision(e.target.value as 'reject')}
                        className="rounded border-gray-300"
                      />
                      <span className="text-red-600">Reject</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="decision"
                        value="more_info"
                        checked={approvalDecision === 'more_info'}
                        onChange={(e) => setApprovalDecision(e.target.value as 'more_info')}
                        className="rounded border-gray-300"
                      />
                      <span className="text-yellow-600">Request More Info</span>
                    </label>
                  </div>
                </div>

                <div>
                  <Label htmlFor="comments">Comments</Label>
                  <Textarea
                    id="comments"
                    placeholder="Enter your approval comments..."
                    value={approvalComments}
                    onChange={(e) => setApprovalComments(e.target.value)}
                    className="mt-2"
                  />
                </div>

                <div className="flex justify-end gap-4">
                  <Button
                    variant="outline"
                    onClick={() => setShowApprovalModal(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handleSubmitApproval}
                    className={approvalDecision === 'approve' ? 'bg-green-600 hover:bg-green-700' : 
                              approvalDecision === 'reject' ? 'bg-red-600 hover:bg-red-700' : 
                              'bg-yellow-600 hover:bg-yellow-700'}
                  >
                    {approvalDecision === 'approve' ? 'Approve Order' : 
                     approvalDecision === 'reject' ? 'Reject Order' : 
                     'Request More Info'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
