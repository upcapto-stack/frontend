'use client'

import { useState } from 'react'
import AdminLayout from '../../../components/layout/AdminLayout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Input } from '../../../components/ui/input'
import { Badge } from '../../../components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../components/ui/tabs'
import { Plus, Search, Filter, Download, Upload, MoreVertical, Edit, Trash2, Copy, Eye, Package, ShoppingBag, TrendingUp, AlertCircle, Image as ImageIcon, Grid3x3, List, Tag, DollarSign, Archive, Eye as EyeIcon, Edit as EditIcon, Trash2 as TrashIcon, Plus as PlusIcon, Search as SearchIcon, Filter as FilterIcon, Download as DownloadIcon, Upload as UploadIcon, Package as PackageIcon, DollarSign as DollarIcon, AlertCircle as AlertCircleIcon } from 'lucide-react'

export default function CatalogProductsPage() {
  const [view, setView] = useState<'grid' | 'list'>('grid')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedStatus, setSelectedStatus] = useState('all')

  // Mock data - Replace with API calls
  const stats = {
    totalProducts: 1247,
    activeProducts: 1089,
    draftProducts: 98,
    outOfStock: 60,
    lowStock: 45
  }

  const categories = [
    { id: 'all', name: 'All Products', count: 1247 },
    { id: 'eyeglasses', name: 'Eyeglasses', count: 456 },
    { id: 'sunglasses', name: 'Sunglasses', count: 332 },
    { id: 'contact-lenses', name: 'Contact Lenses', count: 289 },
    { id: 'accessories', name: 'Accessories', count: 170 }
  ]

  const products = [
    {
      id: 'prod-1',
      name: 'Aviator Classic Sunglasses',
      sku: 'SUN-AVI-001',
      category: 'Sunglasses',
      price: 2999,
      comparePrice: 3999,
      stock: 45,
      variants: 8,
      status: 'active',
      image: '/products/aviator-1.jpg',
      sales: 234,
      revenue: 701766
    },
    {
      id: 'prod-2',
      name: 'Wayfarer Black Frame',
      sku: 'EYE-WAY-002',
      category: 'Eyeglasses',
      price: 1999,
      comparePrice: 2499,
      stock: 23,
      variants: 6,
      status: 'active',
      image: '/products/wayfarer-1.jpg',
      sales: 456,
      revenue: 911544
    },
    {
      id: 'prod-3',
      name: 'Round Metal Frame',
      sku: 'EYE-RND-003',
      category: 'Eyeglasses',
      price: 1499,
      comparePrice: 1999,
      stock: 0,
      variants: 4,
      status: 'out_of_stock',
      image: '/products/round-1.jpg',
      sales: 189,
      revenue: 283311
    },
    {
      id: 'prod-4',
      name: 'Cat Eye Designer Frame',
      sku: 'EYE-CAT-004',
      category: 'Eyeglasses',
      price: 3499,
      comparePrice: 4499,
      stock: 67,
      variants: 10,
      status: 'active',
      image: '/products/cateye-1.jpg',
      sales: 345,
      revenue: 1207155
    },
    {
      id: 'prod-5',
      name: 'Sport Sunglasses',
      sku: 'SUN-SPT-005',
      category: 'Sunglasses',
      price: 2499,
      comparePrice: 3199,
      stock: 12,
      variants: 5,
      status: 'low_stock',
      image: '/products/sport-1.jpg',
      sales: 123,
      revenue: 307377
    },
    {
      id: 'prod-6',
      name: 'Monthly Contact Lenses',
      sku: 'CON-MON-006',
      category: 'Contact Lenses',
      price: 899,
      comparePrice: 1199,
      stock: 234,
      variants: 12,
      status: 'active',
      image: '/products/contact-1.jpg',
      sales: 678,
      revenue: 609522
    }
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">Active</Badge>
      case 'draft':
        return <Badge className="bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-200">Draft</Badge>
      case 'out_of_stock':
        return <Badge className="bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400">Out of Stock</Badge>
      case 'low_stock':
        return <Badge className="bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400">Low Stock</Badge>
      default:
        return <Badge>Unknown</Badge>
    }
  }

  return (
    <AdminLayout>
      <div className="p-6 bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-900/10 dark:to-purple-900/10 min-h-screen">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center">
                <Package className="w-8 h-8 mr-3 text-blue-400" />
                Product Catalog
              </h1>
              <p className="text-gray-200 mt-2 text-lg">
                Manage your products, variants, pricing, and inventory
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                <Plus className="w-4 h-4 mr-2" />
                Add Product
              </Button>
              <Button variant="outline">
                <Upload className="w-4 h-4 mr-2" />
                Import
              </Button>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}