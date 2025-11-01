'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft,
  Package,
  Search,
  Filter,
  Plus,
  Edit,
  Trash2,
  Eye,
  Download,
  Upload,
  RefreshCw,
  Star,
  TrendingUp,
  TrendingDown,
  BarChart3,
  PieChart,
  LineChart,
  Users,
  Target,
  Award,
  Crown,
  Shield,
  Activity,
  Zap,
  Building2,
  Bell,
  MessageSquare,
  Send,
  Save,
  CheckCircle,
  Clock,
  AlertCircle,
  Home,
  Workflow,
  ChevronRight,
  ChevronDown,
  Gift,
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  MoreHorizontal,
  X,
  Check,
  CreditCard,
  Receipt,
  Percent,
  Banknote,
  Coins,
  Smartphone,
  Laptop,
  Monitor,
  Mouse,
  Keyboard,
  Headphones,
  Speaker,
  Camera,
  Tablet,
  Watch,
  Gamepad2,
  Wifi,
  Bluetooth,
  Battery,
  Cpu,
  HardDrive,
  MemoryStick,
  Usb,
  Cable,
  Power,
  Volume2,
  Mic,
  Video,
  Image,
  Music,
  Play,
  Pause,
  Stop,
  SkipBack,
  SkipForward,
  Repeat,
  Shuffle,
  VolumeX,
  Volume1
} from 'lucide-react'

export default function SalesProducts() {
  const router = useRouter()
  const [products, setProducts] = useState<any[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedBrand, setSelectedBrand] = useState('all')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [isLoading, setIsLoading] = useState(false)

  // Product statistics
  const productStats = [
    {
      title: 'Total Products',
      value: '1,250',
      change: '+5.2%',
      trend: 'up',
      icon: Package,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      title: 'Top Seller',
      value: 'Dell Laptop',
      change: '+15.3%',
      trend: 'up',
      icon: Star,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      title: 'Low Stock',
      value: '45',
      change: '-2.1%',
      trend: 'down',
      icon: AlertCircle,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    },
    {
      title: 'Revenue',
      value: '₹2.5M',
      change: '+12.5%',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    }
  ]

  // Mock products data
  useEffect(() => {
    const mockProducts = [
      {
        id: 1,
        name: 'Dell Inspiron Laptop',
        sku: 'LAP001',
        price: 45000,
        cost: 35000,
        stock: 15,
        category: 'Laptops',
        brand: 'Dell',
        status: 'in-stock',
        image: '💻',
        sales: 150,
        revenue: 6750000
      },
      {
        id: 2,
        name: 'Wireless Mouse',
        sku: 'MOU001',
        price: 1500,
        cost: 1000,
        stock: 50,
        category: 'Accessories',
        brand: 'Logitech',
        status: 'in-stock',
        image: '🖱️',
        sales: 300,
        revenue: 450000
      },
      {
        id: 3,
        name: 'Mechanical Keyboard',
        sku: 'KEY001',
        price: 3500,
        cost: 2500,
        stock: 5,
        category: 'Accessories',
        brand: 'Corsair',
        status: 'low-stock',
        image: '⌨️',
        sales: 80,
        revenue: 280000
      },
      {
        id: 4,
        name: '24" LED Monitor',
        sku: 'MON001',
        price: 12000,
        cost: 9000,
        stock: 0,
        category: 'Monitors',
        brand: 'Samsung',
        status: 'out-of-stock',
        image: '🖥️',
        sales: 200,
        revenue: 2400000
      },
      {
        id: 5,
        name: 'iPhone 15',
        sku: 'PHO001',
        price: 75000,
        cost: 65000,
        stock: 10,
        category: 'Phones',
        brand: 'Apple',
        status: 'in-stock',
        image: '📱',
        sales: 120,
        revenue: 9000000
      }
    ]
    setProducts(mockProducts)
  }, [])

  const categories = ['All Categories', 'Laptops', 'Accessories', 'Monitors', 'Phones', 'Tablets', 'Audio']
  const brands = ['All Brands', 'Dell', 'Logitech', 'Corsair', 'Samsung', 'Apple', 'Sony', 'JBL']
  const statuses = ['All Status', 'In Stock', 'Low Stock', 'Out of Stock']

  // Get status color
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'in-stock':
        return 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
      case 'low-stock':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400'
      case 'out-of-stock':
        return 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
    }
  }

  // Filter products
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.sku.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory
    const matchesBrand = selectedBrand === 'all' || product.brand === selectedBrand
    const matchesStatus = selectedStatus === 'all' || product.status === selectedStatus
    return matchesSearch && matchesCategory && matchesBrand && matchesStatus
  })

  // View product details
  const viewProductDetails = (id: number) => {
    router.push(`/sales/products/${id}`)
  }

  // Edit product
  const editProduct = (id: number) => {
    router.push(`/sales/products/${id}/edit`)
  }

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-purple-900 p-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Button
                  variant="outline"
                  onClick={() => router.push('/sales')}
                  className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Sales</span>
                </Button>
                <div className="h-6 w-px bg-gray-300 dark:bg-gray-600"></div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-green-600 to-teal-600 rounded-xl flex items-center justify-center">
                    <Package className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">📦 Sales Products</h1>
                    <p className="text-gray-600 dark:text-gray-300">Product performance and analytics</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft,
  Package,
  Search,
  Filter,
  Plus,
  Edit,
  Trash2,
  Eye,
  Download,
  Upload,
  RefreshCw,
  Star,
  TrendingUp,
  TrendingDown,
  BarChart3,
  PieChart,
  LineChart,
  Users,
  Target,
  Award,
  Crown,
  Shield,
  Activity,
  Zap,
  Building2,
  Bell,
  MessageSquare,
  Send,
  Save,
  CheckCircle,
  Clock,
  AlertCircle,
  Home,
  Workflow,
  ChevronRight,
  ChevronDown,
  Gift,
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  MoreHorizontal,
  X,
  Check,
  CreditCard,
  Receipt,
  Percent,
  Banknote,
  Coins,
  Smartphone,
  Laptop,
  Monitor,
  Mouse,
  Keyboard,
  Headphones,
  Speaker,
  Camera,
  Tablet,
  Watch,
  Gamepad2,
  Wifi,
  Bluetooth,
  Battery,
  Cpu,
  HardDrive,
  MemoryStick,
  Usb,
  Cable,
  Power,
  Volume2,
  Mic,
  Video,
  Image,
  Music,
  Play,
  Pause,
  Stop,
  SkipBack,
  SkipForward,
  Repeat,
  Shuffle,
  VolumeX,
  Volume1
} from 'lucide-react'

