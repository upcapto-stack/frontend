'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table'
import { 
  Package, 
  Plus, 
  Search, 
  Filter, 
  Download, 
  MoreHorizontal,
  Edit,
  Trash2,
  Eye,
  AlertTriangle,
  CheckCircle,
  Clock,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Hash,
  Tag,
  Warehouse
} from 'lucide-react'

interface Product {
  id: string
  name: string
  sku: string
  category: string
  brand: string
  price: number
  cost: number
  stock: number
  minStock: number
  maxStock: number
  status: 'in-stock' | 'low-stock' | 'out-of-stock' | 'discontinued'
  location: string
  supplier: string
  lastUpdated: string
  image?: string
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState<string>('all')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [isLoading, setIsLoading] = useState(true)

  // Mock data
  useEffect(() => {
    const mockProducts: Product[] = [
      {
        id: 'PROD001',
        name: 'iPhone 15 Pro',
        sku: 'IPH15P-256-BLK',
        category: 'Electronics',
        brand: 'Apple',
        price: 999,
        cost: 750,
        stock: 25,
        minStock: 10,
        maxStock: 100,
        status: 'in-stock',
        location: 'Warehouse A - Shelf 1',
        supplier: 'Apple Inc.',
        lastUpdated: '2024-01-15T10:30:00Z'
      },
      {
        id: 'PROD002',
        name: 'Samsung Galaxy S24',
        sku: 'SGS24-128-BLU',
        category: 'Electronics',
        brand: 'Samsung',
        price: 799,
        cost: 600,
        stock: 5,
        minStock: 10,
        maxStock: 50,
        status: 'low-stock',
        location: 'Warehouse A - Shelf 2',
        supplier: 'Samsung Electronics',
        lastUpdated: '2024-01-14T15:45:00Z'
      },
      {
        id: 'PROD003',
        name: 'MacBook Air M2',
        sku: 'MBA-M2-256-SLV',
        category: 'Computers',
        brand: 'Apple',
        price: 1199,
        cost: 900,
        stock: 0,
        minStock: 5,
        maxStock: 25,
        status: 'out-of-stock',
        location: 'Warehouse B - Shelf 3',
        supplier: 'Apple Inc.',
        lastUpdated: '2024-01-13T09:20:00Z'
      },
      {
        id: 'PROD004',
        name: 'Dell XPS 13',
        sku: 'DXP13-512-BLK',
        category: 'Computers',
        brand: 'Dell',
        price: 1299,
        cost: 1000,
        stock: 15,
        minStock: 8,
        maxStock: 30,
        status: 'in-stock',
        location: 'Warehouse B - Shelf 4',
        supplier: 'Dell Technologies',
        lastUpdated: '2024-01-12T14:10:00Z'
      },
      {
        id: 'PROD005',
        name: 'Sony WH-1000XM5',
        sku: 'SNY-WH5-BLK',
        category: 'Audio',
        brand: 'Sony',
        price: 399,
        cost: 250,
        stock: 8,
        minStock: 5,
        maxStock: 20,
        status: 'low-stock',
        location: 'Warehouse C - Shelf 1',
        supplier: 'Sony Corporation',
        lastUpdated: '2024-01-11T11:30:00Z'
      }
    ]
    
    setTimeout(() => {
      setProducts(mockProducts)
      setIsLoading(false)
    }, 1000)
  }, [])

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.brand.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesCategory = categoryFilter === 'all' || product.category === categoryFilter
    const matchesStatus = statusFilter === 'all' || product.status === statusFilter
    
