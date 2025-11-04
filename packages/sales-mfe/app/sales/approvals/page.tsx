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
      submittedBy: 'Rajesh Kumar',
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
      submittedBy: 'Vikram Singh',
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
      submittedBy: 'Sneha Reddy',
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
      submittedBy: 'Rohit Sharma',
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
      submittedBy: 'Kavita Joshi',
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
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Sales Approvals</h1>
              <p className="text-gray-600 dark:text-gray-400">Manage sales order approvals</p>
            </div>
          </div>
        </div>

        {/* Approvals Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold mb-2">Pending Approvals</h3>
            <p className="text-3xl font-bold text-yellow-600">{stats.pendingOrders}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold mb-2">Approved</h3>
            <p className="text-3xl font-bold text-green-600">{stats.approvedOrders}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold mb-2">Rejected</h3>
            <p className="text-3xl font-bold text-red-600">{stats.rejectedOrders}</p>
          </div>
        </div>
      </div>
    </div>
  )
}