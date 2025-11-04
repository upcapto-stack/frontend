'use client'

import { useState } from 'react'
import AdminLayout from '@/components/layout/AdminLayout'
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

  const stats = {
    lowStock: alertSummary.lowStock,
    outOfStock: alertSummary.outOfStock,
    reorderRequired: alertSummary.reorderRequired,
    totalAlerts: alertSummary.totalAlerts
  }

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-6">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Low Stock Alerts</h1>
              <p className="text-gray-600 mt-2">Monitor and manage low stock items</p>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button variant="outline">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card>
            <CardContent className="p-4">
              <div className="text-sm text-gray-600">Low Stock Items</div>
              <div className="text-2xl font-bold text-orange-600">{stats.lowStock}</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-sm text-gray-600">Out of Stock</div>
              <div className="text-2xl font-bold text-red-600">{stats.outOfStock}</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-sm text-gray-600">Reorder Required</div>
              <div className="text-2xl font-bold text-yellow-600">{stats.reorderRequired}</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-sm text-gray-600">Total Alerts</div>
              <div className="text-2xl font-bold text-gray-900">{stats.totalAlerts}</div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <div className="flex gap-4">
              <input
                type="text"
                placeholder="Search items..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="flex-1 px-4 py-2 border rounded-lg"
              />
              <select
                value={filterPriority}
                onChange={(e) => setFilterPriority(e.target.value)}
                className="px-4 py-2 border rounded-lg"
              >
                <option value="all">All Priorities</option>
                <option value="Critical">Critical</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
              </select>
            </div>
          </CardContent>
        </Card>

        {/* Items Table */}
        <Card>
          <CardHeader>
            <CardTitle>Low Stock Items</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {lowStockItems
                .filter(item => {
                  const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                       item.sku.toLowerCase().includes(searchTerm.toLowerCase())
                  const matchesPriority = filterPriority === 'all' || item.priority === filterPriority
                  return matchesSearch && matchesPriority
                })
                .map((item, index) => (
                  <div key={index} className="p-4 border rounded-lg hover:bg-gray-50">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-semibold">{item.name}</div>
                        <div className="text-sm text-gray-600">SKU: {item.sku} | {item.category}</div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <div className="text-sm text-gray-600">Current Stock</div>
                          <div className="font-bold">{item.currentStock}</div>
                        </div>
                        <Badge className={item.priority === 'Critical' ? 'bg-red-100 text-red-800' : 'bg-orange-100 text-orange-800'}>
                          {item.priority}
                        </Badge>
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}