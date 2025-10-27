'use client'

import { useState } from 'react'
import AdminLayout from '../../components/layout/AdminLayout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card'
import { Button } from '../../components/ui/button'
import { Input } from '../../components/ui/input'
import { Badge } from '../../components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs'
import { ShoppingCart, Search, Filter, Download, Calendar, Package, Truck, CheckCircle, XCircle, Clock, DollarSign, TrendingUp, Users, Eye, Edit, RefreshCw, MoreVertical, MapPin, CreditCard, AlertCircle, User, X, Info, Check, X as XIcon, Eye as EyeIcon, Edit as EditIcon, Search as SearchIcon, Filter as FilterIcon, Download as DownloadIcon, User as UserIcon, Users as UsersIcon, Package as PackageIcon, ShoppingCart as ShoppingCartIcon, DollarSign as DollarIcon, Clock as ClockIcon, Calendar as CalendarIcon, MapPin as MapPinIcon, CreditCard as CreditCardIcon, RefreshCw as RefreshIcon, Info as InfoIcon, AlertCircle as AlertCircleIcon, XCircle as XCircleIcon, Check as CheckIcon } from 'lucide-react'

export default function OrdersPage() {
  const [activeTab, setActiveTab] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [dateFilter, setDateFilter] = useState('today')

  // Mock data
  const stats = {
    totalOrders: 2847,
    pendingOrders: 234,
    processingOrders: 189,
    shippedOrders: 456,
    deliveredOrders: 1879,
    cancelledOrders: 89,
    totalRevenue: 12567890,
    avgOrderValue: 4415
  }

  const orders = [
    {
      id: 'ORD-2024-001234',
      customer: {
        name: 'Rajesh Kumar',
        email: 'rajesh.k@email.com',
        phone: '+91 98765 43210'
      },
      items: 3,
      total: 7897,
      status: 'pending',
      paymentStatus: 'paid',
      paymentMethod: 'UPI',
      channel: 'Website',
      createdAt: '2024-10-11 10:30 AM',
      shippingAddress: 'Mumbai, Maharashtra',
      expectedDelivery: '2024-10-13'
    },
    {
      id: 'ORD-2024-001235',
      customer: {
        name: 'Priya Sharma',
        email: 'priya.s@email.com',
        phone: '+91 98765 43211'
      },
      items: 2,
      total: 4599,
      status: 'processing',
      paymentStatus: 'paid',
      paymentMethod: 'Card',
      channel: 'POS',
      createdAt: '2024-10-11 11:15 AM',
      shippingAddress: 'Delhi, Delhi',
      expectedDelivery: '2024-10-12'
    },
    {
      id: 'ORD-2024-001236',
      customer: {
        name: 'Amit Patel',
        email: 'amit.p@email.com',
        phone: '+91 98765 43212'
      },
      items: 1,
      total: 2999,
      status: 'shipped',
      paymentStatus: 'paid',
      paymentMethod: 'COD',
      channel: 'Mobile App',
      createdAt: '2024-10-10 03:45 PM',
      shippingAddress: 'Ahmedabad, Gujarat',
      expectedDelivery: '2024-10-11',
      trackingNumber: 'TRK123456789'
    },
    {
      id: 'ORD-2024-001237',
      customer: {
        name: 'Sneha Reddy',
        email: 'sneha.r@email.com',
        phone: '+91 98765 43213'
      },
      items: 5,
      total: 12499,
      status: 'delivered',
      paymentStatus: 'paid',
      paymentMethod: 'UPI',
      channel: 'Website',
      createdAt: '2024-10-08 09:20 AM',
      shippingAddress: 'Hyderabad, Telangana',
      deliveredAt: '2024-10-10 02:30 PM'
    },
    {
      id: 'ORD-2024-001238',
      customer: {
        name: 'Vikram Singh',
        email: 'vikram.s@email.com',
        phone: '+91 98765 43214'
      },
      items: 2,
      total: 5999,
      status: 'cancelled',
      paymentStatus: 'refunded',
      paymentMethod: 'Card',
      channel: 'POS',
      createdAt: '2024-10-09 12:00 PM',
      cancelledAt: '2024-10-09 01:30 PM',
      cancelReason: 'Customer request'
    }
  ]

  const getStatusBadge = (status: string) => {
    const styles = {
      pending: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
      processing: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
      shipped: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
      delivered: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
      cancelled: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
    }
    return <Badge className={styles[status as keyof typeof styles]}>{status.charAt(0).toUpperCase() + status.slice(1)}</Badge>
  }

  const getPaymentBadge = (status: string) => {
    const styles = {
      paid: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
      pending: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
      failed: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
      refunded: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-200'
    }
    return <Badge variant="outline" className={styles[status as keyof typeof styles]}>{status.charAt(0).toUpperCase() + status.slice(1)}</Badge>
  }

  const getStatusIcon = (status: string) => {
    const icons = {
      pending: <Clock className="h-4 w-4" />,
      processing: <RefreshCw className="h-4 w-4" />,
      shipped: <Truck className="h-4 w-4" />,
      delivered: <CheckCircle className="h-4 w-4" />,
      cancelled: <XCircle className="h-4 w-4" />
    }
    return icons[status as keyof typeof icons]
  }

  return (
    <AdminLayout>
      <div className="p-6 bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-900/10 dark:to-purple-900/10 min-h-screen">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center">
                <ShoppingCart className="w-8 h-8 mr-3 text-blue-400" />
                Orders Management
              </h1>
              <p className="text-gray-200 mt-2 text-lg">
                Track and manage all customer orders across channels
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button variant="outline" className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20 transition-all duration-200 shadow-md">
                <Download className="w-4 h-4 mr-2" />
                Export Orders
              </Button>
              <Button variant="outline" className="hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 dark:hover:from-purple-900/20 dark:hover:to-pink-900/20 transition-all duration-200 shadow-md">
                <Filter className="w-4 h-4 mr-2" />
                Advanced Filters
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total Orders</CardTitle>
              <ShoppingCart className="h-5 w-5 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-400">{stats.totalOrders.toLocaleString()}</div>
              <p className="text-xs text-gray-200 mt-1">All time orders</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total Revenue</CardTitle>
              <DollarSign className="h-5 w-5 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-400">₹{(stats.totalRevenue / 100000).toFixed(2)}L</div>
              <p className="text-xs text-gray-200 mt-1">Avg: ₹{stats.avgOrderValue.toLocaleString()}/order</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Pending</CardTitle>
              <Clock className="h-5 w-5 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-yellow-600">{stats.pendingOrders}</div>
              <p className="text-xs text-gray-200 mt-1">Needs processing</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">In Transit</CardTitle>
              <Truck className="h-5 w-5 text-purple-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-400">{stats.shippedOrders}</div>
              <p className="text-xs text-gray-200 mt-1">Out for delivery</p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-6 lg:w-auto lg:inline-flex">
            <TabsTrigger value="all">All ({stats.totalOrders})</TabsTrigger>
            <TabsTrigger value="pending">Pending ({stats.pendingOrders})</TabsTrigger>
            <TabsTrigger value="processing">Processing ({stats.processingOrders})</TabsTrigger>
            <TabsTrigger value="shipped">Shipped ({stats.shippedOrders})</TabsTrigger>
            <TabsTrigger value="delivered">Delivered ({stats.deliveredOrders})</TabsTrigger>
            <TabsTrigger value="cancelled">Cancelled ({stats.cancelledOrders})</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab}>
            {/* Search and Filters */}
            <Card className="mb-6 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg border-0">
              <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row gap-4">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-200" />
                      <Input
                        placeholder="Search by order ID, customer name, email, or phone..."
                        className="pl-10 bg-white/20 border-white/30"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                    </div>
                  </div>
                  <select 
                    className="px-4 py-2 border border-white/30 rounded-lg bg-white/20 text-white"
                    value={dateFilter}
                    onChange={(e) => setDateFilter(e.target.value)}
                  >
                    <option value="today">Today</option>
                    <option value="yesterday">Yesterday</option>
                    <option value="week">Last 7 days</option>
                    <option value="month">Last 30 days</option>
                    <option value="all">All time</option>
                  </select>
                </div>
              </CardContent>
            </Card>

            {/* Orders List */}
            <div className="space-y-4">
              {orders.map((order) => (
                <Card key={order.id} className="bg-white/10 backdrop-blur-sm shadow-lg border-0 hover:shadow-xl transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                      {/* Order Info */}
                      <div className="flex-1">
                        <div className="flex items-start gap-4">
                          <div className="h-12 w-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg flex-shrink-0">
                            {getStatusIcon(order.status)}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="text-lg font-bold text-white">{order.id}</h3>
                              {getStatusBadge(order.status)}
                              {getPaymentBadge(order.paymentStatus)}
                              <Badge variant="outline" className="text-xs">{order.channel}</Badge>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm">
                              <div className="flex items-center gap-2 text-gray-200">
                                <Users className="h-4 w-4" />
                                <span className="font-medium">{order.customer.name}</span>
                              </div>
                              <div className="flex items-center gap-2 text-gray-200">
                                <Package className="h-4 w-4" />
                                <span>{order.items} items</span>
                              </div>
                              <div className="flex items-center gap-2 text-gray-200">
                                <Calendar className="h-4 w-4" />
                                <span>{order.createdAt}</span>
                              </div>
                              <div className="flex items-center gap-2 text-gray-200">
                                <MapPin className="h-4 w-4" />
                                <span className="truncate">{order.shippingAddress}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Order Amount & Actions */}
                      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 lg:gap-6">
                        <div className="text-right">
                          <div className="text-sm text-gray-200">Total Amount</div>
                          <div className="text-2xl font-bold text-white">₹{order.total.toLocaleString()}</div>
                          <div className="flex items-center gap-1 text-xs text-gray-200 mt-1">
                            <CreditCard className="h-3 w-3" />
                            <span>{order.paymentMethod}</span>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" className="hover:bg-blue-50 dark:hover:bg-blue-900/20">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="outline" className="hover:bg-purple-50 dark:hover:bg-purple-900/20">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>

                    {/* Additional Info */}
                    {order.status === 'shipped' && order.trackingNumber && (
                      <div className="mt-4 pt-4 border-t border-white/20">
                        <div className="flex items-center gap-2 text-sm">
                          <Truck className="h-4 w-4 text-purple-400" />
                          <span className="text-gray-200">Tracking:</span>
                          <span className="font-mono font-semibold text-white">{order.trackingNumber}</span>
                          <span className="text-gray-200">• Expected: {order.expectedDelivery}</span>
                        </div>
                      </div>
                    )}

                    {order.status === 'cancelled' && order.cancelReason && (
                      <div className="mt-4 pt-4 border-t border-white/20">
                        <div className="flex items-center gap-2 text-sm">
                          <AlertCircle className="h-4 w-4 text-red-400" />
                          <span className="text-gray-200">Cancel Reason:</span>
                          <span className="text-white">{order.cancelReason}</span>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  )
}
