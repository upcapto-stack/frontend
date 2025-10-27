'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Package, 
  Plus, 
  Search, 
  Download, 
  RefreshCw, 
  Eye, 
  Edit, 
  AlertTriangle,
  TrendingUp,
  BarChart3,
  Filter,
  Settings,
  ShoppingCart,
  DollarSign,
  Warehouse
} from 'lucide-react'

export default function InventoryManagementDashboard() {
  const [activeTab, setActiveTab] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  // Mock data for inventory items
  const inventoryItems = [
    {
      sku: 'LAP001',
      name: 'Dell Laptop XPS 13',
      category: 'Electronics',
      stock: 45,
      minStock: 10,
      maxStock: 100,
      price: '₹65,000',
      status: 'In Stock',
      location: 'Warehouse A',
      supplier: 'Tech Solutions Ltd'
    },
    {
      sku: 'CHR001',
      name: 'Office Chair',
      category: 'Furniture',
      stock: 120,
      minStock: 20,
      maxStock: 200,
      price: '₹8,000',
      status: 'In Stock',
      location: 'Warehouse B',
      supplier: 'Furniture World'
    },
    {
      sku: 'PRN001',
      name: 'HP Printer LaserJet',
      category: 'Electronics',
      stock: 25,
      minStock: 5,
      maxStock: 50,
      price: '₹15,000',
      status: 'In Stock',
      location: 'Warehouse A',
      supplier: 'Office Supplies Co'
    },
    {
      sku: 'MON001',
      name: 'Samsung Monitor 24"',
      category: 'Electronics',
      stock: 80,
      minStock: 15,
      maxStock: 150,
      price: '₹25,000',
      status: 'In Stock',
      location: 'Warehouse A',
      supplier: 'Tech Solutions Ltd'
    },
    {
      sku: 'DES001',
      name: 'Wooden Desk',
      category: 'Furniture',
      stock: 200,
      minStock: 50,
      maxStock: 300,
      price: '₹12,000',
      status: 'In Stock',
      location: 'Warehouse B',
      supplier: 'Furniture World'
    },
    {
      sku: 'KEY001',
      name: 'Mechanical Keyboard',
      category: 'Electronics',
      stock: 0,
      minStock: 10,
      maxStock: 50,
      price: '₹2,000',
      status: 'Out of Stock',
      location: 'Warehouse A',
      supplier: 'Tech Solutions Ltd'
    },
    {
      sku: 'MOU001',
      name: 'Wireless Mouse',
      category: 'Electronics',
      stock: 5,
      minStock: 20,
      maxStock: 100,
      price: '₹500',
      status: 'Low Stock',
      location: 'Warehouse A',
      supplier: 'Tech Solutions Ltd'
    }
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'In Stock':
        return <Badge variant="secondary" className="bg-green-100 text-green-800">🟢 In Stock</Badge>
      case 'Low Stock':
        return <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">🟡 Low Stock</Badge>
      case 'Out of Stock':
        return <Badge variant="destructive" className="bg-red-100 text-red-800">🔴 Out of Stock</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const filteredItems = inventoryItems.filter(item => 
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.category.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const lowStockItems = inventoryItems.filter(item => item.status === 'Low Stock' || item.status === 'Out of Stock')

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center shadow-lg">
                  <Package className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-orange-600">INVENTORY MANAGEMENT</span>
                  <div className="w-2 h-2 bg-amber-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
              <div>
                <p className="text-xs text-gray-600 font-medium">Stock Levels, Products & Analytics</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm">
                <Search className="w-4 h-4 mr-2" />
                Search
              </Button>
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
        {/* Inventory Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Total Items</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">1,350</div>
              <p className="text-xs text-gray-600">+5% from last month</p>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">In Stock</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">1,250</div>
              <p className="text-xs text-gray-600">92.6% of total</p>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Low Stock</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">45</div>
              <p className="text-xs text-gray-600">Need restocking</p>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Out of Stock</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">55</div>
              <p className="text-xs text-gray-600">Critical items</p>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Total Value</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">₹45.2L</div>
              <p className="text-xs text-gray-600">Inventory value</p>
            </CardContent>
          </Card>
        </div>

        {/* Inventory Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-6 bg-white/80 backdrop-blur-sm">
            <TabsTrigger value="all">All Items</TabsTrigger>
            <TabsTrigger value="lowstock">Low Stock</TabsTrigger>
            <TabsTrigger value="products">Product Master</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="categories">Categories</TabsTrigger>
            <TabsTrigger value="suppliers">Suppliers</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="mt-6">
            <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>All Inventory Items</CardTitle>
                    <CardDescription>Manage your complete inventory</CardDescription>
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
                    <Button className="bg-orange-600 hover:bg-orange-700">
                      <Plus className="w-4 h-4 mr-2" />
                      Add Item
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Search Bar */}
                  <div className="flex items-center gap-4 mb-4">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <input
                        type="text"
                        placeholder="Search by SKU, name, category..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  {/* Inventory Table */}
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-gray-200">
                          <th className="text-left py-3 px-4 font-medium text-gray-600">SKU</th>
                          <th className="text-left py-3 px-4 font-medium text-gray-600">Name</th>
                          <th className="text-left py-3 px-4 font-medium text-gray-600">Category</th>
                          <th className="text-left py-3 px-4 font-medium text-gray-600">Stock</th>
                          <th className="text-left py-3 px-4 font-medium text-gray-600">Min</th>
                          <th className="text-left py-3 px-4 font-medium text-gray-600">Max</th>
                          <th className="text-left py-3 px-4 font-medium text-gray-600">Price</th>
                          <th className="text-left py-3 px-4 font-medium text-gray-600">Status</th>
                          <th className="text-left py-3 px-4 font-medium text-gray-600">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredItems.map((item) => (
                          <tr key={item.sku} className="border-b border-gray-100 hover:bg-gray-50">
                            <td className="py-3 px-4">
                              <span className="font-medium text-gray-900">{item.sku}</span>
                            </td>
                            <td className="py-3 px-4">
                              <div>
                                <div className="font-medium text-gray-900">{item.name}</div>
                                <div className="text-sm text-gray-500">{item.location}</div>
                              </div>
                            </td>
                            <td className="py-3 px-4 text-gray-600">{item.category}</td>
                            <td className="py-3 px-4">
                              <span className="font-medium text-gray-900">{item.stock}</span>
                            </td>
                            <td className="py-3 px-4 text-gray-600">{item.minStock}</td>
                            <td className="py-3 px-4 text-gray-600">{item.maxStock}</td>
                            <td className="py-3 px-4 text-gray-600">{item.price}</td>
                            <td className="py-3 px-4">{getStatusBadge(item.status)}</td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2">
                                <Button variant="outline" size="sm">
                                  <Eye className="w-4 h-4" />
                                </Button>
                                <Button variant="outline" size="sm">
                                  <Edit className="w-4 h-4" />
                                </Button>
                                <Button variant="outline" size="sm">
                                  <BarChart3 className="w-4 h-4" />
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
                      Showing 1-7 of 1,350 items
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm" disabled>
                        Previous
                      </Button>
                      <Button variant="outline" size="sm" className="bg-orange-100 text-orange-600">
                        1
                      </Button>
                      <Button variant="outline" size="sm">2</Button>
                      <Button variant="outline" size="sm">3</Button>
                      <Button variant="outline" size="sm">4</Button>
                      <Button variant="outline" size="sm">5</Button>
                      <Button variant="outline" size="sm">
                        Next
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="lowstock" className="mt-6">
            <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
              <CardHeader>
                <CardTitle className="text-red-600 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5" />
                  Low Stock Alerts
                </CardTitle>
                <CardDescription>Items that need immediate attention</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                  <div className="bg-yellow-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-yellow-600">45</div>
                    <div className="text-sm text-gray-600">Low Stock Items</div>
                  </div>
                  <div className="bg-red-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-red-600">12</div>
                    <div className="text-sm text-gray-600">Critical Items</div>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-gray-600">55</div>
                    <div className="text-sm text-gray-600">Out of Stock</div>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">67</div>
                    <div className="text-sm text-gray-600">Reorder Required</div>
                  </div>
                </div>

                <div className="space-y-4">
                  {lowStockItems.map((item) => (
                    <div key={item.sku} className="border border-red-200 bg-red-50 p-4 rounded-lg">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-4">
                            <div>
                              <div className="font-medium text-gray-900">{item.name} ({item.sku})</div>
                              <div className="text-sm text-gray-600">{item.category} • {item.supplier}</div>
                              <div className="text-sm text-red-600">
                                Current: {item.stock} • Min: {item.minStock} • Difference: {item.stock - item.minStock}
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-lg font-bold text-red-600">{item.price}</div>
                              <Badge variant="destructive" className="bg-red-100 text-red-800">
                                {item.stock < item.minStock ? 'High Priority' : 'Medium Priority'}
                              </Badge>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 ml-4">
                          <Button variant="outline" size="sm" className="text-orange-600">
                            <ShoppingCart className="w-4 h-4 mr-2" />
                            Reorder
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex items-center justify-center gap-4">
                  <Button className="bg-orange-600 hover:bg-orange-700">
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Create Purchase Order
                  </Button>
                  <Button variant="outline">
                    <Download className="w-4 h-4 mr-2" />
                    Generate Report
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
                <CardHeader>
                  <CardTitle>Stock Level Analysis</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                    <div className="text-center">
                      <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                      <p className="text-gray-500">Stock level chart will be displayed here</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
                <CardHeader>
                  <CardTitle>Category Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                    <div className="text-center">
                      <TrendingUp className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                      <p className="text-gray-500">Category distribution chart will be displayed here</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="products" className="mt-6">
            <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
              <CardHeader>
                <CardTitle>Product Master Management</CardTitle>
                <CardDescription>Manage product categories and master data</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <Button variant="outline" className="h-20 flex flex-col items-center justify-center">
                    <Package className="w-6 h-6 mb-2" />
                    Electronics
                  </Button>
                  <Button variant="outline" className="h-20 flex flex-col items-center justify-center">
                    <Warehouse className="w-6 h-6 mb-2" />
                    Furniture
                  </Button>
                  <Button variant="outline" className="h-20 flex flex-col items-center justify-center">
                    <DollarSign className="w-6 h-6 mb-2" />
                    Stationery
                  </Button>
                  <Button variant="outline" className="h-20 flex flex-col items-center justify-center">
                    <Settings className="w-6 h-6 mb-2" />
                    Office Supplies
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="categories" className="mt-6">
            <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
              <CardHeader>
                <CardTitle>Categories Management</CardTitle>
                <CardDescription>Organize inventory by categories</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <Package className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500">Category management interface will be implemented here</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="suppliers" className="mt-6">
            <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
              <CardHeader>
                <CardTitle>Suppliers Management</CardTitle>
                <CardDescription>Manage supplier relationships and performance</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <Warehouse className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500">Supplier management interface will be implemented here</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
