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
  const [savedSearches, setSavedSearches] = useState([])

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
              <Button variant="outline" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Inventory
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-cyan-600 rounded-lg flex items-center justify-center shadow-lg">
                  <Search className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-cyan-600">ADVANCED SEARCH & FILTERS</span>
                  <div className="w-2 h-2 bg-cyan-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
              <Button variant="outline" size="sm">
                <RefreshCw className="w-4 h-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Search & Filter Panel */}
          <div className="lg:col-span-1">
            <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Filter className="w-5 h-5 text-cyan-600" />
                  Search & Filters
                </CardTitle>
                <CardDescription>Advanced search and filtering options</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Quick Search */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Quick Search
                  </label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                      type="text"
                      placeholder="Search by SKU, name, description..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                    />
                  </div>
                </div>

                {/* Filters */}
                <div className="space-y-4">
                  <div className="grid grid-cols-1 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Category
                      </label>
                      <select
                        value={filters.category}
                        onChange={(e) => handleFilterChange('category', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                      >
                        <option value="">All Categories</option>
                        <option value="Electronics">Electronics</option>
                        <option value="Furniture">Furniture</option>
                        <option value="Stationery">Stationery</option>
                        <option value="Office Supplies">Office Supplies</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Brand
                      </label>
                      <select
                        value={filters.brand}
                        onChange={(e) => handleFilterChange('brand', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                      >
                        <option value="">All Brands</option>
                        <option value="Dell">Dell</option>
                        <option value="HP">HP</option>
                        <option value="Samsung">Samsung</option>
                        <option value="IKEA">IKEA</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Status
                      </label>
                      <select
                        value={filters.status}
                        onChange={(e) => handleFilterChange('status', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                      >
                        <option value="">All Status</option>
                        <option value="In Stock">In Stock</option>
                        <option value="Low Stock">Low Stock</option>
                        <option value="Out of Stock">Out of Stock</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Location
                      </label>
                      <select
                        value={filters.location}
                        onChange={(e) => handleFilterChange('location', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                      >
                        <option value="">All Locations</option>
                        <option value="Warehouse A">Warehouse A</option>
                        <option value="Warehouse B">Warehouse B</option>
                        <option value="Main Office">Main Office</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Stock Level
                      </label>
                      <select
                        value={filters.stockLevel}
                        onChange={(e) => handleFilterChange('stockLevel', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                      >
                        <option value="">All Levels</option>
                        <option value="in-stock">In Stock</option>
                        <option value="low-stock">Low Stock</option>
                        <option value="out-of-stock">Out of Stock</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Price Range
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="number"
                          placeholder="Min"
                          value={filters.priceMin}
                          onChange={(e) => handleFilterChange('priceMin', e.target.value)}
                          className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                        />
                        <input
                          type="number"
                          placeholder="Max"
                          value={filters.priceMax}
                          onChange={(e) => handleFilterChange('priceMax', e.target.value)}
                          className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Supplier
                      </label>
                      <select
                        value={filters.supplier}
                        onChange={(e) => handleFilterChange('supplier', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                      >
                        <option value="">All Suppliers</option>
                        <option value="Tech Solutions Ltd">Tech Solutions Ltd</option>
                        <option value="Office Supplies Co">Office Supplies Co</option>
                        <option value="Furniture World">Furniture World</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Date Added
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="date"
                          value={filters.dateFrom}
                          onChange={(e) => handleFilterChange('dateFrom', e.target.value)}
                          className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                        />
                        <input
                          type="date"
                          value={filters.dateTo}
                          onChange={(e) => handleFilterChange('dateTo', e.target.value)}
                          className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Sort Options */}
                <div className="space-y-4">
                  <h4 className="font-medium text-gray-900">Sort Options</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Sort By
                      </label>
                      <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                      >
                        <option value="name">Name</option>
                        <option value="sku">SKU</option>
                        <option value="price">Price</option>
                        <option value="stock">Stock</option>
                        <option value="dateAdded">Date Added</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Order
                      </label>
                      <select
                        value={sortOrder}
                        onChange={(e) => setSortOrder(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                      >
                        <option value="asc">Ascending</option>
                        <option value="desc">Descending</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-3">
                  <Button 
                    className="w-full bg-cyan-600 hover:bg-cyan-700"
                    onClick={() => {/* Apply filters */}}
                  >
                    <Search className="w-4 h-4 mr-2" />
                    Search
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={resetFilters}
                  >
                    <X className="w-4 h-4 mr-2" />
                    Reset Filters
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={saveSearch}
                  >
                    <Save className="w-4 h-4 mr-2" />
                    Save Search
                  </Button>
                </div>

                {/* Saved Searches */}
                {savedSearches.length > 0 && (
                  <div>
                    <h4 className="font-medium text-gray-900 mb-3">Saved Searches</h4>
                    <div className="space-y-2">
                      {savedSearches.map((search, index) => (
                        <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                          <span className="text-sm text-gray-700">{search.name}</span>
                          <Button variant="outline" size="sm">
                            Load
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Search Results */}
          <div className="lg:col-span-2">
            <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Search Results</CardTitle>
                    <CardDescription>Found {searchResults.length} items matching your criteria</CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm">
                      <Download className="w-4 h-4 mr-2" />
                      Export
                    </Button>
                    <Button variant="outline" size="sm">
                      <RefreshCw className="w-4 h-4 mr-2" />
                      Refresh
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {searchResults.map((item) => (
                    <div key={item.sku} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-4 mb-2">
                            <div>
                              <div className="font-medium text-gray-900">{item.name}</div>
                              <div className="text-sm text-gray-500">{item.sku} • {item.category} • {item.brand}</div>
                              <div className="text-sm text-gray-500">{item.location} • {item.supplier}</div>
                            </div>
                            <div className="text-right">
                              <div className="text-lg font-bold text-gray-900">{item.price}</div>
                              <div className="text-sm text-gray-600">Stock: {item.stock}</div>
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-3">
                            <div className="text-center">
                              <div className="text-sm text-gray-600">Current Stock</div>
                              <div className="font-bold text-gray-900">{item.stock}</div>
                            </div>
                            <div className="text-center">
                              <div className="text-sm text-gray-600">Min Stock</div>
                              <div className="font-bold text-gray-900">{item.minStock}</div>
                            </div>
                            <div className="text-center">
                              <div className="text-sm text-gray-600">Max Stock</div>
                              <div className="font-bold text-gray-900">{item.maxStock}</div>
                            </div>
                            <div className="text-center">
                              <div className="text-sm text-gray-600">Date Added</div>
                              <div className="font-bold text-gray-900">{item.dateAdded}</div>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-2 ml-4">
                          <div className="text-right">
                            {getStatusBadge(item.status)}
                          </div>
                          <div className="flex flex-col gap-2">
                            <Button variant="outline" size="sm">
                              View
                            </Button>
                            <Button variant="outline" size="sm">
                              Edit
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Pagination */}
                <div className="flex items-center justify-between mt-6">
                  <div className="text-sm text-gray-600">
                    Showing 1-3 of 3 results
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" disabled>
                      Previous
                    </Button>
                    <Button variant="outline" size="sm" className="bg-cyan-100 text-cyan-600">
                      1
                    </Button>
                    <Button variant="outline" size="sm" disabled>
                      Next
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
