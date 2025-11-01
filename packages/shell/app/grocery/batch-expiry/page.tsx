'use client'

import { useState } from 'react'
import AdminLayout from '../../../components/layout/AdminLayout'
import DataGrid from '../../../components/shared/DataGrid'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Badge } from '../../../components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../components/ui/tabs'
import { Package, AlertTriangle, Clock, CheckCircle, Calendar, Plus, Download, TrendingDown, XCircle, X, Check, X as XIcon, Plus as PlusIcon, Download as DownloadIcon, Package as PackageIcon, Clock as ClockIcon, Calendar as CalendarIcon, XCircle as XCircleIcon, Check as CheckIcon } from 'lucide-react'

export default function BatchExpiryPage() {
  const [activeTab, setActiveTab] = useState('all')

  const stats = {
    totalBatches: 456,
    expiringSoon: 23,
    expired: 8,
    healthy: 425,
    totalValue: 2345678
  }

  const batches = [
    {
      id: 'BATCH-001',
      product: 'Organic Milk 1L',
      sku: 'DAIRY-MLK-001',
      batchNumber: 'BTH20241010A',
      quantity: 234,
      mfgDate: '2024-10-05',
      expiryDate: '2024-10-12',
      daysToExpiry: 1,
      status: 'expiring_soon',
      location: 'Cold Storage A1',
      supplier: 'Amul Dairy',
      costPerUnit: 45,
      totalValue: 10530
    },
    {
      id: 'BATCH-002',
      product: 'Fresh Tomatoes 1kg',
      sku: 'VEG-TOM-002',
      batchNumber: 'BTH20241011B',
      quantity: 156,
      mfgDate: '2024-10-11',
      expiryDate: '2024-10-15',
      daysToExpiry: 4,
      status: 'healthy',
      location: 'Produce Section B2',
      supplier: 'Fresh Farms',
      costPerUnit: 35,
      totalValue: 5460
    },
    {
      id: 'BATCH-003',
      product: 'Bread Wheat 500g',
      sku: 'BKRY-BRD-003',
      batchNumber: 'BTH20241008C',
      quantity: 45,
      mfgDate: '2024-10-08',
      expiryDate: '2024-10-10',
      daysToExpiry: -1,
      status: 'expired',
      location: 'Bakery Shelf C3',
      supplier: 'Daily Bread Co',
      costPerUnit: 25,
      totalValue: 1125
    }
  ]

  const getStatusBadge = (status: string, daysToExpiry: number) => {
    if (status === 'expired') {
      return <Badge className="bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400">Expired</Badge>
    }
    if (status === 'expiring_soon' || daysToExpiry <= 3) {
      return <Badge className="bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400">Expiring Soon</Badge>
    }
    return <Badge className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">Healthy</Badge>
  }

  const columns = [
    {
      key: 'product',
      header: 'Product',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <div className="font-semibold text-white">{value}</div>
          <div className="text-sm text-gray-200">{row.sku}</div>
        </div>
      )
    },
    {
      key: 'batchNumber',
      header: 'Batch Number',
      sortable: true,
      render: (value: string) => (
        <span className="font-mono font-semibold text-white">{value}</span>
      )
    },
    {
      key: 'quantity',
      header: 'Quantity',
      sortable: true,
      render: (value: number) => (
        <span className="font-semibold text-white">{value} units</span>
      )
    },
    {
      key: 'expiryDate',
      header: 'Expiry Date',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <div className={`font-semibold ${
            row.daysToExpiry < 0 ? 'text-red-400' :
            row.daysToExpiry <= 3 ? 'text-yellow-600' :
            'text-white'
          }`}>{value}</div>
          <div className="text-xs text-gray-300">
            {row.daysToExpiry < 0 ? `${Math.abs(row.daysToExpiry)} days ago` :
             row.daysToExpiry === 0 ? 'Expires today' :
             `${row.daysToExpiry} days left`}
          </div>
        </div>
      )
    },
    {
      key: 'location',
      header: 'Location',
      sortable: true,
      render: (value: string) => (
        <Badge variant="outline">{value}</Badge>
      )
    },
    {
      key: 'totalValue',
      header: 'Value',
      sortable: true,
      render: (value: number) => (
        <span className="font-semibold text-green-400">₹{value.toLocaleString()}</span>
      )
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (value: string, row: any) => getStatusBadge(value, row.daysToExpiry)
    }
  ]

  return (
    <AdminLayout>
      <div className="p-6 bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-900/10 dark:to-purple-900/10 min-h-screen">
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center">
                <Package className="w-8 h-8 mr-3 text-blue-400" />
                Batch & Expiry Management
              </h1>
              <p className="text-gray-200 mt-2 text-lg">
                FIFO/FEFO inventory management with expiry tracking
              </p>
            </div>
            <div className="flex gap-3">
              'use client'

import { useState } from 'react'
import AdminLayout from '../../../components/layout/AdminLayout'
import DataGrid from '../../../components/shared/DataGrid'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Badge } from '../../../components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../components/ui/tabs'
import { Package, AlertTriangle, Clock, CheckCircle, Calendar, Plus, Download, TrendingDown, XCircle, X, Check, X as XIcon, Plus as PlusIcon, Download as DownloadIcon, Package as PackageIcon, Clock as ClockIcon, Calendar as CalendarIcon, XCircle as XCircleIcon, Check as CheckIcon } from 'lucide-react'

