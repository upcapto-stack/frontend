'use client'

import { useState } from 'react'
import AdminLayout from '../../../components/layout/AdminLayout'
import DataGrid from '../../../components/shared/DataGrid'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Badge } from '../../../components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../components/ui/tabs'
import { ShoppingCart,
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
  Eye as EyeIcon,
  Edit as EditIcon,
  Plus as PlusIcon,
  Download as DownloadIcon,
  Upload as UploadIcon,
  Building2 as BuildingIcon,
  Package as PackageIcon,
  ShoppingCart as ShoppingCartIcon,
  DollarSign as DollarIcon,
  Clock as ClockIcon,
  FileText as FileTextIcon,
  Check as CheckIcon,
  Building} from 'lucide-react'

export default function PurchaseOrdersPage() {
  const [activeTab, setActiveTab] = useState('all')

  const stats = {
    totalPOs: 567,
    pendingApproval: 23,
    approved: 456,
    received: 389,
    totalValue: 23456789,
    avgPOValue: 41378,
    onTimeDelivery: 87.5
  }

  const purchaseOrders = [
    {
      id: 'PO-2024-001',
      poNumber: 'PO-001',
      vendor: 'OptiSupply India Pvt Ltd',
      orderDate: '2024-10-11',
      expectedDate: '2024-10-18',
      items: 45,
      totalAmount: 234567,
      paidAmount: 0,
      status: 'pending_approval',
      approver: 'Rajesh Kumar',
      category: 'Frames'
    },
    {
      id: 'PO-2024-002',
      poNumber: 'PO-002',
      vendor: 'LensMax Corporation',
      orderDate: '2024-10-10',
      expectedDate: '2024-10-17',
      items: 230,
      totalAmount: 456789,
      paidAmount: 456789,
      status: 'approved',
      approver: 'Priya Sharma',
      category: 'Lenses'
    },
    {
      id: 'PO-2024-003',
      poNumber: 'PO-003',
      vendor: 'Global Accessories Ltd',
      orderDate: '2024-10-05',
      expectedDate: '2024-10-12',
      items: 67,
      totalAmount: 123456,
      paidAmount: 123456,
      status: 'received',
      approver: 'Amit Patel',
      category: 'Accessories',
      receivedDate: '2024-10-11',
      grnNumber: 'GRN-2024-045'
    },
    {
      id: 'PO-2024-004',
      poNumber: 'PO-004',
      vendor: 'Premium Eyewear Suppliers',
      orderDate: '2024-09-25',
      expectedDate: '2024-10-02',
      items: 89,
      totalAmount: 678901,
      paidAmount: 0,
      status: 'overdue',
      approver: 'Sneha Reddy',
      category: 'Sunglasses'
    }
  ]

  const getStatusBadge = (status: string) => {
    const styles = {
      pending_approval: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
      approved: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
      received: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
      overdue: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
      cancelled: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-200'
    }
    const labels = {
      pending_approval: 'Pending Approval',
      approved: 'Approved',
      received: 'Received',
      overdue: 'Overdue',
      cancelled: 'Cancelled'
    }
    return <Badge className={styles[status as keyof typeof styles]}>{labels[status as keyof typeof labels]}</Badge>
  }

  const columns = [
    {
      key: 'poNumber',
      header: 'PO Number',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <div className="font-semibold text-white">{value}</div>
          <div className="text-sm text-gray-200">{row.id}</div>
        </div>
      )
    },
    {
      key: 'vendor',
      header: 'Vendor',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <div className="flex items-center gap-2">
            <Building2 className="h-4 w-4 text-blue-400" />
            <span className="font-semibold text-white">{value}</span>
          </div>
          <Badge variant="outline" className="text-xs mt-1">{row.category}</Badge>
        </div>
      )
    },
    {
      key: 'orderDate',
      header: 'Order Date',
      sortable: true,
      render: (value: string) => (
        <div className="text-sm text-gray-200">{value}</div>
      )
    },
    {
      key: 'expectedDate',
      header: 'Expected Date',
      sortable: true,
      render: (value: string, row: any) => {
        const isOverdue = row.status === 'overdue'
        return (
          <div className={`text-sm font-semibold ${isOverdue ? 'text-red-400' : 'text-gray-200'}`}>
            {value}
          </div>
        )
      }
    },
    {
      key: 'items',
      header: 'Items',
      sortable: true,
      render: (value: number) => (
        <div className="flex items-center gap-2">
          <Package className="h-4 w-4 text-purple-400" />
          <span className="font-semibold text-white">{value}</span>
        </div>
      )
    },
    {
      key: 'totalAmount',
      header: 'Amount',
      sortable: true,
      render: (value: number) => (
        <div className="font-semibold text-white">₹{value.toLocaleString()}</div>
      )
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (value: string) => getStatusBadge(value)
    }
  ]

  return (
    <AdminLayout>
      <div className="p-6 bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-900/10 dark:to-purple-900/10 min-h-screen">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center">
                <ShoppingCart className="w-8 h-8 mr-3 text-blue-400" />
                Purchase Orders
              </h1>
              <p className="text-gray-200 mt-2 text-lg">
                Manage procurement, vendors, GRN, and 3-way matching
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              'use client'

import { useState } from 'react'
import AdminLayout from '../../../components/layout/AdminLayout'
import DataGrid from '../../../components/shared/DataGrid'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Badge } from '../../../components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../components/ui/tabs'
import { ShoppingCart,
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
  Eye as EyeIcon,
  Edit as EditIcon,
  Plus as PlusIcon,
  Download as DownloadIcon,
  Upload as UploadIcon,
  Building2 as BuildingIcon,
  Package as PackageIcon,
  ShoppingCart as ShoppingCartIcon,
  DollarSign as DollarIcon,
  Clock as ClockIcon,
  FileText as FileTextIcon,
  Check as CheckIcon,
  Building} from 'lucide-react'

export default function PurchaseOrdersPage() {
  const [activeTab, setActiveTab] = useState('all')

  const stats = {
    totalPOs: 567,
    pendingApproval: 23,
    approved: 456,
    received: 389,
    totalValue: 23456789,
    avgPOValue: 41378,
    onTimeDelivery: 87.5
  }

  const purchaseOrders = [
    {
      id: 'PO-2024-001',
      poNumber: 'PO-001',
      vendor: 'OptiSupply India Pvt Ltd',
      orderDate: '2024-10-11',
      expectedDate: '2024-10-18',
      items: 45,
      totalAmount: 234567,
      paidAmount: 0,
      status: 'pending_approval',
      approver: 'Rajesh Kumar',
      category: 'Frames'
    },
    {
      id: 'PO-2024-002',
      poNumber: 'PO-002',
      vendor: 'LensMax Corporation',
      orderDate: '2024-10-10',
      expectedDate: '2024-10-17',
      items: 230,
      totalAmount: 456789,
      paidAmount: 456789,
      status: 'approved',
      approver: 'Priya Sharma',
      category: 'Lenses'
    },
    {
      id: 'PO-2024-003',
      poNumber: 'PO-003',
      vendor: 'Global Accessories Ltd',
      orderDate: '2024-10-05',
      expectedDate: '2024-10-12',
      items: 67,
      totalAmount: 123456,
      paidAmount: 123456,
      status: 'received',
      approver: 'Amit Patel',
      category: 'Accessories',
      receivedDate: '2024-10-11',
      grnNumber: 'GRN-2024-045'
    },
    {
      id: 'PO-2024-004',
      poNumber: 'PO-004',
      vendor: 'Premium Eyewear Suppliers',
      orderDate: '2024-09-25',
      expectedDate: '2024-10-02',
      items: 89,
      totalAmount: 678901,
      paidAmount: 0,
      status: 'overdue',
      approver: 'Sneha Reddy',
      category: 'Sunglasses'
    }
  ]

  const getStatusBadge = (status: string) => {
    const styles = {
      pending_approval: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
      approved: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
      received: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
      overdue: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
      cancelled: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-200'
    }
    const labels = {
      pending_approval: 'Pending Approval',
      approved: 'Approved',
      received: 'Received',
      overdue: 'Overdue',
      cancelled: 'Cancelled'
    }
    return <Badge className={styles[status as keyof typeof styles]}>{labels[status as keyof typeof labels]}</Badge>
  }

  const columns = [
    {
      key: 'poNumber',
      header: 'PO Number',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <div className="font-semibold text-white">{value}</div>
          <div className="text-sm text-gray-200">{row.id}</div>
        </div>
      )
    },
    {
      key: 'vendor',
      header: 'Vendor',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <div className="flex items-center gap-2">
            <Building2 className="h-4 w-4 text-blue-400" />
            <span className="font-semibold text-white">{value}</span>
          </div>
          <Badge variant="outline" className="text-xs mt-1">{row.category}</Badge>
        </div>
      )
    },
    {
      key: 'orderDate',
      header: 'Order Date',
      sortable: true,
      render: (value: string) => (
        <div className="text-sm text-gray-200">{value}</div>
      )
    },
    {
      key: 'expectedDate',
      header: 'Expected Date',
      sortable: true,
      render: (value: string, row: any) => {
        const isOverdue = row.status === 'overdue'
        
  const handleDownloadclassNamew4h4mr2ExportPOs = () => {
    console.log('<Download className="w-4 h-4 mr-2" />
                Export POs clicked');
    // TODO: Implement <Download className="w-4 h-4 mr-2" />
                Export POs functionality
  };
return (
          <div className={`text-sm font-semibold ${isOverdue ? 'text-red-400' : 'text-gray-200'}`}>
            {value}
          </div>
        )
      }
    },
    {
      key: 'items',
      header: 'Items',
      sortable: true,
      render: (value: number) => (
        <div className="flex items-center gap-2">
          <Package className="h-4 w-4 text-purple-400" />
          <span className="font-semibold text-white">{value}</span>
        </div>
      )
    },
    {
      key: 'totalAmount',
      header: 'Amount',
      sortable: true,
      render: (value: number) => (
        <div className="font-semibold text-white">₹{value.toLocaleString()}</div>
      )
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (value: string) => getStatusBadge(value)
    }
  ]

  return (
    <AdminLayout>
      <div className="p-6 bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-900/10 dark:to-purple-900/10 min-h-screen">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center">
                <ShoppingCart className="w-8 h-8 mr-3 text-blue-400" />
                Purchase Orders
              </h1>
              <p className="text-gray-200 mt-2 text-lg">
                Manage procurement, vendors, GRN, and 3-way matching
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Buttonvariant="outline" className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20 transition-all duration-200 shadow-md" onClick={handleDownloadclassNamew4h4mr2ExportPOs}>
                <Download className="w-4 h-4 mr-2" />
                Export POs
              </Button>
              'use client'

import { useState } from 'react'
import AdminLayout from '../../../components/layout/AdminLayout'
import DataGrid from '../../../components/shared/DataGrid'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Badge } from '../../../components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../components/ui/tabs'
import { ShoppingCart,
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
  Eye as EyeIcon,
  Edit as EditIcon,
  Plus as PlusIcon,
  Download as DownloadIcon,
  Upload as UploadIcon,
  Building2 as BuildingIcon,
  Package as PackageIcon,
  ShoppingCart as ShoppingCartIcon,
  DollarSign as DollarIcon,
  Clock as ClockIcon,
  FileText as FileTextIcon,
  Check as CheckIcon,
  Building} from 'lucide-react'

