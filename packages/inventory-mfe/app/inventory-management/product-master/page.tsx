'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  Plus, 
  Search, 
  Download, 
  RefreshCw, 
  Eye, 
  Edit, 
  Trash2,
  ArrowLeft,
  Filter,
  Settings,
  Tag,
  BarChart3,
  TrendingUp
} from 'lucide-react'

export default function ProductMasterManagement() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  // Mock data for product master
  const productMaster = [
    {
      id: 1,
      name: 'Dell Laptop',
      type: 'Hardware',
      brand: 'Dell',
      variants: 3,
      status: 'Active',
      category: 'Electronics',
      totalStock: 45,
      totalValue: '₹29.25L',
      lastUpdated: '2024-01-25'
    },
    {
      id: 2,
      name: 'Office Chair',
      type: 'Furniture',
      brand: 'IKEA',
      variants: 5,
      status: 'Active',
      category: 'Furniture',
      totalStock: 120,
      totalValue: '₹9.6L',
      lastUpdated: '2024-01-24'
    },
    {
      id: 3,
      name: 'HP Printer',
      type: 'Hardware',
      brand: 'HP',
      variants: 2,
      status: 'Active',
      category: 'Electronics',
      totalStock: 25,
      totalValue: '₹3.75L',
      lastUpdated: '2024-01-23'
    },
    {
      id: 4,
      name: 'Samsung Monitor',
      type: 'Hardware',
      brand: 'Samsung',
      variants: 4,
      status: 'Active',
      category: 'Electronics',
      totalStock: 80,
      totalValue: '₹20L',
      lastUpdated: '2024-01-22'
    },
    {
      id: 5,
      name: 'Wooden Desk',
      type: 'Furniture',
      brand: 'Local',
      variants: 1,
      status: 'Active',
      category: 'Furniture',
      totalStock: 200,
      totalValue: '₹24L',
      lastUpdated: '2024-01-21'
    },
    {
      id: 6,
      name: 'Mechanical Keyboard',
      type: 'Hardware',
      brand: 'Logitech',
      variants: 2,
      status: 'Inactive',
      category: 'Electronics',
      totalStock: 0,
      totalValue: '₹0',
      lastUpdated: '2024-01-20'
    }
  ]

  const categories = [
    { name: 'Electronics', count: 4, color: 'bg-blue-100 text-blue-800' },
    { name: 'Furniture', count: 2, color: 'bg-green-100 text-green-800' },
    { name: 'Stationery', count: 0, color: 'bg-yellow-100 text-yellow-800' },
    { name: 'Office Supplies', count: 0, color: 'bg-purple-100 text-purple-800' },
    { name: 'IT Equipment', count: 0, color: 'bg-orange-100 text-orange-800' }
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active':
        return <Badge variant="secondary" className="bg-green-100 text-green-800">🟢 Active</Badge>
      case 'Inactive':
        return <Badge variant="secondary" className="bg-gray-100 text-gray-800">⚫ Inactive</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const filteredProducts = productMaster.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        product.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        product.type.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesCategory = activeCategory === 'all' || product.category.toLowerCase() === activeCategory.toLowerCase()
    
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Inventory
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg">
                  <Package className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-blue-600">PRODUCT MASTER</span>
                  <div className="w-2 h-2 bg-blue-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm">
                <BarChart3 className="w-4 h-4 mr-2" />
                Analytics
              </Button>
              <Button variant="outline" size="sm">
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        {/* Product Categories */}
        <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Tag className="w-5 h-5 text-blue-600" />
              Product Categories
            </CardTitle>
            <CardDescription>Manage product categories and classifications</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              {categories.map((category) => (
                <Button
                  key={category.name}
                  variant={activeCategory === category.name.toLowerCase() ? "default" : "outline"}
                  className={`h-20 flex flex-col items-center justify-center ${
                    activeCategory === category.name.toLowerCase() 
                      ? 'bg-blue-600 hover:bg-blue-700' 
                      : 'hover:bg-gray-50'
                  }`}
                  onClick={() => setActiveCategory(category.name.toLowerCase())}
                >
                  <Package className="w-6 h-6 mb-2" />
                  <div className="font-medium">{category.name}</div>
                  <div className="text-xs opacity-75">{category.count} products</div>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Product Master List */}
        <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Product Master List</CardTitle>
                <CardDescription>Manage your product master data and variants</CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm">
                  <Filter className="w-4 h-4 mr-2" />
                  Filter
                </Button>
                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
                <Button variant="outline" size="sm">
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Refresh
                </Button>
                <Button className="bg-blue-600 hover:bg-blue-700">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Product
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* Search Bar */}
              <div className="flex items-center gap-4 mb-6">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Search products by name, brand, type..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Product Table */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Product Name</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Type</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Brand</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Variants</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Status</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Total Stock</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Total Value</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Last Updated</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProducts.map((product) => (
                      <tr key={product.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-4">
                          <div>
                            <div className="font-medium text-gray-900">{product.name}</div>
                            <div className="text-sm text-gray-500">{product.category}</div>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-gray-600">{product.type}</td>
                        <td className="py-3 px-4 text-gray-600">{product.brand}</td>
                        <td className="py-3 px-4">
                          <Badge variant="outline" className="bg-blue-100 text-blue-800">
                            {product.variants} variants
                          </Badge>
                        </td>
                        <td className="py-3 px-4">{getStatusBadge(product.status)}</td>
                        <td className="py-3 px-4">
                          <span className="font-medium text-gray-900">{product.totalStock}</span>
                        </td>
                        <td className="py-3 px-4 text-gray-600">{product.totalValue}</td>
                        <td className="py-3 px-4 text-gray-600">{product.lastUpdated}</td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <Button variant="outline" size="sm">
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button variant="outline" size="sm" className="text-red-600 hover:bg-red-50">
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="flex items-center justify-between mt-6">
                <div className="text-sm text-gray-600">
                  Showing 1-6 of 6 products
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" disabled>
                    Previous
                  </Button>
                  <Button variant="outline" size="sm" className="bg-blue-100 text-blue-600">
                    1
                  </Button>
                  <Button variant="outline" size="sm" disabled>
                    Next
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-green-600" />
                Product Analytics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-4">
                <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-500">View product performance analytics</p>
                <Button variant="outline" className="mt-2">
                  View Analytics
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="w-5 h-5 text-blue-600" />
                Category Management
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-4">
                <Tag className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-500">Manage product categories</p>
                <Button variant="outline" className="mt-2">
                  Manage Categories
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Download className="w-5 h-5 text-purple-600" />
                Export Data
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-4">
                <Download className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-500">Export product master data</p>
                <Button variant="outline" className="mt-2">
                  Export Data
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
