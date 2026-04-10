'use client'

// Force dynamic rendering to avoid SSR issues with auth
export const dynamic = 'force-dynamic'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Layout from '@/components/layout/Layout'
import { Loader2 } from 'lucide-react'
import {
  useAuthClient as useAuth,
  hasAnyPermission,
  hasWildcard,
  effectivePermissionSet,
  PLATFORM_SUPER_ADMIN_PERMISSION_CODES,
  TENANT_ADMIN_AREA_PERMISSION_CODES,
} from '@etelios/shared'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Store,
  ShoppingCart,
  Package,
  Users,
  DollarSign,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  Clock,
  BarChart3,
  PieChart,
  Activity,
  Target,
  Calendar,
  MapPin,
  Phone,
  Mail,
  RefreshCw,
  Eye,
  ArrowRight,
  User,
  Building2,
  Truck,
  Receipt,
  CreditCard
} from 'lucide-react'

interface StoreStats {
  dailySales: number
  monthlySales: number
  monthlyTarget: number
  salesGrowth: number
  inventoryValue: number
  lowStockItems: number
  totalStaff: number
  activeStaff: number
  customerVisits: number
  transactions: number
}

interface StoreInfo {
  id: string
  name: string
  code: string
  location: string
  address: string
  phone: string
  email: string
  manager: string
  status: 'active' | 'inactive' | 'maintenance'
}

interface RecentTransaction {
  id: string
  type: 'sale' | 'return' | 'transfer'
  amount: number
  items: number
  customer?: string
  time: string
  status: 'completed' | 'pending' | 'cancelled'
}

interface LowStockItem {
  id: string
  name: string
  sku: string
  currentStock: number
  minStock: number
  category: string
}

interface StaffMember {
  id: string
  name: string
  role: string
  status: 'active' | 'on-break' | 'off'
  shift: string
}