export default function SalesProducts() {
  const router = useRouter()
  const [products, setProducts] = useState<any[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedBrand, setSelectedBrand] = useState('all')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [isLoading, setIsLoading] = useState(false)

  // Product statistics
  const productStats = [
    {
      title: 'Total Products',
      value: '1,250',
      change: '+5.2%',
      trend: 'up',
      icon: Package,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      title: 'Top Seller',
      value: 'Dell Laptop',
      change: '+15.3%',
      trend: 'up',
      icon: Star,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      title: 'Low Stock',
      value: '45',
      change: '-2.1%',
      trend: 'down',
      icon: AlertCircle,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    },
    {
      title: 'Revenue',
      value: '₹2.5M',
      change: '+12.5%',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    }
  ]

  // Mock products data
  useEffect(() => {
    const mockProducts = [
      {
        id: 1,
        name: 'Dell Inspiron Laptop',
        sku: 'LAP001',
        price: 45000,
        cost: 35000,
        stock: 15,
        category: 'Laptops',
        brand: 'Dell',
        status: 'in-stock',
        image: '💻',
        sales: 150,
        revenue: 6750000
      },
      {
        id: 2,
        name: 'Wireless Mouse',
        sku: 'MOU001',
        price: 1500,
        cost: 1000,
        stock: 50,
        category: 'Accessories',
        brand: 'Logitech',
        status: 'in-stock',
        image: '🖱️',
        sales: 300,
        revenue: 450000
      },
      {
        id: 3,
        name: 'Mechanical Keyboard',
        sku: 'KEY001',
        price: 3500,
        cost: 2500,
        stock: 5,
        category: 'Accessories',
        brand: 'Corsair',
        status: 'low-stock',
        image: '⌨️',
        sales: 80,
        revenue: 280000
      },
      {
        id: 4,
        name: '24" LED Monitor',
        sku: 'MON001',
        price: 12000,
        cost: 9000,
        stock: 0,
        category: 'Monitors',
        brand: 'Samsung',
        status: 'out-of-stock',
        image: '🖥️',
        sales: 200,
        revenue: 2400000
      },
      {
        id: 5,
        name: 'iPhone 15',
        sku: 'PHO001',
        price: 75000,
        cost: 65000,
        stock: 10,
        category: 'Phones',
        brand: 'Apple',
        status: 'in-stock',
        image: '📱',
        sales: 120,
        revenue: 9000000
      }
    ]
    setProducts(mockProducts)
  }, [])

  const categories = ['All Categories', 'Laptops', 'Accessories', 'Monitors', 'Phones', 'Tablets', 'Audio']
  const brands = ['All Brands', 'Dell', 'Logitech', 'Corsair', 'Samsung', 'Apple', 'Sony', 'JBL']
  const statuses = ['All Status', 'In Stock', 'Low Stock', 'Out of Stock']

  // Get status color
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'in-stock':
        return 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
      case 'low-stock':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400'
      case 'out-of-stock':
        return 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
    }
  }

  // Filter products
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.sku.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory
    const matchesBrand = selectedBrand === 'all' || product.brand === selectedBrand
    const matchesStatus = selectedStatus === 'all' || product.status === selectedStatus
    return matchesSearch && matchesCategory && matchesBrand && matchesStatus
  })

  // View product details
  const viewProductDetails = (id: number) => {
    router.push(`/sales/products/${id}`)
  }

  // Edit product
  const editProduct = (id: number) => {
    router.push(`/sales/products/${id}/edit`)
  }

  
  const handleDownloadclassNameh4w4spanExportspan = () => {
    console.log('<Download className="h-4 w-4" />
                  <span>Export</span> clicked');
    // TODO: Implement <Download className="h-4 w-4" />
                  <span>Export</span> functionality
  };
return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-purple-900 p-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Button
                  variant="outline"
                  onClick={() => router.push('/sales')}
                  className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Sales</span>
                </Button>
                <div className="h-6 w-px bg-gray-300 dark:bg-gray-600"></div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-green-600 to-teal-600 rounded-xl flex items-center justify-center">
                    <Package className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">📦 Sales Products</h1>
                    <p className="text-gray-600 dark:text-gray-300">Product performance and analytics</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Buttonvariant="outline" className="flex items-center space-x-2" onClick={handleDownloadclassNameh4w4spanExportspan}>
                  <Download className="h-4 w-4" />
                  <span>Export</span>
                </Button>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Product
                </Button>
              </div>
            </div>
          </div>

          {/* Product Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {productStats.map((stat, index) => {
              const IconComponent = stat.icon
              return (
                <Card key={index} className={`${stat.bgColor} rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20 backdrop-blur-sm hover:shadow-xl transition-all duration-300 transform hover:scale-105`}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                        <IconComponent className={`h-6 w-6 ${stat.color}`} />
                      </div>
                      <div className="flex items-center">
                        {stat.trend === 'up' ? (
                          <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                        ) : (
                          <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                        )}
                        <span className={`text-sm font-medium ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                          {stat.change}
                        </span>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">{stat.title}</p>
                      <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Search and Filters */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
              <CardTitle className="text-gray-900 dark:text-white flex items-center space-x-2">
                <Search className="h-5 w-5 text-blue-600" />
                <span>Search & Filters</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    placeholder="Search products..."
                    className="pl-10"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                >
                  {categories.map(category => (
                    <option key={category} value={category === 'All Categories' ? 'all' : category}>
                      {category}
                    </option>
                  ))}
                </select>
                <select
                  value={selectedBrand}
                  onChange={(e) => setSelectedBrand(e.target.value)}
                  className="px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                >
                  {brands.map(brand => (
                    <option key={brand} value={brand === 'All Brands' ? 'all' : brand}>
                      {brand}
                    </option>
                  ))}
                </select>
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                >
                  {statuses.map(status => (
                    <option key={status} value={status === 'All Status' ? 'all' : status.toLowerCase().replace(' ', '-')}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>
            </CardContent>
          </Card>

          {/* Products Table */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20">
              <CardTitle className="text-gray-900 dark:text-white flex items-center space-x-2">
                <Package className="h-5 w-5 text-green-600" />
                <span>Products ({filteredProducts.length})</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {filteredProducts.map((product) => (
                  <div key={product.id} className="flex items-center justify-between p-4 bg-gray-50/50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100/50 dark:hover:bg-gray-600/50 transition-colors">
                    <div className="flex items-center space-x-4">
                      <div className="text-3xl">{product.image}</div>
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">{product.name}</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{product.sku} • {product.brand}</p>
                        <p className="text-xs text-gray-400 dark:text-gray-500">{product.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-6">
                      <div className="text-right">
                        <p className="text-sm text-gray-500 dark:text-gray-400">Price</p>
                        <p className="font-semibold text-gray-900 dark:text-white">₹{product.price.toLocaleString()}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-500 dark:text-gray-400">Stock</p>
                        <p className="font-semibold text-gray-900 dark:text-white">{product.stock}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-500 dark:text-gray-400">Sales</p>
                        <p className="font-semibold text-gray-900 dark:text-white">{product.sales}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-500 dark:text-gray-400">Revenue</p>
                        <p className="font-semibold text-gray-900 dark:text-white">₹{product.revenue.toLocaleString()}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge className={getStatusColor(product.status)}>
                          {product.status.replace('-', ' ').toUpperCase()}
                        </Badge>
                        <div className="flex items-center space-x-2">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => viewProductDetails(product.id)}
                            className="text-blue-600 hover:text-blue-700"
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => editProduct(product.id)}
                            className="text-green-600 hover:text-green-700"
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              {filteredProducts.length === 0 && (
                <div className="text-center py-12">
                  <Package className="h-16 w-16 mx-auto mb-3 text-gray-400" />
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No products found</h3>
                  <p className="text-gray-500 dark:text-gray-400 mb-4">
                    {searchQuery || selectedCategory !== 'all' || selectedBrand !== 'all' || selectedStatus !== 'all'
                      ? 'Try adjusting your search or filter criteria'
                      : 'No products available'
                    }
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}

                'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft,
  Package,
  Search,
  Filter,
  Plus,
  Edit,
  Trash2,
  Eye,
  Download,
  Upload,
  RefreshCw,
  Star,
  TrendingUp,
  TrendingDown,
  BarChart3,
  PieChart,
  LineChart,
  Users,
  Target,
  Award,
  Crown,
  Shield,
  Activity,
  Zap,
  Building2,
  Bell,
  MessageSquare,
  Send,
  Save,
  CheckCircle,
  Clock,
  AlertCircle,
  Home,
  Workflow,
  ChevronRight,
  ChevronDown,
  Gift,
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  MoreHorizontal,
  X,
  Check,
  CreditCard,
  Receipt,
  Percent,
  Banknote,
  Coins,
  Smartphone,
  Laptop,
  Monitor,
  Mouse,
  Keyboard,
  Headphones,
  Speaker,
  Camera,
  Tablet,
  Watch,
  Gamepad2,
  Wifi,
  Bluetooth,
  Battery,
  Cpu,
  HardDrive,
  MemoryStick,
  Usb,
  Cable,
  Power,
  Volume2,
  Mic,
  Video,
  Image,
  Music,
  Play,
  Pause,
  Stop,
  SkipBack,
  SkipForward,
  Repeat,
  Shuffle,
  VolumeX,
  Volume1
} from 'lucide-react'

export default function SalesProducts() {
  const router = useRouter()
  const [products, setProducts] = useState<any[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedBrand, setSelectedBrand] = useState('all')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [isLoading, setIsLoading] = useState(false)

  // Product statistics
  const productStats = [
    {
      title: 'Total Products',
      value: '1,250',
      change: '+5.2%',
      trend: 'up',
      icon: Package,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      title: 'Top Seller',
      value: 'Dell Laptop',
      change: '+15.3%',
      trend: 'up',
      icon: Star,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      title: 'Low Stock',
      value: '45',
      change: '-2.1%',
      trend: 'down',
      icon: AlertCircle,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    },
    {
      title: 'Revenue',
      value: '₹2.5M',
      change: '+12.5%',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    }
  ]

  // Mock products data
  useEffect(() => {
    const mockProducts = [
      {
        id: 1,
        name: 'Dell Inspiron Laptop',
        sku: 'LAP001',
        price: 45000,
        cost: 35000,
        stock: 15,
        category: 'Laptops',
        brand: 'Dell',
        status: 'in-stock',
        image: '💻',
        sales: 150,
        revenue: 6750000
      },
      {
        id: 2,
        name: 'Wireless Mouse',
        sku: 'MOU001',
        price: 1500,
        cost: 1000,
        stock: 50,
        category: 'Accessories',
        brand: 'Logitech',
        status: 'in-stock',
        image: '🖱️',
        sales: 300,
        revenue: 450000
      },
      {
        id: 3,
        name: 'Mechanical Keyboard',
        sku: 'KEY001',
        price: 3500,
        cost: 2500,
        stock: 5,
        category: 'Accessories',
        brand: 'Corsair',
        status: 'low-stock',
        image: '⌨️',
        sales: 80,
        revenue: 280000
      },
      {
        id: 4,
        name: '24" LED Monitor',
        sku: 'MON001',
        price: 12000,
        cost: 9000,
        stock: 0,
        category: 'Monitors',
        brand: 'Samsung',
        status: 'out-of-stock',
        image: '🖥️',
        sales: 200,
        revenue: 2400000
      },
      {
        id: 5,
        name: 'iPhone 15',
        sku: 'PHO001',
        price: 75000,
        cost: 65000,
        stock: 10,
        category: 'Phones',
        brand: 'Apple',
        status: 'in-stock',
        image: '📱',
        sales: 120,
        revenue: 9000000
      }
    ]
    setProducts(mockProducts)
  }, [])

  const categories = ['All Categories', 'Laptops', 'Accessories', 'Monitors', 'Phones', 'Tablets', 'Audio']
  const brands = ['All Brands', 'Dell', 'Logitech', 'Corsair', 'Samsung', 'Apple', 'Sony', 'JBL']
  const statuses = ['All Status', 'In Stock', 'Low Stock', 'Out of Stock']

  // Get status color
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'in-stock':
        return 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
      case 'low-stock':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400'
      case 'out-of-stock':
        return 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
    }
  }

  // Filter products
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.sku.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory
    const matchesBrand = selectedBrand === 'all' || product.brand === selectedBrand
    const matchesStatus = selectedStatus === 'all' || product.status === selectedStatus
    return matchesSearch && matchesCategory && matchesBrand && matchesStatus
  })

  // View product details
  const viewProductDetails = (id: number) => {
    router.push(`/sales/products/${id}`)
  }

  // Edit product
  const editProduct = (id: number) => {
    router.push(`/sales/products/${id}/edit`)
  }

  
  const handlePlusclassNameh4w4mr2AddProduct = () => {
    console.log('<Plus className="h-4 w-4 mr-2" />
                  Add Product clicked');
    // TODO: Implement <Plus className="h-4 w-4 mr-2" />
                  Add Product functionality
  };
return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-purple-900 p-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Button
                  variant="outline"
                  onClick={() => router.push('/sales')}
                  className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Sales</span>
                </Button>
                <div className="h-6 w-px bg-gray-300 dark:bg-gray-600"></div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-green-600 to-teal-600 rounded-xl flex items-center justify-center">
                    <Package className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">📦 Sales Products</h1>
                    <p className="text-gray-600 dark:text-gray-300">Product performance and analytics</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Button variant="outline" className="flex items-center space-x-2">
                  <Download className="h-4 w-4" />
                  <span>Export</span>
                </Button>
                <ButtonclassName="bg-blue-600 hover:bg-blue-700 text-white" onClick={handlePlusclassNameh4w4mr2AddProduct}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Product
                </Button>
              </div>
            </div>
          </div>

          {/* Product Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {productStats.map((stat, index) => {
              const IconComponent = stat.icon
              return (
                <Card key={index} className={`${stat.bgColor} rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20 backdrop-blur-sm hover:shadow-xl transition-all duration-300 transform hover:scale-105`}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                        <IconComponent className={`h-6 w-6 ${stat.color}`} />
                      </div>
                      <div className="flex items-center">
                        {stat.trend === 'up' ? (
                          <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                        ) : (
                          <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                        )}
                        <span className={`text-sm font-medium ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                          {stat.change}
                        </span>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">{stat.title}</p>
                      <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Search and Filters */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
              <CardTitle className="text-gray-900 dark:text-white flex items-center space-x-2">
                <Search className="h-5 w-5 text-blue-600" />
                <span>Search & Filters</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    placeholder="Search products..."
                    className="pl-10"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                >
                  {categories.map(category => (
                    <option key={category} value={category === 'All Categories' ? 'all' : category}>
                      {category}
                    </option>
                  ))}
                </select>
                <select
                  value={selectedBrand}
                  onChange={(e) => setSelectedBrand(e.target.value)}
                  className="px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                >
                  {brands.map(brand => (
                    <option key={brand} value={brand === 'All Brands' ? 'all' : brand}>
                      {brand}
                    </option>
                  ))}
                </select>
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                >
                  {statuses.map(status => (
                    <option key={status} value={status === 'All Status' ? 'all' : status.toLowerCase().replace(' ', '-')}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>
            </CardContent>
          </Card>

          {/* Products Table */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20">
              <CardTitle className="text-gray-900 dark:text-white flex items-center space-x-2">
                <Package className="h-5 w-5 text-green-600" />
                <span>Products ({filteredProducts.length})</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {filteredProducts.map((product) => (
                  <div key={product.id} className="flex items-center justify-between p-4 bg-gray-50/50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100/50 dark:hover:bg-gray-600/50 transition-colors">
                    <div className="flex items-center space-x-4">
                      <div className="text-3xl">{product.image}</div>
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">{product.name}</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{product.sku} • {product.brand}</p>
                        <p className="text-xs text-gray-400 dark:text-gray-500">{product.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-6">
                      <div className="text-right">
                        <p className="text-sm text-gray-500 dark:text-gray-400">Price</p>
                        <p className="font-semibold text-gray-900 dark:text-white">₹{product.price.toLocaleString()}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-500 dark:text-gray-400">Stock</p>
                        <p className="font-semibold text-gray-900 dark:text-white">{product.stock}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-500 dark:text-gray-400">Sales</p>
                        <p className="font-semibold text-gray-900 dark:text-white">{product.sales}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-500 dark:text-gray-400">Revenue</p>
                        <p className="font-semibold text-gray-900 dark:text-white">₹{product.revenue.toLocaleString()}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge className={getStatusColor(product.status)}>
                          {product.status.replace('-', ' ').toUpperCase()}
                        </Badge>
                        <div className="flex items-center space-x-2">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => viewProductDetails(product.id)}
                            className="text-blue-600 hover:text-blue-700"
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => editProduct(product.id)}
                            className="text-green-600 hover:text-green-700"
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              {filteredProducts.length === 0 && (
                <div className="text-center py-12">
                  <Package className="h-16 w-16 mx-auto mb-3 text-gray-400" />
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No products found</h3>
                  <p className="text-gray-500 dark:text-gray-400 mb-4">
                    {searchQuery || selectedCategory !== 'all' || selectedBrand !== 'all' || selectedStatus !== 'all'
                      ? 'Try adjusting your search or filter criteria'
                      : 'No products available'
                    }
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}

              </div>
            </div>
          </div>

          {/* Product Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {productStats.map((stat, index) => {
              const IconComponent = stat.icon
              return (
                <Card key={index} className={`${stat.bgColor} rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20 backdrop-blur-sm hover:shadow-xl transition-all duration-300 transform hover:scale-105`}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                        <IconComponent className={`h-6 w-6 ${stat.color}`} />
                      </div>
                      <div className="flex items-center">
                        {stat.trend === 'up' ? (
                          <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                        ) : (
                          <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                        )}
                        <span className={`text-sm font-medium ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                          {stat.change}
                        </span>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">{stat.title}</p>
                      <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Search and Filters */}
          <Card className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
              <CardTitle className="text-gray-900 dark:text-white flex items-center space-x-2">
                <Search className="h-5 w-5 text-blue-600" />
                <span>Search & Filters</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    placeholder="Search products..."
                    className="pl-10"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                >
                  {categories.map(category => (
                    <option key={category} value={category === 'All Categories' ? 'all' : category}>
                      {category}
                    </option>
                  ))}
                </select>
                <select
                  value={selectedBrand}
                  onChange={(e) => setSelectedBrand(e.target.value)}
                  className="px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                >
                  {brands.map(brand => (
                    <option key={brand} value={brand === 'All Brands' ? 'all' : brand}>
                      {brand}
                    </option>
                  ))}
                </select>
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="px-3 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                >
                  {statuses.map(status => (
                    <option key={status} value={status === 'All Status' ? 'all' : status.toLowerCase().replace(' ', '-')}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>
            </CardContent>
          </Card>

          {/* Products Table */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg rounded-xl border border-white/20 dark:border-gray-700/20">
            <CardHeader className="bg-gradient-to-r from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20">
              <CardTitle className="text-gray-900 dark:text-white flex items-center space-x-2">
                <Package className="h-5 w-5 text-green-600" />
                <span>Products ({filteredProducts.length})</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {filteredProducts.map((product) => (
                  <div key={product.id} className="flex items-center justify-between p-4 bg-gray-50/50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100/50 dark:hover:bg-gray-600/50 transition-colors">
                    <div className="flex items-center space-x-4">
                      <div className="text-3xl">{product.image}</div>
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">{product.name}</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{product.sku} • {product.brand}</p>
                        <p className="text-xs text-gray-400 dark:text-gray-500">{product.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-6">
                      <div className="text-right">
                        <p className="text-sm text-gray-500 dark:text-gray-400">Price</p>
                        <p className="font-semibold text-gray-900 dark:text-white">₹{product.price.toLocaleString()}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-500 dark:text-gray-400">Stock</p>
                        <p className="font-semibold text-gray-900 dark:text-white">{product.stock}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-500 dark:text-gray-400">Sales</p>
                        <p className="font-semibold text-gray-900 dark:text-white">{product.sales}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-500 dark:text-gray-400">Revenue</p>
                        <p className="font-semibold text-gray-900 dark:text-white">₹{product.revenue.toLocaleString()}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge className={getStatusColor(product.status)}>
                          {product.status.replace('-', ' ').toUpperCase()}
                        </Badge>
                        <div className="flex items-center space-x-2">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => viewProductDetails(product.id)}
                            className="text-blue-600 hover:text-blue-700"
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => editProduct(product.id)}
                            className="text-green-600 hover:text-green-700"
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              {filteredProducts.length === 0 && (
                <div className="text-center py-12">
                  <Package className="h-16 w-16 mx-auto mb-3 text-gray-400" />
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No products found</h3>
                  <p className="text-gray-500 dark:text-gray-400 mb-4">
                    {searchQuery || selectedCategory !== 'all' || selectedBrand !== 'all' || selectedStatus !== 'all'
                      ? 'Try adjusting your search or filter criteria'
                      : 'No products available'
                    }
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}
