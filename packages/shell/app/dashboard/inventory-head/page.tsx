'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Package, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle, 
  Eye,
  Settings,
  Bell,
  Menu,
  X,
  Home,
  Warehouse,
  Truck,
  BarChart3,
  FileText,
  Search,
  Plus,
  Edit,
  Trash2,
  Filter,
  Download,
  Upload,
  RefreshCw,
  Activity,
  Target,
  Clock,
  DollarSign
} from 'lucide-react'

export default function InventoryHeadDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('overview')

  // Mock data for inventory metrics
  const inventoryStats = {
    totalItems: 15420,
    lowStockItems: 45,
    outOfStockItems: 12,
    totalValue: 1250000,
    monthlyMovements: 2850,
    accuracyRate: 98.5,
    turnoverRate: 6.2,
    carryingCost: 45000
  }

  const lowStockAlerts = [
    { id: 1, item: 'Laptop Dell XPS 13', currentStock: 3, minStock: 10, category: 'Electronics', urgency: 'high' },
    { id: 2, item: 'Office Chair Ergonomic', currentStock: 5, minStock: 15, category: 'Furniture', urgency: 'medium' },
    { id: 3, item: 'Printer Paper A4', currentStock: 2, minStock: 20, category: 'Office Supplies', urgency: 'high' },
    { id: 4, item: 'Coffee Machine', currentStock: 1, minStock: 5, category: 'Appliances', urgency: 'high' }
  ]

  const recentMovements = [
    { id: 1, item: 'Laptop Dell XPS 13', type: 'outbound', quantity: 2, reason: 'Employee Assignment', date: '2024-01-15' },
    { id: 2, item: 'Office Chair Ergonomic', type: 'inbound', quantity: 10, reason: 'Purchase Order', date: '2024-01-14' },
    { id: 3, item: 'Printer Paper A4', type: 'outbound', quantity: 5, reason: 'Department Request', date: '2024-01-13' },
    { id: 4, item: 'Coffee Machine', type: 'transfer', quantity: 1, reason: 'Office Relocation', date: '2024-01-12' }
  ]

  const categoryOverview = [
    { category: 'Electronics', items: 1250, value: 450000, turnover: 8.2 },
    { category: 'Furniture', items: 320, value: 180000, turnover: 2.1 },
    { category: 'Office Supplies', items: 850, value: 25000, turnover: 12.5 },
    { category: 'Appliances', items: 45, value: 95000, turnover: 3.8 }
  ]

  const handleBell = () => {
    console.log('Notifications clicked')
  }

  const handleEye = () => {
    console.log('View details clicked')
  }

  const handlePlus = () => {
    console.log('Add item clicked')
  }

  const handleSettings = () => {
    console.log('Settings clicked')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Button
                variant="ghost"
                size="sm"
                className="mr-2 lg:hidden"
                onClick={() => setSidebarOpen(!sidebarOpen)}
              >
                {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
              <h1 className="text-xl font-semibold text-gray-900">Inventory Head Dashboard</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" onClick={handleBell} className="relative">
                <Bell className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  {inventoryStats.lowStockItems + inventoryStats.outOfStockItems}
                </span>
              </Button>
              <div className="h-8 w-8 bg-gradient-to-r from-teal-500 to-teal-600 rounded-full flex items-center justify-center">
                <Package className="h-4 w-4 text-white" />
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className={`${sidebarOpen ? 'block' : 'hidden'} lg:block lg:w-64 bg-white shadow-sm`}>
          <nav className="p-4 space-y-2">
            <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab('overview')}>
              <Home className="h-4 w-4 mr-2" />
              Overview
            </Button>
            <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab('items')}>
              <Package className="h-4 w-4 mr-2" />
              Items
            </Button>
            <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab('movements')}>
              <Truck className="h-4 w-4 mr-2" />
              Movements
            </Button>
            <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab('warehouses')}>
              <Warehouse className="h-4 w-4 mr-2" />
              Warehouses
            </Button>
            <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab('reports')}>
              <BarChart3 className="h-4 w-4 mr-2" />
              Reports
            </Button>
            <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab('settings')}>
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-6">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="items">Items</TabsTrigger>
              <TabsTrigger value="movements">Movements</TabsTrigger>
              <TabsTrigger value="warehouses">Warehouses</TabsTrigger>
              <TabsTrigger value="reports">Reports</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              {/* Key Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Items</CardTitle>
                    <Package className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{inventoryStats.totalItems.toLocaleString()}</div>
                    <p className="text-xs text-muted-foreground">
                      <span className="text-green-600">+2.1%</span> from last month
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Value</CardTitle>
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">${inventoryStats.totalValue.toLocaleString()}</div>
                    <p className="text-xs text-muted-foreground">
                      <span className="text-green-600">+5.3%</span> from last month
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Accuracy Rate</CardTitle>
                    <Target className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{inventoryStats.accuracyRate}%</div>
                    <p className="text-xs text-muted-foreground">
                      <span className="text-green-600">+0.2%</span> from last month
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Turnover Rate</CardTitle>
                    <RefreshCw className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{inventoryStats.turnoverRate}x</div>
                    <p className="text-xs text-muted-foreground">
                      <span className="text-green-600">+0.3x</span> from last month
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                  <CardDescription>Common inventory management tasks</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <Button className="flex flex-col items-center p-4 h-auto">
                      <Plus className="h-6 w-6 mb-2" />
                      <span className="text-sm">Add Item</span>
                    </Button>
                    <Button className="flex flex-col items-center p-4 h-auto">
                      <Truck className="h-6 w-6 mb-2" />
                      <span className="text-sm">Stock Movement</span>
                    </Button>
                    <Button className="flex flex-col items-center p-4 h-auto">
                      <Search className="h-6 w-6 mb-2" />
                      <span className="text-sm">Search Items</span>
                    </Button>
                    <Button className="flex flex-col items-center p-4 h-auto">
                      <BarChart3 className="h-6 w-6 mb-2" />
                      <span className="text-sm">Inventory Report</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Low Stock Alerts */}
              <Card>
                <CardHeader>
                  <CardTitle>Low Stock Alerts</CardTitle>
                  <CardDescription>Items requiring immediate attention</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {lowStockAlerts.map((alert) => (
                      <div key={alert.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className={`p-2 rounded-lg ${alert.urgency === 'high' ? 'bg-red-100' : 'bg-yellow-100'}`}>
                            <AlertTriangle className={`h-4 w-4 ${alert.urgency === 'high' ? 'text-red-600' : 'text-yellow-600'}`} />
                          </div>
                          <div>
                            <p className="font-medium">{alert.item}</p>
                            <p className="text-sm text-gray-600">{alert.category} • Stock: {alert.currentStock}</p>
                            <p className="text-xs text-gray-500">Min Required: {alert.minStock}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge variant={alert.urgency === 'high' ? 'destructive' : 'secondary'}>
                            {alert.urgency}
                          </Badge>
                          <Button size="sm" onClick={handlePlus}>
                            <Plus className="h-4 w-4 mr-1" />
                            Reorder
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Recent Movements */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Movements</CardTitle>
                  <CardDescription>Latest inventory activities</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentMovements.map((movement) => (
                      <div key={movement.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className={`p-2 rounded-lg ${movement.type === 'inbound' ? 'bg-green-100' : movement.type === 'outbound' ? 'bg-red-100' : 'bg-blue-100'}`}>
                            {movement.type === 'inbound' ? (
                              <TrendingUp className="h-4 w-4 text-green-600" />
                            ) : movement.type === 'outbound' ? (
                              <TrendingUp className="h-4 w-4 text-red-600 rotate-180" />
                            ) : (
                              <Truck className="h-4 w-4 text-blue-600" />
                            )}
                          </div>
                          <div>
                            <p className="font-medium">{movement.item}</p>
                            <p className="text-sm text-gray-600">{movement.reason}</p>
                            <p className="text-xs text-gray-500">{movement.date}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">{movement.quantity} units</p>
                          <Badge variant={movement.type === 'inbound' ? 'default' : movement.type === 'outbound' ? 'destructive' : 'secondary'}>
                            {movement.type}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Category Overview */}
              <Card>
                <CardHeader>
                  <CardTitle>Category Overview</CardTitle>
                  <CardDescription>Inventory breakdown by category</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {categoryOverview.map((category) => (
                      <div key={category.category} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className="p-2 bg-blue-100 rounded-lg">
                            <Package className="h-4 w-4 text-blue-600" />
                          </div>
                          <div>
                            <p className="font-medium">{category.category}</p>
                            <p className="text-sm text-gray-600">{category.items} items</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">${category.value.toLocaleString()}</p>
                          <p className="text-sm text-gray-600">Turnover: {category.turnover}x</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Other tabs would contain similar structured content */}
            <TabsContent value="items" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Item Management</CardTitle>
                  <CardDescription>Manage all inventory items</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Item management interface would go here...</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="movements" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Movement Tracking</CardTitle>
                  <CardDescription>Track all inventory movements</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Movement tracking interface would go here...</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="warehouses" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Warehouse Management</CardTitle>
                  <CardDescription>Manage warehouse locations and layouts</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Warehouse management interface would go here...</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="reports" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Inventory Reports</CardTitle>
                  <CardDescription>Generate and view inventory reports</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Inventory reports interface would go here...</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="settings" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Inventory Settings</CardTitle>
                  <CardDescription>Configure inventory module settings</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Inventory settings interface would go here...</p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  )
}
