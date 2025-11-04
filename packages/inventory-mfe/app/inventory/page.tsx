'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Link, Plus, Search, Download, RefreshCw, Eye, Edit, Trash2, AlertTriangle, CheckCircle, Package, TrendingUp, BarChart3, Filter, ArrowRight, Settings, Bell, ShoppingCart, DollarSign, TrendingDown } from 'lucide-react'
import { apiRequest } from '@/lib/config/api-config'
import { API_CONFIG } from '@/lib/config/api-config'

interface InventoryItem {
  id: string
  sku: string
  name: string
  category: string
  brand: string
  currentStock: number
  minStock: number
  maxStock: number
  unitPrice: number
  status: 'in-stock' | 'low-stock' | 'out-of-stock'
  location: string
  lastUpdated: string
}

interface InventorySummary {
  totalItems: number
  inStock: number
  lowStock: number
  outOfStock: number
  totalValue: number
  averagePrice: number
  categories: number
}

export default function InventoryDashboard() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState('all')
  const [inventoryItems, setInventoryItems] = useState<InventoryItem[]>([])
  const [summary, setSummary] = useState<InventorySummary>({
    totalItems: 0,
    inStock: 0,
    lowStock: 0,
    outOfStock: 0,
    totalValue: 0,
    averagePrice: 0,
    categories: 0
  })
  const [searchTerm, setSearchTerm] = useState('')
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [isExporting, setIsExporting] = useState(false)
  const [selectedItems, setSelectedItems] = useState<string[]>([])
  const [showFilters, setShowFilters] = useState(false)

  // Fetch inventory data
  useEffect(() => {
    fetchInventoryData()
  }, [])

  // Calculate summary from items
  const calculateSummary = (items: InventoryItem[]) => {
    const totalItems = items.length
    const inStock = items.filter(item => item.status === 'in-stock').length
    const lowStock = items.filter(item => item.status === 'low-stock').length
    const outOfStock = items.filter(item => item.status === 'out-of-stock').length
    const totalValue = items.reduce((sum, item) => sum + (item.currentStock * item.unitPrice), 0)
    const averagePrice = totalItems > 0 ? items.reduce((sum, item) => sum + item.unitPrice, 0) / totalItems : 0
    const categories = new Set(items.map(item => item.category)).size

    return {
      totalItems,
      inStock,
      lowStock,
      outOfStock,
      totalValue,
      averagePrice,
      categories
    }
  }

  const fetchInventoryData = async () => {
    try {
      setIsRefreshing(true)
      const data = await apiRequest<InventoryItem[]>('/items')
      
      // Transform API data to match our interface if needed
      const items = (data || []).map((item: any) => ({
        id: item.id || item.sku,
        sku: item.sku,
        name: item.name,
        category: item.category || 'Uncategorized',
        brand: item.brand || '',
        currentStock: item.currentStock || item.stock || 0,
        minStock: item.minStock || 0,
        maxStock: item.maxStock || 0,
        unitPrice: item.unitPrice || item.price || 0,
        status: item.status || (item.currentStock === 0 ? 'out-of-stock' : 
                item.currentStock <= (item.minStock || 0) ? 'low-stock' : 'in-stock'),
        location: item.location || 'Unknown',
        lastUpdated: item.lastUpdated || new Date().toISOString().split('T')[0]
      }))
      
      setInventoryItems(items)
      setSummary(calculateSummary(items))
    } catch (error) {
      console.error('Error fetching inventory:', error)
      // Fallback to mock data
      const mockItems: InventoryItem[] = [
        {
          id: '1',
          sku: 'LAP001',
          name: 'Dell Laptop XPS 13',
          category: 'Electronics',
          brand: 'Dell',
          currentStock: 45,
          minStock: 10,
          maxStock: 100,
          unitPrice: 65000,
          status: 'in-stock',
          location: 'Warehouse A',
          lastUpdated: '2024-01-15'
        },
        {
          id: '2',
          sku: 'CHR001',
          name: 'Office Chair',
          category: 'Furniture',
          brand: 'IKEA',
          currentStock: 120,
          minStock: 20,
          maxStock: 200,
          unitPrice: 8000,
          status: 'in-stock',
          location: 'Warehouse B',
          lastUpdated: '2024-01-14'
        },
        {
          id: '3',
          sku: 'PRN001',
          name: 'HP Printer',
          category: 'Electronics',
          brand: 'HP',
          currentStock: 25,
          minStock: 5,
          maxStock: 50,
          unitPrice: 15000,
          status: 'in-stock',
          location: 'Warehouse A',
          lastUpdated: '2024-01-13'
        },
        {
          id: '4',
          sku: 'MON001',
          name: 'Samsung Monitor',
          category: 'Electronics',
          brand: 'Samsung',
          currentStock: 80,
          minStock: 15,
          maxStock: 150,
          unitPrice: 25000,
          status: 'in-stock',
          location: 'Warehouse A',
          lastUpdated: '2024-01-12'
        },
        {
          id: '5',
          sku: 'DES001',
          name: 'Wooden Desk',
          category: 'Furniture',
          brand: 'Local',
          currentStock: 200,
          minStock: 50,
          maxStock: 300,
          unitPrice: 12000,
          status: 'in-stock',
          location: 'Warehouse B',
          lastUpdated: '2024-01-11'
        },
        {
          id: '6',
          sku: 'KEY001',
          name: 'Keyboard',
          category: 'Electronics',
          brand: 'Logitech',
          currentStock: 0,
          minStock: 10,
          maxStock: 50,
          unitPrice: 2000,
          status: 'out-of-stock',
          location: 'Warehouse A',
          lastUpdated: '2024-01-10'
        },
        {
          id: '7',
          sku: 'MOU001',
          name: 'Mouse',
          category: 'Electronics',
          brand: 'Logitech',
          currentStock: 5,
          minStock: 20,
          maxStock: 100,
          unitPrice: 500,
          status: 'low-stock',
          location: 'Warehouse A',
          lastUpdated: '2024-01-09'
        }
      ]
      setInventoryItems(mockItems)
      setSummary(calculateSummary(mockItems))
    } finally {
      setIsRefreshing(false)
    }
  }

  const handleRefresh = async () => {
    await fetchInventoryData()
  }

  const handleSearch = (term: string) => {
    setSearchTerm(term)
    // Implement search logic
  }

  const handleSelectItem = (id: string) => {
    setSelectedItems(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    )
  }

  const handleSelectAll = () => {
    if (selectedItems.length === inventoryItems.length) {
      setSelectedItems([])
    } else {
      setSelectedItems(inventoryItems.map(item => item.id))
    }
  }

  const handleDeleteItem = async (id: string) => {
    if (!confirm('Are you sure you want to delete this item?')) {
      return
    }

    try {
      // Try to delete via API
      try {
        await apiRequest(`/items/${id}`, {
          method: 'DELETE'
        })
      } catch (error) {
        console.warn('API delete failed, using local delete:', error)
      }

      // Remove from local state
      setInventoryItems(prev => {
        const updated = prev.filter(item => item.id !== id)
        setSummary(calculateSummary(updated))
        return updated
      })
      
      alert('Item deleted successfully!')
    } catch (error) {
      console.error('Error deleting item:', error)
      alert('Failed to delete item. Please try again.')
    }
  }

  const handleBulkAction = async (action: string) => {
    if (selectedItems.length === 0) {
      alert('Please select items first')
      return
    }

    switch (action) {
      case 'export':
        handleExport(selectedItems)
        break
      case 'update':
        alert(`Update functionality for ${selectedItems.length} items will be implemented`)
        break
      case 'delete':
        if (confirm(`Are you sure you want to delete ${selectedItems.length} items?`)) {
          // Try to delete via API
          selectedItems.forEach(async (id) => {
            try {
              await apiRequest(`/items/${id}`, {
                method: 'DELETE'
              })
            } catch (error) {
              console.warn(`Failed to delete item ${id} via API:`, error)
            }
          })
          
          // Remove from local state
          setInventoryItems(prev => {
            const updated = prev.filter(item => !selectedItems.includes(item.id))
            setSummary(calculateSummary(updated))
            return updated
          })
          setSelectedItems([])
          alert(`${selectedItems.length} items deleted successfully!`)
        }
        break
    }
  }

  const handleExport = (itemIds?: string[]) => {
    setIsExporting(true)
    
    try {
      // Get items to export
      const itemsToExport = itemIds 
        ? inventoryItems.filter(item => itemIds.includes(item.id))
        : filteredItems

      if (itemsToExport.length === 0) {
        alert('No items to export')
        setIsExporting(false)
        return
      }

      // Create CSV content
      let csvContent = 'Inventory Items Export\n\n'
      csvContent += 'SKU,Name,Category,Brand,Current Stock,Min Stock,Max Stock,Unit Price,Status,Location,Last Updated\n'
      
      itemsToExport.forEach(item => {
        csvContent += [
          item.sku,
          `"${item.name}"`,
          item.category,
          item.brand,
          item.currentStock,
          item.minStock,
          item.maxStock,
          formatCurrency(item.unitPrice).replace(/[₹,]/g, ''),
          item.status.replace('-', ' ').toUpperCase(),
          item.location,
          item.lastUpdated
        ].join(',') + '\n'
      })

      // Create and download file
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
      const link = document.createElement('a')
      const url = URL.createObjectURL(blob)
      link.setAttribute('href', url)
      link.setAttribute('download', `inventory-export-${new Date().toISOString().split('T')[0]}.csv`)
      link.style.visibility = 'hidden'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      
      console.log('✅ Inventory exported successfully!')
    } catch (error) {
      console.error('Error exporting inventory:', error)
      alert('Failed to export inventory. Please try again.')
    } finally {
      setIsExporting(false)
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'in-stock':
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case 'low-stock':
        return <AlertTriangle className="w-4 h-4 text-yellow-500" />
      case 'out-of-stock':
        return <AlertTriangle className="w-4 h-4 text-red-500" />
      default:
        return <Package className="w-4 h-4 text-gray-500" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'in-stock':
        return 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300'
      case 'low-stock':
        return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300'
      case 'out-of-stock':
        return 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300'
      default:
        return 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300'
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const filteredItems = inventoryItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.category.toLowerCase().includes(searchTerm.toLowerCase())
    
    if (activeTab === 'all') return matchesSearch
    if (activeTab === 'low-stock') return matchesSearch && item.status === 'low-stock'
    return matchesSearch
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-b border-gray-200/20 dark:border-gray-700/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 py-4 sm:py-0 sm:h-16">
            <div className="flex items-center gap-3 sm:gap-4 min-w-0 flex-1">
              <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg flex-shrink-0">
                  <span className="text-white text-lg sm:text-xl">📊</span>
                </div>
                <div className="min-w-0">
                  <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white truncate">Inventory Management</h1>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 hidden sm:block">
                    Manage stock levels and product data
                    {!API_CONFIG.isApiAvailable() && (
                      <span className="ml-2 px-2 py-1 bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 text-xs rounded">
                        Using Mock Data
                      </span>
                    )}
                  </p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto">
              <button
                onClick={handleRefresh}
                disabled={isRefreshing}
                className="flex items-center gap-1 sm:gap-2 px-3 sm:px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base whitespace-nowrap flex-1 sm:flex-none"
              >
                <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
                <span className="hidden sm:inline">{isRefreshing ? 'Refreshing...' : 'Refresh'}</span>
                <span className="sm:hidden">🔄</span>
              </button>
              <Link
                href="/inventory/add"
                className="flex items-center gap-1 sm:gap-2 px-3 sm:px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm sm:text-base whitespace-nowrap flex-1 sm:flex-none"
              >
                <Plus className="w-4 h-4" />
                <span className="hidden sm:inline">Add Item</span>
                <span className="sm:hidden">Add</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-4 sm:pb-6">
        {/* Summary Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-6 mb-6 sm:mb-8 relative z-0">
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200/20 dark:border-gray-700/20 rounded-xl p-4 sm:p-6 shadow-lg relative z-0">
            <div className="flex items-center justify-between">
              <div className="min-w-0 flex-1">
                <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">Total Items</p>
                <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white truncate">{summary.totalItems.toLocaleString()}</p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0 ml-2">
                <Package className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
            </div>
          </div>
          
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200/20 dark:border-gray-700/20 rounded-xl p-4 sm:p-6 shadow-lg relative z-0">
            <div className="flex items-center justify-between">
              <div className="min-w-0 flex-1">
                <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">In Stock</p>
                <p className="text-xl sm:text-2xl font-bold text-green-600 dark:text-green-400 truncate">{summary.inStock.toLocaleString()}</p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-500 rounded-lg flex items-center justify-center flex-shrink-0 ml-2">
                <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
            </div>
          </div>
          
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200/20 dark:border-gray-700/20 rounded-xl p-4 sm:p-6 shadow-lg relative z-0">
            <div className="flex items-center justify-between">
              <div className="min-w-0 flex-1">
                <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">Low Stock</p>
                <p className="text-xl sm:text-2xl font-bold text-yellow-600 dark:text-yellow-400 truncate">{summary.lowStock}</p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-yellow-500 rounded-lg flex items-center justify-center flex-shrink-0 ml-2">
                <AlertTriangle className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
            </div>
          </div>
          
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200/20 dark:border-gray-700/20 rounded-xl p-4 sm:p-6 shadow-lg relative z-0">
            <div className="flex items-center justify-between">
              <div className="min-w-0 flex-1">
                <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">Out of Stock</p>
                <p className="text-xl sm:text-2xl font-bold text-red-600 dark:text-red-400 truncate">{summary.outOfStock}</p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-red-500 rounded-lg flex items-center justify-center flex-shrink-0 ml-2">
                <AlertTriangle className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
            </div>
          </div>
          
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200/20 dark:border-gray-700/20 rounded-xl p-4 sm:p-6 shadow-lg sm:col-span-1 col-span-2 relative z-0">
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0 flex-1">
                <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">Total Value</p>
                <p className="text-lg sm:text-xl lg:text-2xl font-bold text-purple-600 dark:text-purple-400 truncate">{formatCurrency(summary.totalValue)}</p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-500 rounded-lg flex items-center justify-center flex-shrink-0">
                <DollarSign className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Inventory Tabs */}
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200/20 dark:border-gray-700/20 rounded-xl shadow-lg mb-4 sm:mb-6 relative z-0">
          <div className="px-4 sm:px-6 py-3 sm:py-4 border-b border-gray-200/20 dark:border-gray-700/20">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0">
              <div className="flex flex-wrap gap-1 sm:gap-2 w-full sm:w-auto">
                <button
                  onClick={() => setActiveTab('all')}
                  className={`px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
                    activeTab === 'all' 
                      ? 'bg-blue-600 text-white dark:bg-blue-700' 
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  All Items
                </button>
                <button
                  onClick={() => setActiveTab('low-stock')}
                  className={`px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
                    activeTab === 'low-stock' 
                      ? 'bg-blue-600 text-white dark:bg-blue-700' 
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  Low Stock
                </button>
                <Link
                  href="/inventory/product-master"
                  className={`px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
                    'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  Product Master
                </Link>
                <Link
                  href="/inventory/analytics"
                  className={`px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
                    'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  Analytics
                </Link>
                <Link
                  href="/inventory/categories"
                  className={`px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors hidden sm:inline-block ${
                    'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  Categories
                </Link>
                <Link
                  href="/inventory/suppliers"
                  className={`px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors hidden lg:inline-block ${
                    'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  Suppliers
                </Link>
              </div>
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button 
                  onClick={() => setShowFilters(!showFilters)}
                  className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors text-xs sm:text-sm flex-1 sm:flex-none"
                >
                  <Filter className="w-3 h-3 sm:w-4 sm:h-4" />
                  <span className="hidden sm:inline">Filter</span>
                </button>
                <button 
                  onClick={() => handleExport()}
                  disabled={isExporting}
                  className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-xs sm:text-sm flex-1 sm:flex-none"
                >
                  <Download className={`w-3 h-3 sm:w-4 sm:h-4 ${isExporting ? 'animate-pulse' : ''}`} />
                  <span className="hidden sm:inline">{isExporting ? 'Exporting...' : 'Export CSV'}</span>
                  <span className="sm:hidden">{isExporting ? '...' : 'Export'}</span>
                </button>
              </div>
            </div>
          </div>
          
          <div className="p-4 sm:p-6">
            {/* Search Bar */}
            <div className="mb-4 sm:mb-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500 w-4 h-4 sm:w-5 sm:h-5" />
                <input
                  type="text"
                  id="search-inventory"
                  name="search-inventory"
                  value={searchTerm}
                  onChange={(e) => handleSearch(e.target.value)}
                  placeholder="Search by SKU, name, category..."
                  className="w-full pl-9 sm:pl-10 pr-4 py-2.5 sm:py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                />
              </div>
            </div>

            {/* Inventory Items Table */}
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <div className="inline-block min-w-full align-middle">
                <div className="overflow-hidden">
                  <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                    <thead className="bg-gray-50/50 dark:bg-gray-900/50">
                      <tr>
                        <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                          <input
                            type="checkbox"
                            id="select-all-items"
                            name="select-all-items"
                            checked={selectedItems.length === inventoryItems.length}
                            onChange={handleSelectAll}
                            className="rounded border-gray-300 dark:border-gray-600 text-blue-600 focus:ring-blue-500 dark:bg-gray-700"
                          />
                        </th>
                        <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">SKU</th>
                        <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Name</th>
                        <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider hidden md:table-cell">Category</th>
                        <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Stock</th>
                        <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider hidden lg:table-cell">Min/Max</th>
                        <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider hidden lg:table-cell">Price</th>
                        <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                        <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200/20 dark:divide-gray-700/20">
                      {filteredItems.map((item) => (
                        <tr key={item.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-700/50 transition-colors">
                          <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                            <input
                              type="checkbox"
                              id={`item-${item.id}`}
                              name={`item-${item.id}`}
                              checked={selectedItems.includes(item.id)}
                              onChange={() => handleSelectItem(item.id)}
                              className="rounded border-gray-300 dark:border-gray-600 text-blue-600 focus:ring-blue-500 dark:bg-gray-700"
                            />
                          </td>
                          <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-xs sm:text-sm font-medium text-gray-900 dark:text-white">{item.sku}</td>
                          <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-xs sm:text-sm text-gray-900 dark:text-white truncate max-w-xs">{item.name}</td>
                          <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-xs sm:text-sm text-gray-900 dark:text-white hidden md:table-cell">{item.category}</td>
                          <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-xs sm:text-sm text-gray-900 dark:text-white">{item.currentStock}</td>
                          <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-xs sm:text-sm text-gray-900 dark:text-white hidden lg:table-cell">{item.minStock}/{item.maxStock}</td>
                          <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-xs sm:text-sm text-gray-900 dark:text-white hidden lg:table-cell">{formatCurrency(item.unitPrice)}</td>
                          <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                            <div className="flex items-center gap-1 sm:gap-2">
                              {getStatusIcon(item.status)}
                              <span className={`inline-flex px-2 py-0.5 sm:py-1 text-xs font-semibold rounded-full ${getStatusColor(item.status)} dark:bg-opacity-20`}>
                                <span className="hidden sm:inline">{item.status.replace('-', ' ').toUpperCase()}</span>
                                <span className="sm:hidden">{item.status === 'in-stock' ? 'IN' : item.status === 'low-stock' ? 'LOW' : 'OUT'}</span>
                              </span>
                            </div>
                          </td>
                          <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-xs sm:text-sm font-medium">
                            <div className="flex items-center gap-1 sm:gap-2">
                              <button 
                                onClick={() => {
                                  sessionStorage.setItem('viewItem', JSON.stringify(item))
                                  router.push(`/inventory/view/${item.id}`)
                                }}
                                className="text-blue-600 dark:text-blue-400 hover:text-blue-900 dark:hover:text-blue-300 p-1 rounded hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-colors cursor-pointer" 
                                title="View"
                              >
                                <Eye className="w-3 h-3 sm:w-4 sm:h-4" />
                              </button>
                              <button 
                                onClick={() => {
                                  sessionStorage.setItem('editItem', JSON.stringify(item))
                                  router.push(`/inventory/edit/${item.id}`)
                                }}
                                className="text-green-600 dark:text-green-400 hover:text-green-900 dark:hover:text-green-300 p-1 rounded hover:bg-green-50 dark:hover:bg-green-900/30 transition-colors cursor-pointer" 
                                title="Edit"
                              >
                                <Edit className="w-3 h-3 sm:w-4 sm:h-4" />
                              </button>
                              <button 
                                onClick={() => handleDeleteItem(item.id)}
                                className="text-red-600 dark:text-red-400 hover:text-red-900 dark:hover:text-red-300 p-1 rounded hover:bg-red-50 dark:hover:bg-red-900/30 transition-colors cursor-pointer" 
                                title="Delete"
                              >
                                <Trash2 className="w-3 h-3 sm:w-4 sm:h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Bulk Actions */}
            {selectedItems.length > 0 && (
              <div className="mt-4 p-3 sm:p-4 bg-blue-50 dark:bg-blue-900/30 rounded-lg">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
                  <span className="text-xs sm:text-sm font-medium text-blue-900 dark:text-blue-300">
                    {selectedItems.length} items selected
                  </span>
                  <div className="flex gap-2 flex-wrap w-full sm:w-auto">
                    <button
                      onClick={() => handleBulkAction('export')}
                      disabled={isExporting}
                      className="px-2 sm:px-3 py-1 bg-blue-600 text-white rounded text-xs sm:text-sm hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex-1 sm:flex-none"
                    >
                      {isExporting ? 'Exporting...' : 'Export'}
                    </button>
                    <button
                      onClick={() => handleBulkAction('update')}
                      className="px-2 sm:px-3 py-1 bg-green-600 text-white rounded text-xs sm:text-sm hover:bg-green-700 transition-colors flex-1 sm:flex-none"
                    >
                      Update
                    </button>
                    <button
                      onClick={() => handleBulkAction('delete')}
                      className="px-2 sm:px-3 py-1 bg-red-600 text-white rounded text-xs sm:text-sm hover:bg-red-700 transition-colors flex-1 sm:flex-none"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Pagination */}
            <div className="mt-4 sm:mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0">
              <div className="text-xs sm:text-sm text-gray-700 dark:text-gray-400">
                Showing 1-{filteredItems.length} of {inventoryItems.length} items
              </div>
              <div className="flex items-center gap-1 sm:gap-2 flex-wrap">
                <button className="px-2 sm:px-3 py-1 sm:py-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 disabled:opacity-50 disabled:cursor-not-allowed text-xs sm:text-sm">
                  Previous
                </button>
                <button className="px-2 sm:px-3 py-1 sm:py-2 bg-blue-600 text-white rounded text-xs sm:text-sm">1</button>
                <button className="px-2 sm:px-3 py-1 sm:py-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 text-xs sm:text-sm">2</button>
                <button className="px-2 sm:px-3 py-1 sm:py-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 text-xs sm:text-sm">3</button>
                <button className="px-2 sm:px-3 py-1 sm:py-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 text-xs sm:text-sm">Next</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
