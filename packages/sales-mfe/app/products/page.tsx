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
  CircleStop as Stop,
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
                <Button variant="outline">Filter</Button>
                <Button variant="outline">Export</Button>
              </div>
            </div>
          </div>

          {/* Products Content */}
          <Card>
            <CardHeader>
              <CardTitle>Product List</CardTitle>
              <CardDescription>View and manage sales products</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 dark:text-gray-400">Products management content coming soon...</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}