'use client'

import { useState, useEffect } from 'react'
import { Search, Filter, Download, RotateCcw, Save, Calendar, DollarSign, MapPin, User } from 'lucide-react'

interface Asset {
  id: string
  name: string
  category: string
  condition: string
  status: string
  assignedTo?: string
  location: string
  purchaseDate: string
  purchasePrice: number
  serialNumber: string
  brand: string
  model: string
}

interface SearchFilters {
  category: string
  status: string
  condition: string
  location: string
  brand: string
  assignedTo: string
  dateFrom: string
  dateTo: string
  priceFrom: string
  priceTo: string
}

export default function AssetSearch() {
  const [assets, setAssets] = useState<Asset[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [filters, setFilters] = useState<SearchFilters>({
    category: 'all',
    status: 'all',
    condition: 'all',
    location: 'all',
    brand: 'all',
    assignedTo: 'all',
    dateFrom: '',
    dateTo: '',
    priceFrom: '',
    priceTo: ''
  })
  const [sortBy, setSortBy] = useState('assetId')
  const [sortOrder, setSortOrder] = useState('asc')
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false)
  const [savedSearches, setSavedSearches] = useState<string[]>([])

  // Mock data
  useEffect(() => {
    const mockAssets: Asset[] = [
      {
        id: 'AST001',
        name: 'Dell Laptop XPS 13',
        category: 'IT Equipment',
        condition: 'Excellent',
        status: 'Available',
        location: 'Head Office',
        purchaseDate: '2024-01-15',
        purchasePrice: 85000,
        serialNumber: 'DL123456789',
        brand: 'Dell',
        model: 'XPS 13'
      },
      {
        id: 'AST002',
        name: 'Office Chair',
        category: 'Furniture',
        condition: 'Good',
        status: 'Assigned',
        assignedTo: 'John Doe',
        location: 'Head Office',
        purchaseDate: '2024-01-10',
        purchasePrice: 15000,
        serialNumber: 'OC789012345',
        brand: 'Herman Miller',
        model: 'Aeron'
      },
      {
        id: 'AST003',
        name: 'Printer HP LaserJet',
        category: 'IT Equipment',
        condition: 'Fair',
        status: 'Maintenance',
        location: 'Head Office',
        purchaseDate: '2023-12-01',
        purchasePrice: 25000,
        serialNumber: 'HP456789123',
        brand: 'HP',
        model: 'LaserJet Pro'
      },
      {
        id: 'AST004',
        name: 'Projector Epson',
        category: 'IT Equipment',
        condition: 'Excellent',
        status: 'Available',
        location: 'Conference Room',
        purchaseDate: '2024-01-20',
        purchasePrice: 45000,
        serialNumber: 'EP987654321',
        brand: 'Epson',
        model: 'PowerLite'
      },
      {
        id: 'AST005',
        name: 'Desk Wooden',
        category: 'Furniture',
        condition: 'Good',
        status: 'Assigned',
        assignedTo: 'Jane Smith',
        location: 'Head Office',
        purchaseDate: '2023-11-15',
        purchasePrice: 12000,
        serialNumber: 'WD345678901',
        brand: 'IKEA',
        model: 'Bekant'
      }
    ]
    setAssets(mockAssets)
  }, [])

  const filteredAssets = assets.filter(asset => {
    const matchesSearch = asset.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         asset.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         asset.serialNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         asset.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         asset.model.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesCategory = filters.category === 'all' || asset.category === filters.category
    const matchesStatus = filters.status === 'all' || asset.status === filters.status
    const matchesCondition = filters.condition === 'all' || asset.condition === filters.condition
    const matchesLocation = filters.location === 'all' || asset.location === filters.location
    const matchesBrand = filters.brand === 'all' || asset.brand === filters.brand
    const matchesAssignedTo = filters.assignedTo === 'all' || asset.assignedTo === filters.assignedTo
    
    const matchesDateFrom = !filters.dateFrom || new Date(asset.purchaseDate) >= new Date(filters.dateFrom)
    const matchesDateTo = !filters.dateTo || new Date(asset.purchaseDate) <= new Date(filters.dateTo)
    
    const matchesPriceFrom = !filters.priceFrom || asset.purchasePrice >= parseInt(filters.priceFrom)
    const matchesPriceTo = !filters.priceTo || asset.purchasePrice <= parseInt(filters.priceTo)
    
    return matchesSearch && matchesCategory && matchesStatus && matchesCondition && 
           matchesLocation && matchesBrand && matchesAssignedTo && matchesDateFrom && 
           matchesDateTo && matchesPriceFrom && matchesPriceTo
  })

  const sortedAssets = [...filteredAssets].sort((a, b) => {
    let aValue, bValue
    
    switch (sortBy) {
      case 'assetId':
        aValue = a.id
        bValue = b.id
        break
      case 'name':
        aValue = a.name
        bValue = b.name
        break
      case 'category':
        aValue = a.category
        bValue = b.category
        break
      case 'purchaseDate':
        aValue = new Date(a.purchaseDate)
        bValue = new Date(b.purchaseDate)
        break
      case 'purchasePrice':
        aValue = a.purchasePrice
        bValue = b.purchasePrice
        break
      default:
        aValue = a.id
        bValue = b.id
    }
    
    if (sortOrder === 'asc') {
      return aValue > bValue ? 1 : -1
    } else {
      return aValue < bValue ? 1 : -1
    }
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Available': return 'bg-green-100 text-green-800'
      case 'Assigned': return 'bg-blue-100 text-blue-800'
      case 'Maintenance': return 'bg-yellow-100 text-yellow-800'
      case 'Retired': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getConditionColor = (condition: string) => {
    switch (condition) {
      case 'Excellent': return 'bg-green-100 text-green-800'
      case 'Good': return 'bg-blue-100 text-blue-800'
      case 'Fair': return 'bg-yellow-100 text-yellow-800'
      case 'Poor': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const handleFilterChange = (key: keyof SearchFilters, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }))
  }

  const resetFilters = () => {
    setFilters({
      category: 'all',
      status: 'all',
      condition: 'all',
      location: 'all',
      brand: 'all',
      assignedTo: 'all',
      dateFrom: '',
      dateTo: '',
      priceFrom: '',
      priceTo: ''
    })
    setSearchTerm('')
  }

  const saveSearch = () => {
    const searchName = prompt('Enter a name for this search:')
    if (searchName) {
      setSavedSearches(prev => [...prev, searchName])
    }
  }

  const categories = ['IT Equipment', 'Furniture', 'Vehicles', 'Machinery']
  const statuses = ['Available', 'Assigned', 'Maintenance', 'Retired']
  const conditions = ['Excellent', 'Good', 'Fair', 'Poor']
  const locations = ['Head Office', 'Branch Office', 'Warehouse', 'Conference Room']
  const brands = ['Dell', 'HP', 'Epson', 'Herman Miller', 'IKEA']
  const employees = ['John Doe', 'Jane Smith', 'Mike Wilson', 'Sarah Johnson']

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg">
                  <span className="text-white text-xl">🔍</span>
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">Advanced Search & Filters</h1>
                  <p className="text-sm text-gray-600">Find assets with precision</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
                className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
              >
                <Filter className="w-4 h-4" />
                {showAdvancedFilters ? 'Hide' : 'Show'} Filters
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                <Download className="w-4 h-4" />
                Export
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Quick Search */}
        <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-6 shadow-lg mb-6">
          <div className="flex items-center gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search by Asset ID, Name, Serial Number, Brand, Model..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <button
              onClick={resetFilters}
              className="flex items-center gap-2 px-4 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Reset
            </button>
            <button
              onClick={saveSearch}
              className="flex items-center gap-2 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Save className="w-4 h-4" />
              Save Search
            </button>
          </div>
        </div>

        {/* Advanced Filters */}
        {showAdvancedFilters && (
          <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-6 shadow-lg mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Advanced Filters</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                <select
                  value={filters.category}
                  onChange={(e) => handleFilterChange('category', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">All Categories</option>
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                <select
                  value={filters.status}
                  onChange={(e) => handleFilterChange('status', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">All Status</option>
                  {statuses.map(status => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Condition</label>
                <select
                  value={filters.condition}
                  onChange={(e) => handleFilterChange('condition', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">All Conditions</option>
                  {conditions.map(condition => (
                    <option key={condition} value={condition}>{condition}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                <select
                  value={filters.location}
                  onChange={(e) => handleFilterChange('location', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">All Locations</option>
                  {locations.map(location => (
                    <option key={location} value={location}>{location}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Brand</label>
                <select
                  value={filters.brand}
                  onChange={(e) => handleFilterChange('brand', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">All Brands</option>
                  {brands.map(brand => (
                    <option key={brand} value={brand}>{brand}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Assigned To</label>
                <select
                  value={filters.assignedTo}
                  onChange={(e) => handleFilterChange('assignedTo', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">All Employees</option>
                  {employees.map(employee => (
                    <option key={employee} value={employee}>{employee}</option>
                  ))}
                </select>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Purchase Date From</label>
                <input
                  type="date"
                  value={filters.dateFrom}
                  onChange={(e) => handleFilterChange('dateFrom', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Purchase Date To</label>
                <input
                  type="date"
                  value={filters.dateTo}
                  onChange={(e) => handleFilterChange('dateTo', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Price From (₹)</label>
                <input
                  type="number"
                  value={filters.priceFrom}
                  onChange={(e) => handleFilterChange('priceFrom', e.target.value)}
                  placeholder="0"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Price To (₹)</label>
                <input
                  type="number"
                  value={filters.priceTo}
                  onChange={(e) => handleFilterChange('priceTo', e.target.value)}
                  placeholder="100000"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>
        )}

        {/* Sort Options */}
        <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-4 shadow-lg mb-6">
          <div className="flex items-center gap-4">
            <label className="text-sm font-medium text-gray-700">Sort By:</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="assetId">Asset ID</option>
              <option value="name">Name</option>
              <option value="category">Category</option>
              <option value="purchaseDate">Purchase Date</option>
              <option value="purchasePrice">Purchase Price</option>
            </select>
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="asc">Ascending</option>
              <option value="desc">Descending</option>
            </select>
          </div>
        </div>

        {/* Results */}
        <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl shadow-lg overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200/20">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Search Results</h3>
              <span className="text-sm text-gray-600">{sortedAssets.length} assets found</span>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50/50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Asset ID</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Brand/Model</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Condition</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Assigned To</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Purchase Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200/20">
                {sortedAssets.map((asset) => (
                  <tr key={asset.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{asset.id}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{asset.name}</div>
                        <div className="text-sm text-gray-500">{asset.serialNumber}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{asset.category}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      <div>
                        <div className="font-medium">{asset.brand}</div>
                        <div className="text-gray-500">{asset.model}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getConditionColor(asset.condition)}`}>
                        {asset.condition}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(asset.status)}`}>
                        {asset.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{asset.location}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{asset.assignedTo || '-'}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{asset.purchaseDate}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">₹{asset.purchasePrice.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {sortedAssets.length === 0 && (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No assets found</h3>
              <p className="text-gray-600">Try adjusting your search criteria or filters</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
