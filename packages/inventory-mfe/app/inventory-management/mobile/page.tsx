'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Search, 
  Plus, 
  BarChart3, 
  Menu,
  Filter,
  Download,
  RefreshCw,
  ArrowLeft,
  Package,
  AlertTriangle,
  TrendingUp,
  DollarSign,
  MapPin,
  Eye,
  Edit,
  MoreVertical
} from 'lucide-react'

export default function MobileInventoryDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [showFilters, setShowFilters] = useState(false)

  // Mock data for mobile view
  const inventoryItems = [
    {
      sku: 'LAP001',
      name: 'Dell Laptop XPS 13',
      category: 'Electronics',
      stock: 45,
      price: '₹65K',
      status: 'In Stock',
      location: 'Warehouse A'
    },
    {
      sku: 'CHR001',
      name: 'Office Chair',
      category: 'Furniture',
      stock: 120,
      price: '₹8K',
      status: 'In Stock',
      location: 'Warehouse B'
    },
    {
      sku: 'KEY001',
      name: 'Mechanical Keyboard',
      category: 'Electronics',
      stock: 0,
      price: '₹2K',
      status: 'Out of Stock',
      location: 'Warehouse A'
    },
    {
      sku: 'MOU001',
      name: 'Wireless Mouse',
      category: 'Electronics',
      stock: 5,
      price: '₹500',
      status: 'Low Stock',
      location: 'Warehouse A'
    }
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'In Stock':
        return <Badge variant="secondary" className="bg-green-100 text-green-800 text-xs">🟢 In</Badge>
      case 'Low Stock':
        return <Badge variant="secondary" className="bg-yellow-100 text-yellow-800 text-xs">🟡 Low</Badge>
      case 'Out of Stock':
        return <Badge variant="destructive" className="bg-red-100 text-red-800 text-xs">🔴 Out</Badge>
      default:
        return <Badge variant="secondary" className="text-xs">{status}</Badge>
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Mobile Header */}
      <div className="bg-white/90 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm">
                <ArrowLeft className="w-4 h-4" />
              </Button>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                  <Package className="w-4 h-4 text-white" />
                </div>
                <span className="text-lg font-bold text-green-600">INVENTORY</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <Search className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="sm">
                <Filter className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="sm">
                <Menu className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Tabs */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-16 z-40">
        <div className="flex overflow-x-auto">
          {[
            { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
            { id: 'items', label: 'Items', icon: Package },
            { id: 'alerts', label: 'Alerts', icon: AlertTriangle },
            { id: 'analytics', label: 'Analytics', icon: TrendingUp }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-3 whitespace-nowrap border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-green-600 text-green-600 bg-green-50'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              <span className="text-sm font-medium">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Mobile Content */}
      <div className="p-4 space-y-4">
        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <div className="space-y-4">
            {/* Summary Cards */}
            <div className="grid grid-cols-2 gap-3">
              <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-sm">
                <CardContent className="p-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900">1,350</div>
                    <div className="text-xs text-gray-600">Total Items</div>
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-sm">
                <CardContent className="p-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">1,250</div>
                    <div className="text-xs text-gray-600">In Stock</div>
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-sm">
                <CardContent className="p-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-yellow-600">45</div>
                    <div className="text-xs text-gray-600">Low Stock</div>
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-sm">
                <CardContent className="p-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-red-600">55</div>
                    <div className="text-xs text-gray-600">Out of Stock</div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="grid grid-cols-2 gap-3">
                  <Button className="bg-green-600 hover:bg-green-700 h-12">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Item
                  </Button>
                  <Button variant="outline" className="h-12">
                    <BarChart3 className="w-4 h-4 mr-2" />
                    Analytics
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Items Tab */}
        {activeTab === 'items' && (
          <div className="space-y-3">
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search items..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>

            {/* Inventory Items */}
            <div className="space-y-3">
              {inventoryItems.map((item) => (
                <Card key={item.sku} className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-sm">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="font-medium text-gray-900 text-sm">{item.name}</div>
                          {getStatusBadge(item.status)}
                        </div>
                        <div className="text-xs text-gray-500 mb-2">
                          {item.sku} • {item.category} • {item.location}
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="text-sm font-bold text-gray-900">{item.price}</div>
                          <div className="text-xs text-gray-600">Stock: {item.stock}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 ml-3">
                        <Button variant="outline" size="sm" className="h-8 w-8 p-0">
                          <Eye className="w-3 h-3" />
                        </Button>
                        <Button variant="outline" size="sm" className="h-8 w-8 p-0">
                          <Edit className="w-3 h-3" />
                        </Button>
                        <Button variant="outline" size="sm" className="h-8 w-8 p-0">
                          <MoreVertical className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Load More */}
            <Button variant="outline" className="w-full">
              Load More Items
            </Button>
          </div>
        )}

        {/* Alerts Tab */}
        {activeTab === 'alerts' && (
          <div className="space-y-3">
            {/* Alert Summary */}
            <div className="grid grid-cols-3 gap-3">
              <Card className="bg-yellow-50 border-yellow-200">
                <CardContent className="p-3 text-center">
                  <div className="text-lg font-bold text-yellow-600">45</div>
                  <div className="text-xs text-yellow-700">Low Stock</div>
                </CardContent>
              </Card>
              <Card className="bg-red-50 border-red-200">
                <CardContent className="p-3 text-center">
                  <div className="text-lg font-bold text-red-600">12</div>
                  <div className="text-xs text-red-700">Critical</div>
                </CardContent>
              </Card>
              <Card className="bg-gray-50 border-gray-200">
                <CardContent className="p-3 text-center">
                  <div className="text-lg font-bold text-gray-600">55</div>
                  <div className="text-xs text-gray-700">Out of Stock</div>
                </CardContent>
              </Card>
            </div>

            {/* Alert Items */}
            <div className="space-y-3">
              {inventoryItems.filter(item => item.status !== 'In Stock').map((item) => (
                <Card key={item.sku} className={`bg-white/80 backdrop-blur-sm border shadow-sm ${
                  item.status === 'Out of Stock' ? 'border-red-200 bg-red-50' : 'border-yellow-200 bg-yellow-50'
                }`}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="font-medium text-gray-900 text-sm">{item.name}</div>
                          {getStatusBadge(item.status)}
                        </div>
                        <div className="text-xs text-gray-500 mb-2">
                          {item.sku} • {item.category}
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="text-sm font-bold text-gray-900">{item.price}</div>
                          <div className="text-xs text-gray-600">Stock: {item.stock}</div>
                        </div>
                      </div>
                      <Button variant="outline" size="sm" className="text-orange-600 border-orange-300">
                        Reorder
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Analytics Tab */}
        {activeTab === 'analytics' && (
          <div className="space-y-4">
            {/* Analytics Cards */}
            <div className="grid grid-cols-2 gap-3">
              <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-sm">
                <CardContent className="p-4">
                  <div className="text-center">
                    <DollarSign className="w-6 h-6 text-green-600 mx-auto mb-2" />
                    <div className="text-lg font-bold text-gray-900">₹45.2L</div>
                    <div className="text-xs text-gray-600">Total Value</div>
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-sm">
                <CardContent className="p-4">
                  <div className="text-center">
                    <TrendingUp className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                    <div className="text-lg font-bold text-gray-900">+5%</div>
                    <div className="text-xs text-gray-600">Growth</div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Category Distribution */}
            <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Category Distribution</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                      <span className="text-sm text-gray-700">Electronics</span>
                    </div>
                    <span className="text-sm font-bold text-gray-900">48%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <span className="text-sm text-gray-700">Furniture</span>
                    </div>
                    <span className="text-sm font-bold text-gray-900">30%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                      <span className="text-sm text-gray-700">Stationery</span>
                    </div>
                    <span className="text-sm font-bold text-gray-900">15%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                      <span className="text-sm text-gray-700">Office Supplies</span>
                    </div>
                    <span className="text-sm font-bold text-gray-900">7%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Location Analysis */}
            <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Location Analysis</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-blue-600" />
                      <span className="text-sm text-gray-700">Warehouse A</span>
                    </div>
                    <span className="text-sm font-bold text-gray-900">650 items</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-green-600" />
                      <span className="text-sm text-gray-700">Warehouse B</span>
                    </div>
                    <span className="text-sm font-bold text-gray-900">450 items</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-purple-600" />
                      <span className="text-sm text-gray-700">Main Office</span>
                    </div>
                    <span className="text-sm font-bold text-gray-900">250 items</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-sm border-t border-gray-200/20 z-50">
        <div className="flex items-center justify-around py-2">
          <Button variant="ghost" size="sm" className="flex flex-col items-center gap-1">
            <BarChart3 className="w-5 h-5" />
            <span className="text-xs">Dashboard</span>
          </Button>
          <Button variant="ghost" size="sm" className="flex flex-col items-center gap-1">
            <Package className="w-5 h-5" />
            <span className="text-xs">Items</span>
          </Button>
          <Button variant="ghost" size="sm" className="flex flex-col items-center gap-1">
            <AlertTriangle className="w-5 h-5" />
            <span className="text-xs">Alerts</span>
          </Button>
          <Button variant="ghost" size="sm" className="flex flex-col items-center gap-1">
            <TrendingUp className="w-5 h-5" />
            <span className="text-xs">Analytics</span>
          </Button>
        </div>
      </div>

      {/* Bottom padding for fixed navigation */}
      <div className="h-16"></div>
    </div>
  )
}
