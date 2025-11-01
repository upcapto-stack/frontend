'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  TrendingUp, 
  Users, 
  Target, 
  DollarSign, 
  Calendar, 
  BarChart3, 
  FileText, 
  CheckCircle, 
  Eye,
  Settings,
  Bell,
  Menu,
  X,
  Home,
  Plus,
  Edit,
  Search,
  Filter,
  Download,
  Upload,
  RefreshCw,
  Activity,
  Award,
  Briefcase,
  Clock,
  AlertCircle,
  ArrowUpRight,
  ArrowDownRight,
  ShoppingCart,
  Package
} from 'lucide-react'

export default function StoreManagerDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('overview')

  // Mock data for store manager metrics
  const storeStats = {
    dailySales: 8500,
    monthlyTarget: 250000,
    achievementRate: 85,
    activeStaff: 12,
    inventoryValue: 450000,
    lowStockItems: 8,
    customerSatisfaction: 4.3,
    avgTransactionValue: 45
  }

  const pendingTasks = [
    { id: 1, task: 'Restock Shelves', department: 'Electronics', priority: 'high', dueDate: '2024-01-20' },
    { id: 2, task: 'Staff Training', department: 'All', priority: 'medium', dueDate: '2024-01-18' },
    { id: 3, task: 'Inventory Count', department: 'All', priority: 'high', dueDate: '2024-01-17' },
    { id: 4, task: 'Update Pricing', department: 'Fashion', priority: 'low', dueDate: '2024-01-25' }
  ]

  const recentActivities = [
    { id: 1, activity: 'Sale Completed', customer: 'John Smith', amount: 150, type: 'sale', date: '2024-01-15' },
    { id: 2, activity: 'Inventory Updated', item: 'Laptop Dell XPS', quantity: 5, type: 'inventory', date: '2024-01-14' },
    { id: 3, activity: 'Staff Scheduled', employee: 'Sarah Johnson', shift: 'Morning', type: 'staff', date: '2024-01-13' },
    { id: 4, activity: 'Customer Complaint Resolved', customer: 'Mike Wilson', issue: 'Return', type: 'service', date: '2024-01-12' }
  ]

  const departmentPerformance = [
    { department: 'Electronics', sales: 125000, target: 150000, achievement: 83 },
    { department: 'Fashion', sales: 85000, target: 100000, achievement: 85 },
    { department: 'Home & Garden', sales: 65000, target: 80000, achievement: 81 },
    { department: 'Sports', sales: 45000, target: 60000, achievement: 75 }
  ]

  const handleBell = () => {
    console.log('Notifications clicked')
  }

  const handleEye = () => {
    console.log('View details clicked')
  }

  const handleCheckCircle = () => {
    console.log('Approve clicked')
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
              <h1 className="text-xl font-semibold text-gray-900">Store Manager Dashboard</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" onClick={handleBell} className="relative">
                <Bell className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  {storeStats.lowStockItems}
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
            <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab('sales')}>
              <TrendingUp className="h-4 w-4 mr-2" />
              Sales
            </Button>
            <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab('inventory')}>
              <Package className="h-4 w-4 mr-2" />
              Inventory
            </Button>
            <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab('staff')}>
              <Users className="h-4 w-4 mr-2" />
              Staff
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
              <TabsTrigger value="sales">Sales</TabsTrigger>
              <TabsTrigger value="inventory">Inventory</TabsTrigger>
              <TabsTrigger value="staff">Staff</TabsTrigger>
              <TabsTrigger value="reports">Reports</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              {/* Key Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Daily Sales</CardTitle>
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">${storeStats.dailySales.toLocaleString()}</div>
                    <p className="text-xs text-muted-foreground">
                      <span className="text-green-600">+8.2%</span> from yesterday
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Achievement Rate</CardTitle>
                    <Target className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{storeStats.achievementRate}%</div>
                    <p className="text-xs text-muted-foreground">
                      <span className="text-green-600">+3.1%</span> from last month
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Active Staff</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{storeStats.activeStaff}</div>
                    <p className="text-xs text-muted-foreground">
                      <span className="text-green-600">+1</span> new hire
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Customer Satisfaction</CardTitle>
                    <Award className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{storeStats.customerSatisfaction}/5</div>
                    <p className="text-xs text-muted-foreground">
                      <span className="text-green-600">+0.2</span> from last week
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                  <CardDescription>Common store management tasks</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <Button className="flex flex-col items-center p-4 h-auto">
                      <Plus className="h-6 w-6 mb-2" />
                      <span className="text-sm">New Sale</span>
                    </Button>
                    <Button className="flex flex-col items-center p-4 h-auto">
                      <Package className="h-6 w-6 mb-2" />
                      <span className="text-sm">Check Inventory</span>
                    </Button>
                    <Button className="flex flex-col items-center p-4 h-auto">
                      <Users className="h-6 w-6 mb-2" />
                      <span className="text-sm">Schedule Staff</span>
                    </Button>
                    <Button className="flex flex-col items-center p-4 h-auto">
                      <BarChart3 className="h-6 w-6 mb-2" />
                      <span className="text-sm">View Reports</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Pending Tasks */}
              <Card>
                <CardHeader>
                  <CardTitle>Pending Tasks</CardTitle>
                  <CardDescription>Tasks requiring your attention</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {pendingTasks.map((task) => (
                      <div key={task.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className={`p-2 rounded-lg ${task.priority === 'high' ? 'bg-red-100' : task.priority === 'medium' ? 'bg-yellow-100' : 'bg-green-100'}`}>
                            <AlertCircle className={`h-4 w-4 ${task.priority === 'high' ? 'text-red-600' : task.priority === 'medium' ? 'text-yellow-600' : 'text-green-600'}`} />
                          </div>
                          <div>
                            <p className="font-medium">{task.task}</p>
                            <p className="text-sm text-gray-600">{task.department}</p>
                            <p className="text-xs text-gray-500">Due: {task.dueDate}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge variant={task.priority === 'high' ? 'destructive' : task.priority === 'medium' ? 'secondary' : 'default'}>
                            {task.priority}
                          </Badge>
                          <Button size="sm" onClick={handleEye}>
                            <Eye className="h-4 w-4 mr-1" />
                            View
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Recent Activities */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Activities</CardTitle>
                  <CardDescription>Latest store activities</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentActivities.map((activity) => (
                      <div key={activity.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className={`p-2 rounded-lg ${activity.type === 'sale' ? 'bg-green-100' : activity.type === 'inventory' ? 'bg-blue-100' : activity.type === 'staff' ? 'bg-purple-100' : 'bg-orange-100'}`}>
                            {activity.type === 'sale' ? (
                              <ShoppingCart className="h-4 w-4 text-green-600" />
                            ) : activity.type === 'inventory' ? (
                              <Package className="h-4 w-4 text-blue-600" />
                            ) : activity.type === 'staff' ? (
                              <Users className="h-4 w-4 text-purple-600" />
                            ) : (
                              <Award className="h-4 w-4 text-orange-600" />
                            )}
                          </div>
                          <div>
                            <p className="font-medium">{activity.activity}</p>
                            <p className="text-sm text-gray-600">{activity.customer || activity.item || activity.employee}</p>
                            <p className="text-xs text-gray-500">{activity.date}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          {activity.amount && (
                            <p className="font-medium text-green-600">${activity.amount}</p>
                          )}
                          {activity.quantity && (
                            <p className="text-sm text-gray-600">{activity.quantity} units</p>
                          )}
                          <Badge variant="outline">
                            {activity.type}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Department Performance */}
              <Card>
                <CardHeader>
                  <CardTitle>Department Performance</CardTitle>
                  <CardDescription>Sales performance by department</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {departmentPerformance.map((dept) => (
                      <div key={dept.department} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className="p-2 bg-blue-100 rounded-lg">
                            <Package className="h-4 w-4 text-blue-600" />
                          </div>
                          <div>
                            <p className="font-medium">{dept.department}</p>
                            <p className="text-sm text-gray-600">${dept.sales.toLocaleString()} / ${dept.target.toLocaleString()}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">{dept.achievement}%</p>
                          <div className="w-20 bg-gray-200 rounded-full h-2 mt-1">
                            <div 
                              className={`h-2 rounded-full ${dept.achievement > 80 ? 'bg-green-500' : dept.achievement > 60 ? 'bg-yellow-500' : 'bg-red-500'}`}
                              style={{ width: `${dept.achievement}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Other tabs would contain similar structured content */}
            <TabsContent value="sales" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Sales Management</CardTitle>
                  <CardDescription>Manage sales and transactions</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Sales management interface would go here...</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="inventory" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Inventory Management</CardTitle>
                  <CardDescription>Manage store inventory and stock</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Inventory management interface would go here...</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="staff" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Staff Management</CardTitle>
                  <CardDescription>Manage store staff and schedules</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Staff management interface would go here...</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="reports" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Store Reports</CardTitle>
                  <CardDescription>Generate and view store reports</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Store reports interface would go here...</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="settings" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Store Settings</CardTitle>
                  <CardDescription>Configure store settings</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Store settings interface would go here...</p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  )
}
