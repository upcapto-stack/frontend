'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Search, 
  Plus, 
  BarChart3, 
  Menu,
  Filter,
  Download,
  RefreshCw,
  ArrowLeft,
  Package,
  AlertTriangle,
  TrendingUp,
  DollarSign,
  MapPin,
  Eye,
  Edit,
  MoreVertical
} from 'lucide-react'

export default function MobileInventoryDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [showFilters, setShowFilters] = useState(false)

  // Mock data for mobile view
  const inventoryItems = [
    {
      sku: 'LAP001',
      name: 'Dell Laptop XPS 13',
      category: 'Electronics',
      stock: 45,
      price: '₹65K',
      status: 'In Stock',
      location: 'Warehouse A'
    },
    {
      sku: 'CHR001',
      name: 'Office Chair',
      category: 'Furniture',
      stock: 120,
      price: '₹8K',
      status: 'In Stock',
      location: 'Warehouse B'
    },
    {
      sku: 'KEY001',
      name: 'Mechanical Keyboard',
      category: 'Electronics',
      stock: 0,
      price: '₹2K',
      status: 'Out of Stock',
      location: 'Warehouse A'
    },
    {
      sku: 'MOU001',
      name: 'Wireless Mouse',
      category: 'Electronics',
      stock: 5,
      price: '₹500',
      status: 'Low Stock',
      location: 'Warehouse A'
    }
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'In Stock':
        return <Badge variant="secondary" className="bg-green-100 text-green-800 text-xs">🟢 In</Badge>
      case 'Low Stock':
        return <Badge variant="secondary" className="bg-yellow-100 text-yellow-800 text-xs">🟡 Low</Badge>
      case 'Out of Stock':
        return <Badge variant="destructive" className="bg-red-100 text-red-800 text-xs">🔴 Out</Badge>
      default:
        return <Badge variant="secondary" className="text-xs">{status}</Badge>
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Mobile Header */}
      <div className="bg-white/90 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">Mobile Inventory</h1>
            </div>
          </div>
        </div>
      </div>
      
      {/* Content */}
      <div className="p-4">
        <Card>
          <CardHeader>
            <CardTitle>Mobile Inventory Dashboard</CardTitle>
            <CardDescription>Mobile-friendly inventory management</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 dark:text-gray-400">Mobile inventory content coming soon...</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}