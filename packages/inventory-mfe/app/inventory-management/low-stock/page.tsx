'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  AlertTriangle, 
  ShoppingCart, 
  Download, 
  RefreshCw, 
  Mail, 
  Bell,
  TrendingDown,
  Package,
  ArrowLeft,
  Filter,
  Search,
  Eye,
  Edit
} from 'lucide-react'

export default function LowStockAlerts() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterPriority, setFilterPriority] = useState('all')

  // Mock data for low stock items
  const lowStockItems = [
    {
      sku: 'MOU001',
      name: 'Wireless Mouse',
      category: 'Electronics',
      currentStock: 5,
      minStock: 20,
      difference: -15,
      priority: 'High',
      price: '₹500',
      supplier: 'Tech Solutions Ltd',
      lastOrdered: '2024-01-15',
      reorderQty: 50,
      location: 'Warehouse A'
    },
    {
      sku: 'KEY001',
      name: 'Mechanical Keyboard',
      category: 'Electronics',
      currentStock: 0,
      minStock: 10,
      difference: -10,
      priority: 'Critical',
      price: '₹2,000',
      supplier: 'Tech Solutions Ltd',
      lastOrdered: '2024-01-10',
      reorderQty: 25,
      location: 'Warehouse A'
    },
    {
      sku: 'CAB001',
      name: 'USB Cable',
      category: 'Electronics',
      currentStock: 8,
      minStock: 15,
      difference: -7,
      priority: 'Medium',
      price: '₹200',
      supplier: 'Office Supplies Co',
      lastOrdered: '2024-01-20',
      reorderQty: 100,
      location: 'Warehouse B'
    },
    {
      sku: 'ADP001',
      name: 'Power Adapter',
      category: 'Electronics',
      currentStock: 12,
      minStock: 20,
      difference: -8,
      priority: 'Medium',
      price: '₹1,500',
      supplier: 'Tech Solutions Ltd',
      lastOrdered: '2024-01-18',
      reorderQty: 30,
      location: 'Warehouse A'
    },
    {
      sku: 'HDD001',
      name: 'External HDD 1TB',
      category: 'Electronics',
      currentStock: 3,
      minStock: 10,
      difference: -7,
      priority: 'High',
      price: '₹5,000',
      supplier: 'Electronics Hub',
      lastOrdered: '2024-01-12',
      reorderQty: 20,
      location: 'Warehouse A'
    },
    {
      sku: 'PAP001',
      name: 'A4 Paper Ream',
      category: 'Stationery',
      currentStock: 15,
      minStock: 25,
      difference: -10,
      priority: 'Medium',
      price: '₹300',
      supplier: 'Office Supplies Co',
      lastOrdered: '2024-01-22',
      reorderQty: 50,
      location: 'Warehouse B'
    },
    {
      sku: 'PEN001',
      name: 'Blue Ink Pen',
      category: 'Stationery',
      currentStock: 0,
      minStock: 50,
      difference: -50,
      priority: 'Critical',
      price: '₹10',
      supplier: 'Office Supplies Co',
      lastOrdered: '2024-01-08',
      reorderQty: 200,
      location: 'Warehouse B'
    }
  ]

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'Critical':
        return <Badge variant="destructive" className="bg-red-100 text-red-800">🔴 Critical</Badge>
      case 'High':
        return <Badge variant="destructive" className="bg-red-100 text-red-800">🔴 High</Badge>
      case 'Medium':
        return <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">🟡 Medium</Badge>
      default:
        return <Badge variant="secondary">{priority}</Badge>
    }
  }

  const filteredItems = lowStockItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        item.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        item.category.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesFilter = filterPriority === 'all' || item.priority.toLowerCase() === filterPriority.toLowerCase()
    
    return matchesSearch && matchesFilter
  })

  const alertSummary = {
    lowStock: lowStockItems.filter(item => item.priority === 'Medium').length,
    critical: lowStockItems.filter(item => item.priority === 'Critical').length,
    outOfStock: lowStockItems.filter(item => item.currentStock === 0).length,
    reorderRequired: lowStockItems.length,
    totalAlerts: lowStockItems.length
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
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
                <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center shadow-lg">
                  <AlertTriangle className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-red-600">LOW STOCK ALERTS</span>
                  <div className="w-2 h-2 bg-red-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4">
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
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        {/* Alert Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Low Stock</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">{alertSummary.lowStock}</div>
              <p className="text-xs text-gray-600">Items below minimum</p>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Critical</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{alertSummary.critical}</div>
              <p className="text-xs text-gray-600">Urgent attention</p>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Out of Stock</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{alertSummary.outOfStock}</div>
              <p className="text-xs text-gray-600">Zero inventory</p>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Reorder Required</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{alertSummary.reorderRequired}</div>
              <p className="text-xs text-gray-600">Need restocking</p>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Total Alerts</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-600">{alertSummary.totalAlerts}</div>
              <p className="text-xs text-gray-600">All alerts</p>
            </CardContent>
          </Card>
        </div>

        {/* Low Stock Items */}
        <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-red-600 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5" />
                  Low Stock Items
                </CardTitle>
                <CardDescription>Items that need immediate attention and restocking</CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm">
                  <Mail className="w-4 h-4 mr-2" />
                  Send Alerts
                </Button>
                <Button variant="outline" size="sm">
                  <Bell className="w-4 h-4 mr-2" />
                  Notify Suppliers
                </Button>
                <Button className="bg-red-600 hover:bg-red-700">
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Create Purchase Order
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* Search and Filter */}
              <div className="flex items-center gap-4 mb-6">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Search by SKU, name, category..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  />
                </div>
                <select
                  value={filterPriority}
                  onChange={(e) => setFilterPriority(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                >
                  <option value="all">All Priorities</option>
                  <option value="critical">Critical</option>
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                </select>
              </div>

              {/* Low Stock Items List */}
              <div className="space-y-4">
                {filteredItems.map((item) => (
                  <div 
                    key={item.sku} 
                    className={`border rounded-lg p-4 ${
                      item.priority === 'Critical' 
                        ? 'border-red-300 bg-red-50' 
                        : item.priority === 'High'
                        ? 'border-red-200 bg-red-25'
                        : 'border-yellow-200 bg-yellow-50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-4 mb-2">
                          <div>
                            <div className="font-medium text-gray-900 flex items-center gap-2">
                              {item.name}
                              <span className="text-sm text-gray-500">({item.sku})</span>
                            </div>
                            <div className="text-sm text-gray-600">
                              {item.category} • {item.supplier} • {item.location}
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-bold text-gray-900">{item.price}</div>
                            <div className="text-sm text-gray-600">
                              Last Ordered: {item.lastOrdered}
                            </div>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-3">
                          <div className="text-center">
                            <div className="text-sm text-gray-600">Current Stock</div>
                            <div className={`text-lg font-bold ${
                              item.currentStock === 0 ? 'text-red-600' : 'text-yellow-600'
                            }`}>
                              {item.currentStock}
                            </div>
                          </div>
                          <div className="text-center">
                            <div className="text-sm text-gray-600">Min Stock</div>
                            <div className="text-lg font-bold text-gray-900">{item.minStock}</div>
                          </div>
                          <div className="text-center">
                            <div className="text-sm text-gray-600">Difference</div>
                            <div className={`text-lg font-bold ${
                              item.difference < 0 ? 'text-red-600' : 'text-green-600'
                            }`}>
                              {item.difference}
                            </div>
                          </div>
                          <div className="text-center">
                            <div className="text-sm text-gray-600">Reorder Qty</div>
                            <div className="text-lg font-bold text-blue-600">{item.reorderQty}</div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2 ml-4">
                        <div className="text-right">
                          {getPriorityBadge(item.priority)}
                        </div>
                        <div className="flex flex-col gap-2">
                          <Button variant="outline" size="sm">
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="text-orange-600 border-orange-300 hover:bg-orange-50"
                          >
                            <ShoppingCart className="w-4 h-4 mr-1" />
                            Reorder
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-center gap-4 mt-8">
                <Button className="bg-red-600 hover:bg-red-700">
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Create Purchase Order
                </Button>
                <Button variant="outline">
                  <Mail className="w-4 h-4 mr-2" />
                  Notify Suppliers
                </Button>
                <Button variant="outline">
                  <Download className="w-4 h-4 mr-2" />
                  Generate Report
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
