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
            <div className="flex flex-col sm:flex-row gap-3">
              <Button variant="outline" className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20 transition-all duration-200 shadow-md">
                <ArrowLeftRight className="w-4 h-4 mr-2" />
                Transfer Stock
              </Button>
              <Button variant="outline" className="hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 dark:hover:from-purple-900/20 dark:hover:to-pink-900/20 transition-all duration-200 shadow-md">
                <RefreshCw className="w-4 h-4 mr-2" />
                Stock Adjustment
              </Button>
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl">
                <Plus className="w-4 h-4 mr-2" />
                Add Stock
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total SKUs</CardTitle>
              <Package className="h-5 w-5 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-400">{stats.totalSKUs}</div>
              <p className="text-xs text-gray-200 mt-1">Active products</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total Value</CardTitle>
              <BarChart3 className="h-5 w-5 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-400">₹{(stats.totalValue / 100000).toFixed(1)}L</div>
              <p className="text-xs text-gray-200 mt-1">Inventory worth</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Quantity</CardTitle>
              <ShoppingBag className="h-5 w-5 text-purple-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-400">{stats.totalQuantity.toLocaleString()}</div>
              <p className="text-xs text-gray-200 mt-1">Total units</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Low Stock</CardTitle>
              <TrendingDown className="h-5 w-5 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-yellow-600">{stats.lowStock}</div>
              <p className="text-xs text-gray-200 mt-1">Needs reorder</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Out of Stock</CardTitle>
              <Archive className="h-5 w-5 text-red-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-red-400">{stats.outOfStock}</div>
              <p className="text-xs text-gray-200 mt-1">Urgent action</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-cyan-50 to-cyan-100 dark:from-cyan-900/20 dark:to-cyan-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">In Transit</CardTitle>
              <TrendingUp className="h-5 w-5 text-cyan-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-cyan-600">{stats.inTransit}</div>
              <p className="text-xs text-gray-200 mt-1">Incoming stock</p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:inline-flex">
            <TabsTrigger value="all">All Stock</TabsTrigger>
            <TabsTrigger value="low">Low Stock ({stats.lowStock})</TabsTrigger>
            <TabsTrigger value="out">Out of Stock ({stats.outOfStock})</TabsTrigger>
            <TabsTrigger value="transit">In Transit ({stats.inTransit})</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab}>
            <DataGrid
              columns={columns}
              data={stockData}
              pageSize={10}
              selectable={true}
              exportable={true}
              searchable={true}
              filterable={true}
              onView={(row) => console.log('View:', row)}
              onEdit={(row) => console.log('Edit:', row)}
              onDelete={(row) => console.log('Delete:', row)}
            />
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  )
}
