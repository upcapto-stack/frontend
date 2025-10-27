'use client'

import { useState } from 'react'
import AdminLayout from '../../../components/layout/AdminLayout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Input } from '../../../components/ui/input'
import { Badge } from '../../../components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../components/ui/tabs'
import { Plus, Search, Filter, Download, Upload, MoreVertical, Edit, Trash2, Copy, Eye, Package, ShoppingBag, TrendingUp, AlertCircle, Image as ImageIcon, Grid3x3, List, Tag, DollarSign, Archive, Eye as EyeIcon, Edit as EditIcon, Trash2 as TrashIcon, Plus as PlusIcon, Search as SearchIcon, Filter as FilterIcon, Download as DownloadIcon, Upload as UploadIcon, Package as PackageIcon, DollarSign as DollarIcon, AlertCircle as AlertCircleIcon } from 'lucide-react'

export default function CatalogProductsPage() {
  const [view, setView] = useState<'grid' | 'list'>('grid')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedStatus, setSelectedStatus] = useState('all')

  // Mock data - Replace with API calls
  const stats = {
    totalProducts: 1247,
    activeProducts: 1089,
    draftProducts: 98,
    outOfStock: 60,
    lowStock: 45
  }

  const categories = [
    { id: 'all', name: 'All Products', count: 1247 },
    { id: 'eyeglasses', name: 'Eyeglasses', count: 456 },
    { id: 'sunglasses', name: 'Sunglasses', count: 332 },
    { id: 'contact-lenses', name: 'Contact Lenses', count: 289 },
    { id: 'accessories', name: 'Accessories', count: 170 }
  ]

  const products = [
    {
      id: 'prod-1',
      name: 'Aviator Classic Sunglasses',
      sku: 'SUN-AVI-001',
      category: 'Sunglasses',
      price: 2999,
      comparePrice: 3999,
      stock: 45,
      variants: 8,
      status: 'active',
      image: '/products/aviator-1.jpg',
      sales: 234,
      revenue: 701766
    },
    {
      id: 'prod-2',
      name: 'Wayfarer Black Frame',
      sku: 'EYE-WAY-002',
      category: 'Eyeglasses',
      price: 1999,
      comparePrice: 2499,
      stock: 23,
      variants: 6,
      status: 'active',
      image: '/products/wayfarer-1.jpg',
      sales: 456,
      revenue: 911544
    },
    {
      id: 'prod-3',
      name: 'Round Metal Frame',
      sku: 'EYE-RND-003',
      category: 'Eyeglasses',
      price: 1499,
      comparePrice: 1999,
      stock: 0,
      variants: 4,
      status: 'out_of_stock',
      image: '/products/round-1.jpg',
      sales: 189,
      revenue: 283311
    },
    {
      id: 'prod-4',
      name: 'Cat Eye Designer Frame',
      sku: 'EYE-CAT-004',
      category: 'Eyeglasses',
      price: 3499,
      comparePrice: 4499,
      stock: 67,
      variants: 10,
      status: 'active',
      image: '/products/cateye-1.jpg',
      sales: 345,
      revenue: 1207155
    },
    {
      id: 'prod-5',
      name: 'Sport Sunglasses',
      sku: 'SUN-SPT-005',
      category: 'Sunglasses',
      price: 2499,
      comparePrice: 3199,
      stock: 12,
      variants: 5,
      status: 'low_stock',
      image: '/products/sport-1.jpg',
      sales: 123,
      revenue: 307377
    },
    {
      id: 'prod-6',
      name: 'Monthly Contact Lenses',
      sku: 'CON-MON-006',
      category: 'Contact Lenses',
      price: 899,
      comparePrice: 1199,
      stock: 234,
      variants: 12,
      status: 'active',
      image: '/products/contact-1.jpg',
      sales: 678,
      revenue: 609522
    }
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">Active</Badge>
      case 'draft':
        return <Badge className="bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-200">Draft</Badge>
      case 'out_of_stock':
        return <Badge className="bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400">Out of Stock</Badge>
      case 'low_stock':
        return <Badge className="bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400">Low Stock</Badge>
      default:
        return <Badge>Unknown</Badge>
    }
  }

  return (
    <AdminLayout>
      <div className="p-6 bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-900/10 dark:to-purple-900/10 min-h-screen">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center">
                <Package className="w-8 h-8 mr-3 text-blue-400" />
                Product Catalog
              </h1>
              <p className="text-gray-200 mt-2 text-lg">
                Manage your products, variants, pricing, and inventory
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button variant="outline" className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-all duration-200 shadow-md">
                <Upload className="w-4 h-4 mr-2" />
                Import
              </Button>
              <Button variant="outline" className="hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 dark:hover:from-purple-900/20 dark:hover:to-pink-900/20 hover:border-purple-300 dark:hover:border-purple-700 transition-all duration-200 shadow-md">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl">
                <Plus className="w-4 h-4 mr-2" />
                Add Product
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total Products</CardTitle>
              <Package className="h-5 w-5 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-400">{stats.totalProducts}</div>
              <p className="text-xs text-gray-200 mt-1">All products in catalog</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Active</CardTitle>
              <TrendingUp className="h-5 w-5 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-400">{stats.activeProducts}</div>
              <p className="text-xs text-gray-200 mt-1">{((stats.activeProducts / stats.totalProducts) * 100).toFixed(1)}% of catalog</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Low Stock</CardTitle>
              <AlertCircle className="h-5 w-5 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-yellow-600">{stats.lowStock}</div>
              <p className="text-xs text-gray-200 mt-1">Needs restocking</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Out of Stock</CardTitle>
              <Archive className="h-5 w-5 text-red-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-red-400">{stats.outOfStock}</div>
              <p className="text-xs text-gray-200 mt-1">Urgent action needed</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800/50 dark:to-gray-700/50 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Draft</CardTitle>
              <Edit className="h-5 w-5 text-gray-200" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-200">{stats.draftProducts}</div>
              <p className="text-xs text-gray-200 mt-1">Unpublished products</p>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Search */}
        <Card className="mb-6 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg border-0">
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Search */}
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-200" />
                  <Input
                    placeholder="Search products by name, SKU, or category..."
                    className="pl-10 bg-white/20 border-white/30"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>

              {/* Category Filter */}
              <select 
                className="px-4 py-2 border border-white/30 rounded-lg bg-white/20 text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name} ({cat.count})</option>
                ))}
              </select>

              {/* Status Filter */}
              <select 
                className="px-4 py-2 border border-white/30 rounded-lg bg-white/20 text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="draft">Draft</option>
                <option value="out_of_stock">Out of Stock</option>
                <option value="low_stock">Low Stock</option>
              </select>

              {/* View Toggle */}
              <div className="flex gap-2 bg-white/10 p-1 rounded-lg">
                <Button
                  variant={view === 'grid' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setView('grid')}
                  className={view === 'grid' ? 'bg-white dark:bg-gray-600 shadow-md' : ''}
                >
                  <Grid3x3 className="h-4 w-4" />
                </Button>
                <Button
                  variant={view === 'list' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setView('list')}
                  className={view === 'list' ? 'bg-white dark:bg-gray-600 shadow-md' : ''}
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Products Grid/List */}
        {view === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <Card key={product.id} className="bg-white/10 backdrop-blur-sm shadow-lg border-0 hover:shadow-2xl transition-all duration-300 group overflow-hidden">
                {/* Product Image */}
                <div className="relative aspect-square bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <ImageIcon className="h-24 w-24 text-gray-200" />
                  </div>
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex gap-2">
                    <Button size="sm" variant="secondary" className="h-8 w-8 p-0 bg-white/90 hover:bg-white">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="secondary" className="h-8 w-8 p-0 bg-white/90 hover:bg-white">
                      <Edit className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="absolute top-2 left-2">
                    {getStatusBadge(product.status)}
                  </div>
                </div>

                <CardContent className="p-4">
                  <div className="mb-2">
                    <h3 className="font-semibold text-white line-clamp-1">{product.name}</h3>
                    <p className="text-sm text-gray-200">{product.sku}</p>
                  </div>

                  <div className="flex items-center gap-2 mb-3">
                    <Badge variant="outline" className="text-xs">
                      {product.category}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      {product.variants} variants
                    </Badge>
                  </div>

                  <div className="flex items-baseline gap-2 mb-3">
                    <span className="text-xl font-bold text-white">₹{product.price.toLocaleString()}</span>
                    {product.comparePrice > product.price && (
                      <span className="text-sm text-gray-300 line-through">₹{product.comparePrice.toLocaleString()}</span>
                    )}
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-1 text-gray-200">
                      <Package className="h-4 w-4" />
                      <span>{product.stock} in stock</span>
                    </div>
                    <div className="flex items-center gap-1 text-green-400 dark:text-green-400">
                      <ShoppingBag className="h-4 w-4" />
                      <span>{product.sales} sold</span>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-white/20">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-200">Revenue</span>
                      <span className="text-sm font-semibold text-white">₹{product.revenue.toLocaleString()}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="bg-white/10 backdrop-blur-sm shadow-lg border-0">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-white/5">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 dark:text-gray-200 uppercase tracking-wider">Product</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 dark:text-gray-200 uppercase tracking-wider">SKU</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 dark:text-gray-200 uppercase tracking-wider">Category</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 dark:text-gray-200 uppercase tracking-wider">Price</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 dark:text-gray-200 uppercase tracking-wider">Stock</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 dark:text-gray-200 uppercase tracking-wider">Sales</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 dark:text-gray-200 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 dark:text-gray-200 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white/10 backdrop-blur-sm divide-y divide-gray-200 dark:divide-gray-700">
                    {products.map((product) => (
                      <tr key={product.id} className="hover:bg-white/10/50 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="h-10 w-10 flex-shrink-0 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 rounded-lg flex items-center justify-center">
                              <ImageIcon className="h-5 w-5 text-gray-200" />
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-medium text-white">{product.name}</div>
                              <div className="text-sm text-gray-200">{product.variants} variants</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-200">{product.sku}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <Badge variant="outline">{product.category}</Badge>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-semibold text-white">₹{product.price.toLocaleString()}</div>
                          {product.comparePrice > product.price && (
                            <div className="text-xs text-gray-300 line-through">₹{product.comparePrice.toLocaleString()}</div>
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-200">{product.stock}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-200">{product.sales}</td>
                        <td className="px-6 py-4 whitespace-nowrap">{getStatusBadge(product.status)}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex gap-2">
                            <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="ghost" className="h-8 w-8 p-0 text-red-400 hover:text-red-700">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </AdminLayout>
  )
}
