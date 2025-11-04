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

            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}