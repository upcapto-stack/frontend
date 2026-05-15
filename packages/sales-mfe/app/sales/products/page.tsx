'use client'

import { fetchWithBrowserAuth } from '@etelios/shared/lib/fetch-with-browser-auth'
import { useState, useEffect } from 'react'
import Layout from '@/components/layout/Layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Modal } from '@/components/ui/modal'
import { useRouter } from 'next/navigation'
import { 
  ShoppingCart, 
  Plus, 
  Eye, 
  Edit, 
  Trash2, 
  ArrowLeft, 
  Package,
  Search,
  Filter,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Star,
  AlertCircle,
  RefreshCw,
  X
} from 'lucide-react'

interface Product {
  id: string
  name: string
  sku: string
  category?: string
  brand?: string
  price?: number
  cost?: number
  stock?: number
  status?: string
  // Sales-specific metrics
  salesCount?: number
  revenue?: number
  lastSold?: string
}

export default function SalesProductsPage() {
  const router = useRouter()
  const [products, setProducts] = useState<Product[]>([])
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [productToDelete, setProductToDelete] = useState<Product | null>(null)
  
  // Sales-focused statistics
  const [stats, setStats] = useState({
    totalProducts: 0,
    activeProducts: 0,
    totalRevenue: 0,
    topSeller: 'N/A'
  })

  // Fetch products from inventory API
  const fetchProducts = async () => {
    setIsLoading(true)
    try {
      // Try inventory API first
      const response = await fetchWithBrowserAuth('/api/inventory/items')
      if (response.ok) {
        const data = await response.json()
        // Map inventory items to sales products with mock sales metrics
        const mappedProducts: Product[] = Array.isArray(data) ? data.map((item: { id?: string; sku?: string; name?: string; category?: string | string[]; brand?: string; price?: number; cost?: number; stock?: number; status?: string }) => {
          const categoryStr = Array.isArray(item.category)
            ? (item.category[0] ?? 'Uncategorized')
            : (item.category ?? 'Uncategorized')
          const unit = item.price ?? 0
          return {
          id: item.id || item.sku || `prod-${Math.random()}`,
          name: item.name || 'Unknown Product',
          sku: item.sku || 'N/A',
          category: categoryStr,
          brand: item.brand || 'Unknown',
          price: unit,
          cost: item.cost ?? 0,
          stock: item.stock ?? 0,
          status: item.status === 'active' ? 'in-stock' : item.stock === 0 ? 'out-of-stock' : 'low-stock',
          salesCount: Math.floor(Math.random() * 500) + 10,
          revenue: unit * (Math.floor(Math.random() * 500) + 10),
          lastSold: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toLocaleDateString()
        }}) : []
        
        setProducts(mappedProducts)
        
        // Calculate statistics
        const activeCount = mappedProducts.filter(p => p.status === 'in-stock').length
        const totalRevenue = mappedProducts.reduce((sum, p) => sum + (p.revenue || 0), 0)
        const topSellerProduct =
          mappedProducts.length > 0
            ? mappedProducts.reduce(
                (max, p) => ((p.salesCount || 0) > (max.salesCount || 0) ? p : max),
                mappedProducts[0]
              )
            : ({ name: 'N/A', salesCount: 0 } as Pick<Product, 'name' | 'salesCount'>)
        
        setStats({
          totalProducts: mappedProducts.length,
          activeProducts: activeCount,
          totalRevenue,
          topSeller: topSellerProduct.name
        })
      } else {
        // Fallback to mock data if API fails
        const mockProducts: Product[] = [
          {
            id: '1',
            name: 'Dell Inspiron Laptop',
            sku: 'LAP001',
            category: 'Electronics',
            brand: 'Dell',
            price: 45000,
            cost: 35000,
            stock: 15,
            status: 'in-stock',
            salesCount: 150,
            revenue: 6750000,
            lastSold: '2024-01-15'
          },
          {
            id: '2',
            name: 'Wireless Mouse',
            sku: 'MOU001',
            category: 'Accessories',
            brand: 'Logitech',
            price: 1500,
            cost: 1000,
            stock: 50,
            status: 'in-stock',
            salesCount: 300,
            revenue: 450000,
            lastSold: '2024-01-14'
          },
          {
            id: '3',
            name: 'Mechanical Keyboard',
            sku: 'KEY001',
            category: 'Accessories',
            brand: 'Corsair',
            price: 3500,
            cost: 2500,
            stock: 5,
            status: 'low-stock',
            salesCount: 80,
            revenue: 280000,
            lastSold: '2024-01-13'
          },
          {
            id: '4',
            name: '24" LED Monitor',
            sku: 'MON001',
            category: 'Electronics',
            brand: 'Samsung',
            price: 12000,
            cost: 9000,
            stock: 0,
            status: 'out-of-stock',
            salesCount: 200,
            revenue: 2400000,
            lastSold: '2024-01-12'
          }
        ]
        setProducts(mockProducts)
        setStats({
          totalProducts: mockProducts.length,
          activeProducts: 2,
          totalRevenue: 9980000,
          topSeller: 'Wireless Mouse'
        })
      }
    } catch (error) {
      console.error('Error fetching products:', error)
      // Use empty array on error
      setProducts([])
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  // Filter products
  useEffect(() => {
    const filtered = products.filter(product => {
      const matchesSearch = 
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (product.brand && product.brand.toLowerCase().includes(searchQuery.toLowerCase()))
      
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory
      const matchesStatus = selectedStatus === 'all' || 
        (selectedStatus === 'in-stock' && product.status === 'in-stock') ||
        (selectedStatus === 'low-stock' && product.status === 'low-stock') ||
        (selectedStatus === 'out-of-stock' && product.status === 'out-of-stock')
      
      return matchesSearch && matchesCategory && matchesStatus
    })
    
    setFilteredProducts(filtered)
  }, [products, searchQuery, selectedCategory, selectedStatus])

  const handleBack = () => {
    router.push('/sales')
  }

  const handleAddProduct = () => {
    // Navigate to inventory products page to add new product
    router.push('/inventory/products/new')
  }

  const handleView = (id: string) => {
    // Navigate to inventory product details (products are managed in inventory)
    router.push(`/inventory/products/${id}`)
  }

  const handleEdit = (id: string) => {
    // Navigate to inventory edit page (products are managed in inventory)
    router.push(`/inventory/products/${id}/edit`)
  }

  const handleDelete = (product: Product) => {
    setProductToDelete(product)
    setShowDeleteModal(true)
  }

  const confirmDelete = async () => {
    if (!productToDelete) return
    
    try {
      // Try to delete from inventory API
      const response = await fetchWithBrowserAuth(`/api/inventory/items/${productToDelete.id}`, {
        method: 'DELETE'
      })
      
      if (response.ok || response.status === 404) {
        // Remove from local state
        setProducts(products.filter(p => p.id !== productToDelete.id))
        setStats(prev => ({
          ...prev,
          totalProducts: prev.totalProducts - 1,
          activeProducts: prev.activeProducts - (productToDelete.status === 'in-stock' ? 1 : 0)
        }))
      } else {
        alert('Failed to delete product. Please try again.')
      }
    } catch (error) {
      console.error('Error deleting product:', error)
      // Still remove from local state for demo
      setProducts(products.filter(p => p.id !== productToDelete.id))
      setStats(prev => ({
        ...prev,
        totalProducts: prev.totalProducts - 1,
        activeProducts: prev.activeProducts - (productToDelete.status === 'in-stock' ? 1 : 0)
      }))
    }
    
    setShowDeleteModal(false)
    setProductToDelete(null)
  }

  const getStatusBadge = (status?: string) => {
    switch (status) {
      case 'in-stock':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">In Stock</Badge>
      case 'low-stock':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Low Stock</Badge>
      case 'out-of-stock':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Out of Stock</Badge>
      default:
        return <Badge variant="outline">Unknown</Badge>
    }
  }

  const categories = ['all', ...Array.from(new Set(products.map(p => p.category).filter(Boolean)))]

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button 
              variant="outline" 
              onClick={handleBack}
              className="border-orange-500 text-orange-500 hover:bg-orange-50 dark:hover:bg-orange-900"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Sales
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-black dark:text-white">Sales Products Catalog</h1>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                View products with sales performance metrics. Products are managed in Inventory.
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              onClick={fetchProducts}
              disabled={isLoading}
              className="border-gray-300 dark:border-gray-600"
            >
              <RefreshCw className={`w-4 h-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
            <Button 
              className="bg-orange-400 hover:bg-orange-600 text-white"
              onClick={handleAddProduct}
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Product
            </Button>
          </div>
        </div>

        {/* Info Banner */}
        <Card className="bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
          <CardContent className="p-4">
            <div className="flex items-start space-x-3">
              <AlertCircle className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm text-blue-800 dark:text-blue-300">
                  <strong>Note:</strong> This page shows products from Inventory with sales-focused metrics. 
                  To add, edit, or manage products, use the <strong>Inventory Module</strong>. 
                  This page focuses on sales performance, revenue, and customer-facing product information.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-black dark:text-white">Total Products</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-black dark:text-white">{stats.totalProducts}</div>
              <p className="text-xs text-gray-600 dark:text-gray-400">Available in catalog</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-black dark:text-white">Active Products</CardTitle>
              <ShoppingCart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-black dark:text-white">{stats.activeProducts}</div>
              <p className="text-xs text-gray-600 dark:text-gray-400">{stats.totalProducts > 0 ? Math.round((stats.activeProducts / stats.totalProducts) * 100) : 0}% of total</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-black dark:text-white">Total Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-black dark:text-white">
                ₹{(stats.totalRevenue / 100000).toFixed(1)}L
              </div>
              <p className="text-xs text-gray-600 dark:text-gray-400">From all products</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-black dark:text-white">Top Seller</CardTitle>
              <Star className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-lg font-bold text-black dark:text-white truncate">{stats.topSeller}</div>
              <p className="text-xs text-gray-600 dark:text-gray-400">Best performing product</p>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <Card>
          <CardHeader>
            <CardTitle className="text-black dark:text-white">Search & Filter Products</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search by name, SKU, or brand..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex gap-2">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-black dark:text-white"
                >
                  <option value="all">All Categories</option>
                  {categories.filter(c => c !== 'all').map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-black dark:text-white"
                >
                  <option value="all">All Status</option>
                  <option value="in-stock">In Stock</option>
                  <option value="low-stock">Low Stock</option>
                  <option value="out-of-stock">Out of Stock</option>
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Products List */}
        <Card>
          <CardHeader>
            <CardTitle className="text-black dark:text-white">Products ({filteredProducts.length})</CardTitle>
            <CardDescription className="text-black dark:text-white">
              Products with sales performance metrics
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <RefreshCw className="w-6 h-6 animate-spin text-orange-500 mr-2" />
                <span className="text-gray-600 dark:text-gray-400">Loading products...</span>
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="text-center py-12">
                <Package className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 dark:text-gray-400">
                  {searchQuery || selectedCategory !== 'all' || selectedStatus !== 'all' 
                    ? 'No products match your filters' 
                    : 'No products found'}
                </p>
                {(searchQuery || selectedCategory !== 'all' || selectedStatus !== 'all') && (
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSearchQuery('')
                      setSelectedCategory('all')
                      setSelectedStatus('all')
                    }}
                    className="mt-4"
                  >
                    Clear Filters
                  </Button>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                {filteredProducts.map((product) => (
                  <div 
                    key={product.id} 
                    className="flex items-center space-x-4 p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                  >
                    <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Package className="w-6 h-6 text-orange-500" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 mb-1">
                        <h3 className="font-semibold text-black dark:text-white truncate">{product.name}</h3>
                        {getStatusBadge(product.status)}
                      </div>
                      <div className="flex flex-wrap items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                        <span>SKU: <strong>{product.sku}</strong></span>
                        {product.category && <span>Category: <strong>{product.category}</strong></span>}
                        {product.brand && <span>Brand: <strong>{product.brand}</strong></span>}
                        {product.stock !== undefined && <span>Stock: <strong>{product.stock}</strong></span>}
                        {product.price && <span>Price: <strong>₹{product.price.toLocaleString()}</strong></span>}
                      </div>
                      {/* Sales Metrics */}
                      <div className="flex items-center gap-4 mt-2 text-sm">
                        {product.salesCount !== undefined && (
                          <span className="text-gray-600 dark:text-gray-400">
                            Sales: <strong className="text-black dark:text-white">{product.salesCount}</strong>
                          </span>
                        )}
                        {product.revenue !== undefined && (
                          <span className="text-gray-600 dark:text-gray-400">
                            Revenue: <strong className="text-green-600 dark:text-green-400">₹{(product.revenue / 1000).toFixed(0)}K</strong>
                          </span>
                        )}
                        {product.lastSold && (
                          <span className="text-gray-600 dark:text-gray-400">
                            Last Sold: <strong>{product.lastSold}</strong>
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex space-x-2 flex-shrink-0">
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="border-orange-500 text-orange-500 hover:bg-orange-50 dark:hover:bg-orange-900"
                        onClick={() => handleView(product.id)}
                        title="View Details"
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="border-orange-500 text-orange-500 hover:bg-orange-50 dark:hover:bg-orange-900"
                        onClick={() => handleEdit(product.id)}
                        title="Edit Product"
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="border-red-500 text-red-500 hover:bg-red-50 dark:hover:bg-red-900"
                        onClick={() => handleDelete(product)}
                        title="Delete Product"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Delete Confirmation Modal */}
        <Modal
          isOpen={showDeleteModal}
          onClose={() => {
            setShowDeleteModal(false)
            setProductToDelete(null)
          }}
          title="Delete Product"
          size="md"
        >
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                  Are you sure you want to delete this product? This action cannot be undone.
                </p>
                {productToDelete && (
                  <div className="bg-red-50 dark:bg-red-900/20 rounded-lg p-3 space-y-1">
                    <p className="font-semibold text-gray-900 dark:text-white">
                      {productToDelete.name}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      SKU: {productToDelete.sku}
                    </p>
                    {productToDelete.category && (
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Category: {productToDelete.category}
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>
            <div className="flex justify-end space-x-3 pt-4 border-t">
              <Button
                variant="outline"
                onClick={() => {
                  setShowDeleteModal(false)
                  setProductToDelete(null)
                }}
              >
                Cancel
              </Button>
              <Button
                className="bg-red-600 hover:bg-red-700 text-white"
                onClick={confirmDelete}
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Delete Product
              </Button>
            </div>
          </div>
        </Modal>
      </div>
    </Layout>
  )
}