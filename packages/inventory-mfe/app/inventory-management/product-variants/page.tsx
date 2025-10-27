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
  TrendingUp,
  Compare,
  Copy
} from 'lucide-react'

export default function ProductVariantsManagement() {
  const [selectedProduct, setSelectedProduct] = useState('Dell Laptop')
  const [searchTerm, setSearchTerm] = useState('')
  const [showAddVariant, setShowAddVariant] = useState(false)

  // Mock data for product variants
  const productVariants = [
    {
      id: 1,
      variantName: 'Base Model',
      sku: 'LAP001',
      specifications: '8GB RAM, 256GB SSD',
      price: '₹65,000',
      stock: 25,
      status: 'Active',
      margin: '15.4%'
    },
    {
      id: 2,
      variantName: 'Mid Range',
      sku: 'LAP002',
      specifications: '16GB RAM, 512GB SSD',
      price: '₹85,000',
      stock: 15,
      status: 'Active',
      margin: '18.2%'
    },
    {
      id: 3,
      variantName: 'High End',
      sku: 'LAP003',
      specifications: '32GB RAM, 1TB SSD',
      price: '₹1,25,000',
      stock: 5,
      status: 'Active',
      margin: '20.0%'
    }
  ]

  const products = [
    { name: 'Dell Laptop', variants: 3, totalStock: 45, totalValue: '₹29.25L' },
    { name: 'Office Chair', variants: 5, totalStock: 120, totalValue: '₹9.6L' },
    { name: 'HP Printer', variants: 2, totalStock: 25, totalValue: '₹3.75L' },
    { name: 'Samsung Monitor', variants: 4, totalStock: 80, totalValue: '₹20L' }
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

  const filteredVariants = productVariants.filter(variant =>
    variant.variantName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    variant.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
    variant.specifications.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-rose-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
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
                <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center shadow-lg">
                  <Package className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-purple-600">PRODUCT VARIANTS</span>
                  <div className="w-2 h-2 bg-purple-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm">
                <Compare className="w-4 h-4 mr-2" />
                Compare
              </Button>
              <Button variant="outline" size="sm">
                <BarChart3 className="w-4 h-4 mr-2" />
                Analytics
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        {/* Product Selection */}
        <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="w-5 h-5 text-purple-600" />
              Product Information
            </CardTitle>
            <CardDescription>Select a product to manage its variants</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {products.map((product) => (
                <Button
                  key={product.name}
                  variant={selectedProduct === product.name ? "default" : "outline"}
                  className={`h-24 flex flex-col items-center justify-center ${
                    selectedProduct === product.name 
                      ? 'bg-purple-600 hover:bg-purple-700' 
                      : 'hover:bg-gray-50'
                  }`}
                  onClick={() => setSelectedProduct(product.name)}
                >
                  <Package className="w-6 h-6 mb-2" />
                  <div className="font-medium">{product.name}</div>
                  <div className="text-xs opacity-75">{product.variants} variants</div>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Selected Product Details */}
        <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg mb-8">
          <CardHeader>
            <CardTitle>Product: {selectedProduct}</CardTitle>
            <CardDescription>Manage variants for the selected product</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="text-sm text-gray-600">Brand</div>
                <div className="text-lg font-bold text-gray-900">Dell</div>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <div className="text-sm text-gray-600">Total Variants</div>
                <div className="text-lg font-bold text-gray-900">3</div>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg">
                <div className="text-sm text-gray-600">Status</div>
                <div className="text-lg font-bold text-gray-900">Active</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Variants Management */}
        <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Product Variants - {selectedProduct}</CardTitle>
                <CardDescription>Manage different variants of the selected product</CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm">
                  <Compare className="w-4 h-4 mr-2" />
                  Compare Variants
                </Button>
                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
                <Button variant="outline" size="sm">
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Refresh
                </Button>
                <Button 
                  className="bg-purple-600 hover:bg-purple-700"
                  onClick={() => setShowAddVariant(true)}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Variant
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
                    placeholder="Search variants by name, SKU, specifications..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Variants Table */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Variant Name</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">SKU</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Specifications</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Price</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Stock</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Status</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Margin</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredVariants.map((variant) => (
                      <tr key={variant.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-4">
                          <div className="font-medium text-gray-900">{variant.variantName}</div>
                        </td>
                        <td className="py-3 px-4">
                          <span className="font-medium text-gray-900">{variant.sku}</span>
                        </td>
                        <td className="py-3 px-4 text-gray-600">{variant.specifications}</td>
                        <td className="py-3 px-4">
                          <span className="font-medium text-gray-900">{variant.price}</span>
                        </td>
                        <td className="py-3 px-4">
                          <span className="font-medium text-gray-900">{variant.stock}</span>
                        </td>
                        <td className="py-3 px-4">{getStatusBadge(variant.status)}</td>
                        <td className="py-3 px-4">
                          <Badge variant="outline" className="bg-green-100 text-green-800">
                            {variant.margin}
                          </Badge>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <Button variant="outline" size="sm">
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <Copy className="w-4 h-4" />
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

              {/* Add New Variant Modal */}
              {showAddVariant && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                  <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-lg font-bold text-gray-900">Add New Variant</h3>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => setShowAddVariant(false)}
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                    
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Variant Name *
                        </label>
                        <input
                          type="text"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                          placeholder="High End Pro"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          SKU *
                        </label>
                        <input
                          type="text"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                          placeholder="LAP004"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Specifications
                        </label>
                        <textarea
                          rows={3}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                          placeholder="32GB RAM, 1TB SSD, 4K Display"
                        />
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Price *
                          </label>
                          <input
                            type="number"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            placeholder="150000"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Stock
                          </label>
                          <input
                            type="number"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            placeholder="10"
                          />
                        </div>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Status
                        </label>
                        <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent">
                          <option value="Active">Active</option>
                          <option value="Inactive">Inactive</option>
                        </select>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-end gap-4 mt-6">
                      <Button variant="outline" onClick={() => setShowAddVariant(false)}>
                        Cancel
                      </Button>
                      <Button className="bg-purple-600 hover:bg-purple-700">
                        <Plus className="w-4 h-4 mr-2" />
                        Add Variant
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              {/* Pagination */}
              <div className="flex items-center justify-between mt-6">
                <div className="text-sm text-gray-600">
                  Showing 1-3 of 3 variants
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" disabled>
                    Previous
                  </Button>
                  <Button variant="outline" size="sm" className="bg-purple-100 text-purple-600">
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
                <Compare className="w-5 h-5 text-blue-600" />
                Compare Variants
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-4">
                <Compare className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-500">Compare different variants side by side</p>
                <Button variant="outline" className="mt-2">
                  Compare Now
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-green-600" />
                Variant Analytics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-4">
                <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-500">View variant performance analytics</p>
                <Button variant="outline" className="mt-2">
                  View Analytics
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Download className="w-5 h-5 text-purple-600" />
                Export Variants
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-4">
                <Download className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-500">Export variant data</p>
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
