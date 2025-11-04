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
          </div>
        </div>

        {/* Mobile Sales Content */}
        <Card>
          <CardHeader>
            <CardTitle>Mobile Sales Dashboard</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 dark:text-gray-400">Mobile sales interface content coming soon...</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}