export default function PurchaseOrdersPage() {
  const [activeTab, setActiveTab] = useState('all')

  const stats = {
    totalPOs: 567,
    pendingApproval: 23,
    approved: 456,
    received: 389,
    totalValue: 23456789,
    avgPOValue: 41378,
    onTimeDelivery: 87.5
  }

  const purchaseOrders = [
    {
      id: 'PO-2024-001',
      poNumber: 'PO-001',
      vendor: 'OptiSupply India Pvt Ltd',
      orderDate: '2024-10-11',
      expectedDate: '2024-10-18',
      items: 45,
      totalAmount: 234567,
      paidAmount: 0,
      status: 'pending_approval',
      approver: 'Rajesh Kumar',
      category: 'Frames'
    },
    {
      id: 'PO-2024-002',
      poNumber: 'PO-002',
      vendor: 'LensMax Corporation',
      orderDate: '2024-10-10',
      expectedDate: '2024-10-17',
      items: 230,
      totalAmount: 456789,
      paidAmount: 456789,
      status: 'approved',
      approver: 'Priya Sharma',
      category: 'Lenses'
    },
    {
      id: 'PO-2024-003',
      poNumber: 'PO-003',
      vendor: 'Global Accessories Ltd',
      orderDate: '2024-10-05',
      expectedDate: '2024-10-12',
      items: 67,
      totalAmount: 123456,
      paidAmount: 123456,
      status: 'received',
      approver: 'Amit Patel',
      category: 'Accessories',
      receivedDate: '2024-10-11',
      grnNumber: 'GRN-2024-045'
    },
    {
      id: 'PO-2024-004',
      poNumber: 'PO-004',
      vendor: 'Premium Eyewear Suppliers',
      orderDate: '2024-09-25',
      expectedDate: '2024-10-02',
      items: 89,
      totalAmount: 678901,
      paidAmount: 0,
      status: 'overdue',
      approver: 'Sneha Reddy',
      category: 'Sunglasses'
    }
  ]

  const getStatusBadge = (status: string) => {
    const styles = {
      pending_approval: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
      approved: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
      received: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
      overdue: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
      cancelled: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-200'
    }
    const labels = {
      pending_approval: 'Pending Approval',
      approved: 'Approved',
      received: 'Received',
      overdue: 'Overdue',
      cancelled: 'Cancelled'
    }
    return <Badge className={styles[status as keyof typeof styles]}>{labels[status as keyof typeof labels]}</Badge>
  }

  const columns = [
    {
      key: 'poNumber',
      header: 'PO Number',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <div className="font-semibold text-white">{value}</div>
          <div className="text-sm text-gray-200">{row.id}</div>
        </div>
      )
    },
    {
      key: 'vendor',
      header: 'Vendor',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <div className="flex items-center gap-2">
            <Building2 className="h-4 w-4 text-blue-400" />
            <span className="font-semibold text-white">{value}</span>
          </div>
          <Badge variant="outline" className="text-xs mt-1">{row.category}</Badge>
        </div>
      )
    },
    {
      key: 'orderDate',
      header: 'Order Date',
      sortable: true,
      render: (value: string) => (
        <div className="text-sm text-gray-200">{value}</div>
      )
    },
    {
      key: 'expectedDate',
      header: 'Expected Date',
      sortable: true,
      render: (value: string, row: any) => {
        const isOverdue = row.status === 'overdue'
        
  const handlePlusclassNamew4h4mr2CreatePO = () => {
    console.log('<Plus className="w-4 h-4 mr-2" />
                Create PO clicked');
    // TODO: Implement <Plus className="w-4 h-4 mr-2" />
                Create PO functionality
  };
return (
          <div className={`text-sm font-semibold ${isOverdue ? 'text-red-400' : 'text-gray-200'}`}>
            {value}
          </div>
        )
      }
    },
    {
      key: 'items',
      header: 'Items',
      sortable: true,
      render: (value: number) => (
        <div className="flex items-center gap-2">
          <Package className="h-4 w-4 text-purple-400" />
          <span className="font-semibold text-white">{value}</span>
        </div>
      )
    },
    {
      key: 'totalAmount',
      header: 'Amount',
      sortable: true,
      render: (value: number) => (
        <div className="font-semibold text-white">₹{value.toLocaleString()}</div>
      )
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (value: string) => getStatusBadge(value)
    }
  ]

  return (
    <AdminLayout>
      <div className="p-6 bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-900/10 dark:to-purple-900/10 min-h-screen">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center">
                <ShoppingCart className="w-8 h-8 mr-3 text-blue-400" />
                Purchase Orders
              </h1>
              <p className="text-gray-200 mt-2 text-lg">
                Manage procurement, vendors, GRN, and 3-way matching
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              'use client'

import { useState } from 'react'
import AdminLayout from '../../../components/layout/AdminLayout'
import DataGrid from '../../../components/shared/DataGrid'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Badge } from '../../../components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../components/ui/tabs'
import { ShoppingCart,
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
  Eye as EyeIcon,
  Edit as EditIcon,
  Plus as PlusIcon,
  Download as DownloadIcon,
  Upload as UploadIcon,
  Building2 as BuildingIcon,
  Package as PackageIcon,
  ShoppingCart as ShoppingCartIcon,
  DollarSign as DollarIcon,
  Clock as ClockIcon,
  FileText as FileTextIcon,
  Check as CheckIcon,
  Building} from 'lucide-react'

