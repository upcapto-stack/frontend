'use client'

import { useState } from 'react'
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
  TrendingUp,
  GitCompare,
  Copy
} from 'lucide-react'

export default function ProductVariantsManagement() {
  const [selectedProduct, setSelectedProduct] = useState('Dell Laptop')
  const [searchTerm, setSearchTerm] = useState('')
  const [showAddVariant, setShowAddVariant] = useState(false)

  // Mock data for product variants
  const productVariants = [
    {
      id: 1,
      variantName: 'Base Model',
      sku: 'LAP001',
      specifications: '8GB RAM, 256GB SSD',
      price: '₹65,000',
      stock: 25,
      status: 'Active',
      margin: '15.4%'
    },
    {
      id: 2,
      variantName: 'Mid Range',
      sku: 'LAP002',
      specifications: '16GB RAM, 512GB SSD',
      price: '₹85,000',
      stock: 15,
      status: 'Active',
      margin: '18.2%'
    },
    {
      id: 3,
      variantName: 'High End',
      sku: 'LAP003',
      specifications: '32GB RAM, 1TB SSD',
      price: '₹1,25,000',
      stock: 5,
      status: 'Active',
      margin: '20.0%'
    }
  ]

  const products = [
    { name: 'Dell Laptop', variants: 3, totalStock: 45, totalValue: '₹29.25L' },
    { name: 'Office Chair', variants: 5, totalStock: 120, totalValue: '₹9.6L' },
    { name: 'HP Printer', variants: 2, totalStock: 25, totalValue: '₹3.75L' },
    { name: 'Samsung Monitor', variants: 4, totalStock: 80, totalValue: '₹20L' }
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

  const filteredVariants = productVariants.filter(variant =>
    variant.variantName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    variant.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
    variant.specifications.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-rose-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <h1 className="text-xl font-bold">Product Variants</h1>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="text-center text-gray-500">
          <p>Product variants content coming soon...</p>
        </div>
      </div>
    </div>
  )
}