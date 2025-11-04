'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  ShoppingCart, 
  Package, 
  Star, 
  Heart, 
  Search, 
  Filter, 
  Eye,
  Settings,
  Bell,
  Menu,
  X,
  Home,
  Plus,
  Edit,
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
  Mail,
  Phone,
  MapPin,
  CreditCard,
  Receipt,
  Target,
  TrendingUp,
  Users,
  Building2,
  Truck,
  CheckCircle,
  DollarSign
} from 'lucide-react'

export default function CustomerDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('overview')

  // Mock data for customer dashboard
  const customerStats = {
    totalOrders: 12,
    totalSpent: 2450,
    loyaltyPoints: 2450,
    pendingOrders: 2,
    completedOrders: 10,
    wishlistItems: 8,
    averageRating: 4.5,
    memberSince: '2022-03-15'
  }

  const personalInfo = {
    name: 'John Customer',
    email: 'john.customer@email.com',
    phone: '+1 (555) 987-6543',
    address: '456 Customer St, City, State 54321',
    memberId: 'CUST001',
    tier: 'Gold',
    joinDate: '2022-03-15'
  }

  const recentOrders = [
    { id: 1, orderNumber: 'ORD-001', items: 3, total: 150, status: 'delivered', date: '2024-01-15' },
    { id: 2, orderNumber: 'ORD-002', items: 1, total: 75, status: 'shipped', date: '2024-01-14' },
    { id: 3, orderNumber: 'ORD-003', items: 2, total: 120, status: 'processing', date: '2024-01-13' },
    { id: 4, orderNumber: 'ORD-004', items: 4, total: 200, status: 'delivered', date: '2024-01-12' }
  ]

  const wishlistItems = [
    { id: 1, name: 'Wireless Headphones', price: 99, image: '/placeholder-headphones.jpg', inStock: true },
    { id: 2, name: 'Smart Watch', price: 299, image: '/placeholder-watch.jpg', inStock: true },
    { id: 3, name: 'Laptop Stand', price: 49, image: '/placeholder-stand.jpg', inStock: false },
    { id: 4, name: 'Bluetooth Speaker', price: 79, image: '/placeholder-speaker.jpg', inStock: true }
  ]

  const recentReviews = [
    { id: 1, product: 'Wireless Mouse', rating: 5, review: 'Excellent product, very satisfied!', date: '2024-01-15' },
    { id: 2, product: 'USB Cable', rating: 4, review: 'Good quality, fast delivery', date: '2024-01-14' },
    { id: 3, product: 'Phone Case', rating: 5, review: 'Perfect fit, great protection', date: '2024-01-13' }
  ]

  const handleBell = () => {
    console.log('Notifications clicked')
  }

  const handleEye = () => {
    console.log('View details clicked')
  }

  const handleEdit = () => {
    console.log('Edit clicked')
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
              <h1 className="text-xl font-semibold text-gray-900">Customer Dashboard</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" onClick={handleBell} className="relative">
                <Bell className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  {customerStats.pendingOrders}
                </span>
              </Button>
              <div className="h-8 w-8 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                <ShoppingCart className="h-4 w-4 text-white" />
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
            <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab('orders')}>
              <Package className="h-4 w-4 mr-2" />
              Orders
            </Button>
            <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab('wishlist')}>
              <Heart className="h-4 w-4 mr-2" />
              Wishlist
            </Button>
            <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab('reviews')}>
              <Star className="h-4 w-4 mr-2" />
              Reviews
            </Button>
            <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab('addresses')}>
              <MapPin className="h-4 w-4 mr-2" />
              Addresses
            </Button>
            <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab('payments')}>
              <CreditCard className="h-4 w-4 mr-2" />
              Payments
            </Button>
            <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab('profile')}>
              <Users className="h-4 w-4 mr-2" />
              Profile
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
            <TabsList className="grid w-full grid-cols-8">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="orders">Orders</TabsTrigger>
              <TabsTrigger value="wishlist">Wishlist</TabsTrigger>
              <TabsTrigger value="reviews">Reviews</TabsTrigger>
              <TabsTrigger value="addresses">Addresses</TabsTrigger>
              <TabsTrigger value="payments">Payments</TabsTrigger>
              <TabsTrigger value="profile">Profile</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              {/* Welcome Section */}
              <Card>
                <CardHeader>
                  <CardTitle>Welcome back, {personalInfo.name}!</CardTitle>
                  <CardDescription>Here's your shopping dashboard overview</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center space-x-4">
                    <div className="h-16 w-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                      <ShoppingCart className="h-8 w-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold">{personalInfo.tier} Member</h3>
                      <p className="text-gray-600">{personalInfo.memberId} • Member since {personalInfo.joinDate}</p>
                      <p className="text-sm text-gray-500">{customerStats.loyaltyPoints} loyalty points</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Key Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
                    <Package className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{customerStats.totalOrders}</div>
                    <p className="text-xs text-muted-foreground">
                      <span className="text-green-600">+2</span> this month
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">${customerStats.totalSpent.toLocaleString()}</div>
                    <p className="text-xs text-muted-foreground">
                      <span className="text-green-600">+$150</span> this month
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Loyalty Points</CardTitle>
                    <Star className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{customerStats.loyaltyPoints}</div>
                    <p className="text-xs text-muted-foreground">
                      <span className="text-green-600">+50</span> this month
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Wishlist Items</CardTitle>
                    <Heart className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{customerStats.wishlistItems}</div>
                    <p className="text-xs text-muted-foreground">
                      <span className="text-green-600">+1</span> this week
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                  <CardDescription>Common shopping tasks</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <Button className="flex flex-col items-center p-4 h-auto">
                      <Search className="h-6 w-6 mb-2" />
                      <span className="text-sm">Search Products</span>
                    </Button>
                    <Button className="flex flex-col items-center p-4 h-auto">
                      <Heart className="h-6 w-6 mb-2" />
                      <span className="text-sm">View Wishlist</span>
                    </Button>
                    <Button className="flex flex-col items-center p-4 h-auto">
                      <Package className="h-6 w-6 mb-2" />
                      <span className="text-sm">Track Orders</span>
                    </Button>
                    <Button className="flex flex-col items-center p-4 h-auto">
                      <Star className="h-6 w-6 mb-2" />
                      <span className="text-sm">Write Review</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Recent Orders */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Orders</CardTitle>
                  <CardDescription>Your latest orders and their status</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentOrders.map((order) => (
                      <div key={order.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className="p-2 bg-blue-100 rounded-lg">
                            <Package className="h-4 w-4 text-blue-600" />
                          </div>
                          <div>
                            <p className="font-medium">{order.orderNumber}</p>
                            <p className="text-sm text-gray-600">{order.items} items • ${order.total}</p>
                            <p className="text-xs text-gray-500">{order.date}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge variant={order.status === 'delivered' ? 'default' : order.status === 'shipped' ? 'secondary' : 'outline'}>
                            {order.status}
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

              {/* Wishlist Items */}
              <Card>
                <CardHeader>
                  <CardTitle>Wishlist</CardTitle>
                  <CardDescription>Items you've saved for later</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {wishlistItems.map((item) => (
                      <div key={item.id} className="flex items-center space-x-4 p-4 border rounded-lg">
                        <div className="h-16 w-16 bg-gray-200 rounded-lg flex items-center justify-center">
                          <Package className="h-8 w-8 text-gray-400" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-medium">{item.name}</h3>
                          <p className="text-sm text-gray-600">${item.price}</p>
                          <Badge variant={item.inStock ? 'default' : 'secondary'}>
                            {item.inStock ? 'In Stock' : 'Out of Stock'}
                          </Badge>
                        </div>
                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button size="sm">
                            <ShoppingCart className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Recent Reviews */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Reviews</CardTitle>
                  <CardDescription>Your recent product reviews</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentReviews.map((review) => (
                      <div key={review.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className="p-2 bg-yellow-100 rounded-lg">
                            <Star className="h-4 w-4 text-yellow-600" />
                          </div>
                          <div>
                            <p className="font-medium">{review.product}</p>
                            <p className="text-sm text-gray-600">{review.review}</p>
                            <p className="text-xs text-gray-500">{review.date}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-4 w-4 ${i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                            />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Other tabs would contain similar structured content */}
            <TabsContent value="orders" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Order History</CardTitle>
                  <CardDescription>View and track all your orders</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Order history interface would go here...</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="wishlist" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Wishlist</CardTitle>
                  <CardDescription>Manage your saved items</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Wishlist management interface would go here...</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="reviews" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Product Reviews</CardTitle>
                  <CardDescription>View and manage your reviews</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Reviews interface would go here...</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="addresses" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Shipping Addresses</CardTitle>
                  <CardDescription>Manage your shipping addresses</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Address management interface would go here...</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="payments" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Payment Methods</CardTitle>
                  <CardDescription>Manage your payment methods</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Payment methods interface would go here...</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="profile" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Profile Information</CardTitle>
                  <CardDescription>Manage your account information</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Profile management interface would go here...</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="settings" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Account Settings</CardTitle>
                  <CardDescription>Manage your account preferences</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Account settings interface would go here...</p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  )
}