export default function BatchExpiryPage() {
  const [activeTab, setActiveTab] = useState('all')

  const stats = {
    totalBatches: 456,
    expiringSoon: 23,
    expired: 8,
    healthy: 425,
    totalValue: 2345678
  }

  const batches = [
    {
      id: 'BATCH-001',
      product: 'Organic Milk 1L',
      sku: 'DAIRY-MLK-001',
      batchNumber: 'BTH20241010A',
      quantity: 234,
      mfgDate: '2024-10-05',
      expiryDate: '2024-10-12',
      daysToExpiry: 1,
      status: 'expiring_soon',
      location: 'Cold Storage A1',
      supplier: 'Amul Dairy',
      costPerUnit: 45,
      totalValue: 10530
    },
    {
      id: 'BATCH-002',
      product: 'Fresh Tomatoes 1kg',
      sku: 'VEG-TOM-002',
      batchNumber: 'BTH20241011B',
      quantity: 156,
      mfgDate: '2024-10-11',
      expiryDate: '2024-10-15',
      daysToExpiry: 4,
      status: 'healthy',
      location: 'Produce Section B2',
      supplier: 'Fresh Farms',
      costPerUnit: 35,
      totalValue: 5460
    },
    {
      id: 'BATCH-003',
      product: 'Bread Wheat 500g',
      sku: 'BKRY-BRD-003',
      batchNumber: 'BTH20241008C',
      quantity: 45,
      mfgDate: '2024-10-08',
      expiryDate: '2024-10-10',
      daysToExpiry: -1,
      status: 'expired',
      location: 'Bakery Shelf C3',
      supplier: 'Daily Bread Co',
      costPerUnit: 25,
      totalValue: 1125
    }
  ]

  const getStatusBadge = (status: string, daysToExpiry: number) => {
    if (status === 'expired') {
      return <Badge className="bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400">Expired</Badge>
    }
    if (status === 'expiring_soon' || daysToExpiry <= 3) {
      return <Badge className="bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400">Expiring Soon</Badge>
    }
    return <Badge className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">Healthy</Badge>
  }

  const columns = [
    {
      key: 'product',
      header: 'Product',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <div className="font-semibold text-white">{value}</div>
          <div className="text-sm text-gray-200">{row.sku}</div>
        </div>
      )
    },
    {
      key: 'batchNumber',
      header: 'Batch Number',
      sortable: true,
      render: (value: string) => (
        <span className="font-mono font-semibold text-white">{value}</span>
      )
    },
    {
      key: 'quantity',
      header: 'Quantity',
      sortable: true,
      render: (value: number) => (
        <span className="font-semibold text-white">{value} units</span>
      )
    },
    {
      key: 'expiryDate',
      header: 'Expiry Date',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <div className={`font-semibold ${
            row.daysToExpiry < 0 ? 'text-red-400' :
            row.daysToExpiry <= 3 ? 'text-yellow-600' :
            'text-white'
          }`}>{value}</div>
          <div className="text-xs text-gray-300">
            {row.daysToExpiry < 0 ? `${Math.abs(row.daysToExpiry)} days ago` :
             row.daysToExpiry === 0 ? 'Expires today' :
             `${row.daysToExpiry} days left`}
          </div>
        </div>
      )
    },
    {
      key: 'location',
      header: 'Location',
      sortable: true,
      render: (value: string) => (
        <Badge variant="outline">{value}</Badge>
      )
    },
    {
      key: 'totalValue',
      header: 'Value',
      sortable: true,
      render: (value: number) => (
        <span className="font-semibold text-green-400">₹{value.toLocaleString()}</span>
      )
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (value: string, row: any) => getStatusBadge(value, row.daysToExpiry)
    }
  ]

  
  const handleDownloadclassNamew4h4mr2Export = () => {
    console.log('<Download className="w-4 h-4 mr-2" />
                Export clicked');
    // TODO: Implement <Download className="w-4 h-4 mr-2" />
                Export functionality
  };
return (
    <AdminLayout>
      <div className="p-6 bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-900/10 dark:to-purple-900/10 min-h-screen">
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center">
                <Package className="w-8 h-8 mr-3 text-blue-400" />
                Batch & Expiry Management
              </h1>
              <p className="text-gray-200 mt-2 text-lg">
                FIFO/FEFO inventory management with expiry tracking
              </p>
            </div>
            <div className="flex gap-3">
              <Buttonvariant="outline" onClick={handleDownloadclassNamew4h4mr2Export}>
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
              'use client'

import { useState } from 'react'
import AdminLayout from '../../../components/layout/AdminLayout'
import DataGrid from '../../../components/shared/DataGrid'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Badge } from '../../../components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../components/ui/tabs'
import { Package, AlertTriangle, Clock, CheckCircle, Calendar, Plus, Download, TrendingDown, XCircle, X, Check, X as XIcon, Plus as PlusIcon, Download as DownloadIcon, Package as PackageIcon, Clock as ClockIcon, Calendar as CalendarIcon, XCircle as XCircleIcon, Check as CheckIcon } from 'lucide-react'

export default function BatchExpiryPage() {
  const [activeTab, setActiveTab] = useState('all')

  const stats = {
    totalBatches: 456,
    expiringSoon: 23,
    expired: 8,
    healthy: 425,
    totalValue: 2345678
  }

  const batches = [
    {
      id: 'BATCH-001',
      product: 'Organic Milk 1L',
      sku: 'DAIRY-MLK-001',
      batchNumber: 'BTH20241010A',
      quantity: 234,
      mfgDate: '2024-10-05',
      expiryDate: '2024-10-12',
      daysToExpiry: 1,
      status: 'expiring_soon',
      location: 'Cold Storage A1',
      supplier: 'Amul Dairy',
      costPerUnit: 45,
      totalValue: 10530
    },
    {
      id: 'BATCH-002',
      product: 'Fresh Tomatoes 1kg',
      sku: 'VEG-TOM-002',
      batchNumber: 'BTH20241011B',
      quantity: 156,
      mfgDate: '2024-10-11',
      expiryDate: '2024-10-15',
      daysToExpiry: 4,
      status: 'healthy',
      location: 'Produce Section B2',
      supplier: 'Fresh Farms',
      costPerUnit: 35,
      totalValue: 5460
    },
    {
      id: 'BATCH-003',
      product: 'Bread Wheat 500g',
      sku: 'BKRY-BRD-003',
      batchNumber: 'BTH20241008C',
      quantity: 45,
      mfgDate: '2024-10-08',
      expiryDate: '2024-10-10',
      daysToExpiry: -1,
      status: 'expired',
      location: 'Bakery Shelf C3',
      supplier: 'Daily Bread Co',
      costPerUnit: 25,
      totalValue: 1125
    }
  ]

  const getStatusBadge = (status: string, daysToExpiry: number) => {
    if (status === 'expired') {
      return <Badge className="bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400">Expired</Badge>
    }
    if (status === 'expiring_soon' || daysToExpiry <= 3) {
      return <Badge className="bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400">Expiring Soon</Badge>
    }
    return <Badge className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">Healthy</Badge>
  }

  const columns = [
    {
      key: 'product',
      header: 'Product',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <div className="font-semibold text-white">{value}</div>
          <div className="text-sm text-gray-200">{row.sku}</div>
        </div>
      )
    },
    {
      key: 'batchNumber',
      header: 'Batch Number',
      sortable: true,
      render: (value: string) => (
        <span className="font-mono font-semibold text-white">{value}</span>
      )
    },
    {
      key: 'quantity',
      header: 'Quantity',
      sortable: true,
      render: (value: number) => (
        <span className="font-semibold text-white">{value} units</span>
      )
    },
    {
      key: 'expiryDate',
      header: 'Expiry Date',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <div className={`font-semibold ${
            row.daysToExpiry < 0 ? 'text-red-400' :
            row.daysToExpiry <= 3 ? 'text-yellow-600' :
            'text-white'
          }`}>{value}</div>
          <div className="text-xs text-gray-300">
            {row.daysToExpiry < 0 ? `${Math.abs(row.daysToExpiry)} days ago` :
             row.daysToExpiry === 0 ? 'Expires today' :
             `${row.daysToExpiry} days left`}
          </div>
        </div>
      )
    },
    {
      key: 'location',
      header: 'Location',
      sortable: true,
      render: (value: string) => (
        <Badge variant="outline">{value}</Badge>
      )
    },
    {
      key: 'totalValue',
      header: 'Value',
      sortable: true,
      render: (value: number) => (
        <span className="font-semibold text-green-400">₹{value.toLocaleString()}</span>
      )
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (value: string, row: any) => getStatusBadge(value, row.daysToExpiry)
    }
  ]

  
  const handlePlusclassNamew4h4mr2AddBatch = () => {
    console.log('<Plus className="w-4 h-4 mr-2" />
                Add Batch clicked');
    // TODO: Implement <Plus className="w-4 h-4 mr-2" />
                Add Batch functionality
  };
return (
    <AdminLayout>
      <div className="p-6 bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-900/10 dark:to-purple-900/10 min-h-screen">
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center">
                <Package className="w-8 h-8 mr-3 text-blue-400" />
                Batch & Expiry Management
              </h1>
              <p className="text-gray-200 mt-2 text-lg">
                FIFO/FEFO inventory management with expiry tracking
              </p>
            </div>
            <div className="flex gap-3">
              'use client'

import { useState } from 'react'
import AdminLayout from '../../../components/layout/AdminLayout'
import DataGrid from '../../../components/shared/DataGrid'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Badge } from '../../../components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../components/ui/tabs'
import { Package, AlertTriangle, Clock, CheckCircle, Calendar, Plus, Download, TrendingDown, XCircle, X, Check, X as XIcon, Plus as PlusIcon, Download as DownloadIcon, Package as PackageIcon, Clock as ClockIcon, Calendar as CalendarIcon, XCircle as XCircleIcon, Check as CheckIcon } from 'lucide-react'

export default function BatchExpiryPage() {
  const [activeTab, setActiveTab] = useState('all')

  const stats = {
    totalBatches: 456,
    expiringSoon: 23,
    expired: 8,
    healthy: 425,
    totalValue: 2345678
  }

  const batches = [
    {
      id: 'BATCH-001',
      product: 'Organic Milk 1L',
      sku: 'DAIRY-MLK-001',
      batchNumber: 'BTH20241010A',
      quantity: 234,
      mfgDate: '2024-10-05',
      expiryDate: '2024-10-12',
      daysToExpiry: 1,
      status: 'expiring_soon',
      location: 'Cold Storage A1',
      supplier: 'Amul Dairy',
      costPerUnit: 45,
      totalValue: 10530
    },
    {
      id: 'BATCH-002',
      product: 'Fresh Tomatoes 1kg',
      sku: 'VEG-TOM-002',
      batchNumber: 'BTH20241011B',
      quantity: 156,
      mfgDate: '2024-10-11',
      expiryDate: '2024-10-15',
      daysToExpiry: 4,
      status: 'healthy',
      location: 'Produce Section B2',
      supplier: 'Fresh Farms',
      costPerUnit: 35,
      totalValue: 5460
    },
    {
      id: 'BATCH-003',
      product: 'Bread Wheat 500g',
      sku: 'BKRY-BRD-003',
      batchNumber: 'BTH20241008C',
      quantity: 45,
      mfgDate: '2024-10-08',
      expiryDate: '2024-10-10',
      daysToExpiry: -1,
      status: 'expired',
      location: 'Bakery Shelf C3',
      supplier: 'Daily Bread Co',
      costPerUnit: 25,
      totalValue: 1125
    }
  ]

  const getStatusBadge = (status: string, daysToExpiry: number) => {
    if (status === 'expired') {
      return <Badge className="bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400">Expired</Badge>
    }
    if (status === 'expiring_soon' || daysToExpiry <= 3) {
      return <Badge className="bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400">Expiring Soon</Badge>
    }
    return <Badge className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">Healthy</Badge>
  }

  const columns = [
    {
      key: 'product',
      header: 'Product',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <div className="font-semibold text-white">{value}</div>
          <div className="text-sm text-gray-200">{row.sku}</div>
        </div>
      )
    },
    {
      key: 'batchNumber',
      header: 'Batch Number',
      sortable: true,
      render: (value: string) => (
        <span className="font-mono font-semibold text-white">{value}</span>
      )
    },
    {
      key: 'quantity',
      header: 'Quantity',
      sortable: true,
      render: (value: number) => (
        <span className="font-semibold text-white">{value} units</span>
      )
    },
    {
      key: 'expiryDate',
      header: 'Expiry Date',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <div className={`font-semibold ${
            row.daysToExpiry < 0 ? 'text-red-400' :
            row.daysToExpiry <= 3 ? 'text-yellow-600' :
            'text-white'
          }`}>{value}</div>
          <div className="text-xs text-gray-300">
            {row.daysToExpiry < 0 ? `${Math.abs(row.daysToExpiry)} days ago` :
             row.daysToExpiry === 0 ? 'Expires today' :
             `${row.daysToExpiry} days left`}
          </div>
        </div>
      )
    },
    {
      key: 'location',
      header: 'Location',
      sortable: true,
      render: (value: string) => (
        <Badge variant="outline">{value}</Badge>
      )
    },
    {
      key: 'totalValue',
      header: 'Value',
      sortable: true,
      render: (value: number) => (
        <span className="font-semibold text-green-400">₹{value.toLocaleString()}</span>
      )
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (value: string, row: any) => getStatusBadge(value, row.daysToExpiry)
    }
  ]

  
  const handleDownloadclassNamew4h4mr2Export = () => {
    console.log('<Download className="w-4 h-4 mr-2" />
                Export clicked');
    // TODO: Implement <Download className="w-4 h-4 mr-2" />
                Export functionality
  };
return (
    <AdminLayout>
      <div className="p-6 bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-900/10 dark:to-purple-900/10 min-h-screen">
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center">
                <Package className="w-8 h-8 mr-3 text-blue-400" />
                Batch & Expiry Management
              </h1>
              <p className="text-gray-200 mt-2 text-lg">
                FIFO/FEFO inventory management with expiry tracking
              </p>
            </div>
            <div className="flex gap-3">
              <Buttonvariant="outline" onClick={handleDownloadclassNamew4h4mr2Export}>
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
              <ButtonclassName="bg-gradient-to-r from-blue-600 to-purple-600" onClick={handlePlusclassNamew4h4mr2AddBatch}>
                <Plus className="w-4 h-4 mr-2" />
                Add Batch
              </Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Healthy Batches</CardTitle>
              <CheckCircle className="h-5 w-5 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-400">{stats.healthy}</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Expiring Soon</CardTitle>
              <AlertTriangle className="h-5 w-5 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-yellow-600">{stats.expiringSoon}</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Expired</CardTitle>
              <XCircle className="h-5 w-5 text-red-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-red-400">{stats.expired}</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total Value</CardTitle>
              <TrendingDown className="h-5 w-5 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-400">₹{(stats.totalValue / 100000).toFixed(1)}L</div>
            </CardContent>
          </Card>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="expiring">Expiring Soon</TabsTrigger>
            <TabsTrigger value="expired">Expired</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab}>
            <DataGrid
              columns={columns}
              data={batches}
              pageSize={10}
              selectable={true}
              exportable={true}
              searchable={true}
              onView={(row) => console.log('View Batch:', row)}
            />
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
import { Package, AlertTriangle, Clock, CheckCircle, Calendar, Plus, Download, TrendingDown, XCircle, X, Check, X as XIcon, Plus as PlusIcon, Download as DownloadIcon, Package as PackageIcon, Clock as ClockIcon, Calendar as CalendarIcon, XCircle as XCircleIcon, Check as CheckIcon } from 'lucide-react'

export default function BatchExpiryPage() {
  const [activeTab, setActiveTab] = useState('all')

  const stats = {
    totalBatches: 456,
    expiringSoon: 23,
    expired: 8,
    healthy: 425,
    totalValue: 2345678
  }

  const batches = [
    {
      id: 'BATCH-001',
      product: 'Organic Milk 1L',
      sku: 'DAIRY-MLK-001',
      batchNumber: 'BTH20241010A',
      quantity: 234,
      mfgDate: '2024-10-05',
      expiryDate: '2024-10-12',
      daysToExpiry: 1,
      status: 'expiring_soon',
      location: 'Cold Storage A1',
      supplier: 'Amul Dairy',
      costPerUnit: 45,
      totalValue: 10530
    },
    {
      id: 'BATCH-002',
      product: 'Fresh Tomatoes 1kg',
      sku: 'VEG-TOM-002',
      batchNumber: 'BTH20241011B',
      quantity: 156,
      mfgDate: '2024-10-11',
      expiryDate: '2024-10-15',
      daysToExpiry: 4,
      status: 'healthy',
      location: 'Produce Section B2',
      supplier: 'Fresh Farms',
      costPerUnit: 35,
      totalValue: 5460
    },
    {
      id: 'BATCH-003',
      product: 'Bread Wheat 500g',
      sku: 'BKRY-BRD-003',
      batchNumber: 'BTH20241008C',
      quantity: 45,
      mfgDate: '2024-10-08',
      expiryDate: '2024-10-10',
      daysToExpiry: -1,
      status: 'expired',
      location: 'Bakery Shelf C3',
      supplier: 'Daily Bread Co',
      costPerUnit: 25,
      totalValue: 1125
    }
  ]

  const getStatusBadge = (status: string, daysToExpiry: number) => {
    if (status === 'expired') {
      return <Badge className="bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400">Expired</Badge>
    }
    if (status === 'expiring_soon' || daysToExpiry <= 3) {
      return <Badge className="bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400">Expiring Soon</Badge>
    }
    return <Badge className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">Healthy</Badge>
  }

  const columns = [
    {
      key: 'product',
      header: 'Product',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <div className="font-semibold text-white">{value}</div>
          <div className="text-sm text-gray-200">{row.sku}</div>
        </div>
      )
    },
    {
      key: 'batchNumber',
      header: 'Batch Number',
      sortable: true,
      render: (value: string) => (
        <span className="font-mono font-semibold text-white">{value}</span>
      )
    },
    {
      key: 'quantity',
      header: 'Quantity',
      sortable: true,
      render: (value: number) => (
        <span className="font-semibold text-white">{value} units</span>
      )
    },
    {
      key: 'expiryDate',
      header: 'Expiry Date',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <div className={`font-semibold ${
            row.daysToExpiry < 0 ? 'text-red-400' :
            row.daysToExpiry <= 3 ? 'text-yellow-600' :
            'text-white'
          }`}>{value}</div>
          <div className="text-xs text-gray-300">
            {row.daysToExpiry < 0 ? `${Math.abs(row.daysToExpiry)} days ago` :
             row.daysToExpiry === 0 ? 'Expires today' :
             `${row.daysToExpiry} days left`}
          </div>
        </div>
      )
    },
    {
      key: 'location',
      header: 'Location',
      sortable: true,
      render: (value: string) => (
        <Badge variant="outline">{value}</Badge>
      )
    },
    {
      key: 'totalValue',
      header: 'Value',
      sortable: true,
      render: (value: number) => (
        <span className="font-semibold text-green-400">₹{value.toLocaleString()}</span>
      )
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (value: string, row: any) => getStatusBadge(value, row.daysToExpiry)
    }
  ]

  
  const handlePlusclassNamew4h4mr2AddBatch = () => {
    console.log('<Plus className="w-4 h-4 mr-2" />
                Add Batch clicked');
    // TODO: Implement <Plus className="w-4 h-4 mr-2" />
                Add Batch functionality
  };
return (
    <AdminLayout>
      <div className="p-6 bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-900/10 dark:to-purple-900/10 min-h-screen">
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center">
                <Package className="w-8 h-8 mr-3 text-blue-400" />
                Batch & Expiry Management
              </h1>
              <p className="text-gray-200 mt-2 text-lg">
                FIFO/FEFO inventory management with expiry tracking
              </p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
              <ButtonclassName="bg-gradient-to-r from-blue-600 to-purple-600" onClick={handlePlusclassNamew4h4mr2AddBatch}>
                <Plus className="w-4 h-4 mr-2" />
                Add Batch
              </Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Healthy Batches</CardTitle>
              <CheckCircle className="h-5 w-5 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-400">{stats.healthy}</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Expiring Soon</CardTitle>
              <AlertTriangle className="h-5 w-5 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-yellow-600">{stats.expiringSoon}</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Expired</CardTitle>
              <XCircle className="h-5 w-5 text-red-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-red-400">{stats.expired}</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total Value</CardTitle>
              <TrendingDown className="h-5 w-5 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-400">₹{(stats.totalValue / 100000).toFixed(1)}L</div>
            </CardContent>
          </Card>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="expiring">Expiring Soon</TabsTrigger>
            <TabsTrigger value="expired">Expired</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab}>
            <DataGrid
              columns={columns}
              data={batches}
              pageSize={10}
              selectable={true}
              exportable={true}
              searchable={true}
              onView={(row) => console.log('View Batch:', row)}
            />
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  )
}

            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Healthy Batches</CardTitle>
              <CheckCircle className="h-5 w-5 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-400">{stats.healthy}</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Expiring Soon</CardTitle>
              <AlertTriangle className="h-5 w-5 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-yellow-600">{stats.expiringSoon}</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Expired</CardTitle>
              <XCircle className="h-5 w-5 text-red-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-red-400">{stats.expired}</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total Value</CardTitle>
              <TrendingDown className="h-5 w-5 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-400">₹{(stats.totalValue / 100000).toFixed(1)}L</div>
            </CardContent>
          </Card>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="expiring">Expiring Soon</TabsTrigger>
            <TabsTrigger value="expired">Expired</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab}>
            <DataGrid
              columns={columns}
              data={batches}
              pageSize={10}
              selectable={true}
              exportable={true}
              searchable={true}
              onView={(row) => console.log('View Batch:', row)}
            />
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  )
}

            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Healthy Batches</CardTitle>
              <CheckCircle className="h-5 w-5 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-400">{stats.healthy}</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Expiring Soon</CardTitle>
              <AlertTriangle className="h-5 w-5 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-yellow-600">{stats.expiringSoon}</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Expired</CardTitle>
              <XCircle className="h-5 w-5 text-red-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-red-400">{stats.expired}</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total Value</CardTitle>
              <TrendingDown className="h-5 w-5 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-400">₹{(stats.totalValue / 100000).toFixed(1)}L</div>
            </CardContent>
          </Card>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="expiring">Expiring Soon</TabsTrigger>
            <TabsTrigger value="expired">Expired</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab}>
            <DataGrid
              columns={columns}
              data={batches}
              pageSize={10}
              selectable={true}
              exportable={true}
              searchable={true}
              onView={(row) => console.log('View Batch:', row)}
            />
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
import { Package, AlertTriangle, Clock, CheckCircle, Calendar, Plus, Download, TrendingDown, XCircle, X, Check, X as XIcon, Plus as PlusIcon, Download as DownloadIcon, Package as PackageIcon, Clock as ClockIcon, Calendar as CalendarIcon, XCircle as XCircleIcon, Check as CheckIcon } from 'lucide-react'

