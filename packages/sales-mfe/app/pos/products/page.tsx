'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useProducts } from '@etelios/shared/hooks/useProducts'
import type { Product as SharedProduct } from '@etelios/shared/api/products'
import Layout from '@/components/layout/Layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import {
  Package,
  Search,
  Plus,
  ArrowLeft,
  Eye,
  Edit,
  ShoppingCart,
  TrendingDown,
  TrendingUp,
  Filter,
  ExternalLink,
  BarChart3,
  Tag,
  Box,
} from 'lucide-react'

function toLocalProduct(p: SharedProduct): SharedProduct {
  const stock = typeof p.stock === 'number' ? p.stock : 0
  const status: SharedProduct['status'] =
    p.status ?? (stock === 0 ? 'out_of_stock' : stock < 10 ? 'low_stock' : 'in_stock')
  return {
    id: p.id,
    name: p.name,
    sku: p.sku ?? '',
    category: p.category ?? 'Uncategorized',
    brand: p.brand,
    price: typeof p.price === 'number' ? p.price : 0,
    stock,
    status,
    image: p.image,
    description: p.description,
    barcode: p.barcode,
  }
}

export default function POSProductsPage() {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState('')
  const [categoryFilter, setCategoryFilter] = useState<string>('all')
  const [statusFilter, setStatusFilter] = useState<'all' | 'in_stock' | 'low_stock' | 'out_of_stock'>('all')

  const { data, isLoading, isError, error } = useProducts()
  const products: SharedProduct[] = (data ?? []).map(toLocalProduct)

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (product.sku ?? '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.barcode?.includes(searchQuery) ||
      product.brand?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (product.category ?? '').toLowerCase().includes(searchQuery.toLowerCase())

    const matchesCategory = categoryFilter === 'all' || product.category === categoryFilter
    const matchesStatus = statusFilter === 'all' || product.status === statusFilter

    return matchesSearch && matchesCategory && matchesStatus
  })

  const categories = Array.from(new Set(products.map((p) => p.category)))

  const stats = {
    total: products.length,
    inStock: products.filter((p) => p.status === 'in_stock').length,
    lowStock: products.filter((p) => p.status === 'low_stock').length,
    outOfStock: products.filter((p) => p.status === 'out_of_stock').length,
    totalValue: products.reduce((sum, p) => sum + (p.price ?? 0) * (p.stock ?? 0), 0),
    totalStock: products.reduce((sum, p) => sum + (p.stock ?? 0), 0),
  }

  // TODO: confirm exact inventory-mfe routes for view / edit / add product —
  // current paths assume inventory-mfe exposes /catalog/products/* under basePath /inventory.
  const handleViewDetails = (productId: string) => {
    window.open(`/inventory/catalog/products/${productId}`, '_blank')
  }

  const handleEditProduct = (productId: string) => {
    window.open(`/inventory/catalog/products/${productId}/edit`, '_blank')
  }

  const handleAddProduct = () => {
    window.open('/inventory/catalog/products/new', '_blank')
  }

  const handleAddToSale = (product: SharedProduct) => {
    // Navigate to billing with product selected
    router.push(`/pos/billing?productId=${product.id}`)
  }

  return (
    <Layout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => router.push('/pos/dashboard')}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                Product Catalog
              </h1>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Linked with Inventory Microservice
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              onClick={() => window.open('/inventory/catalog/products', '_blank')}
            >
              <ExternalLink className="h-4 w-4 mr-2" />
              Open Full Catalog
            </Button>
            <Button onClick={handleAddProduct}>
              <Plus className="h-4 w-4 mr-2" />
              Add Product
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
          <Card className="border border-gray-200 dark:border-gray-800 rounded-xl shadow-md">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Total Products
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {stats.total}
              </div>
            </CardContent>
          </Card>

          <Card className="border border-gray-200 dark:border-gray-800 rounded-xl shadow-md">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                In Stock
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                {stats.inStock}
              </div>
            </CardContent>
          </Card>

          <Card className="border border-gray-200 dark:border-gray-800 rounded-xl shadow-md">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Low Stock
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">
                {stats.lowStock}
              </div>
            </CardContent>
          </Card>

          <Card className="border border-gray-200 dark:border-gray-800 rounded-xl shadow-md">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Out of Stock
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">
                {stats.outOfStock}
              </div>
            </CardContent>
          </Card>

          <Card className="border border-gray-200 dark:border-gray-800 rounded-xl shadow-md">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Total Stock
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {stats.totalStock}
              </div>
            </CardContent>
          </Card>

          <Card className="border border-gray-200 dark:border-gray-800 rounded-xl shadow-md">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Inventory Value
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                ₹{Math.round(stats.totalValue / 1000)}K
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <Card className="border border-gray-200 dark:border-gray-800 rounded-xl shadow-md">
          <CardContent className="p-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Search by name, SKU, barcode, brand, or category..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex gap-2 flex-wrap">
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                >
                  <option value="all">All Categories</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
                <Button
                  variant={statusFilter === 'all' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setStatusFilter('all')}
                >
                  All
                </Button>
                <Button
                  variant={statusFilter === 'in_stock' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setStatusFilter('in_stock')}
                >
                  In Stock
                </Button>
                <Button
                  variant={statusFilter === 'low_stock' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setStatusFilter('low_stock')}
                >
                  Low Stock
                </Button>
                <Button
                  variant={statusFilter === 'out_of_stock' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setStatusFilter('out_of_stock')}
                >
                  Out of Stock
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Products Grid */}
        <Card className="border border-gray-200 dark:border-gray-800 rounded-xl shadow-md">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
              Products ({filteredProducts.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="text-center py-12 text-gray-500">
                Loading products...
              </div>
            ) : isError ? (
              <div className="text-center py-12 text-red-600">
                {error?.message ?? 'Failed to load products.'}
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                No products found
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    className="border border-gray-200 dark:border-gray-800 rounded-lg p-4 hover:shadow-lg transition-shadow"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-gray-900 dark:text-white text-lg">
                            {product.name}
                          </h3>
                          <Badge
                            className={
                              product.status === 'in_stock'
                                ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                                : product.status === 'low_stock'
                                ? 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200'
                                : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                            }
                          >
                            {product.status === 'in_stock'
                              ? 'In Stock'
                              : product.status === 'low_stock'
                              ? 'Low Stock'
                              : 'Out of Stock'}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                          SKU: {product.sku}
                        </p>
                        {product.brand && (
                          <p className="text-xs text-gray-500 dark:text-gray-500 mb-2">
                            Brand: {product.brand}
                          </p>
                        )}
                        <p className="text-xs text-gray-500 dark:text-gray-500">
                          Category: {product.category}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Price:</span>
                        <span className="text-lg font-bold text-gray-900 dark:text-white">
                          ₹{(product.price ?? 0).toLocaleString()}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Stock:</span>
                        <span
                          className={`text-sm font-semibold ${
                            (product.stock ?? 0) > 20
                              ? 'text-green-600'
                              : (product.stock ?? 0) > 0
                              ? 'text-orange-600'
                              : 'text-red-600'
                          }`}
                        >
                          {product.stock} units
                        </span>
                      </div>
                    </div>

                    {product.description && (
                      <p className="text-xs text-gray-500 dark:text-gray-500 mb-4 line-clamp-2">
                        {product.description}
                      </p>
                    )}

                    <div className="flex gap-2 flex-wrap">
                      <Button
                        size="sm"
                        onClick={() => handleAddToSale(product)}
                        disabled={product.status === 'out_of_stock'}
                        className="flex-1"
                      >
                        <ShoppingCart className="h-4 w-4 mr-1" />
                        Add to Sale
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleViewDetails(product.id)}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEditProduct(product.id)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}






