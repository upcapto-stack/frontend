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
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Batch
              </Button>
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}