export default function PurchaseOrdersPage() {
  const [activeTab, setActiveTab] = useState('all')

  const stats = {
    totalPOs: 567,
    pendingApproval: 23,
    approved: 456,
    received: 389,
    totalValue: 23456789,
    avgPOValue: 41378,
    onTimeDelivery: 87.5
  }

  const purchaseOrders = [
    {
      id: 'PO-2024-001',
      poNumber: 'PO-001',
      vendor: 'OptiSupply India Pvt Ltd',
      orderDate: '2024-10-11',
      expectedDate: '2024-10-18',
      items: 45,
      totalAmount: 234567,
      paidAmount: 0,
      status: 'pending_approval',
      approver: 'Rajesh Kumar',
      category: 'Frames'
    },
    {
      id: 'PO-2024-002',
      poNumber: 'PO-002',
      vendor: 'LensMax Corporation',
      orderDate: '2024-10-10',
      expectedDate: '2024-10-17',
      items: 230,
      totalAmount: 456789,
      paidAmount: 456789,
      status: 'approved',
      approver: 'Priya Sharma',
      category: 'Lenses'
    },
    {
      id: 'PO-2024-003',
      poNumber: 'PO-003',
      vendor: 'Global Accessories Ltd',
      orderDate: '2024-10-05',
      expectedDate: '2024-10-12',
      items: 67,
      totalAmount: 123456,
      paidAmount: 123456,
      status: 'received',
      approver: 'Amit Patel',
      category: 'Accessories',
      receivedDate: '2024-10-11',
      grnNumber: 'GRN-2024-045'
    },
    {
      id: 'PO-2024-004',
      poNumber: 'PO-004',
      vendor: 'Premium Eyewear Suppliers',
      orderDate: '2024-09-25',
      expectedDate: '2024-10-02',
      items: 89,
      totalAmount: 678901,
      paidAmount: 0,
      status: 'overdue',
      approver: 'Sneha Reddy',
      category: 'Sunglasses'
    }
  ]

  const getStatusBadge = (status: string) => {
    const styles = {
      pending_approval: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
      approved: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
      received: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
      overdue: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
      cancelled: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-200'
    }
    const labels = {
      pending_approval: 'Pending Approval',
      approved: 'Approved',
      received: 'Received',
      overdue: 'Overdue',
      cancelled: 'Cancelled'
    }
    return <Badge className={styles[status as keyof typeof styles]}>{labels[status as keyof typeof labels]}</Badge>
  }

  const columns = [
    {
      key: 'poNumber',
      header: 'PO Number',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <div className="font-semibold text-white">{value}</div>
          <div className="text-sm text-gray-200">{row.id}</div>
        </div>
      )
    },
    {
      key: 'vendor',
      header: 'Vendor',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <div className="flex items-center gap-2">
            <Building2 className="h-4 w-4 text-blue-400" />
            <span className="font-semibold text-white">{value}</span>
          </div>
          <Badge variant="outline" className="text-xs mt-1">{row.category}</Badge>
        </div>
      )
    },
    {
      key: 'orderDate',
      header: 'Order Date',
      sortable: true,
      render: (value: string) => (
        <div className="text-sm text-gray-200">{value}</div>
      )
    },
    {
      key: 'expectedDate',
      header: 'Expected Date',
      sortable: true,
      render: (value: string, row: any) => {
        const isOverdue = row.status === 'overdue'
        
  const handleDownloadclassNamew4h4mr2ExportPOs = () => {
    console.log('<Download className="w-4 h-4 mr-2" />
                Export POs clicked');
    // TODO: Implement <Download className="w-4 h-4 mr-2" />
                Export POs functionality
  };
return (
          <div className={`text-sm font-semibold ${isOverdue ? 'text-red-400' : 'text-gray-200'}`}>
            {value}
          </div>
        )
      }
    },
    {
      key: 'items',
      header: 'Items',
      sortable: true,
      render: (value: number) => (
        <div className="flex items-center gap-2">
          <Package className="h-4 w-4 text-purple-400" />
          <span className="font-semibold text-white">{value}</span>
        </div>
      )
    },
    {
      key: 'totalAmount',
      header: 'Amount',
      sortable: true,
      render: (value: number) => (
        <div className="font-semibold text-white">₹{value.toLocaleString()}</div>
      )
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (value: string) => getStatusBadge(value)
    }
  ]

  return (
    <AdminLayout>
      <div className="p-6 bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-900/10 dark:to-purple-900/10 min-h-screen">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center">
                <ShoppingCart className="w-8 h-8 mr-3 text-blue-400" />
                Purchase Orders
              </h1>
              <p className="text-gray-200 mt-2 text-lg">
                Manage procurement, vendors, GRN, and 3-way matching
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Buttonvariant="outline" className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20 transition-all duration-200 shadow-md" onClick={handleDownloadclassNamew4h4mr2ExportPOs}>
                <Download className="w-4 h-4 mr-2" />
                Export POs
              </Button>
              <ButtonclassName="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl" onClick={handlePlusclassNamew4h4mr2CreatePO}>
                <Plus className="w-4 h-4 mr-2" />
                Create PO
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total POs</CardTitle>
              <FileText className="h-5 w-5 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-400">{stats.totalPOs}</div>
              <p className="text-xs text-gray-200 mt-1">All purchase orders</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total Value</CardTitle>
              <DollarSign className="h-5 w-5 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-400">₹{(stats.totalValue / 10000000).toFixed(1)}Cr</div>
              <p className="text-xs text-gray-200 mt-1">Procurement value</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Pending Approval</CardTitle>
              <Clock className="h-5 w-5 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-yellow-600">{stats.pendingApproval}</div>
              <p className="text-xs text-gray-200 mt-1">Awaiting approval</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">On-Time Delivery</CardTitle>
              <TrendingUp className="h-5 w-5 text-purple-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-400">{stats.onTimeDelivery}%</div>
              <p className="text-xs text-gray-200 mt-1">Vendor performance</p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 lg:w-auto lg:inline-flex">
            <TabsTrigger value="all">All POs ({stats.totalPOs})</TabsTrigger>
            <TabsTrigger value="pending">Pending ({stats.pendingApproval})</TabsTrigger>
            <TabsTrigger value="approved">Approved ({stats.approved})</TabsTrigger>
            <TabsTrigger value="received">Received ({stats.received})</TabsTrigger>
            <TabsTrigger value="vendors">Vendors</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab}>
            {activeTab !== 'vendors' ? (
              <DataGrid
                columns={columns}
                data={purchaseOrders}
                pageSize={10}
                selectable={true}
                exportable={true}
                searchable={true}
                filterable={true}
                onView={(row) => console.log('View PO:', row)}
                onEdit={(row) => console.log('Edit PO:', row)}
              />
            ) : (
              <Card className="bg-white/10 backdrop-blur-sm shadow-lg border-0">
                <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                  <CardTitle className="text-xl font-bold text-white">Vendor Management</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[
                      { name: 'OptiSupply India Pvt Ltd', category: 'Frames', orders: 156, spent: 4567890, rating: 4.8, onTime: 92 },
                      { name: 'LensMax Corporation', category: 'Lenses', orders: 234, spent: 7890123, rating: 4.6, onTime: 87 },
                      { name: 'Global Accessories Ltd', category: 'Accessories', orders: 89, spent: 2345678, rating: 4.3, onTime: 78 }
                    ].map((vendor, idx) => (
                      <Card key={idx} className="border-2 border-white/20 hover:border-blue-500 transition-all">
                        <CardContent className="p-6">
                          <div className="flex items-center justify-between mb-4">
                            <Building2 className="h-10 w-10 text-blue-400" />
                            <Badge variant="outline">{vendor.category}</Badge>
                          </div>
                          <h3 className="font-semibold text-white mb-4">{vendor.name}</h3>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-gray-200">Total Orders</span>
                              <span className="font-semibold text-white">{vendor.orders}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-200">Total Spent</span>
                              <span className="font-semibold text-green-400">₹{(vendor.spent / 100000).toFixed(1)}L</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-200">Rating</span>
                              <span className="font-semibold text-yellow-600">⭐ {vendor.rating}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-200">On-Time</span>
                              <span className="font-semibold text-blue-400">{vendor.onTime}%</span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  )
}

              'use client'

import { useState } from 'react'
import AdminLayout from '../../../components/layout/AdminLayout'
import DataGrid from '../../../components/shared/DataGrid'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Badge } from '../../../components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../components/ui/tabs'
import { ShoppingCart,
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
  Eye as EyeIcon,
  Edit as EditIcon,
  Plus as PlusIcon,
  Download as DownloadIcon,
  Upload as UploadIcon,
  Building2 as BuildingIcon,
  Package as PackageIcon,
  ShoppingCart as ShoppingCartIcon,
  DollarSign as DollarIcon,
  Clock as ClockIcon,
  FileText as FileTextIcon,
  Check as CheckIcon,
  Building} from 'lucide-react'

export default function PurchaseOrdersPage() {
  const [activeTab, setActiveTab] = useState('all')

  const stats = {
    totalPOs: 567,
    pendingApproval: 23,
    approved: 456,
    received: 389,
    totalValue: 23456789,
    avgPOValue: 41378,
    onTimeDelivery: 87.5
  }

  const purchaseOrders = [
    {
      id: 'PO-2024-001',
      poNumber: 'PO-001',
      vendor: 'OptiSupply India Pvt Ltd',
      orderDate: '2024-10-11',
      expectedDate: '2024-10-18',
      items: 45,
      totalAmount: 234567,
      paidAmount: 0,
      status: 'pending_approval',
      approver: 'Rajesh Kumar',
      category: 'Frames'
    },
    {
      id: 'PO-2024-002',
      poNumber: 'PO-002',
      vendor: 'LensMax Corporation',
      orderDate: '2024-10-10',
      expectedDate: '2024-10-17',
      items: 230,
      totalAmount: 456789,
      paidAmount: 456789,
      status: 'approved',
      approver: 'Priya Sharma',
      category: 'Lenses'
    },
    {
      id: 'PO-2024-003',
      poNumber: 'PO-003',
      vendor: 'Global Accessories Ltd',
      orderDate: '2024-10-05',
      expectedDate: '2024-10-12',
      items: 67,
      totalAmount: 123456,
      paidAmount: 123456,
      status: 'received',
      approver: 'Amit Patel',
      category: 'Accessories',
      receivedDate: '2024-10-11',
      grnNumber: 'GRN-2024-045'
    },
    {
      id: 'PO-2024-004',
      poNumber: 'PO-004',
      vendor: 'Premium Eyewear Suppliers',
      orderDate: '2024-09-25',
      expectedDate: '2024-10-02',
      items: 89,
      totalAmount: 678901,
      paidAmount: 0,
      status: 'overdue',
      approver: 'Sneha Reddy',
      category: 'Sunglasses'
    }
  ]

  const getStatusBadge = (status: string) => {
    const styles = {
      pending_approval: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
      approved: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
      received: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
      overdue: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
      cancelled: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-200'
    }
    const labels = {
      pending_approval: 'Pending Approval',
      approved: 'Approved',
      received: 'Received',
      overdue: 'Overdue',
      cancelled: 'Cancelled'
    }
    return <Badge className={styles[status as keyof typeof styles]}>{labels[status as keyof typeof labels]}</Badge>
  }

  const columns = [
    {
      key: 'poNumber',
      header: 'PO Number',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <div className="font-semibold text-white">{value}</div>
          <div className="text-sm text-gray-200">{row.id}</div>
        </div>
      )
    },
    {
      key: 'vendor',
      header: 'Vendor',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <div className="flex items-center gap-2">
            <Building2 className="h-4 w-4 text-blue-400" />
            <span className="font-semibold text-white">{value}</span>
          </div>
          <Badge variant="outline" className="text-xs mt-1">{row.category}</Badge>
        </div>
      )
    },
    {
      key: 'orderDate',
      header: 'Order Date',
      sortable: true,
      render: (value: string) => (
        <div className="text-sm text-gray-200">{value}</div>
      )
    },
    {
      key: 'expectedDate',
      header: 'Expected Date',
      sortable: true,
      render: (value: string, row: any) => {
        const isOverdue = row.status === 'overdue'
        
  const handlePlusclassNamew4h4mr2CreatePO = () => {
    console.log('<Plus className="w-4 h-4 mr-2" />
                Create PO clicked');
    // TODO: Implement <Plus className="w-4 h-4 mr-2" />
                Create PO functionality
  };
return (
          <div className={`text-sm font-semibold ${isOverdue ? 'text-red-400' : 'text-gray-200'}`}>
            {value}
          </div>
        )
      }
    },
    {
      key: 'items',
      header: 'Items',
      sortable: true,
      render: (value: number) => (
        <div className="flex items-center gap-2">
          <Package className="h-4 w-4 text-purple-400" />
          <span className="font-semibold text-white">{value}</span>
        </div>
      )
    },
    {
      key: 'totalAmount',
      header: 'Amount',
      sortable: true,
      render: (value: number) => (
        <div className="font-semibold text-white">₹{value.toLocaleString()}</div>
      )
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (value: string) => getStatusBadge(value)
    }
  ]

  return (
    <AdminLayout>
      <div className="p-6 bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-900/10 dark:to-purple-900/10 min-h-screen">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center">
                <ShoppingCart className="w-8 h-8 mr-3 text-blue-400" />
                Purchase Orders
              </h1>
              <p className="text-gray-200 mt-2 text-lg">
                Manage procurement, vendors, GRN, and 3-way matching
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button variant="outline" className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20 transition-all duration-200 shadow-md">
                <Download className="w-4 h-4 mr-2" />
                Export POs
              </Button>
              <ButtonclassName="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl" onClick={handlePlusclassNamew4h4mr2CreatePO}>
                <Plus className="w-4 h-4 mr-2" />
                Create PO
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total POs</CardTitle>
              <FileText className="h-5 w-5 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-400">{stats.totalPOs}</div>
              <p className="text-xs text-gray-200 mt-1">All purchase orders</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total Value</CardTitle>
              <DollarSign className="h-5 w-5 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-400">₹{(stats.totalValue / 10000000).toFixed(1)}Cr</div>
              <p className="text-xs text-gray-200 mt-1">Procurement value</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Pending Approval</CardTitle>
              <Clock className="h-5 w-5 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-yellow-600">{stats.pendingApproval}</div>
              <p className="text-xs text-gray-200 mt-1">Awaiting approval</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">On-Time Delivery</CardTitle>
              <TrendingUp className="h-5 w-5 text-purple-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-400">{stats.onTimeDelivery}%</div>
              <p className="text-xs text-gray-200 mt-1">Vendor performance</p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 lg:w-auto lg:inline-flex">
            <TabsTrigger value="all">All POs ({stats.totalPOs})</TabsTrigger>
            <TabsTrigger value="pending">Pending ({stats.pendingApproval})</TabsTrigger>
            <TabsTrigger value="approved">Approved ({stats.approved})</TabsTrigger>
            <TabsTrigger value="received">Received ({stats.received})</TabsTrigger>
            <TabsTrigger value="vendors">Vendors</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab}>
            {activeTab !== 'vendors' ? (
              <DataGrid
                columns={columns}
                data={purchaseOrders}
                pageSize={10}
                selectable={true}
                exportable={true}
                searchable={true}
                filterable={true}
                onView={(row) => console.log('View PO:', row)}
                onEdit={(row) => console.log('Edit PO:', row)}
              />
            ) : (
              <Card className="bg-white/10 backdrop-blur-sm shadow-lg border-0">
                <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                  <CardTitle className="text-xl font-bold text-white">Vendor Management</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[
                      { name: 'OptiSupply India Pvt Ltd', category: 'Frames', orders: 156, spent: 4567890, rating: 4.8, onTime: 92 },
                      { name: 'LensMax Corporation', category: 'Lenses', orders: 234, spent: 7890123, rating: 4.6, onTime: 87 },
                      { name: 'Global Accessories Ltd', category: 'Accessories', orders: 89, spent: 2345678, rating: 4.3, onTime: 78 }
                    ].map((vendor, idx) => (
                      <Card key={idx} className="border-2 border-white/20 hover:border-blue-500 transition-all">
                        <CardContent className="p-6">
                          <div className="flex items-center justify-between mb-4">
                            <Building2 className="h-10 w-10 text-blue-400" />
                            <Badge variant="outline">{vendor.category}</Badge>
                          </div>
                          <h3 className="font-semibold text-white mb-4">{vendor.name}</h3>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-gray-200">Total Orders</span>
                              <span className="font-semibold text-white">{vendor.orders}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-200">Total Spent</span>
                              <span className="font-semibold text-green-400">₹{(vendor.spent / 100000).toFixed(1)}L</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-200">Rating</span>
                              <span className="font-semibold text-yellow-600">⭐ {vendor.rating}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-200">On-Time</span>
                              <span className="font-semibold text-blue-400">{vendor.onTime}%</span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  )
}

            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total POs</CardTitle>
              <FileText className="h-5 w-5 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-400">{stats.totalPOs}</div>
              <p className="text-xs text-gray-200 mt-1">All purchase orders</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total Value</CardTitle>
              <DollarSign className="h-5 w-5 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-400">₹{(stats.totalValue / 10000000).toFixed(1)}Cr</div>
              <p className="text-xs text-gray-200 mt-1">Procurement value</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Pending Approval</CardTitle>
              <Clock className="h-5 w-5 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-yellow-600">{stats.pendingApproval}</div>
              <p className="text-xs text-gray-200 mt-1">Awaiting approval</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">On-Time Delivery</CardTitle>
              <TrendingUp className="h-5 w-5 text-purple-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-400">{stats.onTimeDelivery}%</div>
              <p className="text-xs text-gray-200 mt-1">Vendor performance</p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 lg:w-auto lg:inline-flex">
            <TabsTrigger value="all">All POs ({stats.totalPOs})</TabsTrigger>
            <TabsTrigger value="pending">Pending ({stats.pendingApproval})</TabsTrigger>
            <TabsTrigger value="approved">Approved ({stats.approved})</TabsTrigger>
            <TabsTrigger value="received">Received ({stats.received})</TabsTrigger>
            <TabsTrigger value="vendors">Vendors</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab}>
            {activeTab !== 'vendors' ? (
              <DataGrid
                columns={columns}
                data={purchaseOrders}
                pageSize={10}
                selectable={true}
                exportable={true}
                searchable={true}
                filterable={true}
                onView={(row) => console.log('View PO:', row)}
                onEdit={(row) => console.log('Edit PO:', row)}
              />
            ) : (
              <Card className="bg-white/10 backdrop-blur-sm shadow-lg border-0">
                <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                  <CardTitle className="text-xl font-bold text-white">Vendor Management</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[
                      { name: 'OptiSupply India Pvt Ltd', category: 'Frames', orders: 156, spent: 4567890, rating: 4.8, onTime: 92 },
                      { name: 'LensMax Corporation', category: 'Lenses', orders: 234, spent: 7890123, rating: 4.6, onTime: 87 },
                      { name: 'Global Accessories Ltd', category: 'Accessories', orders: 89, spent: 2345678, rating: 4.3, onTime: 78 }
                    ].map((vendor, idx) => (
                      <Card key={idx} className="border-2 border-white/20 hover:border-blue-500 transition-all">
                        <CardContent className="p-6">
                          <div className="flex items-center justify-between mb-4">
                            <Building2 className="h-10 w-10 text-blue-400" />
                            <Badge variant="outline">{vendor.category}</Badge>
                          </div>
                          <h3 className="font-semibold text-white mb-4">{vendor.name}</h3>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-gray-200">Total Orders</span>
                              <span className="font-semibold text-white">{vendor.orders}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-200">Total Spent</span>
                              <span className="font-semibold text-green-400">₹{(vendor.spent / 100000).toFixed(1)}L</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-200">Rating</span>
                              <span className="font-semibold text-yellow-600">⭐ {vendor.rating}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-200">On-Time</span>
                              <span className="font-semibold text-blue-400">{vendor.onTime}%</span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  )
}

            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total POs</CardTitle>
              <FileText className="h-5 w-5 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-400">{stats.totalPOs}</div>
              <p className="text-xs text-gray-200 mt-1">All purchase orders</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total Value</CardTitle>
              <DollarSign className="h-5 w-5 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-400">₹{(stats.totalValue / 10000000).toFixed(1)}Cr</div>
              <p className="text-xs text-gray-200 mt-1">Procurement value</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Pending Approval</CardTitle>
              <Clock className="h-5 w-5 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-yellow-600">{stats.pendingApproval}</div>
              <p className="text-xs text-gray-200 mt-1">Awaiting approval</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">On-Time Delivery</CardTitle>
              <TrendingUp className="h-5 w-5 text-purple-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-400">{stats.onTimeDelivery}%</div>
              <p className="text-xs text-gray-200 mt-1">Vendor performance</p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 lg:w-auto lg:inline-flex">
            <TabsTrigger value="all">All POs ({stats.totalPOs})</TabsTrigger>
            <TabsTrigger value="pending">Pending ({stats.pendingApproval})</TabsTrigger>
            <TabsTrigger value="approved">Approved ({stats.approved})</TabsTrigger>
            <TabsTrigger value="received">Received ({stats.received})</TabsTrigger>
            <TabsTrigger value="vendors">Vendors</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab}>
            {activeTab !== 'vendors' ? (
              <DataGrid
                columns={columns}
                data={purchaseOrders}
                pageSize={10}
                selectable={true}
                exportable={true}
                searchable={true}
                filterable={true}
                onView={(row) => console.log('View PO:', row)}
                onEdit={(row) => console.log('Edit PO:', row)}
              />
            ) : (
              <Card className="bg-white/10 backdrop-blur-sm shadow-lg border-0">
                <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                  <CardTitle className="text-xl font-bold text-white">Vendor Management</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[
                      { name: 'OptiSupply India Pvt Ltd', category: 'Frames', orders: 156, spent: 4567890, rating: 4.8, onTime: 92 },
                      { name: 'LensMax Corporation', category: 'Lenses', orders: 234, spent: 7890123, rating: 4.6, onTime: 87 },
                      { name: 'Global Accessories Ltd', category: 'Accessories', orders: 89, spent: 2345678, rating: 4.3, onTime: 78 }
                    ].map((vendor, idx) => (
                      <Card key={idx} className="border-2 border-white/20 hover:border-blue-500 transition-all">
                        <CardContent className="p-6">
                          <div className="flex items-center justify-between mb-4">
                            <Building2 className="h-10 w-10 text-blue-400" />
                            <Badge variant="outline">{vendor.category}</Badge>
                          </div>
                          <h3 className="font-semibold text-white mb-4">{vendor.name}</h3>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-gray-200">Total Orders</span>
                              <span className="font-semibold text-white">{vendor.orders}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-200">Total Spent</span>
                              <span className="font-semibold text-green-400">₹{(vendor.spent / 100000).toFixed(1)}L</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-200">Rating</span>
                              <span className="font-semibold text-yellow-600">⭐ {vendor.rating}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-200">On-Time</span>
                              <span className="font-semibold text-blue-400">{vendor.onTime}%</span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  )
}

              'use client'

import { useState } from 'react'
import AdminLayout from '../../../components/layout/AdminLayout'
import DataGrid from '../../../components/shared/DataGrid'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Badge } from '../../../components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../components/ui/tabs'
import { ShoppingCart,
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
  Eye as EyeIcon,
  Edit as EditIcon,
  Plus as PlusIcon,
  Download as DownloadIcon,
  Upload as UploadIcon,
  Building2 as BuildingIcon,
  Package as PackageIcon,
  ShoppingCart as ShoppingCartIcon,
  DollarSign as DollarIcon,
  Clock as ClockIcon,
  FileText as FileTextIcon,
  Check as CheckIcon,
  Building} from 'lucide-react'

export default function PurchaseOrdersPage() {
  const [activeTab, setActiveTab] = useState('all')

  const stats = {
    totalPOs: 567,
    pendingApproval: 23,
    approved: 456,
    received: 389,
    totalValue: 23456789,
    avgPOValue: 41378,
    onTimeDelivery: 87.5
  }

  const purchaseOrders = [
    {
      id: 'PO-2024-001',
      poNumber: 'PO-001',
      vendor: 'OptiSupply India Pvt Ltd',
      orderDate: '2024-10-11',
      expectedDate: '2024-10-18',
      items: 45,
      totalAmount: 234567,
      paidAmount: 0,
      status: 'pending_approval',
      approver: 'Rajesh Kumar',
      category: 'Frames'
    },
    {
      id: 'PO-2024-002',
      poNumber: 'PO-002',
      vendor: 'LensMax Corporation',
      orderDate: '2024-10-10',
      expectedDate: '2024-10-17',
      items: 230,
      totalAmount: 456789,
      paidAmount: 456789,
      status: 'approved',
      approver: 'Priya Sharma',
      category: 'Lenses'
    },
    {
      id: 'PO-2024-003',
      poNumber: 'PO-003',
      vendor: 'Global Accessories Ltd',
      orderDate: '2024-10-05',
      expectedDate: '2024-10-12',
      items: 67,
      totalAmount: 123456,
      paidAmount: 123456,
      status: 'received',
      approver: 'Amit Patel',
      category: 'Accessories',
      receivedDate: '2024-10-11',
      grnNumber: 'GRN-2024-045'
    },
    {
      id: 'PO-2024-004',
      poNumber: 'PO-004',
      vendor: 'Premium Eyewear Suppliers',
      orderDate: '2024-09-25',
      expectedDate: '2024-10-02',
      items: 89,
      totalAmount: 678901,
      paidAmount: 0,
      status: 'overdue',
      approver: 'Sneha Reddy',
      category: 'Sunglasses'
    }
  ]

  const getStatusBadge = (status: string) => {
    const styles = {
      pending_approval: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
      approved: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
      received: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
      overdue: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
      cancelled: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-200'
    }
    const labels = {
      pending_approval: 'Pending Approval',
      approved: 'Approved',
      received: 'Received',
      overdue: 'Overdue',
      cancelled: 'Cancelled'
    }
    return <Badge className={styles[status as keyof typeof styles]}>{labels[status as keyof typeof labels]}</Badge>
  }

  const columns = [
    {
      key: 'poNumber',
      header: 'PO Number',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <div className="font-semibold text-white">{value}</div>
          <div className="text-sm text-gray-200">{row.id}</div>
        </div>
      )
    },
    {
      key: 'vendor',
      header: 'Vendor',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <div className="flex items-center gap-2">
            <Building2 className="h-4 w-4 text-blue-400" />
            <span className="font-semibold text-white">{value}</span>
          </div>
          <Badge variant="outline" className="text-xs mt-1">{row.category}</Badge>
        </div>
      )
    },
    {
      key: 'orderDate',
      header: 'Order Date',
      sortable: true,
      render: (value: string) => (
        <div className="text-sm text-gray-200">{value}</div>
      )
    },
    {
      key: 'expectedDate',
      header: 'Expected Date',
      sortable: true,
      render: (value: string, row: any) => {
        const isOverdue = row.status === 'overdue'
        
  const handlePlusclassNamew4h4mr2CreatePO = () => {
    console.log('<Plus className="w-4 h-4 mr-2" />
                Create PO clicked');
    // TODO: Implement <Plus className="w-4 h-4 mr-2" />
                Create PO functionality
  };
return (
          <div className={`text-sm font-semibold ${isOverdue ? 'text-red-400' : 'text-gray-200'}`}>
            {value}
          </div>
        )
      }
    },
    {
      key: 'items',
      header: 'Items',
      sortable: true,
      render: (value: number) => (
        <div className="flex items-center gap-2">
          <Package className="h-4 w-4 text-purple-400" />
          <span className="font-semibold text-white">{value}</span>
        </div>
      )
    },
    {
      key: 'totalAmount',
      header: 'Amount',
      sortable: true,
      render: (value: number) => (
        <div className="font-semibold text-white">₹{value.toLocaleString()}</div>
      )
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (value: string) => getStatusBadge(value)
    }
  ]

  return (
    <AdminLayout>
      <div className="p-6 bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-900/10 dark:to-purple-900/10 min-h-screen">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center">
                <ShoppingCart className="w-8 h-8 mr-3 text-blue-400" />
                Purchase Orders
              </h1>
              <p className="text-gray-200 mt-2 text-lg">
                Manage procurement, vendors, GRN, and 3-way matching
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              'use client'

import { useState } from 'react'
import AdminLayout from '../../../components/layout/AdminLayout'
import DataGrid from '../../../components/shared/DataGrid'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Badge } from '../../../components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../components/ui/tabs'
import { ShoppingCart,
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
  Eye as EyeIcon,
  Edit as EditIcon,
  Plus as PlusIcon,
  Download as DownloadIcon,
  Upload as UploadIcon,
  Building2 as BuildingIcon,
  Package as PackageIcon,
  ShoppingCart as ShoppingCartIcon,
  DollarSign as DollarIcon,
  Clock as ClockIcon,
  FileText as FileTextIcon,
  Check as CheckIcon,
  Building} from 'lucide-react'

export default function PurchaseOrdersPage() {
  const [activeTab, setActiveTab] = useState('all')

  const stats = {
    totalPOs: 567,
    pendingApproval: 23,
    approved: 456,
    received: 389,
    totalValue: 23456789,
    avgPOValue: 41378,
    onTimeDelivery: 87.5
  }

  const purchaseOrders = [
    {
      id: 'PO-2024-001',
      poNumber: 'PO-001',
      vendor: 'OptiSupply India Pvt Ltd',
      orderDate: '2024-10-11',
      expectedDate: '2024-10-18',
      items: 45,
      totalAmount: 234567,
      paidAmount: 0,
      status: 'pending_approval',
      approver: 'Rajesh Kumar',
      category: 'Frames'
    },
    {
      id: 'PO-2024-002',
      poNumber: 'PO-002',
      vendor: 'LensMax Corporation',
      orderDate: '2024-10-10',
      expectedDate: '2024-10-17',
      items: 230,
      totalAmount: 456789,
      paidAmount: 456789,
      status: 'approved',
      approver: 'Priya Sharma',
      category: 'Lenses'
    },
    {
      id: 'PO-2024-003',
      poNumber: 'PO-003',
      vendor: 'Global Accessories Ltd',
      orderDate: '2024-10-05',
      expectedDate: '2024-10-12',
      items: 67,
      totalAmount: 123456,
      paidAmount: 123456,
      status: 'received',
      approver: 'Amit Patel',
      category: 'Accessories',
      receivedDate: '2024-10-11',
      grnNumber: 'GRN-2024-045'
    },
    {
      id: 'PO-2024-004',
      poNumber: 'PO-004',
      vendor: 'Premium Eyewear Suppliers',
      orderDate: '2024-09-25',
      expectedDate: '2024-10-02',
      items: 89,
      totalAmount: 678901,
      paidAmount: 0,
      status: 'overdue',
      approver: 'Sneha Reddy',
      category: 'Sunglasses'
    }
  ]

  const getStatusBadge = (status: string) => {
    const styles = {
      pending_approval: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
      approved: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
      received: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
      overdue: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
      cancelled: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-200'
    }
    const labels = {
      pending_approval: 'Pending Approval',
      approved: 'Approved',
      received: 'Received',
      overdue: 'Overdue',
      cancelled: 'Cancelled'
    }
    return <Badge className={styles[status as keyof typeof styles]}>{labels[status as keyof typeof labels]}</Badge>
  }

  const columns = [
    {
      key: 'poNumber',
      header: 'PO Number',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <div className="font-semibold text-white">{value}</div>
          <div className="text-sm text-gray-200">{row.id}</div>
        </div>
      )
    },
    {
      key: 'vendor',
      header: 'Vendor',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <div className="flex items-center gap-2">
            <Building2 className="h-4 w-4 text-blue-400" />
            <span className="font-semibold text-white">{value}</span>
          </div>
          <Badge variant="outline" className="text-xs mt-1">{row.category}</Badge>
        </div>
      )
    },
    {
      key: 'orderDate',
      header: 'Order Date',
      sortable: true,
      render: (value: string) => (
        <div className="text-sm text-gray-200">{value}</div>
      )
    },
    {
      key: 'expectedDate',
      header: 'Expected Date',
      sortable: true,
      render: (value: string, row: any) => {
        const isOverdue = row.status === 'overdue'
        
  const handleDownloadclassNamew4h4mr2ExportPOs = () => {
    console.log('<Download className="w-4 h-4 mr-2" />
                Export POs clicked');
    // TODO: Implement <Download className="w-4 h-4 mr-2" />
                Export POs functionality
  };
return (
          <div className={`text-sm font-semibold ${isOverdue ? 'text-red-400' : 'text-gray-200'}`}>
            {value}
          </div>
        )
      }
    },
    {
      key: 'items',
      header: 'Items',
      sortable: true,
      render: (value: number) => (
        <div className="flex items-center gap-2">
          <Package className="h-4 w-4 text-purple-400" />
          <span className="font-semibold text-white">{value}</span>
        </div>
      )
    },
    {
      key: 'totalAmount',
      header: 'Amount',
      sortable: true,
      render: (value: number) => (
        <div className="font-semibold text-white">₹{value.toLocaleString()}</div>
      )
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (value: string) => getStatusBadge(value)
    }
  ]

  return (
    <AdminLayout>
      <div className="p-6 bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-900/10 dark:to-purple-900/10 min-h-screen">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center">
                <ShoppingCart className="w-8 h-8 mr-3 text-blue-400" />
                Purchase Orders
              </h1>
              <p className="text-gray-200 mt-2 text-lg">
                Manage procurement, vendors, GRN, and 3-way matching
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              'use client'

import { useState } from 'react'
import AdminLayout from '../../../components/layout/AdminLayout'
import DataGrid from '../../../components/shared/DataGrid'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Badge } from '../../../components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../components/ui/tabs'
import { ShoppingCart,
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
  Eye as EyeIcon,
  Edit as EditIcon,
  Plus as PlusIcon,
  Download as DownloadIcon,
  Upload as UploadIcon,
  Building2 as BuildingIcon,
  Package as PackageIcon,
  ShoppingCart as ShoppingCartIcon,
  DollarSign as DollarIcon,
  Clock as ClockIcon,
  FileText as FileTextIcon,
  Check as CheckIcon,
  Building} from 'lucide-react'

export default function PurchaseOrdersPage() {
  const [activeTab, setActiveTab] = useState('all')

  const stats = {
    totalPOs: 567,
    pendingApproval: 23,
    approved: 456,
    received: 389,
    totalValue: 23456789,
    avgPOValue: 41378,
    onTimeDelivery: 87.5
  }

  const purchaseOrders = [
    {
      id: 'PO-2024-001',
      poNumber: 'PO-001',
      vendor: 'OptiSupply India Pvt Ltd',
      orderDate: '2024-10-11',
      expectedDate: '2024-10-18',
      items: 45,
      totalAmount: 234567,
      paidAmount: 0,
      status: 'pending_approval',
      approver: 'Rajesh Kumar',
      category: 'Frames'
    },
    {
      id: 'PO-2024-002',
      poNumber: 'PO-002',
      vendor: 'LensMax Corporation',
      orderDate: '2024-10-10',
      expectedDate: '2024-10-17',
      items: 230,
      totalAmount: 456789,
      paidAmount: 456789,
      status: 'approved',
      approver: 'Priya Sharma',
      category: 'Lenses'
    },
    {
      id: 'PO-2024-003',
      poNumber: 'PO-003',
      vendor: 'Global Accessories Ltd',
      orderDate: '2024-10-05',
      expectedDate: '2024-10-12',
      items: 67,
      totalAmount: 123456,
      paidAmount: 123456,
      status: 'received',
      approver: 'Amit Patel',
      category: 'Accessories',
      receivedDate: '2024-10-11',
      grnNumber: 'GRN-2024-045'
    },
    {
      id: 'PO-2024-004',
      poNumber: 'PO-004',
      vendor: 'Premium Eyewear Suppliers',
      orderDate: '2024-09-25',
      expectedDate: '2024-10-02',
      items: 89,
      totalAmount: 678901,
      paidAmount: 0,
      status: 'overdue',
      approver: 'Sneha Reddy',
      category: 'Sunglasses'
    }
  ]

  const getStatusBadge = (status: string) => {
    const styles = {
      pending_approval: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
      approved: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
      received: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
      overdue: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
      cancelled: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-200'
    }
    const labels = {
      pending_approval: 'Pending Approval',
      approved: 'Approved',
      received: 'Received',
      overdue: 'Overdue',
      cancelled: 'Cancelled'
    }
    return <Badge className={styles[status as keyof typeof styles]}>{labels[status as keyof typeof labels]}</Badge>
  }

  const columns = [
    {
      key: 'poNumber',
      header: 'PO Number',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <div className="font-semibold text-white">{value}</div>
          <div className="text-sm text-gray-200">{row.id}</div>
        </div>
      )
    },
    {
      key: 'vendor',
      header: 'Vendor',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <div className="flex items-center gap-2">
            <Building2 className="h-4 w-4 text-blue-400" />
            <span className="font-semibold text-white">{value}</span>
          </div>
          <Badge variant="outline" className="text-xs mt-1">{row.category}</Badge>
        </div>
      )
    },
    {
      key: 'orderDate',
      header: 'Order Date',
      sortable: true,
      render: (value: string) => (
        <div className="text-sm text-gray-200">{value}</div>
      )
    },
    {
      key: 'expectedDate',
      header: 'Expected Date',
      sortable: true,
      render: (value: string, row: any) => {
        const isOverdue = row.status === 'overdue'
        
  const handleDownloadclassNamew4h4mr2ExportPOs = () => {
    console.log('<Download className="w-4 h-4 mr-2" />
                Export POs clicked');
    // TODO: Implement <Download className="w-4 h-4 mr-2" />
                Export POs functionality
  };
return (
          <div className={`text-sm font-semibold ${isOverdue ? 'text-red-400' : 'text-gray-200'}`}>
            {value}
          </div>
        )
      }
    },
    {
      key: 'items',
      header: 'Items',
      sortable: true,
      render: (value: number) => (
        <div className="flex items-center gap-2">
          <Package className="h-4 w-4 text-purple-400" />
          <span className="font-semibold text-white">{value}</span>
        </div>
      )
    },
    {
      key: 'totalAmount',
      header: 'Amount',
      sortable: true,
      render: (value: number) => (
        <div className="font-semibold text-white">₹{value.toLocaleString()}</div>
      )
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (value: string) => getStatusBadge(value)
    }
  ]

  return (
    <AdminLayout>
      <div className="p-6 bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-900/10 dark:to-purple-900/10 min-h-screen">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center">
                <ShoppingCart className="w-8 h-8 mr-3 text-blue-400" />
                Purchase Orders
              </h1>
              <p className="text-gray-200 mt-2 text-lg">
                Manage procurement, vendors, GRN, and 3-way matching
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Buttonvariant="outline" className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20 transition-all duration-200 shadow-md" onClick={handleDownloadclassNamew4h4mr2ExportPOs}>
                <Download className="w-4 h-4 mr-2" />
                Export POs
              </Button>
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl">
                <Plus className="w-4 h-4 mr-2" />
                Create PO
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total POs</CardTitle>
              <FileText className="h-5 w-5 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-400">{stats.totalPOs}</div>
              <p className="text-xs text-gray-200 mt-1">All purchase orders</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total Value</CardTitle>
              <DollarSign className="h-5 w-5 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-400">₹{(stats.totalValue / 10000000).toFixed(1)}Cr</div>
              <p className="text-xs text-gray-200 mt-1">Procurement value</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Pending Approval</CardTitle>
              <Clock className="h-5 w-5 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-yellow-600">{stats.pendingApproval}</div>
              <p className="text-xs text-gray-200 mt-1">Awaiting approval</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">On-Time Delivery</CardTitle>
              <TrendingUp className="h-5 w-5 text-purple-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-400">{stats.onTimeDelivery}%</div>
              <p className="text-xs text-gray-200 mt-1">Vendor performance</p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 lg:w-auto lg:inline-flex">
            <TabsTrigger value="all">All POs ({stats.totalPOs})</TabsTrigger>
            <TabsTrigger value="pending">Pending ({stats.pendingApproval})</TabsTrigger>
            <TabsTrigger value="approved">Approved ({stats.approved})</TabsTrigger>
            <TabsTrigger value="received">Received ({stats.received})</TabsTrigger>
            <TabsTrigger value="vendors">Vendors</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab}>
            {activeTab !== 'vendors' ? (
              <DataGrid
                columns={columns}
                data={purchaseOrders}
                pageSize={10}
                selectable={true}
                exportable={true}
                searchable={true}
                filterable={true}
                onView={(row) => console.log('View PO:', row)}
                onEdit={(row) => console.log('Edit PO:', row)}
              />
            ) : (
              <Card className="bg-white/10 backdrop-blur-sm shadow-lg border-0">
                <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                  <CardTitle className="text-xl font-bold text-white">Vendor Management</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[
                      { name: 'OptiSupply India Pvt Ltd', category: 'Frames', orders: 156, spent: 4567890, rating: 4.8, onTime: 92 },
                      { name: 'LensMax Corporation', category: 'Lenses', orders: 234, spent: 7890123, rating: 4.6, onTime: 87 },
                      { name: 'Global Accessories Ltd', category: 'Accessories', orders: 89, spent: 2345678, rating: 4.3, onTime: 78 }
                    ].map((vendor, idx) => (
                      <Card key={idx} className="border-2 border-white/20 hover:border-blue-500 transition-all">
                        <CardContent className="p-6">
                          <div className="flex items-center justify-between mb-4">
                            <Building2 className="h-10 w-10 text-blue-400" />
                            <Badge variant="outline">{vendor.category}</Badge>
                          </div>
                          <h3 className="font-semibold text-white mb-4">{vendor.name}</h3>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-gray-200">Total Orders</span>
                              <span className="font-semibold text-white">{vendor.orders}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-200">Total Spent</span>
                              <span className="font-semibold text-green-400">₹{(vendor.spent / 100000).toFixed(1)}L</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-200">Rating</span>
                              <span className="font-semibold text-yellow-600">⭐ {vendor.rating}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-200">On-Time</span>
                              <span className="font-semibold text-blue-400">{vendor.onTime}%</span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  )
}

              'use client'

import { useState } from 'react'
import AdminLayout from '../../../components/layout/AdminLayout'
import DataGrid from '../../../components/shared/DataGrid'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Badge } from '../../../components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../components/ui/tabs'
import { ShoppingCart,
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
  Eye as EyeIcon,
  Edit as EditIcon,
  Plus as PlusIcon,
  Download as DownloadIcon,
  Upload as UploadIcon,
  Building2 as BuildingIcon,
  Package as PackageIcon,
  ShoppingCart as ShoppingCartIcon,
  DollarSign as DollarIcon,
  Clock as ClockIcon,
  FileText as FileTextIcon,
  Check as CheckIcon,
  Building} from 'lucide-react'

export default function PurchaseOrdersPage() {
  const [activeTab, setActiveTab] = useState('all')

  const stats = {
    totalPOs: 567,
    pendingApproval: 23,
    approved: 456,
    received: 389,
    totalValue: 23456789,
    avgPOValue: 41378,
    onTimeDelivery: 87.5
  }

  const purchaseOrders = [
    {
      id: 'PO-2024-001',
      poNumber: 'PO-001',
      vendor: 'OptiSupply India Pvt Ltd',
      orderDate: '2024-10-11',
      expectedDate: '2024-10-18',
      items: 45,
      totalAmount: 234567,
      paidAmount: 0,
      status: 'pending_approval',
      approver: 'Rajesh Kumar',
      category: 'Frames'
    },
    {
      id: 'PO-2024-002',
      poNumber: 'PO-002',
      vendor: 'LensMax Corporation',
      orderDate: '2024-10-10',
      expectedDate: '2024-10-17',
      items: 230,
      totalAmount: 456789,
      paidAmount: 456789,
      status: 'approved',
      approver: 'Priya Sharma',
      category: 'Lenses'
    },
    {
      id: 'PO-2024-003',
      poNumber: 'PO-003',
      vendor: 'Global Accessories Ltd',
      orderDate: '2024-10-05',
      expectedDate: '2024-10-12',
      items: 67,
      totalAmount: 123456,
      paidAmount: 123456,
      status: 'received',
      approver: 'Amit Patel',
      category: 'Accessories',
      receivedDate: '2024-10-11',
      grnNumber: 'GRN-2024-045'
    },
    {
      id: 'PO-2024-004',
      poNumber: 'PO-004',
      vendor: 'Premium Eyewear Suppliers',
      orderDate: '2024-09-25',
      expectedDate: '2024-10-02',
      items: 89,
      totalAmount: 678901,
      paidAmount: 0,
      status: 'overdue',
      approver: 'Sneha Reddy',
      category: 'Sunglasses'
    }
  ]

  const getStatusBadge = (status: string) => {
    const styles = {
      pending_approval: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
      approved: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
      received: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
      overdue: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
      cancelled: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-200'
    }
    const labels = {
      pending_approval: 'Pending Approval',
      approved: 'Approved',
      received: 'Received',
      overdue: 'Overdue',
      cancelled: 'Cancelled'
    }
    return <Badge className={styles[status as keyof typeof styles]}>{labels[status as keyof typeof labels]}</Badge>
  }

  const columns = [
    {
      key: 'poNumber',
      header: 'PO Number',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <div className="font-semibold text-white">{value}</div>
          <div className="text-sm text-gray-200">{row.id}</div>
        </div>
      )
    },
    {
      key: 'vendor',
      header: 'Vendor',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <div className="flex items-center gap-2">
            <Building2 className="h-4 w-4 text-blue-400" />
            <span className="font-semibold text-white">{value}</span>
          </div>
          <Badge variant="outline" className="text-xs mt-1">{row.category}</Badge>
        </div>
      )
    },
    {
      key: 'orderDate',
      header: 'Order Date',
      sortable: true,
      render: (value: string) => (
        <div className="text-sm text-gray-200">{value}</div>
      )
    },
    {
      key: 'expectedDate',
      header: 'Expected Date',
      sortable: true,
      render: (value: string, row: any) => {
        const isOverdue = row.status === 'overdue'
        
  const handlePlusclassNamew4h4mr2CreatePO = () => {
    console.log('<Plus className="w-4 h-4 mr-2" />
                Create PO clicked');
    // TODO: Implement <Plus className="w-4 h-4 mr-2" />
                Create PO functionality
  };
return (
          <div className={`text-sm font-semibold ${isOverdue ? 'text-red-400' : 'text-gray-200'}`}>
            {value}
          </div>
        )
      }
    },
    {
      key: 'items',
      header: 'Items',
      sortable: true,
      render: (value: number) => (
        <div className="flex items-center gap-2">
          <Package className="h-4 w-4 text-purple-400" />
          <span className="font-semibold text-white">{value}</span>
        </div>
      )
    },
    {
      key: 'totalAmount',
      header: 'Amount',
      sortable: true,
      render: (value: number) => (
        <div className="font-semibold text-white">₹{value.toLocaleString()}</div>
      )
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (value: string) => getStatusBadge(value)
    }
  ]

  return (
    <AdminLayout>
      <div className="p-6 bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-900/10 dark:to-purple-900/10 min-h-screen">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center">
                <ShoppingCart className="w-8 h-8 mr-3 text-blue-400" />
                Purchase Orders
              </h1>
              <p className="text-gray-200 mt-2 text-lg">
                Manage procurement, vendors, GRN, and 3-way matching
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Buttonvariant="outline" className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20 transition-all duration-200 shadow-md" onClick={handleDownloadclassNamew4h4mr2ExportPOs}>
                <Download className="w-4 h-4 mr-2" />
                Export POs
              </Button>
              <ButtonclassName="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl" onClick={handlePlusclassNamew4h4mr2CreatePO}>
                <Plus className="w-4 h-4 mr-2" />
                Create PO
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total POs</CardTitle>
              <FileText className="h-5 w-5 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-400">{stats.totalPOs}</div>
              <p className="text-xs text-gray-200 mt-1">All purchase orders</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total Value</CardTitle>
              <DollarSign className="h-5 w-5 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-400">₹{(stats.totalValue / 10000000).toFixed(1)}Cr</div>
              <p className="text-xs text-gray-200 mt-1">Procurement value</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Pending Approval</CardTitle>
              <Clock className="h-5 w-5 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-yellow-600">{stats.pendingApproval}</div>
              <p className="text-xs text-gray-200 mt-1">Awaiting approval</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">On-Time Delivery</CardTitle>
              <TrendingUp className="h-5 w-5 text-purple-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-400">{stats.onTimeDelivery}%</div>
              <p className="text-xs text-gray-200 mt-1">Vendor performance</p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 lg:w-auto lg:inline-flex">
            <TabsTrigger value="all">All POs ({stats.totalPOs})</TabsTrigger>
            <TabsTrigger value="pending">Pending ({stats.pendingApproval})</TabsTrigger>
            <TabsTrigger value="approved">Approved ({stats.approved})</TabsTrigger>
            <TabsTrigger value="received">Received ({stats.received})</TabsTrigger>
            <TabsTrigger value="vendors">Vendors</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab}>
            {activeTab !== 'vendors' ? (
              <DataGrid
                columns={columns}
                data={purchaseOrders}
                pageSize={10}
                selectable={true}
                exportable={true}
                searchable={true}
                filterable={true}
                onView={(row) => console.log('View PO:', row)}
                onEdit={(row) => console.log('Edit PO:', row)}
              />
            ) : (
              <Card className="bg-white/10 backdrop-blur-sm shadow-lg border-0">
                <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                  <CardTitle className="text-xl font-bold text-white">Vendor Management</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[
                      { name: 'OptiSupply India Pvt Ltd', category: 'Frames', orders: 156, spent: 4567890, rating: 4.8, onTime: 92 },
                      { name: 'LensMax Corporation', category: 'Lenses', orders: 234, spent: 7890123, rating: 4.6, onTime: 87 },
                      { name: 'Global Accessories Ltd', category: 'Accessories', orders: 89, spent: 2345678, rating: 4.3, onTime: 78 }
                    ].map((vendor, idx) => (
                      <Card key={idx} className="border-2 border-white/20 hover:border-blue-500 transition-all">
                        <CardContent className="p-6">
                          <div className="flex items-center justify-between mb-4">
                            <Building2 className="h-10 w-10 text-blue-400" />
                            <Badge variant="outline">{vendor.category}</Badge>
                          </div>
                          <h3 className="font-semibold text-white mb-4">{vendor.name}</h3>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-gray-200">Total Orders</span>
                              <span className="font-semibold text-white">{vendor.orders}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-200">Total Spent</span>
                              <span className="font-semibold text-green-400">₹{(vendor.spent / 100000).toFixed(1)}L</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-200">Rating</span>
                              <span className="font-semibold text-yellow-600">⭐ {vendor.rating}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-200">On-Time</span>
                              <span className="font-semibold text-blue-400">{vendor.onTime}%</span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  )
}

            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total POs</CardTitle>
              <FileText className="h-5 w-5 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-400">{stats.totalPOs}</div>
              <p className="text-xs text-gray-200 mt-1">All purchase orders</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total Value</CardTitle>
              <DollarSign className="h-5 w-5 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-400">₹{(stats.totalValue / 10000000).toFixed(1)}Cr</div>
              <p className="text-xs text-gray-200 mt-1">Procurement value</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Pending Approval</CardTitle>
              <Clock className="h-5 w-5 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-yellow-600">{stats.pendingApproval}</div>
              <p className="text-xs text-gray-200 mt-1">Awaiting approval</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">On-Time Delivery</CardTitle>
              <TrendingUp className="h-5 w-5 text-purple-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-400">{stats.onTimeDelivery}%</div>
              <p className="text-xs text-gray-200 mt-1">Vendor performance</p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 lg:w-auto lg:inline-flex">
            <TabsTrigger value="all">All POs ({stats.totalPOs})</TabsTrigger>
            <TabsTrigger value="pending">Pending ({stats.pendingApproval})</TabsTrigger>
            <TabsTrigger value="approved">Approved ({stats.approved})</TabsTrigger>
            <TabsTrigger value="received">Received ({stats.received})</TabsTrigger>
            <TabsTrigger value="vendors">Vendors</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab}>
            {activeTab !== 'vendors' ? (
              <DataGrid
                columns={columns}
                data={purchaseOrders}
                pageSize={10}
                selectable={true}
                exportable={true}
                searchable={true}
                filterable={true}
                onView={(row) => console.log('View PO:', row)}
                onEdit={(row) => console.log('Edit PO:', row)}
              />
            ) : (
              <Card className="bg-white/10 backdrop-blur-sm shadow-lg border-0">
                <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                  <CardTitle className="text-xl font-bold text-white">Vendor Management</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[
                      { name: 'OptiSupply India Pvt Ltd', category: 'Frames', orders: 156, spent: 4567890, rating: 4.8, onTime: 92 },
                      { name: 'LensMax Corporation', category: 'Lenses', orders: 234, spent: 7890123, rating: 4.6, onTime: 87 },
                      { name: 'Global Accessories Ltd', category: 'Accessories', orders: 89, spent: 2345678, rating: 4.3, onTime: 78 }
                    ].map((vendor, idx) => (
                      <Card key={idx} className="border-2 border-white/20 hover:border-blue-500 transition-all">
                        <CardContent className="p-6">
                          <div className="flex items-center justify-between mb-4">
                            <Building2 className="h-10 w-10 text-blue-400" />
                            <Badge variant="outline">{vendor.category}</Badge>
                          </div>
                          <h3 className="font-semibold text-white mb-4">{vendor.name}</h3>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-gray-200">Total Orders</span>
                              <span className="font-semibold text-white">{vendor.orders}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-200">Total Spent</span>
                              <span className="font-semibold text-green-400">₹{(vendor.spent / 100000).toFixed(1)}L</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-200">Rating</span>
                              <span className="font-semibold text-yellow-600">⭐ {vendor.rating}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-200">On-Time</span>
                              <span className="font-semibold text-blue-400">{vendor.onTime}%</span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  )
}

              <ButtonclassName="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl" onClick={handlePlusclassNamew4h4mr2CreatePO}>
                <Plus className="w-4 h-4 mr-2" />
                Create PO
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total POs</CardTitle>
              <FileText className="h-5 w-5 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-400">{stats.totalPOs}</div>
              <p className="text-xs text-gray-200 mt-1">All purchase orders</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total Value</CardTitle>
              <DollarSign className="h-5 w-5 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-400">₹{(stats.totalValue / 10000000).toFixed(1)}Cr</div>
              <p className="text-xs text-gray-200 mt-1">Procurement value</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Pending Approval</CardTitle>
              <Clock className="h-5 w-5 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-yellow-600">{stats.pendingApproval}</div>
              <p className="text-xs text-gray-200 mt-1">Awaiting approval</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">On-Time Delivery</CardTitle>
              <TrendingUp className="h-5 w-5 text-purple-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-400">{stats.onTimeDelivery}%</div>
              <p className="text-xs text-gray-200 mt-1">Vendor performance</p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 lg:w-auto lg:inline-flex">
            <TabsTrigger value="all">All POs ({stats.totalPOs})</TabsTrigger>
            <TabsTrigger value="pending">Pending ({stats.pendingApproval})</TabsTrigger>
            <TabsTrigger value="approved">Approved ({stats.approved})</TabsTrigger>
            <TabsTrigger value="received">Received ({stats.received})</TabsTrigger>
            <TabsTrigger value="vendors">Vendors</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab}>
            {activeTab !== 'vendors' ? (
              <DataGrid
                columns={columns}
                data={purchaseOrders}
                pageSize={10}
                selectable={true}
                exportable={true}
                searchable={true}
                filterable={true}
                onView={(row) => console.log('View PO:', row)}
                onEdit={(row) => console.log('Edit PO:', row)}
              />
            ) : (
              <Card className="bg-white/10 backdrop-blur-sm shadow-lg border-0">
                <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                  <CardTitle className="text-xl font-bold text-white">Vendor Management</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[
                      { name: 'OptiSupply India Pvt Ltd', category: 'Frames', orders: 156, spent: 4567890, rating: 4.8, onTime: 92 },
                      { name: 'LensMax Corporation', category: 'Lenses', orders: 234, spent: 7890123, rating: 4.6, onTime: 87 },
                      { name: 'Global Accessories Ltd', category: 'Accessories', orders: 89, spent: 2345678, rating: 4.3, onTime: 78 }
                    ].map((vendor, idx) => (
                      <Card key={idx} className="border-2 border-white/20 hover:border-blue-500 transition-all">
                        <CardContent className="p-6">
                          <div className="flex items-center justify-between mb-4">
                            <Building2 className="h-10 w-10 text-blue-400" />
                            <Badge variant="outline">{vendor.category}</Badge>
                          </div>
                          <h3 className="font-semibold text-white mb-4">{vendor.name}</h3>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-gray-200">Total Orders</span>
                              <span className="font-semibold text-white">{vendor.orders}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-200">Total Spent</span>
                              <span className="font-semibold text-green-400">₹{(vendor.spent / 100000).toFixed(1)}L</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-200">Rating</span>
                              <span className="font-semibold text-yellow-600">⭐ {vendor.rating}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-200">On-Time</span>
                              <span className="font-semibold text-blue-400">{vendor.onTime}%</span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  )
}

            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total POs</CardTitle>
              <FileText className="h-5 w-5 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-400">{stats.totalPOs}</div>
              <p className="text-xs text-gray-200 mt-1">All purchase orders</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total Value</CardTitle>
              <DollarSign className="h-5 w-5 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-400">₹{(stats.totalValue / 10000000).toFixed(1)}Cr</div>
              <p className="text-xs text-gray-200 mt-1">Procurement value</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Pending Approval</CardTitle>
              <Clock className="h-5 w-5 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-yellow-600">{stats.pendingApproval}</div>
              <p className="text-xs text-gray-200 mt-1">Awaiting approval</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">On-Time Delivery</CardTitle>
              <TrendingUp className="h-5 w-5 text-purple-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-400">{stats.onTimeDelivery}%</div>
              <p className="text-xs text-gray-200 mt-1">Vendor performance</p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 lg:w-auto lg:inline-flex">
            <TabsTrigger value="all">All POs ({stats.totalPOs})</TabsTrigger>
            <TabsTrigger value="pending">Pending ({stats.pendingApproval})</TabsTrigger>
            <TabsTrigger value="approved">Approved ({stats.approved})</TabsTrigger>
            <TabsTrigger value="received">Received ({stats.received})</TabsTrigger>
            <TabsTrigger value="vendors">Vendors</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab}>
            {activeTab !== 'vendors' ? (
              <DataGrid
                columns={columns}
                data={purchaseOrders}
                pageSize={10}
                selectable={true}
                exportable={true}
                searchable={true}
                filterable={true}
                onView={(row) => console.log('View PO:', row)}
                onEdit={(row) => console.log('Edit PO:', row)}
              />
            ) : (
              <Card className="bg-white/10 backdrop-blur-sm shadow-lg border-0">
                <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                  <CardTitle className="text-xl font-bold text-white">Vendor Management</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[
                      { name: 'OptiSupply India Pvt Ltd', category: 'Frames', orders: 156, spent: 4567890, rating: 4.8, onTime: 92 },
                      { name: 'LensMax Corporation', category: 'Lenses', orders: 234, spent: 7890123, rating: 4.6, onTime: 87 },
                      { name: 'Global Accessories Ltd', category: 'Accessories', orders: 89, spent: 2345678, rating: 4.3, onTime: 78 }
                    ].map((vendor, idx) => (
                      <Card key={idx} className="border-2 border-white/20 hover:border-blue-500 transition-all">
                        <CardContent className="p-6">
                          <div className="flex items-center justify-between mb-4">
                            <Building2 className="h-10 w-10 text-blue-400" />
                            <Badge variant="outline">{vendor.category}</Badge>
                          </div>
                          <h3 className="font-semibold text-white mb-4">{vendor.name}</h3>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-gray-200">Total Orders</span>
                              <span className="font-semibold text-white">{vendor.orders}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-200">Total Spent</span>
                              <span className="font-semibold text-green-400">₹{(vendor.spent / 100000).toFixed(1)}L</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-200">Rating</span>
                              <span className="font-semibold text-yellow-600">⭐ {vendor.rating}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-200">On-Time</span>
                              <span className="font-semibold text-blue-400">{vendor.onTime}%</span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  )
}
