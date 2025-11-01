'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Store,
  ShoppingCart,
  Package,
  Users,
  DollarSign,
  TrendingUp,
  BarChart3,
  Settings,
  Bell,
  Search,
  Menu,
  X,
  Clock,
  Calendar,
  FileText,
  Target,
  Award,
  BookOpen,
  Shield,
  Briefcase,
  UserCheck,
  Zap,
  Star,
  CheckCircle,
  AlertCircle,
  Plus,
  Eye,
  Edit,
  Trash2,
  Download,
  Upload,
  Filter,
  MoreHorizontal,
  UserPlus,
  UserMinus,
  Building,
  PieChart,
  LineChart,
  BarChart,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  Activity,
  Database,
  Server,
  Globe,
  Lock,
  GraduationCap,
  Heart,
  Briefcase as BriefcaseIcon,
  Calendar as CalendarIcon,
  CreditCard,
  PieChart as PieChartIcon,
  LineChart as LineChartIcon,
  CheckIn,
  CheckOut,
  Home,
  MapPin,
  Phone,
  Mail,
  Settings as SettingsIcon,
  LogOut,
  ShoppingBag,
  Receipt,
  Percent,
  Star as StarIcon,
  ThumbsUp,
  MessageSquare,
  PhoneCall,
  Mail as MailIcon,
  MapPin as MapPinIcon,
  Box,
  Truck,
  AlertTriangle,
  RefreshCw,
  Scan,
  QrCode
} from 'lucide-react';