export default function BatchExpiryPage() {
  const [activeTab, setActiveTab] = useState('all')

  const stats = {
    totalBatches: 456,
    expiringSoon: 23,
    expired: 8,
    healthy: 425,
    totalValue: 2345678
  }

  const batches = [
    {
      id: 'BATCH-001',
      product: 'Organic Milk 1L',
      sku: 'DAIRY-MLK-001',
      batchNumber: 'BTH20241010A',
      quantity: 234,
      mfgDate: '2024-10-05',
      expiryDate: '2024-10-12',
      daysToExpiry: 1,
      status: 'expiring_soon',
      location: 'Cold Storage A1',
      supplier: 'Amul Dairy',
      costPerUnit: 45,
      totalValue: 10530
    },
    {
      id: 'BATCH-002',
      product: 'Fresh Tomatoes 1kg',
      sku: 'VEG-TOM-002',
      batchNumber: 'BTH20241011B',
      quantity: 156,
      mfgDate: '2024-10-11',
      expiryDate: '2024-10-15',
      daysToExpiry: 4,
      status: 'healthy',
      location: 'Produce Section B2',
      supplier: 'Fresh Farms',
      costPerUnit: 35,
      totalValue: 5460
    },
    {
      id: 'BATCH-003',
      product: 'Bread Wheat 500g',
      sku: 'BKRY-BRD-003',
      batchNumber: 'BTH20241008C',
      quantity: 45,
      mfgDate: '2024-10-08',
      expiryDate: '2024-10-10',
      daysToExpiry: -1,
      status: 'expired',
      location: 'Bakery Shelf C3',
      supplier: 'Daily Bread Co',
      costPerUnit: 25,
      totalValue: 1125
    }
  ]

  const getStatusBadge = (status: string, daysToExpiry: number) => {
    if (status === 'expired') {
      return <Badge className="bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400">Expired</Badge>
    }
    if (status === 'expiring_soon' || daysToExpiry <= 3) {
      return <Badge className="bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400">Expiring Soon</Badge>
    }
    return <Badge className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">Healthy</Badge>
  }

  const columns = [
    {
      key: 'product',
      header: 'Product',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <div className="font-semibold text-white">{value}</div>
          <div className="text-sm text-gray-200">{row.sku}</div>
        </div>
      )
    },
    {
      key: 'batchNumber',
      header: 'Batch Number',
      sortable: true,
      render: (value: string) => (
        <span className="font-mono font-semibold text-white">{value}</span>
      )
    },
    {
      key: 'quantity',
      header: 'Quantity',
      sortable: true,
      render: (value: number) => (
        <span className="font-semibold text-white">{value} units</span>
      )
    },
    {
      key: 'expiryDate',
      header: 'Expiry Date',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <div className={`font-semibold ${
            row.daysToExpiry < 0 ? 'text-red-400' :
            row.daysToExpiry <= 3 ? 'text-yellow-600' :
            'text-white'
          }`}>{value}</div>
          <div className="text-xs text-gray-300">
            {row.daysToExpiry < 0 ? `${Math.abs(row.daysToExpiry)} days ago` :
             row.daysToExpiry === 0 ? 'Expires today' :
             `${row.daysToExpiry} days left`}
          </div>
        </div>
      )
    },
    {
      key: 'location',
      header: 'Location',
      sortable: true,
      render: (value: string) => (
        <Badge variant="outline">{value}</Badge>
      )
    },
    {
      key: 'totalValue',
      header: 'Value',
      sortable: true,
      render: (value: number) => (
        <span className="font-semibold text-green-400">₹{value.toLocaleString()}</span>
      )
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (value: string, row: any) => getStatusBadge(value, row.daysToExpiry)
    }
  ]

  
  const handlePlusclassNamew4h4mr2AddBatch = () => {
    console.log('<Plus className="w-4 h-4 mr-2" />
                Add Batch clicked');
    // TODO: Implement <Plus className="w-4 h-4 mr-2" />
                Add Batch functionality
  };
return (
    <AdminLayout>
      <div className="p-6 bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-900/10 dark:to-purple-900/10 min-h-screen">
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center">
                <Package className="w-8 h-8 mr-3 text-blue-400" />
                Batch & Expiry Management
              </h1>
              <p className="text-gray-200 mt-2 text-lg">
                FIFO/FEFO inventory management with expiry tracking
              </p>
            </div>
            <div className="flex gap-3">
              'use client'

import { useState } from 'react'
import AdminLayout from '../../../components/layout/AdminLayout'
import DataGrid from '../../../components/shared/DataGrid'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Badge } from '../../../components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../components/ui/tabs'
import { Package, AlertTriangle, Clock, CheckCircle, Calendar, Plus, Download, TrendingDown, XCircle, X, Check, X as XIcon, Plus as PlusIcon, Download as DownloadIcon, Package as PackageIcon, Clock as ClockIcon, Calendar as CalendarIcon, XCircle as XCircleIcon, Check as CheckIcon } from 'lucide-react'

export default function BatchExpiryPage() {
  const [activeTab, setActiveTab] = useState('all')

  const stats = {
    totalBatches: 456,
    expiringSoon: 23,
    expired: 8,
    healthy: 425,
    totalValue: 2345678
  }

  const batches = [
    {
      id: 'BATCH-001',
      product: 'Organic Milk 1L',
      sku: 'DAIRY-MLK-001',
      batchNumber: 'BTH20241010A',
      quantity: 234,
      mfgDate: '2024-10-05',
      expiryDate: '2024-10-12',
      daysToExpiry: 1,
      status: 'expiring_soon',
      location: 'Cold Storage A1',
      supplier: 'Amul Dairy',
      costPerUnit: 45,
      totalValue: 10530
    },
    {
      id: 'BATCH-002',
      product: 'Fresh Tomatoes 1kg',
      sku: 'VEG-TOM-002',
      batchNumber: 'BTH20241011B',
      quantity: 156,
      mfgDate: '2024-10-11',
      expiryDate: '2024-10-15',
      daysToExpiry: 4,
      status: 'healthy',
      location: 'Produce Section B2',
      supplier: 'Fresh Farms',
      costPerUnit: 35,
      totalValue: 5460
    },
    {
      id: 'BATCH-003',
      product: 'Bread Wheat 500g',
      sku: 'BKRY-BRD-003',
      batchNumber: 'BTH20241008C',
      quantity: 45,
      mfgDate: '2024-10-08',
      expiryDate: '2024-10-10',
      daysToExpiry: -1,
      status: 'expired',
      location: 'Bakery Shelf C3',
      supplier: 'Daily Bread Co',
      costPerUnit: 25,
      totalValue: 1125
    }
  ]

  const getStatusBadge = (status: string, daysToExpiry: number) => {
    if (status === 'expired') {
      return <Badge className="bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400">Expired</Badge>
    }
    if (status === 'expiring_soon' || daysToExpiry <= 3) {
      return <Badge className="bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400">Expiring Soon</Badge>
    }
    return <Badge className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">Healthy</Badge>
  }

  const columns = [
    {
      key: 'product',
      header: 'Product',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <div className="font-semibold text-white">{value}</div>
          <div className="text-sm text-gray-200">{row.sku}</div>
        </div>
      )
    },
    {
      key: 'batchNumber',
      header: 'Batch Number',
      sortable: true,
      render: (value: string) => (
        <span className="font-mono font-semibold text-white">{value}</span>
      )
    },
    {
      key: 'quantity',
      header: 'Quantity',
      sortable: true,
      render: (value: number) => (
        <span className="font-semibold text-white">{value} units</span>
      )
    },
    {
      key: 'expiryDate',
      header: 'Expiry Date',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <div className={`font-semibold ${
            row.daysToExpiry < 0 ? 'text-red-400' :
            row.daysToExpiry <= 3 ? 'text-yellow-600' :
            'text-white'
          }`}>{value}</div>
          <div className="text-xs text-gray-300">
            {row.daysToExpiry < 0 ? `${Math.abs(row.daysToExpiry)} days ago` :
             row.daysToExpiry === 0 ? 'Expires today' :
             `${row.daysToExpiry} days left`}
          </div>
        </div>
      )
    },
    {
      key: 'location',
      header: 'Location',
      sortable: true,
      render: (value: string) => (
        <Badge variant="outline">{value}</Badge>
      )
    },
    {
      key: 'totalValue',
      header: 'Value',
      sortable: true,
      render: (value: number) => (
        <span className="font-semibold text-green-400">₹{value.toLocaleString()}</span>
      )
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (value: string, row: any) => getStatusBadge(value, row.daysToExpiry)
    }
  ]

  
  const handleDownloadclassNamew4h4mr2Export = () => {
    console.log('<Download className="w-4 h-4 mr-2" />
                Export clicked');
    // TODO: Implement <Download className="w-4 h-4 mr-2" />
                Export functionality
  };
return (
    <AdminLayout>
      <div className="p-6 bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-900/10 dark:to-purple-900/10 min-h-screen">
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center">
                <Package className="w-8 h-8 mr-3 text-blue-400" />
                Batch & Expiry Management
              </h1>
              <p className="text-gray-200 mt-2 text-lg">
                FIFO/FEFO inventory management with expiry tracking
              </p>
            </div>
            <div className="flex gap-3">
              'use client'

import { useState } from 'react'
import AdminLayout from '../../../components/layout/AdminLayout'
import DataGrid from '../../../components/shared/DataGrid'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Badge } from '../../../components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../components/ui/tabs'
import { Package, AlertTriangle, Clock, CheckCircle, Calendar, Plus, Download, TrendingDown, XCircle, X, Check, X as XIcon, Plus as PlusIcon, Download as DownloadIcon, Package as PackageIcon, Clock as ClockIcon, Calendar as CalendarIcon, XCircle as XCircleIcon, Check as CheckIcon } from 'lucide-react'

export default function BatchExpiryPage() {
  const [activeTab, setActiveTab] = useState('all')

  const stats = {
    totalBatches: 456,
    expiringSoon: 23,
    expired: 8,
    healthy: 425,
    totalValue: 2345678
  }

  const batches = [
    {
      id: 'BATCH-001',
      product: 'Organic Milk 1L',
      sku: 'DAIRY-MLK-001',
      batchNumber: 'BTH20241010A',
      quantity: 234,
      mfgDate: '2024-10-05',
      expiryDate: '2024-10-12',
      daysToExpiry: 1,
      status: 'expiring_soon',
      location: 'Cold Storage A1',
      supplier: 'Amul Dairy',
      costPerUnit: 45,
      totalValue: 10530
    },
    {
      id: 'BATCH-002',
      product: 'Fresh Tomatoes 1kg',
      sku: 'VEG-TOM-002',
      batchNumber: 'BTH20241011B',
      quantity: 156,
      mfgDate: '2024-10-11',
      expiryDate: '2024-10-15',
      daysToExpiry: 4,
      status: 'healthy',
      location: 'Produce Section B2',
      supplier: 'Fresh Farms',
      costPerUnit: 35,
      totalValue: 5460
    },
    {
      id: 'BATCH-003',
      product: 'Bread Wheat 500g',
      sku: 'BKRY-BRD-003',
      batchNumber: 'BTH20241008C',
      quantity: 45,
      mfgDate: '2024-10-08',
      expiryDate: '2024-10-10',
      daysToExpiry: -1,
      status: 'expired',
      location: 'Bakery Shelf C3',
      supplier: 'Daily Bread Co',
      costPerUnit: 25,
      totalValue: 1125
    }
  ]

  const getStatusBadge = (status: string, daysToExpiry: number) => {
    if (status === 'expired') {
      return <Badge className="bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400">Expired</Badge>
    }
    if (status === 'expiring_soon' || daysToExpiry <= 3) {
      return <Badge className="bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400">Expiring Soon</Badge>
    }
    return <Badge className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">Healthy</Badge>
  }

  const columns = [
    {
      key: 'product',
      header: 'Product',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <div className="font-semibold text-white">{value}</div>
          <div className="text-sm text-gray-200">{row.sku}</div>
        </div>
      )
    },
    {
      key: 'batchNumber',
      header: 'Batch Number',
      sortable: true,
      render: (value: string) => (
        <span className="font-mono font-semibold text-white">{value}</span>
      )
    },
    {
      key: 'quantity',
      header: 'Quantity',
      sortable: true,
      render: (value: number) => (
        <span className="font-semibold text-white">{value} units</span>
      )
    },
    {
      key: 'expiryDate',
      header: 'Expiry Date',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <div className={`font-semibold ${
            row.daysToExpiry < 0 ? 'text-red-400' :
            row.daysToExpiry <= 3 ? 'text-yellow-600' :
            'text-white'
          }`}>{value}</div>
          <div className="text-xs text-gray-300">
            {row.daysToExpiry < 0 ? `${Math.abs(row.daysToExpiry)} days ago` :
             row.daysToExpiry === 0 ? 'Expires today' :
             `${row.daysToExpiry} days left`}
          </div>
        </div>
      )
    },
    {
      key: 'location',
      header: 'Location',
      sortable: true,
      render: (value: string) => (
        <Badge variant="outline">{value}</Badge>
      )
    },
    {
      key: 'totalValue',
      header: 'Value',
      sortable: true,
      render: (value: number) => (
        <span className="font-semibold text-green-400">₹{value.toLocaleString()}</span>
      )
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (value: string, row: any) => getStatusBadge(value, row.daysToExpiry)
    }
  ]

  
  const handleDownloadclassNamew4h4mr2Export = () => {
    console.log('<Download className="w-4 h-4 mr-2" />
                Export clicked');
    // TODO: Implement <Download className="w-4 h-4 mr-2" />
                Export functionality
  };
return (
    <AdminLayout>
      <div className="p-6 bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-900/10 dark:to-purple-900/10 min-h-screen">
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center">
                <Package className="w-8 h-8 mr-3 text-blue-400" />
                Batch & Expiry Management
              </h1>
              <p className="text-gray-200 mt-2 text-lg">
                FIFO/FEFO inventory management with expiry tracking
              </p>
            </div>
            <div className="flex gap-3">
              <Buttonvariant="outline" onClick={handleDownloadclassNamew4h4mr2Export}>
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600">
                <Plus className="w-4 h-4 mr-2" />
                Add Batch
              </Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Healthy Batches</CardTitle>
              <CheckCircle className="h-5 w-5 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-400">{stats.healthy}</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Expiring Soon</CardTitle>
              <AlertTriangle className="h-5 w-5 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-yellow-600">{stats.expiringSoon}</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Expired</CardTitle>
              <XCircle className="h-5 w-5 text-red-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-red-400">{stats.expired}</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total Value</CardTitle>
              <TrendingDown className="h-5 w-5 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-400">₹{(stats.totalValue / 100000).toFixed(1)}L</div>
            </CardContent>
          </Card>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="expiring">Expiring Soon</TabsTrigger>
            <TabsTrigger value="expired">Expired</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab}>
            <DataGrid
              columns={columns}
              data={batches}
              pageSize={10}
              selectable={true}
              exportable={true}
              searchable={true}
              onView={(row) => console.log('View Batch:', row)}
            />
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
import { Package, AlertTriangle, Clock, CheckCircle, Calendar, Plus, Download, TrendingDown, XCircle, X, Check, X as XIcon, Plus as PlusIcon, Download as DownloadIcon, Package as PackageIcon, Clock as ClockIcon, Calendar as CalendarIcon, XCircle as XCircleIcon, Check as CheckIcon } from 'lucide-react'

export default function BatchExpiryPage() {
  const [activeTab, setActiveTab] = useState('all')

  const stats = {
    totalBatches: 456,
    expiringSoon: 23,
    expired: 8,
    healthy: 425,
    totalValue: 2345678
  }

  const batches = [
    {
      id: 'BATCH-001',
      product: 'Organic Milk 1L',
      sku: 'DAIRY-MLK-001',
      batchNumber: 'BTH20241010A',
      quantity: 234,
      mfgDate: '2024-10-05',
      expiryDate: '2024-10-12',
      daysToExpiry: 1,
      status: 'expiring_soon',
      location: 'Cold Storage A1',
      supplier: 'Amul Dairy',
      costPerUnit: 45,
      totalValue: 10530
    },
    {
      id: 'BATCH-002',
      product: 'Fresh Tomatoes 1kg',
      sku: 'VEG-TOM-002',
      batchNumber: 'BTH20241011B',
      quantity: 156,
      mfgDate: '2024-10-11',
      expiryDate: '2024-10-15',
      daysToExpiry: 4,
      status: 'healthy',
      location: 'Produce Section B2',
      supplier: 'Fresh Farms',
      costPerUnit: 35,
      totalValue: 5460
    },
    {
      id: 'BATCH-003',
      product: 'Bread Wheat 500g',
      sku: 'BKRY-BRD-003',
      batchNumber: 'BTH20241008C',
      quantity: 45,
      mfgDate: '2024-10-08',
      expiryDate: '2024-10-10',
      daysToExpiry: -1,
      status: 'expired',
      location: 'Bakery Shelf C3',
      supplier: 'Daily Bread Co',
      costPerUnit: 25,
      totalValue: 1125
    }
  ]

  const getStatusBadge = (status: string, daysToExpiry: number) => {
    if (status === 'expired') {
      return <Badge className="bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400">Expired</Badge>
    }
    if (status === 'expiring_soon' || daysToExpiry <= 3) {
      return <Badge className="bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400">Expiring Soon</Badge>
    }
    return <Badge className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">Healthy</Badge>
  }

  const columns = [
    {
      key: 'product',
      header: 'Product',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <div className="font-semibold text-white">{value}</div>
          <div className="text-sm text-gray-200">{row.sku}</div>
        </div>
      )
    },
    {
      key: 'batchNumber',
      header: 'Batch Number',
      sortable: true,
      render: (value: string) => (
        <span className="font-mono font-semibold text-white">{value}</span>
      )
    },
    {
      key: 'quantity',
      header: 'Quantity',
      sortable: true,
      render: (value: number) => (
        <span className="font-semibold text-white">{value} units</span>
      )
    },
    {
      key: 'expiryDate',
      header: 'Expiry Date',
      sortable: true,
      render: (value: string, row: any) => (
        <div>
          <div className={`font-semibold ${
            row.daysToExpiry < 0 ? 'text-red-400' :
            row.daysToExpiry <= 3 ? 'text-yellow-600' :
            'text-white'
          }`}>{value}</div>
          <div className="text-xs text-gray-300">
            {row.daysToExpiry < 0 ? `${Math.abs(row.daysToExpiry)} days ago` :
             row.daysToExpiry === 0 ? 'Expires today' :
             `${row.daysToExpiry} days left`}
          </div>
        </div>
      )
    },
    {
      key: 'location',
      header: 'Location',
      sortable: true,
      render: (value: string) => (
        <Badge variant="outline">{value}</Badge>
      )
    },
    {
      key: 'totalValue',
      header: 'Value',
      sortable: true,
      render: (value: number) => (
        <span className="font-semibold text-green-400">₹{value.toLocaleString()}</span>
      )
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (value: string, row: any) => getStatusBadge(value, row.daysToExpiry)
    }
  ]

  
  const handlePlusclassNamew4h4mr2AddBatch = () => {
    console.log('<Plus className="w-4 h-4 mr-2" />
                Add Batch clicked');
    // TODO: Implement <Plus className="w-4 h-4 mr-2" />
                Add Batch functionality
  };
return (
    <AdminLayout>
      <div className="p-6 bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-900/10 dark:to-purple-900/10 min-h-screen">
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center">
                <Package className="w-8 h-8 mr-3 text-blue-400" />
                Batch & Expiry Management
              </h1>
              <p className="text-gray-200 mt-2 text-lg">
                FIFO/FEFO inventory management with expiry tracking
              </p>
            </div>
            <div className="flex gap-3">
              <Buttonvariant="outline" onClick={handleDownloadclassNamew4h4mr2Export}>
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
              <ButtonclassName="bg-gradient-to-r from-blue-600 to-purple-600" onClick={handlePlusclassNamew4h4mr2AddBatch}>
                <Plus className="w-4 h-4 mr-2" />
                Add Batch
              </Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Healthy Batches</CardTitle>
              <CheckCircle className="h-5 w-5 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-400">{stats.healthy}</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Expiring Soon</CardTitle>
              <AlertTriangle className="h-5 w-5 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-yellow-600">{stats.expiringSoon}</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Expired</CardTitle>
              <XCircle className="h-5 w-5 text-red-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-red-400">{stats.expired}</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total Value</CardTitle>
              <TrendingDown className="h-5 w-5 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-400">₹{(stats.totalValue / 100000).toFixed(1)}L</div>
            </CardContent>
          </Card>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="expiring">Expiring Soon</TabsTrigger>
            <TabsTrigger value="expired">Expired</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab}>
            <DataGrid
              columns={columns}
              data={batches}
              pageSize={10}
              selectable={true}
              exportable={true}
              searchable={true}
              onView={(row) => console.log('View Batch:', row)}
            />
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  )
}

            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Healthy Batches</CardTitle>
              <CheckCircle className="h-5 w-5 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-400">{stats.healthy}</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Expiring Soon</CardTitle>
              <AlertTriangle className="h-5 w-5 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-yellow-600">{stats.expiringSoon}</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Expired</CardTitle>
              <XCircle className="h-5 w-5 text-red-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-red-400">{stats.expired}</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total Value</CardTitle>
              <TrendingDown className="h-5 w-5 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-400">₹{(stats.totalValue / 100000).toFixed(1)}L</div>
            </CardContent>
          </Card>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="expiring">Expiring Soon</TabsTrigger>
            <TabsTrigger value="expired">Expired</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab}>
            <DataGrid
              columns={columns}
              data={batches}
              pageSize={10}
              selectable={true}
              exportable={true}
              searchable={true}
              onView={(row) => console.log('View Batch:', row)}
            />
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  )
}

              <ButtonclassName="bg-gradient-to-r from-blue-600 to-purple-600" onClick={handlePlusclassNamew4h4mr2AddBatch}>
                <Plus className="w-4 h-4 mr-2" />
                Add Batch
              </Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Healthy Batches</CardTitle>
              <CheckCircle className="h-5 w-5 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-400">{stats.healthy}</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Expiring Soon</CardTitle>
              <AlertTriangle className="h-5 w-5 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-yellow-600">{stats.expiringSoon}</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Expired</CardTitle>
              <XCircle className="h-5 w-5 text-red-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-red-400">{stats.expired}</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total Value</CardTitle>
              <TrendingDown className="h-5 w-5 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-400">₹{(stats.totalValue / 100000).toFixed(1)}L</div>
            </CardContent>
          </Card>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="expiring">Expiring Soon</TabsTrigger>
            <TabsTrigger value="expired">Expired</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab}>
            <DataGrid
              columns={columns}
              data={batches}
              pageSize={10}
              selectable={true}
              exportable={true}
              searchable={true}
              onView={(row) => console.log('View Batch:', row)}
            />
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  )
}

            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Healthy Batches</CardTitle>
              <CheckCircle className="h-5 w-5 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-400">{stats.healthy}</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Expiring Soon</CardTitle>
              <AlertTriangle className="h-5 w-5 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-yellow-600">{stats.expiringSoon}</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Expired</CardTitle>
              <XCircle className="h-5 w-5 text-red-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-red-400">{stats.expired}</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 shadow-lg border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total Value</CardTitle>
              <TrendingDown className="h-5 w-5 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-400">₹{(stats.totalValue / 100000).toFixed(1)}L</div>
            </CardContent>
          </Card>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="expiring">Expiring Soon</TabsTrigger>
            <TabsTrigger value="expired">Expired</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab}>
            <DataGrid
              columns={columns}
              data={batches}
              pageSize={10}
              selectable={true}
              exportable={true}
              searchable={true}
              onView={(row) => console.log('View Batch:', row)}
            />
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  )
}