    return matchesSearch && matchesCategory && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'in-stock':
        return 'success'
      case 'low-stock':
        return 'warning'
      case 'out-of-stock':
        return 'error'
      case 'discontinued':
        return 'default'
      default:
        return 'default'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'in-stock':
        return <CheckCircle className="h-4 w-4" />
      case 'low-stock':
        return <AlertTriangle className="h-4 w-4" />
      case 'out-of-stock':
        return <Clock className="h-4 w-4" />
      case 'discontinued':
        return <X className="h-4 w-4" />
      default:
        return null
    }
  }

  const getStockTrend = (stock: number, minStock: number) => {
    if (stock === 0) return 'out'
    if (stock <= minStock) return 'low'
    if (stock <= minStock * 1.5) return 'medium'
    return 'high'
  }

  const getStockTrendIcon = (trend: string) => {
    switch (trend) {
      case 'high':
        return <TrendingUp className="h-4 w-4 text-green-500" />
      case 'medium':
        return <TrendingUp className="h-4 w-4 text-yellow-500" />
      case 'low':
        return <TrendingDown className="h-4 w-4 text-orange-500" />
      case 'out':
        return <TrendingDown className="h-4 w-4 text-red-500" />
      default:
        return null
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount)
  }

  const stats = {
    total: products.length,
    inStock: products.filter(p => p.status === 'in-stock').length,
    lowStock: products.filter(p => p.status === 'low-stock').length,
    outOfStock: products.filter(p => p.status === 'out-of-stock').length,
    totalValue: products.reduce((sum, product) => sum + (product.stock * product.cost), 0)
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 mx-auto mb-4 border-blue-600"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading products...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Product Management</h1>
          <p className="text-gray-600 dark:text-gray-400">Manage your inventory and product catalog</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" className="flex items-center">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button variant="gradient" className="flex items-center">
            <Plus className="h-4 w-4 mr-2" />
            Add Product
          </Button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                <Package className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Products</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.total}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
                <CheckCircle className="h-6 w-6 text-green-600 dark:text-green-400" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">In Stock</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.inStock}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="p-2 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg">
                <AlertTriangle className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Low Stock</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.lowStock}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="p-2 bg-red-100 dark:bg-red-900/30 rounded-lg">
                <Clock className="h-6 w-6 text-red-600 dark:text-red-400" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Out of Stock</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.outOfStock}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                <DollarSign className="h-6 w-6 text-purple-600 dark:text-purple-400" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Value</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {formatCurrency(stats.totalValue)}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex space-x-2">
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              >
                <option value="all">All Categories</option>
                <option value="Electronics">Electronics</option>
                <option value="Computers">Computers</option>
                <option value="Audio">Audio</option>
                <option value="Accessories">Accessories</option>
              </select>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              >
                <option value="all">All Status</option>
                <option value="in-stock">In Stock</option>
                <option value="low-stock">Low Stock</option>
                <option value="out-of-stock">Out of Stock</option>
                <option value="discontinued">Discontinued</option>
              </select>
              <Button variant="outline" className="flex items-center">
                <Filter className="h-4 w-4 mr-2" />
                More Filters
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Products Table */}
      <Card>
        <CardHeader>
          <CardTitle>Product List</CardTitle>
          <CardDescription>
            {filteredProducts.length} of {products.length} products
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Product</TableHead>
                  <TableHead>SKU</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Stock</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Last Updated</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredProducts.map((product) => {
                  const stockTrend = getStockTrend(product.stock, product.minStock)
                  return (
                    <TableRow key={product.id}>
                      <TableCell>
                        <div className="flex items-center space-x-3">
                          <div className="h-10 w-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                            <Package className="h-5 w-5 text-white" />
                          </div>
                          <div>
                            <div className="font-medium text-gray-900 dark:text-white">
                              {product.name}
                            </div>
                            <div className="text-sm text-gray-500 dark:text-gray-400">
                              {product.brand}
                            </div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          <Hash className="h-4 w-4 mr-2 text-gray-400" />
                          <span className="font-mono text-sm">{product.sku}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="flex items-center w-fit">
                          <Tag className="h-3 w-3 mr-1" />
                          {product.category}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="font-bold text-green-600 dark:text-green-400">
                          {formatCurrency(product.price)}
                        </div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          Cost: {formatCurrency(product.cost)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <span className="font-medium">{product.stock}</span>
                          {getStockTrendIcon(stockTrend)}
                        </div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          Min: {product.minStock} | Max: {product.maxStock}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={getStatusColor(product.status)} className="flex items-center w-fit">
                          {getStatusIcon(product.status)}
                          <span className="ml-1 capitalize">{product.status.replace('-', ' ')}</span>
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                          <Warehouse className="h-4 w-4 mr-2" />
                          {product.location}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          {new Date(product.lastUpdated).toLocaleDateString()}
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end space-x-2">
                          <Button variant="ghost" size="icon-sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon-sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon-sm">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
