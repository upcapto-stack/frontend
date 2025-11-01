'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  ShoppingCart,
  TrendingUp,
  Users,
  DollarSign,
  Package,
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
  Store,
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
  MapPin as MapPinIcon
} from 'lucide-react';

export default function SalesStaffDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Mock data - in real app, this would come from API
  const salesStats = {
    name: 'Mike Wilson',
    employeeId: 'SAL003',
    department: 'Sales',
    position: 'Sales Executive',
    manager: 'Sarah Johnson',
    todaySales: 12500,
    monthlyTarget: 100000,
    monthlyAchieved: 75000,
    commissionEarned: 7500,
    customersServed: 23,
    ordersProcessed: 18,
    conversionRate: 78.3,
    averageOrderValue: 694,
    topSellingProduct: 'Premium Package',
    customerSatisfaction: 4.6
  };

  const recentActivities = [
    {
      id: 1,
      type: 'sale',
      message: 'New sale: ₹12,500 - Premium Package',
      time: '15 minutes ago',
      customer: 'TechCorp Solutions',
      icon: ShoppingCart,
      color: 'text-green-600'
    },
    {
      id: 2,
      type: 'customer',
      message: 'New customer registered: ABC Corp',
      time: '1 hour ago',
      customer: 'ABC Corp',
      icon: UserPlus,
      color: 'text-blue-600'
    },
    {
      id: 3,
      type: 'order',
      message: 'Order #12345 completed successfully',
      time: '2 hours ago',
      customer: 'XYZ Ltd',
      icon: CheckCircle,
      color: 'text-purple-600'
    },
    {
      id: 4,
      type: 'follow_up',
      message: 'Follow-up call scheduled with DEF Inc',
      time: '3 hours ago',
      customer: 'DEF Inc',
      icon: PhoneCall,
      color: 'text-orange-600'
    }
  ];

  const todayMetrics = [
    { name: 'Today\'s Sales', value: '₹12,500', change: '+15%', trend: 'up' },
    { name: 'Orders Processed', value: 18, change: '+3', trend: 'up' },
    { name: 'Customers Served', value: 23, change: '+5', trend: 'up' },
    { name: 'Conversion Rate', value: '78.3%', change: '+2.1%', trend: 'up' }
  ];

  const recentOrders = [
    { id: 1, customer: 'TechCorp Solutions', product: 'Premium Package', amount: 12500, status: 'Completed', time: '15 min ago' },
    { id: 2, customer: 'ABC Corp', product: 'Basic Plan', amount: 8500, status: 'Processing', time: '1 hour ago' },
    { id: 3, customer: 'XYZ Ltd', product: 'Enterprise Suite', amount: 25000, status: 'Completed', time: '2 hours ago' },
    { id: 4, customer: 'DEF Inc', product: 'Standard Package', amount: 15000, status: 'Pending', time: '3 hours ago' }
  ];

  const customerInteractions = [
    { id: 1, customer: 'TechCorp Solutions', type: 'Call', duration: '15 min', status: 'Completed', notes: 'Discussed premium features' },
    { id: 2, customer: 'ABC Corp', type: 'Email', duration: '--', status: 'Sent', notes: 'Sent product brochure' },
    { id: 3, customer: 'XYZ Ltd', type: 'Meeting', duration: '45 min', status: 'Completed', notes: 'Product demonstration' },
    { id: 4, customer: 'DEF Inc', type: 'Call', duration: '--', status: 'Scheduled', notes: 'Follow-up call at 3 PM' }
  ];

  const productPerformance = [
    { name: 'Premium Package', sales: 45, revenue: 562500, growth: '+12%' },
    { name: 'Standard Package', sales: 32, revenue: 480000, growth: '+8%' },
    { name: 'Basic Plan', sales: 28, revenue: 238000, growth: '+5%' },
    { name: 'Enterprise Suite', sales: 12, revenue: 300000, growth: '+25%' }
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
                <div className="w-8 h-8 bg-gradient-to-r from-orange-600 to-red-600 rounded-lg flex items-center justify-center mr-3">
                  <ShoppingCart className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                    💼 SALES STAFF DASHBOARD
                  </h1>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Sales & Customer Service - {salesStats.name}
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
                  placeholder="Search customers, products, orders..."
                  className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>
              
              <Button variant="ghost" size="sm" className="relative">
                <Bell className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  4
                </span>
              </Button>

              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-orange-400 to-red-500 rounded-full flex items-center justify-center">
                  <ShoppingCart className="h-4 w-4 text-white" />
                </div>
                <div className="hidden md:block">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{salesStats.name}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Sales Executive</p>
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
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">SALES MODULES</h2>
            <nav className="space-y-2">
              <a href="#" className="flex items-center p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <ShoppingCart className="h-4 w-4 mr-2" />
                POS Terminal
              </a>
              <a href="#" className="flex items-center p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <Users className="h-4 w-4 mr-2" />
                Customer Management
              </a>
              <a href="#" className="flex items-center p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <Package className="h-4 w-4 mr-2" />
                Product Catalog
              </a>
              <a href="#" className="flex items-center p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <Receipt className="h-4 w-4 mr-2" />
                My Sales History
              </a>
              <a href="#" className="flex items-center p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <BarChart3 className="h-4 w-4 mr-2" />
                Daily Summary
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
              <TabsTrigger value="sales">Sales</TabsTrigger>
              <TabsTrigger value="customers">Customers</TabsTrigger>
              <TabsTrigger value="products">Products</TabsTrigger>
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
                      <div className="p-2 rounded-lg bg-orange-100 dark:bg-orange-900">
                        <TrendingUp className="h-4 w-4 text-orange-600 dark:text-orange-400" />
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
                          Start Billing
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
                        <Users className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400">
                          Customer Search
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Find customer info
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
                          Product Catalog
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Browse products
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 rounded-lg bg-orange-500">
                        <BarChart3 className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-orange-600 dark:group-hover:text-orange-400">
                          Daily Summary
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          View performance
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Sales Performance */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <TrendingUp className="h-5 w-5 mr-2" />
                    Sales Performance
                  </CardTitle>
                  <CardDescription>
                    Your sales metrics and targets
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                        <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                          ₹{salesStats.monthlyAchieved.toLocaleString()}
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">Monthly Achieved</div>
                        <div className="text-xs text-gray-500 dark:text-gray-500">
                          {Math.round((salesStats.monthlyAchieved / salesStats.monthlyTarget) * 100)}% of target
                        </div>
                      </div>
                      <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                        <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                          ₹{salesStats.commissionEarned.toLocaleString()}
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">Commission Earned</div>
                        <div className="text-xs text-gray-500 dark:text-gray-500">
                          This month
                        </div>
                      </div>
                      <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                        <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                          {salesStats.customerSatisfaction}/5
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">Customer Rating</div>
                        <div className="text-xs text-gray-500 dark:text-gray-500">
                          Average satisfaction
                        </div>
                      </div>
                    </div>

                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                      <div 
                        className="bg-gradient-to-r from-green-500 to-blue-500 h-3 rounded-full" 
                        style={{ width: `${(salesStats.monthlyAchieved / salesStats.monthlyTarget) * 100}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
                      <span>Monthly Target: ₹{salesStats.monthlyTarget.toLocaleString()}</span>
                      <span>{Math.round((salesStats.monthlyAchieved / salesStats.monthlyTarget) * 100)}% Complete</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Recent Orders */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Receipt className="h-5 w-5 mr-2" />
                    Recent Orders
                  </CardTitle>
                  <CardDescription>
                    Your latest sales transactions
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {recentOrders.map((order) => (
                      <div key={order.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className="p-2 rounded-lg bg-orange-100 dark:bg-orange-900">
                            <Receipt className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">
                              {order.customer} - {order.product}
                            </p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                              ₹{order.amount.toLocaleString()} • {order.time}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge 
                            variant={order.status === 'Completed' ? 'default' : order.status === 'Processing' ? 'secondary' : 'outline'}
                            className={
                              order.status === 'Completed' ? 'bg-green-100 text-green-800' :
                              order.status === 'Processing' ? 'bg-blue-100 text-blue-800' :
                              'bg-yellow-100 text-yellow-800'
                            }
                          >
                            {order.status}
                          </Badge>
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Customer Interactions */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <MessageSquare className="h-5 w-5 mr-2" />
                    Customer Interactions
                  </CardTitle>
                  <CardDescription>
                    Recent customer communications and follow-ups
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {customerInteractions.map((interaction) => (
                      <div key={interaction.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className={`p-2 rounded-lg ${
                            interaction.type === 'Call' ? 'bg-green-100 dark:bg-green-900' :
                            interaction.type === 'Email' ? 'bg-blue-100 dark:bg-blue-900' :
                            'bg-purple-100 dark:bg-purple-900'
                          }`}>
                            {interaction.type === 'Call' ? <PhoneCall className="h-4 w-4 text-green-600 dark:text-green-400" /> :
                             interaction.type === 'Email' ? <MailIcon className="h-4 w-4 text-blue-600 dark:text-blue-400" /> :
                             <Users className="h-4 w-4 text-purple-600 dark:text-purple-400" />}
                          </div>
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">
                              {interaction.customer} - {interaction.type}
                            </p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                              {interaction.notes} • {interaction.duration}
                            </p>
                          </div>
                        </div>
                        <Badge 
                          variant={interaction.status === 'Completed' ? 'default' : interaction.status === 'Scheduled' ? 'secondary' : 'outline'}
                          className={
                            interaction.status === 'Completed' ? 'bg-green-100 text-green-800' :
                            interaction.status === 'Scheduled' ? 'bg-blue-100 text-blue-800' :
                            'bg-gray-100 text-gray-800'
                          }
                        >
                          {interaction.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Product Performance */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Package className="h-5 w-5 mr-2" />
                    Product Performance
                  </CardTitle>
                  <CardDescription>
                    Your top-selling products and performance
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {productPerformance.map((product, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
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
                        <div className="flex items-center space-x-2">
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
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

            <TabsContent value="sales">
              <Card>
                <CardHeader>
                  <CardTitle>Sales Management</CardTitle>
                  <CardDescription>
                    Manage your sales and transactions
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-96 flex items-center justify-center bg-gray-100 dark:bg-gray-800 rounded-lg">
                    <p className="text-gray-500 dark:text-gray-400">Sales management interface will be implemented here</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="customers">
              <Card>
                <CardHeader>
                  <CardTitle>Customer Management</CardTitle>
                  <CardDescription>
                    Manage your customer relationships
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-96 flex items-center justify-center bg-gray-100 dark:bg-gray-800 rounded-lg">
                    <p className="text-gray-500 dark:text-gray-400">Customer management interface will be implemented here</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="products">
              <Card>
                <CardHeader>
                  <CardTitle>Product Catalog</CardTitle>
                  <CardDescription>
                    Browse and manage products
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-96 flex items-center justify-center bg-gray-100 dark:bg-gray-800 rounded-lg">
                    <p className="text-gray-500 dark:text-gray-400">Product catalog interface will be implemented here</p>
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