export default function StoreStaffDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Mock data - in real app, this would come from API
  const storeStats = {
    name: 'Lisa Brown',
    employeeId: 'STR004',
    department: 'Store Operations',
    position: 'Store Associate',
    manager: 'Mike Wilson',
    storeName: 'Downtown Store',
    storeId: 'ST001',
    todaySales: 18500,
    todayTransactions: 45,
    customersServed: 67,
    inventoryItems: 1250,
    lowStockItems: 12,
    pendingOrders: 8,
    completedOrders: 37,
    storeRating: 4.7,
    shiftStart: '09:00 AM',
    shiftEnd: '06:00 PM'
  };

  const recentActivities = [
    {
      id: 1,
      type: 'sale',
      message: 'Sale completed: ₹1,850 - Electronics',
      time: '10 minutes ago',
      customer: 'Walk-in Customer',
      icon: ShoppingCart,
      color: 'text-green-600'
    },
    {
      id: 2,
      type: 'inventory',
      message: 'Low stock alert: iPhone 15 Pro',
      time: '25 minutes ago',
      customer: 'System Alert',
      icon: AlertTriangle,
      color: 'text-yellow-600'
    },
    {
      id: 3,
      type: 'customer',
      message: 'Customer inquiry: Product availability',
      time: '45 minutes ago',
      customer: 'John Doe',
      icon: Users,
      color: 'text-blue-600'
    },
    {
      id: 4,
      type: 'order',
      message: 'Order #ST-1234 ready for pickup',
      time: '1 hour ago',
      customer: 'Sarah Johnson',
      icon: Package,
      color: 'text-purple-600'
    }
  ];

  const todayMetrics = [
    { name: 'Today\'s Sales', value: '₹18,500', change: '+12%', trend: 'up' },
    { name: 'Transactions', value: 45, change: '+8', trend: 'up' },
    { name: 'Customers Served', value: 67, change: '+15', trend: 'up' },
    { name: 'Store Rating', value: '4.7/5', change: '+0.2', trend: 'up' }
  ];

  const inventoryAlerts = [
    { id: 1, product: 'iPhone 15 Pro', currentStock: 3, minStock: 10, status: 'Low Stock', priority: 'High' },
    { id: 2, product: 'Samsung Galaxy S24', currentStock: 5, minStock: 8, status: 'Low Stock', priority: 'Medium' },
    { id: 3, product: 'MacBook Air M3', currentStock: 2, minStock: 5, status: 'Critical', priority: 'High' },
    { id: 4, product: 'iPad Pro 12.9"', currentStock: 7, minStock: 10, status: 'Low Stock', priority: 'Low' }
  ];

  const recentTransactions = [
    { id: 1, customer: 'Walk-in Customer', product: 'iPhone 15 Pro', amount: 1850, payment: 'Card', time: '10 min ago' },
    { id: 2, customer: 'John Smith', product: 'AirPods Pro', amount: 250, payment: 'Cash', time: '25 min ago' },
    { id: 3, customer: 'Sarah Johnson', product: 'MacBook Air', amount: 1200, payment: 'Card', time: '1 hour ago' },
    { id: 4, customer: 'Mike Wilson', product: 'iPad Pro', amount: 800, payment: 'Card', time: '2 hours ago' }
  ];

  const pendingOrders = [
    { id: 1, customer: 'ABC Corp', products: 'iPhone 15 Pro x2', amount: 3700, status: 'Ready for Pickup', time: '2 hours ago' },
    { id: 2, customer: 'XYZ Ltd', products: 'MacBook Pro x1', amount: 2500, status: 'Processing', time: '4 hours ago' },
    { id: 3, customer: 'DEF Inc', products: 'iPad Air x3', amount: 1500, status: 'Ready for Pickup', time: '6 hours ago' }
  ];

  const topSellingProducts = [
    { name: 'iPhone 15 Pro', sales: 12, revenue: 22200, growth: '+15%' },
    { name: 'AirPods Pro', sales: 25, revenue: 6250, growth: '+8%' },
    { name: 'MacBook Air M3', sales: 8, revenue: 9600, growth: '+22%' },
    { name: 'iPad Pro 12.9"', sales: 6, revenue: 7200, growth: '+5%' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo and Title */}
            <div className="flex items-center">
              <Button
                variant="ghost"
                size="sm"
                className="md:hidden mr-2"
                onClick={() => setSidebarOpen(!sidebarOpen)}
              >
                {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-gradient-to-r from-teal-600 to-cyan-600 rounded-lg flex items-center justify-center mr-3">
                  <Store className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                    🏪 STORE STAFF DASHBOARD
                  </h1>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Store Operations - {storeStats.storeName}
                  </p>
                </div>
              </div>
            </div>

            {/* Search and Actions */}
            <div className="flex items-center space-x-4">
              <div className="relative hidden md:block">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search products, customers, orders..."
                  className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                />
              </div>
              
              <Button variant="ghost" size="sm" className="relative">
                <Bell className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  {storeStats.lowStockItems + storeStats.pendingOrders}
                </span>
              </Button>

              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-teal-400 to-cyan-500 rounded-full flex items-center justify-center">
                  <Store className="h-4 w-4 text-white" />
                </div>
                <div className="hidden md:block">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{storeStats.name}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Store Associate</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className={`${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-gray-800 shadow-lg transform transition-transform duration-300 ease-in-out md:translate-x-0 md:static md:inset-0`}>
          <div className="p-4">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">STORE MODULES</h2>
            <nav className="space-y-2">
              <a href="#" className="flex items-center p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <ShoppingCart className="h-4 w-4 mr-2" />
                POS Terminal
              </a>
              <a href="#" className="flex items-center p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <Package className="h-4 w-4 mr-2" />
                Inventory Management
              </a>
              <a href="#" className="flex items-center p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <Users className="h-4 w-4 mr-2" />
                Customer Service
              </a>
              <a href="#" className="flex items-center p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <Receipt className="h-4 w-4 mr-2" />
                Order Management
              </a>
              <a href="#" className="flex items-center p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <BarChart3 className="h-4 w-4 mr-2" />
                Store Analytics
              </a>
              <a href="#" className="flex items-center p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <Clock className="h-4 w-4 mr-2" />
                Attendance
              </a>
              <a href="#" className="flex items-center p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <Calendar className="h-4 w-4 mr-2" />
                Leave Management
              </a>
              <a href="#" className="flex items-center p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <DollarSign className="h-4 w-4 mr-2" />
                Payroll
              </a>
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-6 lg:p-8">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-1 md:grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="pos">POS</TabsTrigger>
              <TabsTrigger value="inventory">Inventory</TabsTrigger>
              <TabsTrigger value="orders">Orders</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              {/* Key Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {todayMetrics.map((metric, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                        {metric.name}
                      </CardTitle>
                      <div className="p-2 rounded-lg bg-teal-100 dark:bg-teal-900">
                        <TrendingUp className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">
                        {metric.value}
                      </div>
                      <div className="flex items-center text-xs text-gray-500 dark:text-gray-400 mt-1">
                        {metric.trend === 'up' ? (
                          <ArrowUpRight className="h-3 w-3 mr-1 text-green-500" />
                        ) : (
                          <ArrowDownRight className="h-3 w-3 mr-1 text-red-500" />
                        )}
                        {metric.change}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Quick Actions */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 rounded-lg bg-green-500">
                        <ShoppingCart className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-green-600 dark:group-hover:text-green-400">
                          Start POS
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Process new sale
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 rounded-lg bg-blue-500">
                        <Scan className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400">
                          Scan Product
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Check product info
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 rounded-lg bg-purple-500">
                        <Package className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400">
                          Check Stock
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          View inventory
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 rounded-lg bg-orange-500">
                        <Users className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-orange-600 dark:group-hover:text-orange-400">
                          Customer Service
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Help customers
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Store Performance */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <TrendingUp className="h-5 w-5 mr-2" />
                    Store Performance
                  </CardTitle>
                  <CardDescription>
                    Today's store metrics and performance
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                        <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                          ₹{storeStats.todaySales.toLocaleString()}
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">Today's Sales</div>
                        <div className="text-xs text-gray-500 dark:text-gray-500">
                          {storeStats.todayTransactions} transactions
                        </div>
                      </div>
                      <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                        <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                          {storeStats.customersServed}
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">Customers Served</div>
                        <div className="text-xs text-gray-500 dark:text-gray-500">
                          Today
                        </div>
                      </div>
                      <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                        <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                          {storeStats.storeRating}/5
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">Store Rating</div>
                        <div className="text-xs text-gray-500 dark:text-gray-500">
                          Customer satisfaction
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="text-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                        <div className="text-lg font-bold text-gray-900 dark:text-white">
                          {storeStats.inventoryItems}
                        </div>
                        <div className="text-xs text-gray-600 dark:text-gray-400">Total Items</div>
                      </div>
                      <div className="text-center p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                        <div className="text-lg font-bold text-red-600 dark:text-red-400">
                          {storeStats.lowStockItems}
                        </div>
                        <div className="text-xs text-gray-600 dark:text-gray-400">Low Stock</div>
                      </div>
                      <div className="text-center p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                        <div className="text-lg font-bold text-yellow-600 dark:text-yellow-400">
                          {storeStats.pendingOrders}
                        </div>
                        <div className="text-xs text-gray-600 dark:text-gray-400">Pending Orders</div>
                      </div>
                      <div className="text-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                        <div className="text-lg font-bold text-green-600 dark:text-green-400">
                          {storeStats.completedOrders}
                        </div>
                        <div className="text-xs text-gray-600 dark:text-gray-400">Completed</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Inventory Alerts */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <AlertTriangle className="h-5 w-5 mr-2" />
                    Inventory Alerts
                  </CardTitle>
                  <CardDescription>
                    Products with low stock levels
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {inventoryAlerts.map((alert) => (
                      <div key={alert.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className={`p-2 rounded-lg ${
                            alert.priority === 'High' ? 'bg-red-100 dark:bg-red-900' :
                            alert.priority === 'Medium' ? 'bg-yellow-100 dark:bg-yellow-900' :
                            'bg-blue-100 dark:bg-blue-900'
                          }`}>
                            <AlertTriangle className={`h-4 w-4 ${
                              alert.priority === 'High' ? 'text-red-600 dark:text-red-400' :
                              alert.priority === 'Medium' ? 'text-yellow-600 dark:text-yellow-400' :
                              'text-blue-600 dark:text-blue-400'
                            }`} />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">
                              {alert.product}
                            </p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                              Current: {alert.currentStock} | Min: {alert.minStock}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge 
                            variant={alert.priority === 'High' ? 'destructive' : alert.priority === 'Medium' ? 'secondary' : 'outline'}
                            className={
                              alert.priority === 'High' ? 'bg-red-100 text-red-800' :
                              alert.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-blue-100 text-blue-800'
                            }
                          >
                            {alert.status}
                          </Badge>
                          <Button variant="ghost" size="sm">
                            <RefreshCw className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Recent Transactions */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Receipt className="h-5 w-5 mr-2" />
                    Recent Transactions
                  </CardTitle>
                  <CardDescription>
                    Latest sales transactions
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {recentTransactions.map((transaction) => (
                      <div key={transaction.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className="p-2 rounded-lg bg-teal-100 dark:bg-teal-900">
                            <Receipt className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">
                              {transaction.customer} - {transaction.product}
                            </p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                              ₹{transaction.amount.toLocaleString()} • {transaction.payment} • {transaction.time}
                            </p>
                          </div>
                        </div>
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Pending Orders */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Package className="h-5 w-5 mr-2" />
                    Pending Orders
                  </CardTitle>
                  <CardDescription>
                    Orders awaiting processing or pickup
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {pendingOrders.map((order) => (
                      <div key={order.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-900">
                            <Package className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">
                              {order.customer} - {order.products}
                            </p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                              ₹{order.amount.toLocaleString()} • {order.time}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge 
                            variant={order.status === 'Ready for Pickup' ? 'default' : 'secondary'}
                            className={
                              order.status === 'Ready for Pickup' ? 'bg-green-100 text-green-800' :
                              'bg-blue-100 text-blue-800'
                            }
                          >
                            {order.status}
                          </Badge>
                          <Button variant="ghost" size="sm">
                            <CheckCircle className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Top Selling Products */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Star className="h-5 w-5 mr-2" />
                    Top Selling Products
                  </CardTitle>
                  <CardDescription>
                    Best performing products today
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {topSellingProducts.map((product, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                            {index + 1}
                          </div>
                          <div className="flex-1">
                            <p className="font-medium text-gray-900 dark:text-white">{product.name}</p>
                            <div className="flex items-center space-x-4 mt-1">
                              <span className="text-sm text-gray-500 dark:text-gray-400">
                                {product.sales} sales
                              </span>
                              <span className="text-sm text-gray-500 dark:text-gray-400">
                                ₹{product.revenue.toLocaleString()}
                              </span>
                              <span className="text-sm text-green-600 dark:text-green-400">
                                {product.growth}
                              </span>
                            </div>
                          </div>
                        </div>
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Recent Activities */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Bell className="h-5 w-5 mr-2" />
                    Recent Activities
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {recentActivities.map((activity) => (
                      <div key={activity.id} className="flex items-start space-x-3">
                        <div className={`p-1 rounded-full ${activity.color.replace('text-', 'bg-').replace('-600', '-100')}`}>
                          <activity.icon className="h-4 w-4" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900 dark:text-white">
                            {activity.message}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            {activity.time} • {activity.customer}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="pos">
              <Card>
                <CardHeader>
                  <CardTitle>POS Terminal</CardTitle>
                  <CardDescription>
                    Point of sale system for processing transactions
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-96 flex items-center justify-center bg-gray-100 dark:bg-gray-800 rounded-lg">
                    <p className="text-gray-500 dark:text-gray-400">POS terminal interface will be implemented here</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="inventory">
              <Card>
                <CardHeader>
                  <CardTitle>Inventory Management</CardTitle>
                  <CardDescription>
                    Manage store inventory and stock levels
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-96 flex items-center justify-center bg-gray-100 dark:bg-gray-800 rounded-lg">
                    <p className="text-gray-500 dark:text-gray-400">Inventory management interface will be implemented here</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="orders">
              <Card>
                <CardHeader>
                  <CardTitle>Order Management</CardTitle>
                  <CardDescription>
                    Process and manage customer orders
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-96 flex items-center justify-center bg-gray-100 dark:bg-gray-800 rounded-lg">
                    <p className="text-gray-500 dark:text-gray-400">Order management interface will be implemented here</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  );
}
