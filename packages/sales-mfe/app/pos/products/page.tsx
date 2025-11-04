'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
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

interface Product {
  id: string
  name: string
  sku: string
  category: string
  brand?: string
  price: number
  stock: number
  status: 'in_stock' | 'low_stock' | 'out_of_stock'
  image?: string
  description?: string
  barcode?: string
}

export default function POSProductsPage() {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState('')
  const [products, setProducts] = useState<Product[]>([])
  const [categoryFilter, setCategoryFilter] = useState<string>('all')
  const [statusFilter, setStatusFilter] = useState<'all' | 'in_stock' | 'low_stock' | 'out_of_stock'>('all')
  const [loading, setLoading] = useState(true)

  // Inventory Microservice URL
  const INVENTORY_URL = process.env.NEXT_PUBLIC_INVENTORY_URL || 'http://localhost:3004'

  useEffect(() => {
    // Fetch products from Inventory microservice
    const fetchProducts = async () => {
      try {
        setLoading(true)
        // In a real app, you would fetch from Inventory API
        // const response = await fetch(`${INVENTORY_URL}/api/products`)
        // const data = await response.json()
        
        // Mock data for now - replace with actual API call
        const mockProducts: Product[] = [
          {
            id: '1',
            name: 'Ray-Ban Aviator Classic',
            sku: 'RB-3025-001',
            category: 'Sunglasses',
            brand: 'Ray-Ban',
            price: 5999,
            stock: 45,
            status: 'in_stock',
            barcode: '1234567890123',
            description: 'Classic aviator sunglasses with polarized lenses',
          },
          {
            id: '2',
            name: 'Oakley Holbrook',
            sku: 'OK-HB-001',
            category: 'Sunglasses',
            brand: 'Oakley',
            price: 8999,
            stock: 12,
            status: 'low_stock',
            barcode: '1234567890124',
            description: 'Modern frame with Prizm lens technology',
          },
          {
            id: '3',
            name: 'Tom Ford TF5156',
            sku: 'TF-5156-001',
            category: 'Eyeglasses',
            brand: 'Tom Ford',
            price: 24999,
            stock: 8,
            status: 'low_stock',
            barcode: '1234567890125',
            description: 'Premium acetate frame',
          },
          {
            id: '4',
            name: 'Gucci GG0061S',
            sku: 'GC-0061S-001',
            category: 'Sunglasses',
            brand: 'Gucci',
            price: 17999,
            stock: 0,
            status: 'out_of_stock',
            barcode: '1234567890126',
            description: 'Designer sunglasses with logo details',
          },
          {
            id: '5',
            name: 'Warby Parker Winston',
            sku: 'WP-WIN-001',
            category: 'Eyeglasses',
            brand: 'Warby Parker',
            price: 12999,
            stock: 25,
            status: 'in_stock',
            barcode: '1234567890127',
            description: 'Modern round frame',
          },
          {
            id: '6',
            name: 'Persol PO3019S',
            sku: 'PS-3019S-001',
            category: 'Sunglasses',
            brand: 'Persol',
            price: 14999,
            stock: 30,
            status: 'in_stock',
            barcode: '1234567890128',
            description: 'Iconic Italian design',
          },
          {
            id: '7',
            name: 'Maui Jim Peahi',
            sku: 'MJ-PEA-001',
            category: 'Sunglasses',
            brand: 'Maui Jim',
            price: 11999,
            stock: 5,
            status: 'low_stock',
            barcode: '1234567890129',
            description: 'Polarized lenses with color enhancement',
          },
          {
            id: '8',
            name: 'Prada PR 01VS',
            sku: 'PR-01VS-001',
            category: 'Sunglasses',
            brand: 'Prada',
            price: 21999,
            stock: 15,
            status: 'in_stock',
            barcode: '1234567890130',
            description: 'Luxury frame with logo',
          },
        ]
        setProducts(mockProducts)
      } catch (error) {
        console.error('Error fetching products:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.barcode?.includes(searchQuery) ||
      product.brand?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase())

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
    totalValue: products.reduce((sum, p) => sum + p.price * p.stock, 0),
    totalStock: products.reduce((sum, p) => sum + p.stock, 0),
  }

  const handleViewDetails = (productId: string) => {
    // Open product details in Inventory microservice
    window.open(`${INVENTORY_URL}/catalog/products/${productId}`, '_blank')
  }

  const handleEditProduct = (productId: string) => {
    // Open product edit in Inventory microservice
    window.open(`${INVENTORY_URL}/catalog/products/${productId}/edit`, '_blank')
  }

  const handleAddProduct = () => {
    // Open add product in Inventory microservice
    window.open(`${INVENTORY_URL}/catalog/products/new`, '_blank')
  }

  const handleAddToSale = (product: Product) => {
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
              onClick={() => window.open(`${INVENTORY_URL}/catalog/products`, '_blank')}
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
            {loading ? (
              <div className="text-center py-12 text-gray-500">
                Loading products...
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
                          ₹{product.price.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Stock:</span>
                        <span
                          className={`text-sm font-semibold ${
                            product.stock > 20
                              ? 'text-green-600'
                              : product.stock > 0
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






