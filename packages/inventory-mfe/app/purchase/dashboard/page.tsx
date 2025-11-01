'use client'

import { useState, useEffect } from 'react'
import Layout from '../../../components/layout/Layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ShoppingBag, TrendingUp, Package, DollarSign, Truck, Calendar, Search, Filter, Plus, Eye, Edit, Trash2, Download, RefreshCw, Key, Eye as EyeIcon, Edit as EditIcon, Trash2 as TrashIcon, Plus as PlusIcon, Search as SearchIcon, Filter as FilterIcon, Download as DownloadIcon, Package as PackageIcon, DollarSign as DollarIcon, Calendar as CalendarIcon, Key as KeyIcon, RefreshCw as RefreshIcon } from 'lucide-react'

interface PurchaseData {
  totalSpent: number
  totalOrders: number
  averageOrderValue: number
  pendingOrders: number
  topSuppliers: Array<{
    id: string
    name: string
    orders: number
    amount: number
  }>
  recentOrders: Array<{
    id: string
    supplier: string
    amount: number
    status: 'pending' | 'received' | 'cancelled'
    date: string
  }>
}

export default function PurchaseDashboard() {
  const [purchaseData, setPurchaseData] = useState<PurchaseData | null>(null)
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')

  useEffect(() => {
    // Simulate API call
    const fetchPurchaseData = async () => {
      setLoading(true)
      try {
        // Mock data - replace with actual API call
        const mockData: PurchaseData = {
          totalSpent: 85000,
          totalOrders: 120,
          averageOrderValue: 708.33,
          pendingOrders: 8,
          topSuppliers: [
            { id: '1', name: 'Optical Supplies Co.', orders: 25, amount: 15000 },
            { id: '2', name: 'Lens Manufacturing Ltd.', orders: 18, amount: 12000 },
            { id: '3', name: 'Frame Distributors Inc.', orders: 15, amount: 8000 }
          ],
          recentOrders: [
            { id: 'PO-001', supplier: 'Optical Supplies Co.', amount: 2500.00, status: 'received', date: '2024-01-15' },
            { id: 'PO-002', supplier: 'Lens Manufacturing Ltd.', amount: 1800.50, status: 'pending', date: '2024-01-15' },
            { id: 'PO-003', supplier: 'Frame Distributors Inc.', amount: 3200.00, status: 'received', date: '2024-01-14' }
          ]
        }
        setPurchaseData(mockData)
      } catch (error) {
        console.error('Error fetching purchase data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchPurchaseData()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!purchaseData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-300">Failed to load purchase data</p>
          <Button onClick={() => window.location.reload()} className="mt-4">
            <RefreshCw className="w-4 h-4 mr-2" />
            Retry
          </Button>
        </div>
      </div>
    )
  }

  return (
    <Layout>
      <div className="p-6">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-white">
                Purchase Dashboard
              </h1>
              <p className="text-gray-200 mt-1">
                Manage procurement, suppliers, and purchase orders
              </p>
            </div>
            <div className="flex space-x-3">
              'use client'

import { useState, useEffect } from 'react'
import Layout from '../../../components/layout/Layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ShoppingBag, TrendingUp, Package, DollarSign, Truck, Calendar, Search, Filter, Plus, Eye, Edit, Trash2, Download, RefreshCw, Key, Eye as EyeIcon, Edit as EditIcon, Trash2 as TrashIcon, Plus as PlusIcon, Search as SearchIcon, Filter as FilterIcon, Download as DownloadIcon, Package as PackageIcon, DollarSign as DollarIcon, Calendar as CalendarIcon, Key as KeyIcon, RefreshCw as RefreshIcon } from 'lucide-react'

interface PurchaseData {
  totalSpent: number
  totalOrders: number
  averageOrderValue: number
  pendingOrders: number
  topSuppliers: Array<{
    id: string
    name: string
    orders: number
    amount: number
  }>
  recentOrders: Array<{
    id: string
    supplier: string
    amount: number
    status: 'pending' | 'received' | 'cancelled'
    date: string
  }>
}

export default function PurchaseDashboard() {
  const [purchaseData, setPurchaseData] = useState<PurchaseData | null>(null)
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')

  useEffect(() => {
    // Simulate API call
    const fetchPurchaseData = async () => {
      setLoading(true)
      try {
        // Mock data - replace with actual API call
        const mockData: PurchaseData = {
          totalSpent: 85000,
          totalOrders: 120,
          averageOrderValue: 708.33,
          pendingOrders: 8,
          topSuppliers: [
            { id: '1', name: 'Optical Supplies Co.', orders: 25, amount: 15000 },
            { id: '2', name: 'Lens Manufacturing Ltd.', orders: 18, amount: 12000 },
            { id: '3', name: 'Frame Distributors Inc.', orders: 15, amount: 8000 }
          ],
          recentOrders: [
            { id: 'PO-001', supplier: 'Optical Supplies Co.', amount: 2500.00, status: 'received', date: '2024-01-15' },
            { id: 'PO-002', supplier: 'Lens Manufacturing Ltd.', amount: 1800.50, status: 'pending', date: '2024-01-15' },
            { id: 'PO-003', supplier: 'Frame Distributors Inc.', amount: 3200.00, status: 'received', date: '2024-01-14' }
          ]
        }
        setPurchaseData(mockData)
      } catch (error) {
        console.error('Error fetching purchase data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchPurchaseData()
  }, [])

  if (loading) {
    
  const handleDownloadclassNamew4h4mr2Export = () => {
    console.log('<Download className="w-4 h-4 mr-2" />
                Export clicked');
    // TODO: Implement <Download className="w-4 h-4 mr-2" />
                Export functionality
  };
return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!purchaseData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-300">Failed to load purchase data</p>
          <Button onClick={() => window.location.reload()} className="mt-4">
            <RefreshCw className="w-4 h-4 mr-2" />
            Retry
          </Button>
        </div>
      </div>
    )
  }

  return (
    <Layout>
      <div className="p-6">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-white">
                Purchase Dashboard
              </h1>
              <p className="text-gray-200 mt-1">
                Manage procurement, suppliers, and purchase orders
              </p>
            </div>
            <div className="flex space-x-3">
              <Buttonvariant="outline" className="hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-colors" onClick={handleDownloadclassNamew4h4mr2Export}>
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
              <Button className="hover:bg-blue-700 transition-colors">
                <Plus className="w-4 h-4 mr-2" />
                Quick Action
              </Button>
            </div>
          </div>
        </div>
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${purchaseData.totalSpent.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                +8.5% from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
              <ShoppingBag className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{purchaseData.totalOrders}</div>
              <p className="text-xs text-muted-foreground">
                +5.2% from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg Order Value</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${purchaseData.averageOrderValue.toFixed(2)}</div>
              <p className="text-xs text-muted-foreground">
                +3.1% from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Orders</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{purchaseData.pendingOrders}</div>
              <p className="text-xs text-muted-foreground">
                Awaiting delivery
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Top Suppliers */}
          <Card>
            <CardHeader>
              <CardTitle>Top Suppliers</CardTitle>
              <CardDescription>Most active suppliers by order volume</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {purchaseData.topSuppliers.map((supplier) => (
                  <div key={supplier.id} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                        <Truck className="w-5 h-5 text-green-400" />
                      </div>
                      <div>
                        <p className="font-medium">{supplier.name}</p>
                        <p className="text-sm text-gray-300">{supplier.orders} orders</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">${supplier.amount.toLocaleString()}</p>
                      <p className="text-sm text-gray-300">Total Spent</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Orders */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Purchase Orders</CardTitle>
              <CardDescription>Latest procurement transactions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {purchaseData.recentOrders.map((order) => (
                  <div key={order.id} className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{order.supplier}</p>
                      <p className="text-sm text-gray-300">{order.id} • {order.date}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge 
                        variant={
                          order.status === 'received' ? 'default' : 
                          order.status === 'pending' ? 'secondary' : 'destructive'
                        }
                      >
                        {order.status}
                      </Badge>
                      <p className="font-medium">${order.amount}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common procurement management tasks</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button variant="outline" className="hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-colors" className="h-20 flex flex-col">
                <Plus className="w-6 h-6 mb-2" />
                New Purchase Order
              </Button>
              <Button variant="outline" className="hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-colors" className="h-20 flex flex-col">
                <ShoppingBag className="w-6 h-6 mb-2" />
                View Orders
              </Button>
              <Button variant="outline" className="hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-colors" className="h-20 flex flex-col">
                <Truck className="w-6 h-6 mb-2" />
                Suppliers
              </Button>
              <Button variant="outline" className="hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-colors" className="h-20 flex flex-col">
                <TrendingUp className="w-6 h-6 mb-2" />
                Analytics
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}
              'use client'

import { useState, useEffect } from 'react'
import Layout from '../../../components/layout/Layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ShoppingBag, TrendingUp, Package, DollarSign, Truck, Calendar, Search, Filter, Plus, Eye, Edit, Trash2, Download, RefreshCw, Key, Eye as EyeIcon, Edit as EditIcon, Trash2 as TrashIcon, Plus as PlusIcon, Search as SearchIcon, Filter as FilterIcon, Download as DownloadIcon, Package as PackageIcon, DollarSign as DollarIcon, Calendar as CalendarIcon, Key as KeyIcon, RefreshCw as RefreshIcon } from 'lucide-react'

interface PurchaseData {
  totalSpent: number
  totalOrders: number
  averageOrderValue: number
  pendingOrders: number
  topSuppliers: Array<{
    id: string
    name: string
    orders: number
    amount: number
  }>
  recentOrders: Array<{
    id: string
    supplier: string
    amount: number
    status: 'pending' | 'received' | 'cancelled'
    date: string
  }>
}

export default function PurchaseDashboard() {
  const [purchaseData, setPurchaseData] = useState<PurchaseData | null>(null)
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')

  useEffect(() => {
    // Simulate API call
    const fetchPurchaseData = async () => {
      setLoading(true)
      try {
        // Mock data - replace with actual API call
        const mockData: PurchaseData = {
          totalSpent: 85000,
          totalOrders: 120,
          averageOrderValue: 708.33,
          pendingOrders: 8,
          topSuppliers: [
            { id: '1', name: 'Optical Supplies Co.', orders: 25, amount: 15000 },
            { id: '2', name: 'Lens Manufacturing Ltd.', orders: 18, amount: 12000 },
            { id: '3', name: 'Frame Distributors Inc.', orders: 15, amount: 8000 }
          ],
          recentOrders: [
            { id: 'PO-001', supplier: 'Optical Supplies Co.', amount: 2500.00, status: 'received', date: '2024-01-15' },
            { id: 'PO-002', supplier: 'Lens Manufacturing Ltd.', amount: 1800.50, status: 'pending', date: '2024-01-15' },
            { id: 'PO-003', supplier: 'Frame Distributors Inc.', amount: 3200.00, status: 'received', date: '2024-01-14' }
          ]
        }
        setPurchaseData(mockData)
      } catch (error) {
        console.error('Error fetching purchase data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchPurchaseData()
  }, [])

  if (loading) {
    
  const handlePlusclassNamew4h4mr2QuickAction = () => {
    console.log('<Plus className="w-4 h-4 mr-2" />
                Quick Action clicked');
    // TODO: Implement <Plus className="w-4 h-4 mr-2" />
                Quick Action functionality
  };
return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!purchaseData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-300">Failed to load purchase data</p>
          <Button onClick={() => window.location.reload()} className="mt-4">
            <RefreshCw className="w-4 h-4 mr-2" />
            Retry
          </Button>
        </div>
      </div>
    )
  }

  return (
    <Layout>
      <div className="p-6">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-white">
                Purchase Dashboard
              </h1>
              <p className="text-gray-200 mt-1">
                Manage procurement, suppliers, and purchase orders
              </p>
            </div>
            <div className="flex space-x-3">
              <Button variant="outline" className="hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-colors">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
              <ButtonclassName="hover:bg-blue-700 transition-colors" onClick={handlePlusclassNamew4h4mr2QuickAction}>
                <Plus className="w-4 h-4 mr-2" />
                Quick Action
              </Button>
            </div>
          </div>
        </div>
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${purchaseData.totalSpent.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                +8.5% from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
              <ShoppingBag className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{purchaseData.totalOrders}</div>
              <p className="text-xs text-muted-foreground">
                +5.2% from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg Order Value</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${purchaseData.averageOrderValue.toFixed(2)}</div>
              <p className="text-xs text-muted-foreground">
                +3.1% from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Orders</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{purchaseData.pendingOrders}</div>
              <p className="text-xs text-muted-foreground">
                Awaiting delivery
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Top Suppliers */}
          <Card>
            <CardHeader>
              <CardTitle>Top Suppliers</CardTitle>
              <CardDescription>Most active suppliers by order volume</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {purchaseData.topSuppliers.map((supplier) => (
                  <div key={supplier.id} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                        <Truck className="w-5 h-5 text-green-400" />
                      </div>
                      <div>
                        <p className="font-medium">{supplier.name}</p>
                        <p className="text-sm text-gray-300">{supplier.orders} orders</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">${supplier.amount.toLocaleString()}</p>
                      <p className="text-sm text-gray-300">Total Spent</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Orders */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Purchase Orders</CardTitle>
              <CardDescription>Latest procurement transactions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {purchaseData.recentOrders.map((order) => (
                  <div key={order.id} className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{order.supplier}</p>
                      <p className="text-sm text-gray-300">{order.id} • {order.date}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge 
                        variant={
                          order.status === 'received' ? 'default' : 
                          order.status === 'pending' ? 'secondary' : 'destructive'
                        }
                      >
                        {order.status}
                      </Badge>
                      <p className="font-medium">${order.amount}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common procurement management tasks</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button variant="outline" className="hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-colors" className="h-20 flex flex-col">
                <Plus className="w-6 h-6 mb-2" />
                New Purchase Order
              </Button>
              <Button variant="outline" className="hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-colors" className="h-20 flex flex-col">
                <ShoppingBag className="w-6 h-6 mb-2" />
                View Orders
              </Button>
              <Button variant="outline" className="hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-colors" className="h-20 flex flex-col">
                <Truck className="w-6 h-6 mb-2" />
                Suppliers
              </Button>
              <Button variant="outline" className="hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-colors" className="h-20 flex flex-col">
                <TrendingUp className="w-6 h-6 mb-2" />
                Analytics
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}
            </div>
          </div>
        </div>
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${purchaseData.totalSpent.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                +8.5% from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
              <ShoppingBag className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{purchaseData.totalOrders}</div>
              <p className="text-xs text-muted-foreground">
                +5.2% from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg Order Value</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${purchaseData.averageOrderValue.toFixed(2)}</div>
              <p className="text-xs text-muted-foreground">
                +3.1% from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Orders</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{purchaseData.pendingOrders}</div>
              <p className="text-xs text-muted-foreground">
                Awaiting delivery
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Top Suppliers */}
          <Card>
            <CardHeader>
              <CardTitle>Top Suppliers</CardTitle>
              <CardDescription>Most active suppliers by order volume</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {purchaseData.topSuppliers.map((supplier) => (
                  <div key={supplier.id} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                        <Truck className="w-5 h-5 text-green-400" />
                      </div>
                      <div>
                        <p className="font-medium">{supplier.name}</p>
                        <p className="text-sm text-gray-300">{supplier.orders} orders</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">${supplier.amount.toLocaleString()}</p>
                      <p className="text-sm text-gray-300">Total Spent</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Orders */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Purchase Orders</CardTitle>
              <CardDescription>Latest procurement transactions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {purchaseData.recentOrders.map((order) => (
                  <div key={order.id} className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{order.supplier}</p>
                      <p className="text-sm text-gray-300">{order.id} • {order.date}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge 
                        variant={
                          order.status === 'received' ? 'default' : 
                          order.status === 'pending' ? 'secondary' : 'destructive'
                        }
                      >
                        {order.status}
                      </Badge>
                      <p className="font-medium">${order.amount}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common procurement management tasks</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              'use client'

import { useState, useEffect } from 'react'
import Layout from '../../../components/layout/Layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ShoppingBag, TrendingUp, Package, DollarSign, Truck, Calendar, Search, Filter, Plus, Eye, Edit, Trash2, Download, RefreshCw, Key, Eye as EyeIcon, Edit as EditIcon, Trash2 as TrashIcon, Plus as PlusIcon, Search as SearchIcon, Filter as FilterIcon, Download as DownloadIcon, Package as PackageIcon, DollarSign as DollarIcon, Calendar as CalendarIcon, Key as KeyIcon, RefreshCw as RefreshIcon } from 'lucide-react'

interface PurchaseData {
  totalSpent: number
  totalOrders: number
  averageOrderValue: number
  pendingOrders: number
  topSuppliers: Array<{
    id: string
    name: string
    orders: number
    amount: number
  }>
  recentOrders: Array<{
    id: string
    supplier: string
    amount: number
    status: 'pending' | 'received' | 'cancelled'
    date: string
  }>
}

export default function PurchaseDashboard() {
  const [purchaseData, setPurchaseData] = useState<PurchaseData | null>(null)
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')

  useEffect(() => {
    // Simulate API call
    const fetchPurchaseData = async () => {
      setLoading(true)
      try {
        // Mock data - replace with actual API call
        const mockData: PurchaseData = {
          totalSpent: 85000,
          totalOrders: 120,
          averageOrderValue: 708.33,
          pendingOrders: 8,
          topSuppliers: [
            { id: '1', name: 'Optical Supplies Co.', orders: 25, amount: 15000 },
            { id: '2', name: 'Lens Manufacturing Ltd.', orders: 18, amount: 12000 },
            { id: '3', name: 'Frame Distributors Inc.', orders: 15, amount: 8000 }
          ],
          recentOrders: [
            { id: 'PO-001', supplier: 'Optical Supplies Co.', amount: 2500.00, status: 'received', date: '2024-01-15' },
            { id: 'PO-002', supplier: 'Lens Manufacturing Ltd.', amount: 1800.50, status: 'pending', date: '2024-01-15' },
            { id: 'PO-003', supplier: 'Frame Distributors Inc.', amount: 3200.00, status: 'received', date: '2024-01-14' }
          ]
        }
        setPurchaseData(mockData)
      } catch (error) {
        console.error('Error fetching purchase data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchPurchaseData()
  }, [])

  if (loading) {
    
  const handlePlusclassNamew6h6mb2NewPurchaseOrder = () => {
    console.log('<Plus className="w-6 h-6 mb-2" />
                New Purchase Order clicked');
    // TODO: Implement <Plus className="w-6 h-6 mb-2" />
                New Purchase Order functionality
  };
return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!purchaseData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-300">Failed to load purchase data</p>
          <Button onClick={() => window.location.reload()} className="mt-4">
            <RefreshCw className="w-4 h-4 mr-2" />
            Retry
          </Button>
        </div>
      </div>
    )
  }

  return (
    <Layout>
      <div className="p-6">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-white">
                Purchase Dashboard
              </h1>
              <p className="text-gray-200 mt-1">
                Manage procurement, suppliers, and purchase orders
              </p>
            </div>
            <div className="flex space-x-3">
              <Button variant="outline" className="hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-colors">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
              <Button className="hover:bg-blue-700 transition-colors">
                <Plus className="w-4 h-4 mr-2" />
                Quick Action
              </Button>
            </div>
          </div>
        </div>
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${purchaseData.totalSpent.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                +8.5% from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
              <ShoppingBag className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{purchaseData.totalOrders}</div>
              <p className="text-xs text-muted-foreground">
                +5.2% from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg Order Value</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${purchaseData.averageOrderValue.toFixed(2)}</div>
              <p className="text-xs text-muted-foreground">
                +3.1% from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Orders</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{purchaseData.pendingOrders}</div>
              <p className="text-xs text-muted-foreground">
                Awaiting delivery
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Top Suppliers */}
          <Card>
            <CardHeader>
              <CardTitle>Top Suppliers</CardTitle>
              <CardDescription>Most active suppliers by order volume</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {purchaseData.topSuppliers.map((supplier) => (
                  <div key={supplier.id} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                        <Truck className="w-5 h-5 text-green-400" />
                      </div>
                      <div>
                        <p className="font-medium">{supplier.name}</p>
                        <p className="text-sm text-gray-300">{supplier.orders} orders</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">${supplier.amount.toLocaleString()}</p>
                      <p className="text-sm text-gray-300">Total Spent</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Orders */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Purchase Orders</CardTitle>
              <CardDescription>Latest procurement transactions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {purchaseData.recentOrders.map((order) => (
                  <div key={order.id} className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{order.supplier}</p>
                      <p className="text-sm text-gray-300">{order.id} • {order.date}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge 
                        variant={
                          order.status === 'received' ? 'default' : 
                          order.status === 'pending' ? 'secondary' : 'destructive'
                        }
                      >
                        {order.status}
                      </Badge>
                      <p className="font-medium">${order.amount}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common procurement management tasks</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Buttonvariant="outline" className="hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-colors" className="h-20 flex flex-col" onClick={handlePlusclassNamew6h6mb2NewPurchaseOrder}>
                <Plus className="w-6 h-6 mb-2" />
                New Purchase Order
              </Button>
              <Button variant="outline" className="hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-colors" className="h-20 flex flex-col">
                <ShoppingBag className="w-6 h-6 mb-2" />
                View Orders
              </Button>
              <Button variant="outline" className="hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-colors" className="h-20 flex flex-col">
                <Truck className="w-6 h-6 mb-2" />
                Suppliers
              </Button>
              <Button variant="outline" className="hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-colors" className="h-20 flex flex-col">
                <TrendingUp className="w-6 h-6 mb-2" />
                Analytics
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}
              'use client'

import { useState, useEffect } from 'react'
import Layout from '../../../components/layout/Layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ShoppingBag, TrendingUp, Package, DollarSign, Truck, Calendar, Search, Filter, Plus, Eye, Edit, Trash2, Download, RefreshCw, Key, Eye as EyeIcon, Edit as EditIcon, Trash2 as TrashIcon, Plus as PlusIcon, Search as SearchIcon, Filter as FilterIcon, Download as DownloadIcon, Package as PackageIcon, DollarSign as DollarIcon, Calendar as CalendarIcon, Key as KeyIcon, RefreshCw as RefreshIcon } from 'lucide-react'

interface PurchaseData {
  totalSpent: number
  totalOrders: number
  averageOrderValue: number
  pendingOrders: number
  topSuppliers: Array<{
    id: string
    name: string
    orders: number
    amount: number
  }>
  recentOrders: Array<{
    id: string
    supplier: string
    amount: number
    status: 'pending' | 'received' | 'cancelled'
    date: string
  }>
}

export default function PurchaseDashboard() {
  const [purchaseData, setPurchaseData] = useState<PurchaseData | null>(null)
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')

  useEffect(() => {
    // Simulate API call
    const fetchPurchaseData = async () => {
      setLoading(true)
      try {
        // Mock data - replace with actual API call
        const mockData: PurchaseData = {
          totalSpent: 85000,
          totalOrders: 120,
          averageOrderValue: 708.33,
          pendingOrders: 8,
          topSuppliers: [
            { id: '1', name: 'Optical Supplies Co.', orders: 25, amount: 15000 },
            { id: '2', name: 'Lens Manufacturing Ltd.', orders: 18, amount: 12000 },
            { id: '3', name: 'Frame Distributors Inc.', orders: 15, amount: 8000 }
          ],
          recentOrders: [
            { id: 'PO-001', supplier: 'Optical Supplies Co.', amount: 2500.00, status: 'received', date: '2024-01-15' },
            { id: 'PO-002', supplier: 'Lens Manufacturing Ltd.', amount: 1800.50, status: 'pending', date: '2024-01-15' },
            { id: 'PO-003', supplier: 'Frame Distributors Inc.', amount: 3200.00, status: 'received', date: '2024-01-14' }
          ]
        }
        setPurchaseData(mockData)
      } catch (error) {
        console.error('Error fetching purchase data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchPurchaseData()
  }, [])

  if (loading) {
    
  const handleShoppingBagclassNamew6h6mb2ViewOrders = () => {
    console.log('<ShoppingBag className="w-6 h-6 mb-2" />
                View Orders clicked');
    // TODO: Implement <ShoppingBag className="w-6 h-6 mb-2" />
                View Orders functionality
  };
return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!purchaseData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-300">Failed to load purchase data</p>
          <Button onClick={() => window.location.reload()} className="mt-4">
            <RefreshCw className="w-4 h-4 mr-2" />
            Retry
          </Button>
        </div>
      </div>
    )
  }

  return (
    <Layout>
      <div className="p-6">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-white">
                Purchase Dashboard
              </h1>
              <p className="text-gray-200 mt-1">
                Manage procurement, suppliers, and purchase orders
              </p>
            </div>
            <div className="flex space-x-3">
              <Button variant="outline" className="hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-colors">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
              <Button className="hover:bg-blue-700 transition-colors">
                <Plus className="w-4 h-4 mr-2" />
                Quick Action
              </Button>
            </div>
          </div>
        </div>
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${purchaseData.totalSpent.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                +8.5% from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
              <ShoppingBag className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{purchaseData.totalOrders}</div>
              <p className="text-xs text-muted-foreground">
                +5.2% from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg Order Value</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${purchaseData.averageOrderValue.toFixed(2)}</div>
              <p className="text-xs text-muted-foreground">
                +3.1% from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Orders</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{purchaseData.pendingOrders}</div>
              <p className="text-xs text-muted-foreground">
                Awaiting delivery
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Top Suppliers */}
          <Card>
            <CardHeader>
              <CardTitle>Top Suppliers</CardTitle>
              <CardDescription>Most active suppliers by order volume</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {purchaseData.topSuppliers.map((supplier) => (
                  <div key={supplier.id} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                        <Truck className="w-5 h-5 text-green-400" />
                      </div>
                      <div>
                        <p className="font-medium">{supplier.name}</p>
                        <p className="text-sm text-gray-300">{supplier.orders} orders</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">${supplier.amount.toLocaleString()}</p>
                      <p className="text-sm text-gray-300">Total Spent</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Orders */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Purchase Orders</CardTitle>
              <CardDescription>Latest procurement transactions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {purchaseData.recentOrders.map((order) => (
                  <div key={order.id} className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{order.supplier}</p>
                      <p className="text-sm text-gray-300">{order.id} • {order.date}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge 
                        variant={
                          order.status === 'received' ? 'default' : 
                          order.status === 'pending' ? 'secondary' : 'destructive'
                        }
                      >
                        {order.status}
                      </Badge>
                      <p className="font-medium">${order.amount}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common procurement management tasks</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button variant="outline" className="hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-colors" className="h-20 flex flex-col">
                <Plus className="w-6 h-6 mb-2" />
                New Purchase Order
              </Button>
              <Buttonvariant="outline" className="hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-colors" className="h-20 flex flex-col" onClick={handleShoppingBagclassNamew6h6mb2ViewOrders}>
                <ShoppingBag className="w-6 h-6 mb-2" />
                View Orders
              </Button>
              <Button variant="outline" className="hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-colors" className="h-20 flex flex-col">
                <Truck className="w-6 h-6 mb-2" />
                Suppliers
              </Button>
              <Button variant="outline" className="hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-colors" className="h-20 flex flex-col">
                <TrendingUp className="w-6 h-6 mb-2" />
                Analytics
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}
              'use client'

import { useState, useEffect } from 'react'
import Layout from '../../../components/layout/Layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ShoppingBag, TrendingUp, Package, DollarSign, Truck, Calendar, Search, Filter, Plus, Eye, Edit, Trash2, Download, RefreshCw, Key, Eye as EyeIcon, Edit as EditIcon, Trash2 as TrashIcon, Plus as PlusIcon, Search as SearchIcon, Filter as FilterIcon, Download as DownloadIcon, Package as PackageIcon, DollarSign as DollarIcon, Calendar as CalendarIcon, Key as KeyIcon, RefreshCw as RefreshIcon } from 'lucide-react'

interface PurchaseData {
  totalSpent: number
  totalOrders: number
  averageOrderValue: number
  pendingOrders: number
  topSuppliers: Array<{
    id: string
    name: string
    orders: number
    amount: number
  }>
  recentOrders: Array<{
    id: string
    supplier: string
    amount: number
    status: 'pending' | 'received' | 'cancelled'
    date: string
  }>
}

export default function PurchaseDashboard() {
  const [purchaseData, setPurchaseData] = useState<PurchaseData | null>(null)
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')

  useEffect(() => {
    // Simulate API call
    const fetchPurchaseData = async () => {
      setLoading(true)
      try {
        // Mock data - replace with actual API call
        const mockData: PurchaseData = {
          totalSpent: 85000,
          totalOrders: 120,
          averageOrderValue: 708.33,
          pendingOrders: 8,
          topSuppliers: [
            { id: '1', name: 'Optical Supplies Co.', orders: 25, amount: 15000 },
            { id: '2', name: 'Lens Manufacturing Ltd.', orders: 18, amount: 12000 },
            { id: '3', name: 'Frame Distributors Inc.', orders: 15, amount: 8000 }
          ],
          recentOrders: [
            { id: 'PO-001', supplier: 'Optical Supplies Co.', amount: 2500.00, status: 'received', date: '2024-01-15' },
            { id: 'PO-002', supplier: 'Lens Manufacturing Ltd.', amount: 1800.50, status: 'pending', date: '2024-01-15' },
            { id: 'PO-003', supplier: 'Frame Distributors Inc.', amount: 3200.00, status: 'received', date: '2024-01-14' }
          ]
        }
        setPurchaseData(mockData)
      } catch (error) {
        console.error('Error fetching purchase data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchPurchaseData()
  }, [])

  if (loading) {
    
  const handleTruckclassNamew6h6mb2Suppliers = () => {
    console.log('<Truck className="w-6 h-6 mb-2" />
                Suppliers clicked');
    // TODO: Implement <Truck className="w-6 h-6 mb-2" />
                Suppliers functionality
  };
return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!purchaseData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-300">Failed to load purchase data</p>
          <Button onClick={() => window.location.reload()} className="mt-4">
            <RefreshCw className="w-4 h-4 mr-2" />
            Retry
          </Button>
        </div>
      </div>
    )
  }

  return (
    <Layout>
      <div className="p-6">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-white">
                Purchase Dashboard
              </h1>
              <p className="text-gray-200 mt-1">
                Manage procurement, suppliers, and purchase orders
              </p>
            </div>
            <div className="flex space-x-3">
              <Button variant="outline" className="hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-colors">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
              <Button className="hover:bg-blue-700 transition-colors">
                <Plus className="w-4 h-4 mr-2" />
                Quick Action
              </Button>
            </div>
          </div>
        </div>
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${purchaseData.totalSpent.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                +8.5% from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
              <ShoppingBag className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{purchaseData.totalOrders}</div>
              <p className="text-xs text-muted-foreground">
                +5.2% from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg Order Value</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${purchaseData.averageOrderValue.toFixed(2)}</div>
              <p className="text-xs text-muted-foreground">
                +3.1% from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Orders</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{purchaseData.pendingOrders}</div>
              <p className="text-xs text-muted-foreground">
                Awaiting delivery
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Top Suppliers */}
          <Card>
            <CardHeader>
              <CardTitle>Top Suppliers</CardTitle>
              <CardDescription>Most active suppliers by order volume</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {purchaseData.topSuppliers.map((supplier) => (
                  <div key={supplier.id} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                        <Truck className="w-5 h-5 text-green-400" />
                      </div>
                      <div>
                        <p className="font-medium">{supplier.name}</p>
                        <p className="text-sm text-gray-300">{supplier.orders} orders</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">${supplier.amount.toLocaleString()}</p>
                      <p className="text-sm text-gray-300">Total Spent</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Orders */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Purchase Orders</CardTitle>
              <CardDescription>Latest procurement transactions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {purchaseData.recentOrders.map((order) => (
                  <div key={order.id} className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{order.supplier}</p>
                      <p className="text-sm text-gray-300">{order.id} • {order.date}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge 
                        variant={
                          order.status === 'received' ? 'default' : 
                          order.status === 'pending' ? 'secondary' : 'destructive'
                        }
                      >
                        {order.status}
                      </Badge>
                      <p className="font-medium">${order.amount}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common procurement management tasks</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button variant="outline" className="hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-colors" className="h-20 flex flex-col">
                <Plus className="w-6 h-6 mb-2" />
                New Purchase Order
              </Button>
              <Button variant="outline" className="hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-colors" className="h-20 flex flex-col">
                <ShoppingBag className="w-6 h-6 mb-2" />
                View Orders
              </Button>
              <Buttonvariant="outline" className="hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-colors" className="h-20 flex flex-col" onClick={handleTruckclassNamew6h6mb2Suppliers}>
                <Truck className="w-6 h-6 mb-2" />
                Suppliers
              </Button>
              <Button variant="outline" className="hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-colors" className="h-20 flex flex-col">
                <TrendingUp className="w-6 h-6 mb-2" />
                Analytics
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}
              'use client'

import { useState, useEffect } from 'react'
import Layout from '../../../components/layout/Layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ShoppingBag, TrendingUp, Package, DollarSign, Truck, Calendar, Search, Filter, Plus, Eye, Edit, Trash2, Download, RefreshCw, Key, Eye as EyeIcon, Edit as EditIcon, Trash2 as TrashIcon, Plus as PlusIcon, Search as SearchIcon, Filter as FilterIcon, Download as DownloadIcon, Package as PackageIcon, DollarSign as DollarIcon, Calendar as CalendarIcon, Key as KeyIcon, RefreshCw as RefreshIcon } from 'lucide-react'

interface PurchaseData {
  totalSpent: number
  totalOrders: number
  averageOrderValue: number
  pendingOrders: number
  topSuppliers: Array<{
    id: string
    name: string
    orders: number
    amount: number
  }>
  recentOrders: Array<{
    id: string
    supplier: string
    amount: number
    status: 'pending' | 'received' | 'cancelled'
    date: string
  }>
}

export default function PurchaseDashboard() {
  const [purchaseData, setPurchaseData] = useState<PurchaseData | null>(null)
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')

  useEffect(() => {
    // Simulate API call
    const fetchPurchaseData = async () => {
      setLoading(true)
      try {
        // Mock data - replace with actual API call
        const mockData: PurchaseData = {
          totalSpent: 85000,
          totalOrders: 120,
          averageOrderValue: 708.33,
          pendingOrders: 8,
          topSuppliers: [
            { id: '1', name: 'Optical Supplies Co.', orders: 25, amount: 15000 },
            { id: '2', name: 'Lens Manufacturing Ltd.', orders: 18, amount: 12000 },
            { id: '3', name: 'Frame Distributors Inc.', orders: 15, amount: 8000 }
          ],
          recentOrders: [
            { id: 'PO-001', supplier: 'Optical Supplies Co.', amount: 2500.00, status: 'received', date: '2024-01-15' },
            { id: 'PO-002', supplier: 'Lens Manufacturing Ltd.', amount: 1800.50, status: 'pending', date: '2024-01-15' },
            { id: 'PO-003', supplier: 'Frame Distributors Inc.', amount: 3200.00, status: 'received', date: '2024-01-14' }
          ]
        }
        setPurchaseData(mockData)
      } catch (error) {
        console.error('Error fetching purchase data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchPurchaseData()
  }, [])

  if (loading) {
    
  const handleTrendingUpclassNamew6h6mb2Analytics = () => {
    console.log('<TrendingUp className="w-6 h-6 mb-2" />
                Analytics clicked');
    // TODO: Implement <TrendingUp className="w-6 h-6 mb-2" />
                Analytics functionality
  };
return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!purchaseData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-300">Failed to load purchase data</p>
          <Button onClick={() => window.location.reload()} className="mt-4">
            <RefreshCw className="w-4 h-4 mr-2" />
            Retry
          </Button>
        </div>
      </div>
    )
  }

  return (
    <Layout>
      <div className="p-6">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-white">
                Purchase Dashboard
              </h1>
              <p className="text-gray-200 mt-1">
                Manage procurement, suppliers, and purchase orders
              </p>
            </div>
            <div className="flex space-x-3">
              <Button variant="outline" className="hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-colors">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
              <Button className="hover:bg-blue-700 transition-colors">
                <Plus className="w-4 h-4 mr-2" />
                Quick Action
              </Button>
            </div>
          </div>
        </div>
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${purchaseData.totalSpent.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                +8.5% from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
              <ShoppingBag className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{purchaseData.totalOrders}</div>
              <p className="text-xs text-muted-foreground">
                +5.2% from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg Order Value</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${purchaseData.averageOrderValue.toFixed(2)}</div>
              <p className="text-xs text-muted-foreground">
                +3.1% from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Orders</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{purchaseData.pendingOrders}</div>
              <p className="text-xs text-muted-foreground">
                Awaiting delivery
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Top Suppliers */}
          <Card>
            <CardHeader>
              <CardTitle>Top Suppliers</CardTitle>
              <CardDescription>Most active suppliers by order volume</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {purchaseData.topSuppliers.map((supplier) => (
                  <div key={supplier.id} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                        <Truck className="w-5 h-5 text-green-400" />
                      </div>
                      <div>
                        <p className="font-medium">{supplier.name}</p>
                        <p className="text-sm text-gray-300">{supplier.orders} orders</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">${supplier.amount.toLocaleString()}</p>
                      <p className="text-sm text-gray-300">Total Spent</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Orders */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Purchase Orders</CardTitle>
              <CardDescription>Latest procurement transactions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {purchaseData.recentOrders.map((order) => (
                  <div key={order.id} className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{order.supplier}</p>
                      <p className="text-sm text-gray-300">{order.id} • {order.date}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge 
                        variant={
                          order.status === 'received' ? 'default' : 
                          order.status === 'pending' ? 'secondary' : 'destructive'
                        }
                      >
                        {order.status}
                      </Badge>
                      <p className="font-medium">${order.amount}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common procurement management tasks</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button variant="outline" className="hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-colors" className="h-20 flex flex-col">
                <Plus className="w-6 h-6 mb-2" />
                New Purchase Order
              </Button>
              <Button variant="outline" className="hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-colors" className="h-20 flex flex-col">
                <ShoppingBag className="w-6 h-6 mb-2" />
                View Orders
              </Button>
              <Button variant="outline" className="hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-colors" className="h-20 flex flex-col">
                <Truck className="w-6 h-6 mb-2" />
                Suppliers
              </Button>
              <Buttonvariant="outline" className="hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-colors" className="h-20 flex flex-col" onClick={handleTrendingUpclassNamew6h6mb2Analytics}>
                <TrendingUp className="w-6 h-6 mb-2" />
                Analytics
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}