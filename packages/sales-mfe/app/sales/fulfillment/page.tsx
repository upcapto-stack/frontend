'use client'

import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { 
  Package, 
  Search,
  Filter,
  Eye,
  Edit,
  Truck,
  MapPin,
  Clock,
  CheckCircle,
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
  ShoppingCart,
  Receipt,
  Phone,
  Mail
} from 'lucide-react'

interface FulfillmentOrder {
  id: string
  orderNumber: string
  customer: string
  customerCompany: string
  items: number
  status: 'ready' | 'in_progress' | 'shipped' | 'delivered' | 'returned'
  priority: 'low' | 'medium' | 'high' | 'critical'
  shipDate: string
  expectedDelivery: string
  actualDelivery?: string
  carrier: string
  trackingNumber: string
  weight: number
  dimensions: string
  shippingAddress: string
  contactPerson: string
  contactPhone: string
  amount: number
  salesRep: string
}

export default function OrderFulfillmentManagement() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [selectedPriority, setSelectedPriority] = useState('all')
  const [selectedCarrier, setSelectedCarrier] = useState('all')
  const [selectedSalesRep, setSelectedSalesRep] = useState('all')

  const [orders] = useState<FulfillmentOrder[]>([
    {
      id: '1',
      orderNumber: 'SO-2024-001',
      customer: 'ABC Corp',
      customerCompany: 'ABC Corporation',
      items: 4,
      status: 'ready',
      priority: 'high',
      shipDate: '2024-01-22',
      expectedDelivery: '2024-01-24',
      carrier: 'Blue Dart',
      trackingNumber: 'BD123456789',
      weight: 25.5,
      dimensions: '50x40x30 cm',
      shippingAddress: '123 Business Park, Mumbai, MH 400001',
      contactPerson: 'John Doe',
      contactPhone: '+91-9876543210',
      amount: 125000,
      salesRep: 'John Smith'
    },
    {
      id: '2',
      orderNumber: 'SO-2024-002',
      customer: 'Tech Solutions',
      customerCompany: 'Tech Solutions Inc',
      items: 3,
      status: 'in_progress',
      priority: 'medium',
      shipDate: '2024-01-23',
      expectedDelivery: '2024-01-25',
      carrier: 'FedEx',
      trackingNumber: 'FX987654321',
      weight: 18.2,
      dimensions: '45x35x25 cm',
      shippingAddress: '456 Tech Park, Bangalore, KA 560001',
      contactPerson: 'Jane Smith',
      contactPhone: '+91-9876543211',
      amount: 250000,
      salesRep: 'Mike Johnson'
    },
    {
      id: '3',
      orderNumber: 'SO-2024-003',
      customer: 'Mega Corp',
      customerCompany: 'Mega Corporation',
      items: 6,
      status: 'shipped',
      priority: 'high',
      shipDate: '2024-01-21',
      expectedDelivery: '2024-01-23',
      carrier: 'DHL',
      trackingNumber: 'DH456789123',
      weight: 35.8,
      dimensions: '60x50x40 cm',
      shippingAddress: '789 Corporate Plaza, Delhi, DL 110001',
      contactPerson: 'Mike Wilson',
      contactPhone: '+91-9876543212',
      amount: 320000,
      salesRep: 'Sarah Brown'
    },
    {
      id: '4',
      orderNumber: 'SO-2024-004',
      customer: 'Global Inc',
      customerCompany: 'Global Inc Ltd',
      items: 2,
      status: 'delivered',
      priority: 'low',
      shipDate: '2024-01-20',
      expectedDelivery: '2024-01-22',
      actualDelivery: '2024-01-22',
      carrier: 'Blue Dart',
      trackingNumber: 'BD789123456',
      weight: 12.3,
      dimensions: '30x25x20 cm',
      shippingAddress: '321 Global Tower, Chennai, TN 600001',
      contactPerson: 'Sarah Brown',
      contactPhone: '+91-9876543213',
      amount: 180000,
      salesRep: 'Tom Davis'
    },
    {
      id: '5',
      orderNumber: 'SO-2024-005',
      customer: 'Local Co',
      customerCompany: 'Local Company Ltd',
      items: 5,
      status: 'ready',
      priority: 'critical',
      shipDate: '2024-01-24',
      expectedDelivery: '2024-01-26',
      carrier: 'FedEx',
      trackingNumber: 'FX123456789',
      weight: 28.7,
      dimensions: '55x45x35 cm',
      shippingAddress: '654 Local Street, Pune, MH 411001',
      contactPerson: 'Tom Davis',
      contactPhone: '+91-9876543214',
      amount: 450000,
      salesRep: 'Lisa Wilson'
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
      case 'ready': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
      case 'in_progress': return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200'
      case 'shipped': return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
      case 'delivered': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'returned': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'ready': return <Package className="h-4 w-4 text-blue-600" />
      case 'in_progress': return <Clock className="h-4 w-4 text-orange-600" />
      case 'shipped': return <Truck className="h-4 w-4 text-purple-600" />
      case 'delivered': return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'returned': return <AlertCircle className="h-4 w-4 text-red-600" />
      default: return <Package className="h-4 w-4 text-gray-600" />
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

  const getCarrierColor = (carrier: string) => {
    switch (carrier) {
      case 'Blue Dart': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
      case 'FedEx': return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
      case 'DHL': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
  }

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.customerCompany.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.trackingNumber.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = selectedStatus === 'all' || order.status === selectedStatus
    const matchesPriority = selectedPriority === 'all' || order.priority === selectedPriority
    const matchesCarrier = selectedCarrier === 'all' || order.carrier === selectedCarrier
    const matchesSalesRep = selectedSalesRep === 'all' || order.salesRep === selectedSalesRep

    return matchesSearch && matchesStatus && matchesPriority && matchesCarrier && matchesSalesRep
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

  const stats = {
    totalOrders: orders.length,
    readyOrders: orders.filter(o => o.status === 'ready').length,
    inProgressOrders: orders.filter(o => o.status === 'in_progress').length,
    shippedOrders: orders.filter(o => o.status === 'shipped').length,
    deliveredOrders: orders.filter(o => o.status === 'delivered').length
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
                  <Package className="h-8 w-8 text-blue-600" />
                  Order Fulfillment Management
                </h1>
              </div>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                📊 Sales Management &gt; 📦 Order Fulfillment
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

        {/* Fulfillment Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Ready to Ship</p>
                  <p className="text-2xl font-bold text-blue-600">{stats.readyOrders}</p>
                </div>
                <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-full">
                  <Package className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">In Progress</p>
                  <p className="text-2xl font-bold text-orange-600">{stats.inProgressOrders}</p>
                </div>
                <div className="p-3 bg-orange-100 dark:bg-orange-900/20 rounded-full">
                  <Clock className="h-6 w-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Shipped</p>
                  <p className="text-2xl font-bold text-purple-600">{stats.shippedOrders}</p>
                </div>
                <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-full">
                  <Truck className="h-6 w-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Delivered</p>
                  <p className="text-2xl font-bold text-green-600">{stats.deliveredOrders}</p>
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
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Orders</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.totalOrders}</p>
                </div>
                <div className="p-3 bg-gray-100 dark:bg-gray-900/20 rounded-full">
                  <FileText className="h-6 w-6 text-gray-600" />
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
                      placeholder="Order #/Customer/Tracking #"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-32">
                    <Label htmlFor="status">Status</Label>
                    <select
                      id="status"
                      value={selectedStatus}
                      onChange={(e) => setSelectedStatus(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    >
                      <option value="all">All</option>
                      <option value="ready">Ready</option>
                      <option value="in_progress">In Progress</option>
                      <option value="shipped">Shipped</option>
                      <option value="delivered">Delivered</option>
                      <option value="returned">Returned</option>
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
                    <Label htmlFor="carrier">Carrier</Label>
                    <select
                      id="carrier"
                      value={selectedCarrier}
                      onChange={(e) => setSelectedCarrier(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    >
                      <option value="all">All</option>
                      <option value="Blue Dart">Blue Dart</option>
                      <option value="FedEx">FedEx</option>
                      <option value="DHL">DHL</option>
                    </select>
                  </div>
                  <div className="w-32">
                    <Label htmlFor="salesRep">Sales Rep</Label>
                    <select
                      id="salesRep"
                      value={selectedSalesRep}
                      onChange={(e) => setSelectedSalesRep(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    >
                      <option value="all">All</option>
                      <option value="John Smith">John Smith</option>
                      <option value="Mike Johnson">Mike Johnson</option>
                      <option value="Sarah Brown">Sarah Brown</option>
                      <option value="Tom Davis">Tom Davis</option>
                      <option value="Lisa Wilson">Lisa Wilson</option>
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
                <Package className="h-5 w-5 text-blue-600" />
                Fulfillment Queue (Total: {filteredOrders.length} orders)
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
                    <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Customer</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Items</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Status</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Priority</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Ship Date</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Carrier</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Tracking</th>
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
                          <p className="text-sm text-gray-600 dark:text-gray-400">{formatCurrency(order.amount)}</p>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">{order.customer}</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{order.customerCompany}</p>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">{order.items}</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{order.weight} kg</p>
                        </div>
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
                        <Badge className={getPriorityColor(order.priority)}>
                          {order.priority.toUpperCase()}
                        </Badge>
                      </td>
                      <td className="py-3 px-4">
                        <div>
                          <p className="text-gray-900 dark:text-white">{order.shipDate}</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">Exp: {order.expectedDelivery}</p>
                          {order.actualDelivery && (
                            <p className="text-sm text-green-600">Del: {order.actualDelivery}</p>
                          )}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <Badge className={getCarrierColor(order.carrier)}>
                          {order.carrier}
                        </Badge>
                      </td>
                      <td className="py-3 px-4">
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">{order.trackingNumber}</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{order.dimensions}</p>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <Button size="sm" variant="outline">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <MapPin className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <FileText className="h-4 w-4" />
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

        {/* Bulk Actions */}
        {selectedOrders.length > 0 && (
          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm mt-6">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Selected: {selectedOrders.length} orders
                </p>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    <Package className="h-4 w-4 mr-1" />
                    Update Status
                  </Button>
                  <Button variant="outline" size="sm">
                    <Truck className="h-4 w-4 mr-1" />
                    Assign Carrier
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-1" />
                    Export
                  </Button>
                  <Button variant="outline" size="sm">
                    <FileText className="h-4 w-4 mr-1" />
                    Generate Labels
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