export default function StoreDashboardPage() {
  const { user, isAuthenticated, loading, isReady } = useAuth()
  const router = useRouter()
  const [activeTab, setActiveTab] = useState('overview')
  const [storeInfo, setStoreInfo] = useState<StoreInfo | null>(null)
  const [stats, setStats] = useState<StoreStats | null>(null)
  const [recentTransactions, setRecentTransactions] = useState<RecentTransaction[]>([])
  const [lowStockItems, setLowStockItems] = useState<LowStockItem[]>([])
  const [staffMembers, setStaffMembers] = useState<StaffMember[]>([])
  const [loadingData, setLoadingData] = useState(true)
  const [refreshing, setRefreshing] = useState(false)

  // CRITICAL FIX: Only redirect if auth is ready AND not authenticated
  useEffect(() => {
    if (isReady && !loading && !isAuthenticated) {
      router.push('/auth/login')
    }
  }, [isReady, loading, isAuthenticated, router])

  useEffect(() => {
    if (!isReady || loading || !isAuthenticated || !user) return
    const u = user as { permissions?: string[] }
    const codes = [
      'route:/store-dashboard',
      'route:/store-management',
      'store:dashboard',
      'store:staff',
      'store:manager',
    ]
    const hasStoreAccess =
      hasWildcard(effectivePermissionSet(u)) ||
      hasAnyPermission(u, [
        ...codes,
        ...TENANT_ADMIN_AREA_PERMISSION_CODES,
        ...PLATFORM_SUPER_ADMIN_PERMISSION_CODES,
      ])
    if (!hasStoreAccess) {
      router.push('/dashboard')
    }
  }, [isReady, loading, isAuthenticated, user, router])

  // Load store dashboard data
  useEffect(() => {
    if (user && isAuthenticated) {
      loadStoreData()
    }
  }, [user, isAuthenticated])

  const loadStoreData = async () => {
    try {
      setLoadingData(true)
      
      const u = user as { permissions?: string[] }
      const useManagerEndpoint = hasAnyPermission(u, [
        'store:manager',
        'route:/store-management',
        'store_manager',
      ])
      const apiEndpoint = useManagerEndpoint
        ? '/api/dashboard/store-manager'
        : '/api/dashboard/store-staff'

      // Fetch dashboard data
      const response = await fetch(apiEndpoint, {
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
      })

      if (response.ok) {
        const data = await response.json()
        
        // Set store info
        if (data.store) {
          setStoreInfo(data.store)
        } else {
          // Mock store info if not available
          setStoreInfo({
            id: 'ST-001',
            name: user?.storeName || 'Main Store',
            code: 'ST-001',
            location: 'Mumbai',
            address: '123 Main Street, Mumbai, Maharashtra 400001',
            phone: '+91 98765 43210',
            email: 'store@company.com',
            manager: user?.name || 'Store Manager',
            status: 'active'
          })
        }

        // Set stats
        if (data.stats) {
          setStats(data.stats)
        } else {
          // Mock stats if not available
          setStats({
            dailySales: 50000,
            monthlySales: 1200000,
            monthlyTarget: 1500000,
            salesGrowth: 8.5,
            inventoryValue: 200000,
            lowStockItems: 5,
            totalStaff: 12,
            activeStaff: 8,
            customerVisits: 150,
            transactions: 45
          })
        }

        // Set recent transactions
        if (data.recentTransactions) {
          setRecentTransactions(data.recentTransactions)
        } else {
          // Mock transactions
          setRecentTransactions([
            { id: 'TXN-001', type: 'sale', amount: 2500, items: 3, customer: 'Customer A', time: '10:30 AM', status: 'completed' },
            { id: 'TXN-002', type: 'sale', amount: 1500, items: 2, customer: 'Customer B', time: '10:15 AM', status: 'completed' },
            { id: 'TXN-003', type: 'return', amount: 800, items: 1, customer: 'Customer C', time: '10:00 AM', status: 'completed' },
            { id: 'TXN-004', type: 'sale', amount: 3200, items: 5, customer: 'Customer D', time: '9:45 AM', status: 'completed' },
            { id: 'TXN-005', type: 'sale', amount: 1800, items: 2, time: '9:30 AM', status: 'pending' }
          ])
        }

        // Set low stock items
        if (data.lowStockItems) {
          setLowStockItems(data.lowStockItems)
        } else {
          // Mock low stock items
          setLowStockItems([
            { id: '1', name: 'Product A', sku: 'SKU-001', currentStock: 5, minStock: 10, category: 'Electronics' },
            { id: '2', name: 'Product B', sku: 'SKU-002', currentStock: 3, minStock: 15, category: 'Clothing' },
            { id: '3', name: 'Product C', sku: 'SKU-003', currentStock: 8, minStock: 20, category: 'Accessories' }
          ])
        }

        // Set staff members
        if (data.staff) {
          setStaffMembers(data.staff)
        } else {
          // Mock staff
          setStaffMembers([
            { id: '1', name: 'John Doe', role: 'Cashier', status: 'active', shift: 'Morning' },
            { id: '2', name: 'Jane Smith', role: 'Sales Associate', status: 'active', shift: 'Morning' },
            { id: '3', name: 'Bob Wilson', role: 'Store Associate', status: 'on-break', shift: 'Afternoon' },
            { id: '4', name: 'Alice Brown', role: 'Cashier', status: 'active', shift: 'Afternoon' }
          ])
        }
      } else {
        // Use mock data if API fails
        setStoreInfo({
          id: 'ST-001',
          name: user?.storeName || 'Main Store',
          code: 'ST-001',
          location: 'Mumbai',
          address: '123 Main Street, Mumbai, Maharashtra 400001',
          phone: '+91 98765 43210',
          email: 'store@company.com',
          manager: user?.name || 'Store Manager',
          status: 'active'
        })
        setStats({
          dailySales: 50000,
          monthlySales: 1200000,
          monthlyTarget: 1500000,
          salesGrowth: 8.5,
          inventoryValue: 200000,
          lowStockItems: 5,
          totalStaff: 12,
          activeStaff: 8,
          customerVisits: 150,
          transactions: 45
        })
      }
    } catch (error) {
      console.error('Error loading store data:', error)
      // Use mock data on error
      setStoreInfo({
        id: 'ST-001',
        name: user?.storeName || 'Main Store',
        code: 'ST-001',
        location: 'Mumbai',
        address: '123 Main Street, Mumbai, Maharashtra 400001',
        phone: '+91 98765 43210',
        email: 'store@company.com',
        manager: user?.name || 'Store Manager',
        status: 'active'
      })
      setStats({
        dailySales: 50000,
        monthlySales: 1200000,
        monthlyTarget: 1500000,
        salesGrowth: 8.5,
        inventoryValue: 200000,
        lowStockItems: 5,
        totalStaff: 12,
        activeStaff: 8,
        customerVisits: 150,
        transactions: 45
      })
    } finally {
      setLoadingData(false)
    }
  }

  const handleRefresh = async () => {
    setRefreshing(true)
    await loadStoreData()
    setRefreshing(false)
  }

  // Show loading state
  if (loading || loadingData) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
          <div className="text-center">
            <Loader2 className="h-12 w-12 animate-spin mx-auto mb-4 text-blue-600" />
            <p className="text-gray-600 dark:text-gray-400">Loading store dashboard...</p>
          </div>
        </div>
      </Layout>
    )
  }

  // If not authenticated, redirect handled in useEffect
  if (!isAuthenticated || !user || !storeInfo || !stats) {
    return null
  }

  const salesTargetPercentage = stats.monthlyTarget > 0 
    ? (stats.monthlySales / stats.monthlyTarget) * 100 
    : 0

  return (
    <Layout>
      <div className="w-full px-4 sm:px-6 lg:px-8 py-6">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <Store className="h-8 w-8 text-blue-600" />
              {storeInfo.name} Dashboard
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              Store Code: {storeInfo.code} | Location: {storeInfo.location}
            </p>
          </div>
          <Button 
            onClick={handleRefresh} 
            variant="outline" 
            disabled={refreshing}
            className="flex items-center gap-2"
          >
            <RefreshCw className={`h-4 w-4 ${refreshing ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </div>

        {/* Store Info Card */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="h-5 w-5" />
              Store Information
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-gray-400 mt-1" />
                <div>
                  <p className="text-sm font-medium text-gray-500">Address</p>
                  <p className="text-sm text-gray-900 dark:text-white">{storeInfo.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-gray-400 mt-1" />
                <div>
                  <p className="text-sm font-medium text-gray-500">Phone</p>
                  <p className="text-sm text-gray-900 dark:text-white">{storeInfo.phone}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-gray-400 mt-1" />
                <div>
                  <p className="text-sm font-medium text-gray-500">Email</p>
                  <p className="text-sm text-gray-900 dark:text-white">{storeInfo.email}</p>
                </div>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <User className="h-5 w-5 text-gray-400" />
                  <span className="text-sm text-gray-500">Manager:</span>
                  <span className="text-sm font-medium text-gray-900 dark:text-white">{storeInfo.manager}</span>
                </div>
                <Badge className={storeInfo.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}>
                  {storeInfo.status.toUpperCase()}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Main Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-1 md:grid-cols-5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="sales">Sales</TabsTrigger>
            <TabsTrigger value="inventory">Inventory</TabsTrigger>
            <TabsTrigger value="staff">Staff</TabsTrigger>
            <TabsTrigger value="transactions">Transactions</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Daily Sales */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Daily Sales</CardTitle>
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">₹{stats.dailySales.toLocaleString()}</div>
                  <div className="flex items-center text-xs text-muted-foreground mt-1">
                    {stats.salesGrowth > 0 ? (
                      <>
                        <TrendingUp className="h-3 w-3 text-green-500 mr-1" />
                        <span className="text-green-600">+{stats.salesGrowth}%</span>
                      </>
                    ) : (
                      <>
                        <TrendingDown className="h-3 w-3 text-red-500 mr-1" />
                        <span className="text-red-600">{stats.salesGrowth}%</span>
                      </>
                    )}
                    <span className="ml-1">vs yesterday</span>
                  </div>
                </CardContent>
              </Card>

              {/* Monthly Sales */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Monthly Sales</CardTitle>
                  <BarChart3 className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">₹{stats.monthlySales.toLocaleString()}</div>
                  <div className="flex items-center justify-between mt-2">
                    <div className="text-xs text-muted-foreground">
                      Target: ₹{stats.monthlyTarget.toLocaleString()}
                    </div>
                    <div className="text-xs font-medium text-blue-600">
                      {salesTargetPercentage.toFixed(1)}%
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full" 
                      style={{ width: `${Math.min(salesTargetPercentage, 100)}%` }}
                    ></div>
                  </div>
                </CardContent>
              </Card>

              {/* Inventory Value */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Inventory Value</CardTitle>
                  <Package className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">₹{stats.inventoryValue.toLocaleString()}</div>
                  {stats.lowStockItems > 0 && (
                    <div className="flex items-center text-xs text-orange-600 mt-1">
                      <AlertTriangle className="h-3 w-3 mr-1" />
                      {stats.lowStockItems} items low stock
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Active Staff */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Active Staff</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.activeStaff}/{stats.totalStaff}</div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {stats.totalStaff - stats.activeStaff} off duty
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Additional Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm font-medium flex items-center gap-2">
                    <Activity className="h-4 w-4" />
                    Customer Visits
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{stats.customerVisits}</div>
                  <p className="text-xs text-muted-foreground mt-1">Today</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-sm font-medium flex items-center gap-2">
                    <Receipt className="h-4 w-4" />
                    Transactions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{stats.transactions}</div>
                  <p className="text-xs text-muted-foreground mt-1">Today</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-sm font-medium flex items-center gap-2">
                    <Target className="h-4 w-4" />
                    Sales Target
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{salesTargetPercentage.toFixed(1)}%</div>
                  <p className="text-xs text-muted-foreground mt-1">
                    ₹{(stats.monthlyTarget - stats.monthlySales).toLocaleString()} remaining
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Low Stock Alerts */}
            {lowStockItems.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-orange-600" />
                    Low Stock Alerts
                  </CardTitle>
                  <CardDescription>Items that need restocking</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {lowStockItems.slice(0, 5).map((item) => (
                      <div key={item.id} className="flex items-center justify-between p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                        <div>
                          <p className="font-medium text-sm">{item.name}</p>
                          <p className="text-xs text-muted-foreground">SKU: {item.sku} | {item.category}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-bold text-orange-600">{item.currentStock} / {item.minStock}</p>
                          <p className="text-xs text-muted-foreground">Current / Min</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Button variant="outline" className="w-full mt-4">
                    View All Low Stock Items
                  </Button>
                </CardContent>
              </Card>
            )}

            {/* Recent Transactions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Recent Transactions
                </CardTitle>
                <CardDescription>Latest store transactions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentTransactions.slice(0, 5).map((transaction) => (
                    <div key={transaction.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${
                          transaction.type === 'sale' ? 'bg-green-100 text-green-600' :
                          transaction.type === 'return' ? 'bg-red-100 text-red-600' :
                          'bg-blue-100 text-blue-600'
                        }`}>
                          {transaction.type === 'sale' ? <ShoppingCart className="h-4 w-4" /> :
                           transaction.type === 'return' ? <ArrowRight className="h-4 w-4 rotate-180" /> :
                           <Truck className="h-4 w-4" />}
                        </div>
                        <div>
                          <p className="font-medium text-sm">{transaction.id}</p>
                          <p className="text-xs text-muted-foreground">
                            {transaction.customer || 'Walk-in'} • {transaction.items} items • {transaction.time}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-sm">₹{transaction.amount.toLocaleString()}</p>
                        <Badge className={
                          transaction.status === 'completed' ? 'bg-green-100 text-green-800' :
                          transaction.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        }>
                          {transaction.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4">
                  View All Transactions
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Sales Tab */}
          <TabsContent value="sales" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Sales Performance</CardTitle>
                  <CardDescription>Monthly sales overview</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Current Sales</span>
                        <span className="font-bold">₹{stats.monthlySales.toLocaleString()}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-4">
                        <div 
                          className="bg-blue-600 h-4 rounded-full flex items-center justify-end pr-2"
                          style={{ width: `${Math.min(salesTargetPercentage, 100)}%` }}
                        >
                          <span className="text-xs text-white font-medium">
                            {salesTargetPercentage.toFixed(1)}%
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="pt-4 border-t">
                      <div className="flex justify-between text-sm">
                        <span>Target</span>
                        <span className="font-bold">₹{stats.monthlyTarget.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-sm mt-2">
                        <span>Remaining</span>
                        <span className="font-bold text-orange-600">
                          ₹{(stats.monthlyTarget - stats.monthlySales).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Daily Sales Trend</CardTitle>
                  <CardDescription>Today's performance</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-3xl font-bold">₹{stats.dailySales.toLocaleString()}</div>
                    <div className="flex items-center gap-2">
                      {stats.salesGrowth > 0 ? (
                        <>
                          <TrendingUp className="h-5 w-5 text-green-500" />
                          <span className="text-green-600 font-medium">+{stats.salesGrowth}%</span>
                        </>
                      ) : (
                        <>
                          <TrendingDown className="h-5 w-5 text-red-500" />
                          <span className="text-red-600 font-medium">{stats.salesGrowth}%</span>
                        </>
                      )}
                      <span className="text-sm text-muted-foreground">vs yesterday</span>
                    </div>
                    <div className="pt-4 border-t">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-xs text-muted-foreground">Transactions</p>
                          <p className="text-lg font-bold">{stats.transactions}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Avg. Transaction</p>
                          <p className="text-lg font-bold">
                            ₹{Math.round(stats.dailySales / (stats.transactions || 1)).toLocaleString()}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Inventory Tab */}
          <TabsContent value="inventory" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Inventory Overview</CardTitle>
                <CardDescription>Current inventory status</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <Package className="h-8 w-8 mx-auto mb-2 text-blue-600" />
                    <div className="text-2xl font-bold">₹{stats.inventoryValue.toLocaleString()}</div>
                    <p className="text-sm text-muted-foreground">Total Value</p>
                  </div>
                  <div className="text-center p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                    <AlertTriangle className="h-8 w-8 mx-auto mb-2 text-orange-600" />
                    <div className="text-2xl font-bold">{stats.lowStockItems}</div>
                    <p className="text-sm text-muted-foreground">Low Stock Items</p>
                  </div>
                  <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <CheckCircle className="h-8 w-8 mx-auto mb-2 text-green-600" />
                    <div className="text-2xl font-bold">
                      {lowStockItems.length > 0 ? Math.max(0, 100 - (stats.lowStockItems * 10)) : 100}%
                    </div>
                    <p className="text-sm text-muted-foreground">Stock Health</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {lowStockItems.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Low Stock Items</CardTitle>
                  <CardDescription>Items requiring immediate attention</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {lowStockItems.map((item) => (
                      <div key={item.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <p className="font-medium">{item.name}</p>
                          <p className="text-sm text-muted-foreground">
                            SKU: {item.sku} | Category: {item.category}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-bold text-orange-600">
                            {item.currentStock} / {item.minStock}
                          </p>
                          <p className="text-xs text-muted-foreground">Current / Minimum</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Button className="w-full mt-4">
                    Request Restock
                  </Button>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Staff Tab */}
          <TabsContent value="staff" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Staff Overview</CardTitle>
                <CardDescription>Current staff status and schedules</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                  <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <Users className="h-8 w-8 mx-auto mb-2 text-blue-600" />
                    <div className="text-2xl font-bold">{stats.totalStaff}</div>
                    <p className="text-sm text-muted-foreground">Total Staff</p>
                  </div>
                  <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <CheckCircle className="h-8 w-8 mx-auto mb-2 text-green-600" />
                    <div className="text-2xl font-bold">{stats.activeStaff}</div>
                    <p className="text-sm text-muted-foreground">Active Now</p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <Clock className="h-8 w-8 mx-auto mb-2 text-gray-600" />
                    <div className="text-2xl font-bold">{stats.totalStaff - stats.activeStaff}</div>
                    <p className="text-sm text-muted-foreground">Off Duty</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Current Staff</CardTitle>
                <CardDescription>Staff members currently on duty</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {staffMembers.map((member) => (
                    <div key={member.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-full ${
                          member.status === 'active' ? 'bg-green-100 text-green-600' :
                          member.status === 'on-break' ? 'bg-yellow-100 text-yellow-600' :
                          'bg-gray-100 text-gray-600'
                        }`}>
                          <User className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="font-medium">{member.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {member.role} • {member.shift} Shift
                          </p>
                        </div>
                      </div>
                      <Badge className={
                        member.status === 'active' ? 'bg-green-100 text-green-800' :
                        member.status === 'on-break' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-gray-100 text-gray-800'
                      }>
                        {member.status === 'active' ? 'Active' :
                         member.status === 'on-break' ? 'On Break' :
                         'Off'}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Transactions Tab */}
          <TabsContent value="transactions" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Recent Transactions</CardTitle>
                <CardDescription>All store transactions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentTransactions.map((transaction) => (
                    <div key={transaction.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-lg ${
                          transaction.type === 'sale' ? 'bg-green-100 text-green-600' :
                          transaction.type === 'return' ? 'bg-red-100 text-red-600' :
                          'bg-blue-100 text-blue-600'
                        }`}>
                          {transaction.type === 'sale' ? <ShoppingCart className="h-5 w-5" /> :
                           transaction.type === 'return' ? <ArrowRight className="h-5 w-5 rotate-180" /> :
                           <Truck className="h-5 w-5" />}
                        </div>
                        <div>
                          <p className="font-medium">{transaction.id}</p>
                          <p className="text-sm text-muted-foreground">
                            {transaction.customer || 'Walk-in Customer'} • {transaction.items} items
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {transaction.time}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold">
                          {transaction.type === 'return' ? '-' : ''}₹{transaction.amount.toLocaleString()}
                        </p>
                        <Badge className={
                          transaction.status === 'completed' ? 'bg-green-100 text-green-800' :
                          transaction.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        }>
                          {transaction.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4">
                  View All Transactions
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  )
}
