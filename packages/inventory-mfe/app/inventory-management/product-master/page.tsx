'use client'

import { useState } from 'react'
import AdminLayout from '@/components/layout/AdminLayout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  Plus, 
  Search, 
  Download, 
  RefreshCw, 
  Eye, 
  Edit, 
  Trash2,
  ArrowLeft,
  Filter,
  Settings,
  Tag,
  BarChart3,
  TrendingUp
} from 'lucide-react'

export default function ProductMasterManagement() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  // Mock data for product master
  const productMaster = [
    {
      id: 1,
      name: 'Dell Laptop',
      type: 'Hardware',
      brand: 'Dell',
      variants: 3,
      status: 'Active',
      category: 'Electronics',
      totalStock: 45,
      totalValue: '₹29.25L',
      lastUpdated: '2024-01-25'
    },
    {
      id: 2,
      name: 'Office Chair',
      type: 'Furniture',
      brand: 'IKEA',
      variants: 5,
      status: 'Active',
      category: 'Furniture',
      totalStock: 120,
      totalValue: '₹9.6L',
      lastUpdated: '2024-01-24'
    },
    {
      id: 3,
      name: 'HP Printer',
      type: 'Hardware',
      brand: 'HP',
      variants: 2,
      status: 'Active',
      category: 'Electronics',
      totalStock: 25,
      totalValue: '₹3.75L',
      lastUpdated: '2024-01-23'
    },
    {
      id: 4,
      name: 'Samsung Monitor',
      type: 'Hardware',
      brand: 'Samsung',
      variants: 4,
      status: 'Active',
      category: 'Electronics',
      totalStock: 80,
      totalValue: '₹20L',
      lastUpdated: '2024-01-22'
    },
    {
      id: 5,
      name: 'Wooden Desk',
      type: 'Furniture',
      brand: 'Local',
      variants: 1,
      status: 'Active',
      category: 'Furniture',
      totalStock: 200,
      totalValue: '₹24L',
      lastUpdated: '2024-01-21'
    },
    {
      id: 6,
      name: 'Mechanical Keyboard',
      type: 'Hardware',
      brand: 'Logitech',
      variants: 2,
      status: 'Inactive',
      category: 'Electronics',
      totalStock: 0,
      totalValue: '₹0',
      lastUpdated: '2024-01-20'
    }
  ]

  const categories = [
    { name: 'Electronics', count: 4, color: 'bg-blue-100 text-blue-800' },
    { name: 'Furniture', count: 2, color: 'bg-green-100 text-green-800' },
    { name: 'Stationery', count: 0, color: 'bg-yellow-100 text-yellow-800' },
    { name: 'Office Supplies', count: 0, color: 'bg-purple-100 text-purple-800' },
    { name: 'IT Equipment', count: 0, color: 'bg-orange-100 text-orange-800' }
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active':
        return <Badge variant="secondary" className="bg-green-100 text-green-800">🟢 Active</Badge>
      case 'Inactive':
        return <Badge variant="secondary" className="bg-gray-100 text-gray-800">⚫ Inactive</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const filteredProducts = productMaster.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        product.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        product.type.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesCategory = activeCategory === 'all' || product.category.toLowerCase() === activeCategory.toLowerCase()
    
    return matchesSearch && matchesCategory
  })

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        {/* Header */}
        <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center gap-4">
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">Product Master</h1>
              </div>
            </div>
          </div>
        </div>
        
        {/* Content */}
        <div className="max-w-7xl mx-auto px-4 py-6">
          <Card>
            <CardHeader>
              <CardTitle>Product Master</CardTitle>
              <CardDescription>Manage product master data</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 dark:text-gray-400">Product master functionality coming soon...</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}