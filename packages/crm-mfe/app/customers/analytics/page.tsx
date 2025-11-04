'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Users,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Star,
  ArrowLeft,
  RefreshCw,
  BarChart3,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Target,
  Activity,
  PieChart,
  LineChart,
  ShoppingCart,
  Heart,
  Award,
  UserPlus,
  UserMinus,
  Download,
  Filter,
  Calendar,
  Sun,
  Moon
} from 'lucide-react'

export default function CustomerAnalytics() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [timeRange, setTimeRange] = useState('30d')
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  const handleRefresh = () => {
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
    }, 1000)
  }

  // Mock analytics data
  const analyticsStats = {
    customerGrowth: 12.5,
    retentionRate: 85,
    churnRate: 15,
    lifetimeValue: 2500000,
    averageOrder: 5000,
    purchaseFrequency: 2.5,
    customerSatisfaction: 4.8,
    supportTickets: 25,
    totalCustomers: 5240,
    activeCustomers: 4800,
    newCustomers: 150,
    vipCustomers: 125,
    totalRevenue: 125000000,
    averageLifetime: 3.2
  }

  // Customer growth trend data
  const growthTrend = [
    { month: 'Jan', customers: 4800, growth: 8.2 },
    { month: 'Feb', customers: 4950, growth: 9.1 },
    { month: 'Mar', customers: 5100, growth: 10.3 },
    { month: 'Apr', customers: 5200, growth: 11.2 },
    { month: 'May', customers: 5250, growth: 11.8 },
    { month: 'Jun', customers: 5240, growth: 12.5 }
  ]

  // Customer segmentation data
  const customerSegments = [
    { segment: 'VIP', count: 125, percentage: 2.4, revenue: 45000000, color: 'bg-yellow-500' },
    { segment: 'Active', count: 4800, percentage: 91.6, revenue: 70000000, color: 'bg-green-500' },
    { segment: 'New', count: 150, percentage: 2.9, revenue: 5000000, color: 'bg-blue-500' },
    { segment: 'Inactive', count: 165, percentage: 3.1, revenue: 5000000, color: 'bg-gray-500' }
  ]

  // Revenue trend data
  const revenueTrend = [
    { month: 'Jan', revenue: 18500000, orders: 3700 },
    { month: 'Feb', revenue: 19800000, orders: 3950 },
    { month: 'Mar', revenue: 21500000, orders: 4300 },
    { month: 'Apr', revenue: 22800000, orders: 4550 },
    { month: 'May', revenue: 23500000, orders: 4700 },
    { month: 'Jun', revenue: 24000000, orders: 4800 }
  ]

  // Customer lifetime value distribution
  const ltvDistribution = [
    { range: '₹0-10K', count: 1200, percentage: 22.9 },
    { range: '₹10K-50K', count: 2400, percentage: 45.8 },
    { range: '₹50K-100K', count: 1100, percentage: 21.0 },
    { range: '₹100K-500K', count: 440, percentage: 8.4 },
    { range: '₹500K+', count: 100, percentage: 1.9 }
  ]

  // Purchase frequency data
  const purchaseFrequency = [
    { frequency: '1x', count: 800, label: 'One-time' },
    { frequency: '2-5x', count: 2400, label: 'Regular' },
    { frequency: '6-10x', count: 1500, label: 'Frequent' },
    { frequency: '10x+', count: 540, label: 'VIP' }
  ]

  // Customer satisfaction distribution
  const satisfactionDistribution = [
    { rating: 5, count: 2800, percentage: 53.4 },
    { rating: 4, count: 1800, percentage: 34.3 },
    { rating: 3, count: 450, percentage: 8.6 },
    { rating: 2, count: 150, percentage: 2.9 },
    { rating: 1, count: 40, percentage: 0.8 }
  ]

  // Top customers by revenue
  const topCustomers = [
    { name: 'Raj Kumar', revenue: 250000, orders: 50, avgOrder: 5000, status: 'VIP' },
    { name: 'Priya Sharma', revenue: 180000, orders: 36, avgOrder: 5000, status: 'VIP' },
    { name: 'Amit Singh', revenue: 150000, orders: 30, avgOrder: 5000, status: 'Active' },
    { name: 'Sarah Khan', revenue: 120000, orders: 24, avgOrder: 5000, status: 'Active' },
    { name: 'Mike Ross', revenue: 100000, orders: 20, avgOrder: 5000, status: 'Active' }
  ]

  // Geographic distribution
  const geographicData = [
    { location: 'Mumbai', customers: 1500, revenue: 45000000 },
    { location: 'Delhi', customers: 1200, revenue: 36000000 },
    { location: 'Bangalore', customers: 1000, revenue: 30000000 },
    { location: 'Chennai', customers: 800, revenue: 24000000 },
    { location: 'Kolkata', customers: 740, revenue: 22000000 }
  ]

  // Retention vs Churn trend
  const retentionChurnTrend = [
    { month: 'Jan', retention: 82, churn: 18 },
    { month: 'Feb', retention: 83, churn: 17 },
    { month: 'Mar', retention: 84, churn: 16 },
    { month: 'Apr', retention: 84.5, churn: 15.5 },
    { month: 'May', retention: 85, churn: 15 },
    { month: 'Jun', retention: 85, churn: 15 }
  ]

  // Calculate max values for charts
  const maxRevenue = Math.max(...revenueTrend.map(r => r.revenue))
  const maxCustomers = Math.max(...growthTrend.map(g => g.customers))
  const maxLtv = Math.max(...ltvDistribution.map(l => l.count))

  return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-gray-900' : 'bg-gray-50'} transition-colors duration-200`}>
      {/* Header */}
      <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-b sticky top-0 z-40 transition-colors`}>
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              variant="outline"
              onClick={() => router.back()}
              className={`${darkMode ? 'border-gray-600 bg-gray-700 text-gray-300 hover:bg-gray-600 hover:text-white hover:border-gray-500' : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-100 hover:text-gray-900'} transition-all duration-200`}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} transition-colors`}>
                Customer Analytics
              </h1>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'} transition-colors`}>
                Comprehensive customer insights and trends
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Select value={timeRange} onValueChange={setTimeRange}>
              <SelectTrigger className={`w-[150px] ${darkMode ? 'bg-gray-700 border-gray-600 text-white hover:bg-gray-600 hover:border-gray-500' : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'} transition-colors`}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}>
                <SelectItem value="7d" className={darkMode ? 'text-gray-300 hover:bg-gray-700' : 'hover:bg-gray-50'}>Last 7 days</SelectItem>
                <SelectItem value="30d" className={darkMode ? 'text-gray-300 hover:bg-gray-700' : 'hover:bg-gray-50'}>Last 30 days</SelectItem>
                <SelectItem value="90d" className={darkMode ? 'text-gray-300 hover:bg-gray-700' : 'hover:bg-gray-50'}>Last 90 days</SelectItem>
                <SelectItem value="1y" className={darkMode ? 'text-gray-300 hover:bg-gray-700' : 'hover:bg-gray-50'}>Last year</SelectItem>
              </SelectContent>
            </Select>
            <Button
              variant="outline"
              size="sm"
              onClick={handleRefresh}
              disabled={isLoading}
              className={`${darkMode ? 'border-gray-600 bg-gray-700 text-gray-300 hover:bg-gray-600 hover:text-white hover:border-gray-500' : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-100 hover:text-gray-900'} transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={toggleDarkMode}
              className={`${darkMode ? 'border-gray-600 bg-gray-700 text-yellow-300 hover:bg-gray-600 hover:text-yellow-200 hover:border-gray-500' : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-100 hover:text-gray-900'} transition-all duration-200`}
              title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6">
        {/* Key Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Customer Growth */}
          <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} transition-colors`}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'} transition-colors`}>Customer Growth</h3>
                <TrendingUp className={`h-5 w-5 ${darkMode ? 'text-green-400' : 'text-green-600'} transition-colors`} />
              </div>
              <div className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} transition-colors mb-1`}>
                +{analyticsStats.customerGrowth}%
              </div>
              <p className={`text-xs ${darkMode ? 'text-green-400' : 'text-green-600'} transition-colors`}>
                ↑ {analyticsStats.newCustomers} new customers this month
              </p>
            </CardContent>
          </Card>

          {/* Retention Rate */}
          <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} transition-colors`}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'} transition-colors`}>Retention Rate</h3>
                <CheckCircle className={`h-5 w-5 ${darkMode ? 'text-blue-400' : 'text-blue-600'} transition-colors`} />
              </div>
              <div className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} transition-colors mb-1`}>
                {analyticsStats.retentionRate}%
              </div>
              <p className={`text-xs ${darkMode ? 'text-blue-400' : 'text-blue-600'} transition-colors`}>
                ↑ 3% from last month
              </p>
            </CardContent>
          </Card>

          {/* Lifetime Value */}
          <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} transition-colors`}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'} transition-colors`}>Avg Lifetime Value</h3>
                <DollarSign className={`h-5 w-5 ${darkMode ? 'text-purple-400' : 'text-purple-600'} transition-colors`} />
              </div>
              <div className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} transition-colors mb-1`}>
                ₹{(analyticsStats.lifetimeValue / 100000).toFixed(1)}L
              </div>
              <p className={`text-xs ${darkMode ? 'text-purple-400' : 'text-purple-600'} transition-colors`}>
                Avg {analyticsStats.averageLifetime} years
              </p>
            </CardContent>
          </Card>

          {/* Customer Satisfaction */}
          <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} transition-colors`}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'} transition-colors`}>Satisfaction</h3>
                <Star className={`h-5 w-5 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'} transition-colors fill-current`} />
              </div>
              <div className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} transition-colors mb-1`}>
                {analyticsStats.customerSatisfaction}/5
              </div>
              <p className={`text-xs ${darkMode ? 'text-yellow-400' : 'text-yellow-600'} transition-colors`}>
                Based on {analyticsStats.totalCustomers} reviews
              </p>
            </CardContent>
          </Card>

          {/* Total Revenue */}
          <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} transition-colors`}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'} transition-colors`}>Total Revenue</h3>
                <DollarSign className={`h-5 w-5 ${darkMode ? 'text-green-400' : 'text-green-600'} transition-colors`} />
              </div>
              <div className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} transition-colors mb-1`}>
                ₹{(analyticsStats.totalRevenue / 10000000).toFixed(1)}Cr
              </div>
              <p className={`text-xs ${darkMode ? 'text-green-400' : 'text-green-600'} transition-colors`}>
                ↑ 18.2% from last period
              </p>
            </CardContent>
          </Card>

          {/* Average Order Value */}
          <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} transition-colors`}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'} transition-colors`}>Avg Order Value</h3>
                <ShoppingCart className={`h-5 w-5 ${darkMode ? 'text-orange-400' : 'text-orange-600'} transition-colors`} />
              </div>
              <div className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} transition-colors mb-1`}>
                ₹{analyticsStats.averageOrder.toLocaleString()}
              </div>
              <p className={`text-xs ${darkMode ? 'text-orange-400' : 'text-orange-600'} transition-colors`}>
                {analyticsStats.purchaseFrequency}x per customer
              </p>
            </CardContent>
          </Card>

          {/* Churn Rate */}
          <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} transition-colors`}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'} transition-colors`}>Churn Rate</h3>
                <TrendingDown className={`h-5 w-5 ${darkMode ? 'text-red-400' : 'text-red-600'} transition-colors`} />
              </div>
              <div className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} transition-colors mb-1`}>
                {analyticsStats.churnRate}%
              </div>
              <p className={`text-xs ${darkMode ? 'text-red-400' : 'text-red-600'} transition-colors`}>
                ↓ 2% from last month
              </p>
            </CardContent>
          </Card>

          {/* Support Tickets */}
          <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} transition-colors`}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'} transition-colors`}>Open Tickets</h3>
                <AlertCircle className={`h-5 w-5 ${darkMode ? 'text-red-400' : 'text-red-600'} transition-colors`} />
              </div>
              <div className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} transition-colors mb-1`}>
                {analyticsStats.supportTickets}
              </div>
              <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'} transition-colors`}>
                Avg resolution: 2.5 hours
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Charts and Visualizations */}
        <Tabs defaultValue="overview" className={`mb-6 ${darkMode ? 'text-white' : ''}`}>
          <TabsList className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} transition-colors p-1`}>
            <TabsTrigger 
              value="overview"
              className={`${darkMode ? 'data-[state=active]:bg-gray-700 data-[state=active]:text-white text-gray-400' : 'data-[state=active]:bg-gray-100 data-[state=active]:text-gray-900 text-gray-600'} transition-colors`}
            >
              Overview
            </TabsTrigger>
            <TabsTrigger 
              value="segmentation"
              className={`${darkMode ? 'data-[state=active]:bg-gray-700 data-[state=active]:text-white text-gray-400' : 'data-[state=active]:bg-gray-100 data-[state=active]:text-gray-900 text-gray-600'} transition-colors`}
            >
              Segmentation
            </TabsTrigger>
            <TabsTrigger 
              value="revenue"
              className={`${darkMode ? 'data-[state=active]:bg-gray-700 data-[state=active]:text-white text-gray-400' : 'data-[state=active]:bg-gray-100 data-[state=active]:text-gray-900 text-gray-600'} transition-colors`}
            >
              Revenue
            </TabsTrigger>
            <TabsTrigger 
              value="satisfaction"
              className={`${darkMode ? 'data-[state=active]:bg-gray-700 data-[state=active]:text-white text-gray-400' : 'data-[state=active]:bg-gray-100 data-[state=active]:text-gray-900 text-gray-600'} transition-colors`}
            >
              Satisfaction
            </TabsTrigger>
            <TabsTrigger 
              value="geography"
              className={`${darkMode ? 'data-[state=active]:bg-gray-700 data-[state=active]:text-white text-gray-400' : 'data-[state=active]:bg-gray-100 data-[state=active]:text-gray-900 text-gray-600'} transition-colors`}
            >
              Geography
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Customer Growth Trend */}
              <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} transition-colors`}>
                <CardHeader>
                  <CardTitle className={darkMode ? 'text-white' : 'text-gray-900'}>Customer Growth Trend</CardTitle>
                  <CardDescription className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                    Monthly customer count and growth rate
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {growthTrend.map((item, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                            {item.month}
                          </span>
                          <div className="flex items-center gap-4">
                            <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                              {item.customers.toLocaleString()} customers
                            </span>
                            <Badge className={`${darkMode ? 'bg-green-900 text-green-300' : 'bg-green-100 text-green-800'}`}>
                              +{item.growth}%
                            </Badge>
                          </div>
                        </div>
                        <div className={`w-full ${darkMode ? 'bg-gray-700' : 'bg-gray-200'} rounded-full h-2`}>
                          <div 
                            className={`${darkMode ? 'bg-green-500' : 'bg-green-600'} h-2 rounded-full transition-all`}
                            style={{ width: `${(item.customers / maxCustomers) * 100}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Retention vs Churn */}
              <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} transition-colors`}>
                <CardHeader>
                  <CardTitle className={darkMode ? 'text-white' : 'text-gray-900'}>Retention vs Churn</CardTitle>
                  <CardDescription className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                    Monthly retention and churn rates
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {retentionChurnTrend.map((item, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                            {item.month}
                          </span>
                        </div>
                        <div className="flex gap-2">
                          <div className="flex-1">
                            <div className={`w-full ${darkMode ? 'bg-gray-700' : 'bg-gray-200'} rounded-full h-3`}>
                              <div 
                                className="bg-blue-600 h-3 rounded-l-full"
                                style={{ width: `${item.retention}%` }}
                              />
                            </div>
                            <div className="flex justify-between mt-1">
                              <span className={`text-xs ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}>
                                Retention: {item.retention}%
                              </span>
                            </div>
                          </div>
                          <div className="flex-1">
                            <div className={`w-full ${darkMode ? 'bg-gray-700' : 'bg-gray-200'} rounded-full h-3`}>
                              <div 
                                className="bg-red-600 h-3 rounded-r-full"
                                style={{ width: `${item.churn}%` }}
                              />
                            </div>
                            <div className="flex justify-between mt-1">
                              <span className={`text-xs ${darkMode ? 'text-red-400' : 'text-red-600'}`}>
                                Churn: {item.churn}%
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Top Customers */}
            <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} transition-colors`}>
          <CardHeader>
                <CardTitle className={darkMode ? 'text-white' : 'text-gray-900'}>Top Customers by Revenue</CardTitle>
                <CardDescription className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                  Your highest-value customers
                </CardDescription>
          </CardHeader>
          <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className={`border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                        <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-400' : 'text-gray-600'} font-medium`}>Customer</th>
                        <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-400' : 'text-gray-600'} font-medium`}>Revenue</th>
                        <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-400' : 'text-gray-600'} font-medium`}>Orders</th>
                        <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-400' : 'text-gray-600'} font-medium`}>Avg Order</th>
                        <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-400' : 'text-gray-600'} font-medium`}>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {topCustomers.map((customer, index) => (
                        <tr 
                          key={index} 
                          className={`border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'} ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-50'} transition-colors cursor-pointer`}
                        >
                          <td className={`py-3 px-4 ${darkMode ? 'text-white' : 'text-gray-900'} font-medium`}>{customer.name}</td>
                          <td className={`py-3 px-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>₹{customer.revenue.toLocaleString()}</td>
                          <td className={`py-3 px-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{customer.orders}</td>
                          <td className={`py-3 px-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>₹{customer.avgOrder.toLocaleString()}</td>
                          <td className="py-3 px-4">
                            <Badge className={customer.status === 'VIP' ? `${darkMode ? 'bg-yellow-900 text-yellow-300 border-yellow-700' : 'bg-yellow-100 text-yellow-800 border-yellow-200'}` : `${darkMode ? 'bg-green-900 text-green-300 border-green-700' : 'bg-green-100 text-green-800 border-green-200'}`}>
                              {customer.status}
                            </Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Segmentation Tab */}
          <TabsContent value="segmentation" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Customer Segmentation */}
              <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} transition-colors`}>
                <CardHeader>
                  <CardTitle className={darkMode ? 'text-white' : 'text-gray-900'}>Customer Segmentation</CardTitle>
                  <CardDescription className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                    Distribution by customer status
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {customerSegments.map((segment, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-2">
                            <div className={`w-3 h-3 rounded-full ${segment.color}`} />
                            <span className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                              {segment.segment}
                            </span>
                          </div>
                          <div className="flex items-center gap-4">
                            <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                              {segment.count.toLocaleString()} ({segment.percentage}%)
                            </span>
                          </div>
                        </div>
                        <div className={`w-full ${darkMode ? 'bg-gray-700' : 'bg-gray-200'} rounded-full h-3`}>
                          <div 
                            className={`${segment.color} h-3 rounded-full transition-all`}
                            style={{ width: `${segment.percentage}%` }}
                          />
                        </div>
                        <div className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                          Revenue: ₹{(segment.revenue / 1000000).toFixed(1)}M
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Lifetime Value Distribution */}
              <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} transition-colors`}>
                <CardHeader>
                  <CardTitle className={darkMode ? 'text-white' : 'text-gray-900'}>Lifetime Value Distribution</CardTitle>
                  <CardDescription className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                    Customer distribution by LTV ranges
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {ltvDistribution.map((item, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                            {item.range}
                          </span>
                          <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                            {item.count.toLocaleString()} ({item.percentage}%)
                          </span>
                        </div>
                        <div className={`w-full ${darkMode ? 'bg-gray-700' : 'bg-gray-200'} rounded-full h-3`}>
                          <div 
                            className={`${darkMode ? 'bg-purple-500' : 'bg-purple-600'} h-3 rounded-full transition-all`}
                            style={{ width: `${item.percentage}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Purchase Frequency */}
              <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} transition-colors`}>
                <CardHeader>
                  <CardTitle className={darkMode ? 'text-white' : 'text-gray-900'}>Purchase Frequency</CardTitle>
                  <CardDescription className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                    Customer purchase behavior patterns
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {purchaseFrequency.map((item, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                            {item.label}
                          </span>
                          <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                            {item.count.toLocaleString()} customers
                          </span>
                        </div>
                        <div className={`w-full ${darkMode ? 'bg-gray-700' : 'bg-gray-200'} rounded-full h-3`}>
                          <div 
                            className={`${darkMode ? 'bg-blue-500' : 'bg-blue-600'} h-3 rounded-full transition-all`}
                            style={{ width: `${(item.count / analyticsStats.totalCustomers) * 100}%` }}
                          />
                        </div>
                      </div>
                    ))}
              </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Revenue Tab */}
          <TabsContent value="revenue" className="space-y-6">
            <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} transition-colors`}>
              <CardHeader>
                <CardTitle className={darkMode ? 'text-white' : 'text-gray-900'}>Revenue Trend</CardTitle>
                <CardDescription className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                  Monthly revenue and order trends
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {revenueTrend.map((item, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                          {item.month}
                        </span>
                        <div className="flex items-center gap-4">
                          <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                            ₹{(item.revenue / 1000000).toFixed(1)}M
                          </span>
                          <span className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                            {item.orders} orders
                          </span>
                        </div>
                      </div>
                      <div className={`w-full ${darkMode ? 'bg-gray-700' : 'bg-gray-200'} rounded-full h-4`}>
                        <div 
                          className={`${darkMode ? 'bg-green-500' : 'bg-green-600'} h-4 rounded-full transition-all flex items-center justify-end pr-2`}
                          style={{ width: `${(item.revenue / maxRevenue) * 100}%` }}
                        >
                          <span className="text-xs font-medium text-white">
                            {((item.revenue / maxRevenue) * 100).toFixed(0)}%
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Satisfaction Tab */}
          <TabsContent value="satisfaction" className="space-y-6">
            <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} transition-colors`}>
              <CardHeader>
                <CardTitle className={darkMode ? 'text-white' : 'text-gray-900'}>Customer Satisfaction Distribution</CardTitle>
                <CardDescription className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                  Rating distribution across all customers
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {satisfactionDistribution.map((item, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <div className="flex">
                            {[...Array(5)].map((_, i) => (
                              <Star 
                                key={i} 
                                className={`h-4 w-4 ${i < item.rating ? (darkMode ? 'text-yellow-400 fill-current' : 'text-yellow-500 fill-current') : (darkMode ? 'text-gray-600' : 'text-gray-300')}`} 
                              />
                            ))}
                          </div>
                          <span className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                            {item.rating} stars
                          </span>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                            {item.count.toLocaleString()} ({item.percentage}%)
                          </span>
                        </div>
                      </div>
                      <div className={`w-full ${darkMode ? 'bg-gray-700' : 'bg-gray-200'} rounded-full h-3`}>
                        <div 
                          className={`${darkMode ? 'bg-yellow-500' : 'bg-yellow-600'} h-3 rounded-full transition-all`}
                          style={{ width: `${item.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Geography Tab */}
          <TabsContent value="geography" className="space-y-6">
            <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} transition-colors`}>
              <CardHeader>
                <CardTitle className={darkMode ? 'text-white' : 'text-gray-900'}>Geographic Distribution</CardTitle>
                <CardDescription className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                  Customer and revenue distribution by location
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {geographicData.map((item, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                          {item.location}
                        </span>
                        <div className="flex items-center gap-4">
                          <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                            {item.customers.toLocaleString()} customers
                          </span>
                          <span className={`text-sm font-medium ${darkMode ? 'text-green-400' : 'text-green-600'}`}>
                            ₹{(item.revenue / 1000000).toFixed(1)}M
                          </span>
                        </div>
                      </div>
                      <div className={`w-full ${darkMode ? 'bg-gray-700' : 'bg-gray-200'} rounded-full h-3`}>
                        <div 
                          className={`${darkMode ? 'bg-indigo-500' : 'bg-indigo-600'} h-3 rounded-full transition-all`}
                          style={{ width: `${(item.customers / Math.max(...geographicData.map(g => g.customers))) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
            </div>
          </CardContent>
        </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
