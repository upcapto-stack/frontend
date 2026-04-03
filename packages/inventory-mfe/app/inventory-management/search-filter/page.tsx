'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Search, 
  Filter, 
  Download, 
  RefreshCw, 
  ArrowLeft,
  X,
  Save,
  Calendar,
  DollarSign,
  Package,
  MapPin,
  User,
  Tag,
  SortAsc,
  SortDesc
} from 'lucide-react'

export default function AdvancedSearchFilter() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filters, setFilters] = useState({
    category: '',
    brand: '',
    status: '',
    location: '',
    stockLevel: '',
    priceMin: '',
    priceMax: '',
    supplier: '',
    dateFrom: '',
    dateTo: ''
  })
  const [sortBy, setSortBy] = useState('name')
  const [sortOrder, setSortOrder] = useState('asc')

  type SavedSearch = {
    name: string
    filters: typeof filters
    searchTerm: string
    sortBy: string
    sortOrder: string
  }
  const [savedSearches, setSavedSearches] = useState<SavedSearch[]>([])

  // Mock data for search results
  const searchResults = [
    {
      sku: 'LAP001',
      name: 'Dell Laptop XPS 13',
      category: 'Electronics',
      brand: 'Dell',
      stock: 45,
      minStock: 10,
      maxStock: 100,
      price: '₹65,000',
      status: 'In Stock',
      location: 'Warehouse A',
      supplier: 'Tech Solutions Ltd',
      dateAdded: '2024-01-15'
    },
    {
      sku: 'CHR001',
      name: 'Office Chair',
      category: 'Furniture',
      brand: 'IKEA',
      stock: 120,
      minStock: 20,
      maxStock: 200,
      price: '₹8,000',
      status: 'In Stock',
      location: 'Warehouse B',
      supplier: 'Furniture World',
      dateAdded: '2024-01-10'
    },
    {
      sku: 'KEY001',
      name: 'Mechanical Keyboard',
      category: 'Electronics',
      brand: 'Logitech',
      stock: 0,
      minStock: 10,
      maxStock: 50,
      price: '₹2,000',
      status: 'Out of Stock',
      location: 'Warehouse A',
      supplier: 'Tech Solutions Ltd',
      dateAdded: '2024-01-05'
    }
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'In Stock':
        return <Badge variant="secondary" className="bg-green-100 text-green-800">🟢 In Stock</Badge>
      case 'Low Stock':
        return <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">🟡 Low Stock</Badge>
      case 'Out of Stock':
        return <Badge variant="destructive" className="bg-red-100 text-red-800">🔴 Out of Stock</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const handleFilterChange = (field: string, value: string) => {
    setFilters(prev => ({ ...prev, [field]: value }))
  }

  const resetFilters = () => {
    setFilters({
      category: '',
      brand: '',
      status: '',
      location: '',
      stockLevel: '',
      priceMin: '',
      priceMax: '',
      supplier: '',
      dateFrom: '',
      dateTo: ''
    })
    setSearchTerm('')
  }

  const saveSearch = () => {
    const searchName = prompt('Enter search name:')
    if (searchName) {
      setSavedSearches(prev => [...prev, {
        name: searchName,
        filters: { ...filters },
        searchTerm,
        sortBy,
        sortOrder
      }])
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-blue-50 to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <h1 className="text-xl font-bold">Advanced Search & Filter</h1>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="text-center text-gray-500">
          <p>Search and filter content coming soon...</p>
        </div>
      </div>
    </div>
  )
}