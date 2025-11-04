'use client'

import { useState } from 'react'
import AdminLayout from '@/components/layout/AdminLayout'
import DataGrid from '@/components/shared/DataGrid'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Package, Plus, Download, Upload, AlertTriangle, TrendingDown, TrendingUp, Archive, RefreshCw, ArrowLeftRight, Warehouse, ShoppingBag, BarChart3, ArrowLeft, Edit, Eye, Eye as EyeIcon, Edit as EditIcon, Plus as PlusIcon, Download as DownloadIcon, Upload as UploadIcon, Package as PackageIcon, BarChart3 as BarChartIcon, RefreshCw as RefreshIcon } from 'lucide-react'

export default function InventoryStockPage() {
  const [activeTab, setActiveTab] = useState('all')

  // Mock data
  const stats = {
    totalSKUs: 1247,
    totalValue: 45678900,
    lowStock: 45,
    outOfStock: 12,
    inTransit: 234,
    totalQuantity: 15678
  }

  const stockData = [
    {
      id: 'SKU-001',
      product: 'Aviator Sunglasses - Gold',
      sku: 'SUN-AVI-GLD-001',
      category: 'Sunglasses',
      warehouse: 'Mumbai Central',
      onHand: 45,
      reserved: 12,
      available: 33,
      reorderPoint: 20,
      reorderQty: 50,
      unitCost: 1200,
      totalValue: 54000,
      lastRestocked: '2024-10-05',
      status: 'healthy'
    },
    {
      id: 'SKU-002',
      product: 'Wayfarer Black Frame',
      sku: 'EYE-WAY-BLK-002',
      category: 'Eyeglasses',
      warehouse: 'Delhi North',
      onHand: 15,
      reserved: 8,
      available: 7,
      reorderPoint: 25,
      reorderQty: 40,
      unitCost: 800,
      totalValue: 12000,
      lastRestocked: '2024-09-28',
      status: 'low_stock'
    },
    {
      id: 'SKU-003',
      product: 'Round Metal Frame',
      sku: 'EYE-RND-MTL-003',
      category: 'Eyeglasses',
      warehouse: 'Bangalore South',
      onHand: 0,
      reserved: 0,
      available: 0,
      reorderPoint: 15,
      reorderQty: 30,
      unitCost: 950,
      totalValue: 0,
      lastRestocked: '2024-08-15',
      status: 'out_of_stock'
    },
    {
      id: 'SKU-004',
      product: 'Sport Sunglasses - Blue',
      sku: 'SUN-SPT-BLU-004',
      category: 'Sunglasses',
      warehouse: 'Mumbai Central',
      onHand: 67,
      reserved: 15,
      available: 52,
      reorderPoint: 30,
      reorderQty: 60,
      unitCost: 1500,
      totalValue: 100500,
      lastRestocked: '2024-10-08',
      status: 'healthy'
    },
    {
      id: 'SKU-005',
      product: 'Cat Eye Designer Frame',
      sku: 'EYE-CAT-DSG-005',
      category: 'Eyeglasses',
      warehouse: 'Hyderabad East',
      onHand: 23,
      reserved: 18,
      available: 5,
      reorderPoint: 20,
      reorderQty: 35,
      unitCost: 1800,
      totalValue: 41400,
      lastRestocked: '2024-10-01',
      status: 'low_stock'
    }
  ]

  const getStatusBadge = (status: string, onHand: number, available: number) => {
    if (status === 'out_of_stock') {
      return <Badge className="bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400">Out of Stock</Badge>
    }
    if (status === 'low_stock') {
      return <Badge className="bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400">Low Stock</Badge>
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
      key: 'category',
      header: 'Category',
      sortable: true,
      render: (value: string) => (
        <Badge variant="outline">{value}</Badge>
      )
    },
    {
      key: 'warehouse',
      header: 'Warehouse',
      sortable: true,
      render: (value: string) => (
        <div className="flex items-center gap-2 text-sm text-gray-200">
          <Warehouse className="h-4 w-4" />
          <span>{value}</span>
        </div>
      )
    },
    {
      key: 'onHand',
      header: 'On Hand',
      sortable: true,
      render: (value: number) => (
        <span className="font-semibold text-white">{value}</span>
      )
    },
    {
      key: 'reserved',
      header: 'Reserved',
      sortable: true,
      render: (value: number) => (
        <span className="text-gray-200">{value}</span>
      )
    },
    {
      key: 'available',
      header: 'Available',
      sortable: true,
      render: (value: number, row: any) => (
        <span className={`font-semibold ${
          value === 0 ? 'text-red-400' : 
          value < row.reorderPoint ? 'text-yellow-600' : 
          'text-green-400'
        }`}>
          {value}
        </span>
      )
    },
    {
      key: 'totalValue',
      header: 'Value',
      sortable: true,
      render: (value: number) => (
        <span className="font-semibold text-white">₹{value.toLocaleString()}</span>
      )
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (value: string, row: any) => getStatusBadge(value, row.onHand, row.available)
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
                <Package className="w-8 h-8 mr-3 text-blue-400" />
                Inventory & Stock
              </h1>
              <p className="text-gray-200 mt-2 text-lg">
                Real-time inventory tracking across all warehouses
              </p>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}