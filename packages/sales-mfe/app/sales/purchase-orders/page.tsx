'use client'

import React, { useState } from 'react'
import AdminLayout from '../../../components/layout/AdminLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { 
  Package, 
  Search,
  Filter,
  Plus,
  Eye,
  Edit,
  Trash2,
  FileText,
  Download,
  Send,
  CheckCircle,
  Clock,
  XCircle,
  AlertCircle,
  ArrowLeft,
  RefreshCw,
  MoreHorizontal,
  Calendar,
  DollarSign,
  User,
  Building,
  Truck,
  ShoppingCart,
  Receipt
} from 'lucide-react'

interface PurchaseOrder {
  id: string
  orderNumber: string
  supplier: string
  supplierCompany: string
  date: string
  amount: number
  status: 'draft' | 'pending' | 'approved' | 'ordered' | 'received' | 'cancelled'
  paymentStatus: 'pending' | 'partial' | 'paid' | 'overdue'
  buyer: string
  priority: 'low' | 'medium' | 'high' | 'critical'
  items: number
  expectedDate: string
  receivedDate?: string
}

export default function PurchaseOrdersManagement() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [selectedSupplier, setSelectedSupplier] = useState('all')
  const [selectedBuyer, setSelectedBuyer] = useState('all')
  const [selectedPriority, setSelectedPriority] = useState('all')
  const [dateRange, setDateRange] = useState({ from: '', to: '' })
  const [amountRange, setAmountRange] = useState({ from: '', to: '' })

  const [orders] = useState<PurchaseOrder[]>([
    {
      id: '1',
      orderNumber: 'PO-2024-001',
      supplier: 'ABC Suppliers',
      supplierCompany: 'ABC Suppliers Ltd',
      date: '2024-01-15',
      amount: 180000,
      status: 'ordered',
      paymentStatus: 'pending',
      buyer: 'John Smith',
      priority: 'high',
      items: 5,
      expectedDate: '2024-02-15'
    },
    {
      id: '2',
      orderNumber: 'PO-2024-002',
      supplier: 'XYZ Materials',
      supplierCompany: 'XYZ Materials Inc',
      date: '2024-01-14',
      amount: 95000,
      status: 'approved',
      paymentStatus: 'partial',
      buyer: 'Mike Johnson',
      priority: 'medium',
      items: 3,
      expectedDate: '2024-02-14'
    },
    {
      id: '3',
      orderNumber: 'PO-2024-003',
      supplier: 'DEF Electronics',
      supplierCompany: 'DEF Electronics Co',
      date: '2024-01-13',
      amount: 250000,
      status: 'received',
      paymentStatus: 'paid',
      buyer: 'Sarah Brown',
      priority: 'low',
      items: 8,
      expectedDate: '2024-02-13',
      receivedDate: '2024-02-10'
    },
    {
      id: '4',
      orderNumber: 'PO-2024-004',
      supplier: 'GHI Components',
      supplierCompany: 'GHI Components Ltd',
      date: '2024-01-12',
      amount: 120000,
      status: 'pending',
      paymentStatus: 'pending',
      buyer: 'Tom Davis',
      priority: 'high',
      items: 4,
      expectedDate: '2024-02-12'
    },
    {
      id: '5',
      orderNumber: 'PO-2024-005',
      supplier: 'JKL Services',
      supplierCompany: 'JKL Services Inc',
      date: '2024-01-11',
      amount: 350000,
      status: 'draft',
      paymentStatus: 'pending',
      buyer: 'Lisa Wilson',
      priority: 'critical',
      items: 12,
      expectedDate: '2024-02-11'
    }
  ])

  const [selectedOrders, setSelectedOrders] = useState<string[]>([])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'draft': return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
      case 'pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
      case 'approved': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
      case 'ordered': return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200'
      case 'received': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'cancelled': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'draft': return <FileText className="h-4 w-4 text-gray-600" />
      case 'pending': return <Clock className="h-4 w-4 text-yellow-600" />
      case 'approved': return <CheckCircle className="h-4 w-4 text-blue-600" />
      case 'ordered': return <ShoppingCart className="h-4 w-4 text-orange-600" />
      case 'received': return <Package className="h-4 w-4 text-green-600" />
      case 'cancelled': return <XCircle className="h-4 w-4 text-red-600" />
      default: return <Clock className="h-4 w-4 text-gray-600" />
    }
  }

  const getPaymentStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      case 'partial': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
      case 'paid': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'overdue': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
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

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.supplier.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.supplierCompany.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = selectedStatus === 'all' || order.status === selectedStatus
    const matchesSupplier = selectedSupplier === 'all' || order.supplier === selectedSupplier
    const matchesBuyer = selectedBuyer === 'all' || order.buyer === selectedBuyer
    const matchesPriority = selectedPriority === 'all' || order.priority === selectedPriority

    return matchesSearch && matchesStatus && matchesSupplier && matchesBuyer && matchesPriority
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

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Purchase Orders</h1>
                <p className="text-gray-600 dark:text-gray-400 mt-1">Manage and track purchase orders</p>
              </div>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                New Purchase Order
              </Button>
            </div>
          </div>

          {/* Filters and Search */}
          <Card className="mb-6">
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <Label>Search</Label>
                  <Input
                    placeholder="Search orders..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label>Status</Label>
                  <select
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                    className="w-full mt-1 px-3 py-2 border rounded-md"
                  >
                    <option value="all">All Status</option>
                    <option value="draft">Draft</option>
                    <option value="pending">Pending</option>
                    <option value="approved">Approved</option>
                    <option value="ordered">Ordered</option>
                    <option value="received">Received</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
                <div>
                  <Label>Priority</Label>
                  <select
                    value={selectedPriority}
                    onChange={(e) => setSelectedPriority(e.target.value)}
                    className="w-full mt-1 px-3 py-2 border rounded-md"
                  >
                    <option value="all">All Priorities</option>
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="critical">Critical</option>
                  </select>
                </div>
                <div className="flex items-end">
                  <Button variant="outline" className="w-full">
                    <Filter className="h-4 w-4 mr-2" />
                    More Filters
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Orders Table */}
          <Card>
            <CardHeader>
              <CardTitle>Purchase Orders ({filteredOrders.length})</CardTitle>
            </CardHeader>
            <CardContent>
              {filteredOrders.length === 0 ? (
                <div className="text-center py-12">
                  <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 dark:text-gray-400">No purchase orders found</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left p-4">
                          <input
                            type="checkbox"
                            checked={selectedOrders.length === filteredOrders.length && filteredOrders.length > 0}
                            onChange={handleSelectAll}
                          />
                        </th>
                        <th className="text-left p-4">Order #</th>
                        <th className="text-left p-4">Supplier</th>
                        <th className="text-left p-4">Date</th>
                        <th className="text-left p-4">Amount</th>
                        <th className="text-left p-4">Status</th>
                        <th className="text-left p-4">Priority</th>
                        <th className="text-left p-4">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredOrders.map((order) => (
                        <tr key={order.id} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                          <td className="p-4">
                            <input
                              type="checkbox"
                              checked={selectedOrders.includes(order.id)}
                              onChange={() => handleSelectOrder(order.id)}
                            />
                          </td>
                          <td className="p-4 font-medium">{order.orderNumber}</td>
                          <td className="p-4">
                            <div>
                              <p className="font-medium">{order.supplier}</p>
                              <p className="text-sm text-gray-500">{order.supplierCompany}</p>
                            </div>
                          </td>
                          <td className="p-4">{order.date}</td>
                          <td className="p-4 font-medium">{formatCurrency(order.amount)}</td>
                          <td className="p-4">
                            <Badge className={getStatusColor(order.status)}>
                              {getStatusIcon(order.status)}
                              <span className="ml-1">{order.status}</span>
                            </Badge>
                          </td>
                          <td className="p-4">
                            <Badge className={getPriorityColor(order.priority)}>
                              {order.priority}
                            </Badge>
                          </td>
                          <td className="p-4">
                            <div className="flex space-x-2">
                              <Button variant="ghost" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Edit className="h-4 w-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}