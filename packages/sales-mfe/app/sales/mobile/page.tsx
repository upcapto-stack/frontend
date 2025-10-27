'use client'

import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Smartphone,
  Search,
  Plus,
  Eye,
  Edit,
  Phone,
  Mail,
  MapPin,
  Calendar,
  DollarSign,
  User,
  Building,
  ShoppingCart,
  Package,
  CheckCircle,
  Clock,
  AlertCircle,
  TrendingUp,
  TrendingDown,
  Star,
  Filter,
  MoreHorizontal
} from 'lucide-react'

interface MobileOrder {
  id: string
  orderNumber: string
  customer: string
  company: string
  amount: number
  status: 'pending' | 'approved' | 'processing' | 'shipped' | 'delivered'
  type: 'sales' | 'purchase'
  priority: 'low' | 'medium' | 'high' | 'critical'
  date: string
  items: number
}

export default function MobileSalesDashboard() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [selectedType, setSelectedType] = useState('all')

  const [orders] = useState<MobileOrder[]>([
    {
      id: '1',
      orderNumber: 'SO-2024-001',
      customer: 'ABC Corp',
      company: 'ABC Corporation',
      amount: 250000,
      status: 'processing',
      type: 'sales',
      priority: 'high',
      date: '2024-01-15',
      items: 4
    },
    {
      id: '2',
      orderNumber: 'PO-2024-002',
      customer: 'XYZ Suppliers',
      company: 'XYZ Suppliers Ltd',
      amount: 180000,
      status: 'approved',
      type: 'purchase',
      priority: 'medium',
      date: '2024-01-14',
      items: 3
    },
    {
      id: '3',
      orderNumber: 'SO-2024-003',
      customer: 'Tech Solutions',
      company: 'Tech Solutions Inc',
      amount: 320000,
      status: 'shipped',
      type: 'sales',
      priority: 'critical',
      date: '2024-01-13',
      items: 6
    },
    {
      id: '4',
      orderNumber: 'PO-2024-004',
      customer: 'Global Materials',
      company: 'Global Materials Co',
      amount: 95000,
      status: 'delivered',
      type: 'purchase',
      priority: 'low',
      date: '2024-01-12',
      items: 2
    },
    {
      id: '5',
      orderNumber: 'SO-2024-005',
      customer: 'Mega Corp',
      company: 'Mega Corporation',
      amount: 450000,
      status: 'pending',
      type: 'sales',
      priority: 'critical',
      date: '2024-01-11',
      items: 8
    }
  ])

  const [stats] = useState({
    totalOrders: 25,
    pendingOrders: 8,
    approvedOrders: 12,
    inProgressOrders: 3,
    deliveredOrders: 2
  })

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
      case 'processing': return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200'
      case 'shipped': return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
      case 'delivered': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return <Clock className="h-4 w-4 text-yellow-600" />
      case 'approved': return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'processing': return <Package className="h-4 w-4 text-orange-600" />
      case 'shipped': return <ShoppingCart className="h-4 w-4 text-purple-600" />
      case 'delivered': return <CheckCircle className="h-4 w-4 text-blue-600" />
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

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.company.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = selectedStatus === 'all' || order.status === selectedStatus
    const matchesType = selectedType === 'all' || order.type === selectedType

    return matchesSearch && matchesStatus && matchesType
  })

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-md mx-auto px-4 py-4">
        {/* Mobile Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <Smartphone className="h-6 w-6 text-blue-600" />
              Sales Mobile
            </h1>
            <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
              <Plus className="h-4 w-4" />
            </Button>
          </div>
          
          {/* Mobile Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search orders..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            />
          </div>
        </div>

        {/* Mobile Stats */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
            <CardContent className="p-4">
              <div className="text-center">
                <p className="text-sm text-gray-600 dark:text-gray-400">Pending</p>
                <p className="text-xl font-bold text-yellow-600">{stats.pendingOrders}</p>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
            <CardContent className="p-4">
              <div className="text-center">
                <p className="text-sm text-gray-600 dark:text-gray-400">Approved</p>
                <p className="text-xl font-bold text-green-600">{stats.approvedOrders}</p>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
            <CardContent className="p-4">
              <div className="text-center">
                <p className="text-sm text-gray-600 dark:text-gray-400">In Progress</p>
                <p className="text-xl font-bold text-orange-600">{stats.inProgressOrders}</p>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
            <CardContent className="p-4">
              <div className="text-center">
                <p className="text-sm text-gray-600 dark:text-gray-400">Delivered</p>
                <p className="text-xl font-bold text-blue-600">{stats.deliveredOrders}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Mobile Filters */}
        <div className="flex gap-2 mb-4">
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="processing">Processing</option>
            <option value="shipped">Shipped</option>
            <option value="delivered">Delivered</option>
          </select>
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
          >
            <option value="all">All Types</option>
            <option value="sales">Sales</option>
            <option value="purchase">Purchase</option>
          </select>
        </div>

        {/* Mobile Orders List */}
        <div className="space-y-3">
          {filteredOrders.map((order) => (
            <Card key={order.id} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-gray-900 dark:text-white">{order.orderNumber}</h3>
                      <Badge className={getTypeColor(order.type)}>
                        {order.type.toUpperCase()}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{order.customer}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-500">{order.company}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <Button size="sm" variant="outline">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="outline">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    {getStatusIcon(order.status)}
                    <Badge className={getStatusColor(order.status)}>
                      {order.status.toUpperCase()}
                    </Badge>
                  </div>
                  <Badge className={getPriorityColor(order.priority)}>
                    {order.priority.toUpperCase()}
                  </Badge>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-bold text-gray-900 dark:text-white">{formatCurrency(order.amount)}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{order.items} items</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600 dark:text-gray-400">{order.date}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Button size="sm" variant="outline">
                        <Edit className="h-3 w-3" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <Phone className="h-3 w-3" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <Mail className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Mobile Quick Actions */}
        <div className="fixed bottom-4 left-4 right-4">
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg p-4">
            <div className="grid grid-cols-4 gap-4">
              <Button className="h-12 flex flex-col items-center justify-center gap-1 bg-blue-50 hover:bg-blue-100 dark:bg-blue-900/20 dark:hover:bg-blue-900/30 text-blue-700 dark:text-blue-300">
                <Plus className="h-5 w-5" />
                <span className="text-xs">New</span>
              </Button>
              <Button className="h-12 flex flex-col items-center justify-center gap-1 bg-green-50 hover:bg-green-100 dark:bg-green-900/20 dark:hover:bg-green-900/30 text-green-700 dark:text-green-300">
                <ShoppingCart className="h-5 w-5" />
                <span className="text-xs">Sales</span>
              </Button>
              <Button className="h-12 flex flex-col items-center justify-center gap-1 bg-purple-50 hover:bg-purple-100 dark:bg-purple-900/20 dark:hover:bg-purple-900/30 text-purple-700 dark:text-purple-300">
                <Package className="h-5 w-5" />
                <span className="text-xs">Purchase</span>
              </Button>
              <Button className="h-12 flex flex-col items-center justify-center gap-1 bg-orange-50 hover:bg-orange-100 dark:bg-orange-900/20 dark:hover:bg-orange-900/30 text-orange-700 dark:text-orange-300">
                <TrendingUp className="h-5 w-5" />
                <span className="text-xs">Reports</span>
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
          <div className="grid grid-cols-5 gap-1 py-2">
            <Button variant="ghost" className="h-12 flex flex-col items-center justify-center gap-1">
              <Building className="h-5 w-5" />
              <span className="text-xs">Dashboard</span>
            </Button>
            <Button variant="ghost" className="h-12 flex flex-col items-center justify-center gap-1">
              <ShoppingCart className="h-5 w-5" />
              <span className="text-xs">Orders</span>
            </Button>
            <Button variant="ghost" className="h-12 flex flex-col items-center justify-center gap-1">
              <User className="h-5 w-5" />
              <span className="text-xs">Customers</span>
            </Button>
            <Button variant="ghost" className="h-12 flex flex-col items-center justify-center gap-1">
              <Package className="h-5 w-5" />
              <span className="text-xs">Products</span>
            </Button>
            <Button variant="ghost" className="h-12 flex flex-col items-center justify-center gap-1">
              <TrendingUp className="h-5 w-5" />
              <span className="text-xs">Analytics</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
