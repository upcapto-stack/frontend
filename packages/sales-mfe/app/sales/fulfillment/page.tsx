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
      contactPerson: 'Rajesh Kumar',
      contactPhone: '+91-9876543210',
      amount: 125000,
      salesRep: 'Amit Kumar'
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
      contactPerson: 'Priya Sharma',
      contactPhone: '+91-9876543211',
      amount: 250000,
      salesRep: 'Vikram Singh'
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
      contactPerson: 'Deepak Singh',
      contactPhone: '+91-9876543212',
      amount: 320000,
      salesRep: 'Sneha Reddy'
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
      contactPerson: 'Anjali Patel',
      contactPhone: '+91-9876543213',
      amount: 180000,
      salesRep: 'Rohit Sharma'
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
      contactPerson: 'Arjun Verma',
      contactPhone: '+91-9876543214',
      amount: 450000,
      salesRep: 'Kavita Joshi'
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
    deliveredOrders: orders.filter(o => o.status === 'delivered').length,
    pendingOrders: orders.filter(o => o.status === 'ready' || o.status === 'in_progress').length,
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Order Fulfillment</h1>
              <p className="text-gray-600 dark:text-gray-400">Manage order fulfillment and shipping</p>
            </div>
          </div>
        </div>

        {/* Fulfillment Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold mb-2">Pending Fulfillment</h3>
            <p className="text-3xl font-bold text-yellow-600">{stats.pendingOrders}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold mb-2">Shipped</h3>
            <p className="text-3xl font-bold text-blue-600">{stats.shippedOrders}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold mb-2">Delivered</h3>
            <p className="text-3xl font-bold text-green-600">{stats.deliveredOrders}</p>
          </div>
        </div>
      </div>
    </div>
  )
}