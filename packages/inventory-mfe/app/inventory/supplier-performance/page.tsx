'use client'

import { useState, useEffect } from 'react'
import { Link, Plus, Search, Download, RefreshCw, Eye, Edit, Trash2, Star, CheckCircle, AlertTriangle, Clock, X, Filter, ArrowRight, Settings, BarChart3, Package, User, Calendar, DollarSign, TrendingUp, TrendingDown, Activity, Award, Target, Zap } from 'lucide-react'

interface SupplierPerformance {
  id: string
  supplierId: string
  supplierName: string
  supplierCode: string
  overallRating: number
  performanceScore: number
  onTimeDelivery: number
  qualityScore: number
  costEffectiveness: number
  communicationScore: number
  totalOrders: number
  completedOrders: number
  onTimeOrders: number
  lateOrders: number
  cancelledOrders: number
  totalValue: number
  averageOrderValue: number
  averageDeliveryTime: number
  defectRate: number
  returnRate: number
  paymentTerms: string
  lastOrderDate: string
  nextReviewDate: string
  status: 'active' | 'inactive' | 'suspended' | 'blacklisted'
  notes: string
  createdDate: string
  lastModified: string
}

interface PerformanceMetric {
  id: string
  supplierId: string
  metricName: string
  metricType: 'delivery' | 'quality' | 'cost' | 'communication' | 'reliability'
  currentValue: number
  targetValue: number
  unit: string
  trend: 'up' | 'down' | 'stable'
  period: 'monthly' | 'quarterly' | 'yearly'
  lastUpdated: string
}

interface PerformanceReview {
  id: string
  supplierId: string
  reviewDate: string
  reviewer: string
  rating: number
  comments: string
  improvements: string[]
  actionItems: string[]
  nextReviewDate: string
  status: 'completed' | 'pending' | 'overdue'
}

export default function SupplierPerformance() {
  const [suppliers, setSuppliers] = useState<SupplierPerformance[]>([])
  const [metrics, setMetrics] = useState<PerformanceMetric[]>([])
  const [reviews, setReviews] = useState<PerformanceReview[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [ratingFilter, setRatingFilter] = useState('all')
  const [selectedSuppliers, setSelectedSuppliers] = useState<string[]>([])
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingSupplier, setEditingSupplier] = useState<SupplierPerformance | null>(null)
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list')
  const [showMetrics, setShowMetrics] = useState(false)
  const [selectedSupplierId, setSelectedSupplierId] = useState<string | null>(null)

  // Mock data
  useEffect(() => {
    const mockSuppliers: SupplierPerformance[] = [
      {
        id: '1',
        supplierId: 'SUP001',
        supplierName: 'Tech Solutions Ltd',
        supplierCode: 'TECH-SOL-001',
        overallRating: 4.5,
        performanceScore: 92,
        onTimeDelivery: 95,
        qualityScore: 88,
        costEffectiveness: 85,
        communicationScore: 90,
        totalOrders: 150,
        completedOrders: 145,
        onTimeOrders: 138,
        lateOrders: 7,
        cancelledOrders: 5,
        totalValue: 2500000,
        averageOrderValue: 16667,
        averageDeliveryTime: 3.2,
        defectRate: 2.5,
        returnRate: 1.8,
        paymentTerms: 'Net 30',
        lastOrderDate: '2024-01-15',
        nextReviewDate: '2024-04-15',
        status: 'active',
        notes: 'Excellent supplier with consistent performance',
        createdDate: '2023-01-15T10:30:00Z',
        lastModified: '2024-01-18T14:20:00Z'
      },
      {
        id: '2',
        supplierId: 'SUP002',
        supplierName: 'Office Supplies Co',
        supplierCode: 'OFF-SUP-002',
        overallRating: 3.8,
        performanceScore: 78,
        onTimeDelivery: 82,
        qualityScore: 75,
        costEffectiveness: 90,
        communicationScore: 70,
        totalOrders: 85,
        completedOrders: 80,
        onTimeOrders: 66,
        lateOrders: 14,
        cancelledOrders: 5,
        totalValue: 850000,
        averageOrderValue: 10000,
        averageDeliveryTime: 4.5,
        defectRate: 5.2,
        returnRate: 3.1,
        paymentTerms: 'Net 15',
        lastOrderDate: '2024-01-10',
        nextReviewDate: '2024-03-10',
        status: 'active',
        notes: 'Good supplier but needs improvement in delivery',
        createdDate: '2023-03-10T09:00:00Z',
        lastModified: '2024-01-10T16:30:00Z'
      },
      {
        id: '3',
        supplierId: 'SUP003',
        supplierName: 'Furniture World',
        supplierCode: 'FURN-WORLD-003',
        overallRating: 2.5,
        performanceScore: 45,
        onTimeDelivery: 60,
        qualityScore: 40,
        costEffectiveness: 70,
        communicationScore: 35,
        totalOrders: 25,
        completedOrders: 20,
        onTimeOrders: 12,
        lateOrders: 8,
        cancelledOrders: 5,
        totalValue: 300000,
        averageOrderValue: 12000,
        averageDeliveryTime: 7.8,
        defectRate: 12.5,
        returnRate: 8.2,
        paymentTerms: 'Net 45',
        lastOrderDate: '2023-12-20',
        nextReviewDate: '2024-02-20',
        status: 'suspended',
        notes: 'Poor performance, under review',
        createdDate: '2023-06-20T11:15:00Z',
        lastModified: '2023-12-20T11:15:00Z'
      }
    ]
    setSuppliers(mockSuppliers)

    const mockMetrics: PerformanceMetric[] = [
      {
        id: '1',
        supplierId: '1',
        metricName: 'On-Time Delivery',
        metricType: 'delivery',
        currentValue: 95,
        targetValue: 90,
        unit: '%',
        trend: 'up',
        period: 'monthly',
        lastUpdated: '2024-01-15'
      },
      {
        id: '2',
        supplierId: '1',
        metricName: 'Quality Score',
        metricType: 'quality',
        currentValue: 88,
        targetValue: 85,
        unit: '%',
        trend: 'up',
        period: 'monthly',
        lastUpdated: '2024-01-15'
      },
      {
        id: '3',
        supplierId: '1',
        metricName: 'Cost Effectiveness',
        metricType: 'cost',
        currentValue: 85,
        targetValue: 80,
        unit: '%',
        trend: 'stable',
        period: 'quarterly',
        lastUpdated: '2024-01-15'
      }
    ]
    setMetrics(mockMetrics)

    const mockReviews: PerformanceReview[] = [
      {
        id: '1',
        supplierId: '1',
        reviewDate: '2024-01-15',
        reviewer: 'Manager',
        rating: 4.5,
        comments: 'Excellent performance across all metrics',
        improvements: ['Continue current performance', 'Maintain quality standards'],
        actionItems: ['Schedule next review in 3 months'],
        nextReviewDate: '2024-04-15',
        status: 'completed'
      }
    ]
    setReviews(mockReviews)
  }, [])

  const handleRefresh = async () => {
    setIsRefreshing(true)
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsRefreshing(false)
  }

  const handleSearch = (term: string) => {
    setSearchTerm(term)
  }

  const handleSelectSupplier = (id: string) => {
    setSelectedSuppliers(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    )
  }

  const handleSelectAll = () => {
    if (selectedSuppliers.length === suppliers.length) {
      setSelectedSuppliers([])
    } else {
      setSelectedSuppliers(suppliers.map(supplier => supplier.id))
    }
  }

  const handleDeleteSupplier = (id: string) => {
    if (confirm('Are you sure you want to delete this supplier performance record?')) {
      setSuppliers(prev => prev.filter(supplier => supplier.id !== id))
    }
  }

  const handleEditSupplier = (supplier: SupplierPerformance) => {
    setEditingSupplier(supplier)
    setShowAddForm(true)
  }

  const handleViewMetrics = (supplierId: string) => {
    setSelectedSupplierId(supplierId)
    setShowMetrics(true)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800'
      case 'inactive':
        return 'bg-gray-100 dark:bg-gray-700 text-gray-800'
      case 'suspended':
        return 'bg-yellow-100 text-yellow-800'
      case 'blacklisted':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 dark:bg-gray-700 text-gray-800'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case 'inactive':
        return <Clock className="w-4 h-4 text-gray-500 dark:text-gray-400" />
      case 'suspended':
        return <AlertTriangle className="w-4 h-4 text-yellow-500" />
      case 'blacklisted':
        return <X className="w-4 h-4 text-red-500" />
      default:
        return <Activity className="w-4 h-4 text-gray-500 dark:text-gray-400" />
    }
  }

  const getRatingColor = (rating: number) => {
    if (rating >= 4.5) return 'text-green-600'
    if (rating >= 3.5) return 'text-yellow-600'
    if (rating >= 2.5) return 'text-orange-600'
    return 'text-red-600'
  }

  const getPerformanceColor = (score: number) => {
    if (score >= 90) return 'bg-green-100 text-green-800'
    if (score >= 80) return 'bg-yellow-100 text-yellow-800'
    if (score >= 70) return 'bg-orange-100 text-orange-800'
    return 'bg-red-100 text-red-800'
  }

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="w-4 h-4 text-green-500" />
      case 'down':
        return <TrendingDown className="w-4 h-4 text-red-500" />
      case 'stable':
        return <Activity className="w-4 h-4 text-gray-500 dark:text-gray-400" />
      default:
        return <Activity className="w-4 h-4 text-gray-500 dark:text-gray-400" />
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const renderStars = (rating: number) => {
    const stars = []
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 !== 0

    for (let i = 0; i < fullStars; i++) {
      stars.push(<Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />)
    }

    if (hasHalfStar) {
      stars.push(<Star key="half" className="w-4 h-4 text-yellow-400 fill-current opacity-50" />)
    }

    const remainingStars = 5 - Math.ceil(rating)
    for (let i = 0; i < remainingStars; i++) {
      stars.push(<Star key={`empty-${i}`} className="w-4 h-4 text-gray-300" />)
    }

    return stars
  }

  const filteredSuppliers = suppliers.filter(supplier => {
    const matchesSearch = supplier.supplierName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         supplier.supplierCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         supplier.supplierId.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = statusFilter === 'all' || supplier.status === statusFilter
    const matchesRating = ratingFilter === 'all' || 
      (ratingFilter === 'excellent' && supplier.overallRating >= 4.5) ||
      (ratingFilter === 'good' && supplier.overallRating >= 3.5 && supplier.overallRating < 4.5) ||
      (ratingFilter === 'average' && supplier.overallRating >= 2.5 && supplier.overallRating < 3.5) ||
      (ratingFilter === 'poor' && supplier.overallRating < 2.5)
    
    return matchesSearch && matchesStatus && matchesRating
  })

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-700/50 dark:bg-gray-900 transition-colors">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 backdrop-blur-sm border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 py-4 sm:py-0 sm:h-16">
            <div className="flex items-center gap-3 sm:gap-4 min-w-0 flex-1">
              <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-blue-600 dark:bg-blue-500 rounded-lg flex items-center justify-center shadow-lg flex-shrink-0">
                  <span className="text-white text-lg sm:text-xl">📊</span>
                </div>
                <div className="min-w-0">
                  <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white dark:text-white truncate">Supplier Performance</h1>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 dark:text-gray-400 hidden sm:block">Supplier analytics and performance tracking</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                onClick={handleRefresh}
                disabled={isRefreshing}
                className="flex items-center gap-2 px-3 sm:px-4 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
              >
                <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
                <span className="hidden sm:inline">{isRefreshing ? 'Refreshing...' : 'Refresh'}</span>
              </button>
              <button
                onClick={() => setShowAddForm(true)}
                className="flex items-center gap-2 px-3 sm:px-4 py-2 bg-green-600 dark:bg-green-500 text-white rounded-lg hover:bg-green-700 dark:hover:bg-green-600 transition-colors text-sm sm:text-base"
              >
                <Plus className="w-4 h-4" />
                <span className="hidden sm:inline">Add Review</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-6">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 sm:p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400 dark:text-gray-400">Total Suppliers</p>
                <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white dark:text-white">{suppliers.length}</p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-500 dark:bg-blue-600 rounded-lg flex items-center justify-center">
                <User className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 sm:p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400 dark:text-gray-400">Active Suppliers</p>
                <p className="text-xl sm:text-2xl font-bold text-green-600 dark:text-green-400">{suppliers.filter(s => s.status === 'active').length}</p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-500 dark:bg-green-600 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 sm:p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400 dark:text-gray-400">Avg Rating</p>
                <p className="text-xl sm:text-2xl font-bold text-yellow-600 dark:text-yellow-400">
                  {(suppliers.reduce((sum, s) => sum + s.overallRating, 0) / suppliers.length).toFixed(1)}
                </p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-yellow-500 dark:bg-yellow-600 rounded-lg flex items-center justify-center">
                <Star className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 sm:p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400 dark:text-gray-400">Total Value</p>
                <p className="text-xl sm:text-2xl font-bold text-purple-600 dark:text-purple-400">{formatCurrency(suppliers.reduce((sum, s) => sum + s.totalValue, 0))}</p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-500 dark:bg-purple-600 rounded-lg flex items-center justify-center">
                <DollarSign className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Suppliers List */}
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm mb-6">
          <div className="px-4 sm:px-6 py-4 border-b border-gray-200 dark:border-gray-700">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Supplier Performance</h2>
              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
                  <button
                    onClick={() => setViewMode('list')}
                    className={`px-3 py-1 rounded text-sm transition-colors ${
                      viewMode === 'list' ? 'bg-white text-gray-900 dark:text-white shadow-sm' : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:text-white'
                    }`}
                  >
                    List View
                  </button>
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`px-3 py-1 rounded text-sm transition-colors ${
                      viewMode === 'grid' ? 'bg-white text-gray-900 dark:text-white shadow-sm' : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:text-white'
                    }`}
                  >
                    Grid View
                  </button>
                </div>
                <button className="flex items-center gap-2 px-3 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 transition-colors">
                  <Filter className="w-4 h-4" />
                  Filter
                </button>
                <button className="flex items-center gap-2 px-3 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 transition-colors">
                  <Download className="w-4 h-4" />
                  Export
                </button>
              </div>
            </div>
          </div>
          
          <div className="p-4 sm:p-6">
            {/* Search and Filters */}
            <div className="mb-6 space-y-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500 w-5 h-5" />
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={(e) => handleSearch(e.target.value)}
                      placeholder="Search suppliers..."
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <div className="w-full sm:w-48">
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="all">All Status</option>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                    <option value="suspended">Suspended</option>
                    <option value="blacklisted">Blacklisted</option>
                  </select>
                </div>
                <div className="w-full sm:w-48">
                  <select
                    value={ratingFilter}
                    onChange={(e) => setRatingFilter(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="all">All Ratings</option>
                    <option value="excellent">Excellent (4.5+)</option>
                    <option value="good">Good (3.5-4.4)</option>
                    <option value="average">Average (2.5-3.4)</option>
                    <option value="poor">Poor (&lt;2.5)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Suppliers Display */}
            {viewMode === 'list' ? (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 dark:bg-gray-700/50 dark:bg-gray-900/50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        <input
                          type="checkbox"
                          checked={selectedSuppliers.length === suppliers.length}
                          onChange={handleSelectAll}
                          className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Supplier</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Rating</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Performance</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Orders</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Value</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Last Order</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200/20">
                    {filteredSuppliers.map((supplier) => (
                      <tr key={supplier.id} className="hover:bg-gray-50 dark:bg-gray-700/50 dark:bg-gray-900/50 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <input
                            type="checkbox"
                            checked={selectedSuppliers.includes(supplier.id)}
                            onChange={() => handleSelectSupplier(supplier.id)}
                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div>
                            <div className="text-sm font-medium text-gray-900 dark:text-white">{supplier.supplierName}</div>
                            <div className="text-sm text-gray-500 dark:text-gray-400">{supplier.supplierCode}</div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-1">
                            {renderStars(supplier.overallRating)}
                            <span className={`text-sm font-medium ${getRatingColor(supplier.overallRating)}`}>
                              {supplier.overallRating}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getPerformanceColor(supplier.performanceScore)}`}>
                            {supplier.performanceScore}%
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            {getStatusIcon(supplier.status)}
                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(supplier.status)}`}>
                              {supplier.status.toUpperCase()}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900 dark:text-white">{supplier.completedOrders}/{supplier.totalOrders}</div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">On-time: {supplier.onTimeOrders}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{formatCurrency(supplier.totalValue)}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{formatDate(supplier.lastOrderDate)}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex items-center gap-2">
                            <button className="text-blue-600 hover:text-blue-900 p-1 rounded hover:bg-blue-50" title="View">
                              <Eye className="w-4 h-4" />
                            </button>
                            <button 
                              onClick={() => handleEditSupplier(supplier)}
                              className="text-green-600 hover:text-green-900 p-1 rounded hover:bg-green-50" 
                              title="Edit"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button 
                              onClick={() => handleViewMetrics(supplier.id)}
                              className="text-purple-600 hover:text-purple-900 p-1 rounded hover:bg-purple-50" 
                              title="View Metrics"
                            >
                              <BarChart3 className="w-4 h-4" />
                            </button>
                            <button 
                              onClick={() => handleDeleteSupplier(supplier.id)}
                              className="text-red-600 hover:text-red-900 p-1 rounded hover:bg-red-50" 
                              title="Delete"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredSuppliers.map((supplier) => (
                  <div key={supplier.id} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">{supplier.supplierName}</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{supplier.supplierCode}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        {getStatusIcon(supplier.status)}
                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(supplier.status)}`}>
                          {supplier.status.toUpperCase()}
                        </span>
                      </div>
                    </div>
                    
                    <div className="space-y-3 mb-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Rating</span>
                        <div className="flex items-center gap-1">
                          {renderStars(supplier.overallRating)}
                          <span className={`text-sm font-medium ${getRatingColor(supplier.overallRating)}`}>
                            {supplier.overallRating}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Performance</span>
                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getPerformanceColor(supplier.performanceScore)}`}>
                          {supplier.performanceScore}%
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Orders</span>
                        <span className="text-sm text-gray-900 dark:text-white">{supplier.completedOrders}/{supplier.totalOrders}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">On-Time</span>
                        <span className="text-sm text-gray-900 dark:text-white">{supplier.onTimeDelivery}%</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Quality</span>
                        <span className="text-sm text-gray-900 dark:text-white">{supplier.qualityScore}%</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Total Value</span>
                        <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(supplier.totalValue)}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500 dark:text-gray-400">Last Order: {formatDate(supplier.lastOrderDate)}</span>
                      <div className="flex items-center gap-2">
                        <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="View">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleEditSupplier(supplier)}
                          className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors" 
                          title="Edit"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleViewMetrics(supplier.id)}
                          className="p-2 text-gray-400 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors" 
                          title="View Metrics"
                        >
                          <BarChart3 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Bulk Actions */}
            {selectedSuppliers.length > 0 && (
              <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                <div className="flex items-center gap-4">
                  <span className="text-sm font-medium text-blue-900">
                    {selectedSuppliers.length} suppliers selected
                  </span>
                  <div className="flex gap-2">
                    <button className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 transition-colors">
                      Export Report
                    </button>
                    <button className="px-3 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700 transition-colors">
                      Schedule Review
                    </button>
                    <button className="px-3 py-1 bg-yellow-600 text-white rounded text-sm hover:bg-yellow-700 transition-colors">
                      Send Notice
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Pagination */}
            <div className="mt-6 flex items-center justify-between">
              <div className="text-sm text-gray-700 dark:text-gray-300">
                Showing 1-{filteredSuppliers.length} of {suppliers.length} suppliers
              </div>
              <div className="flex items-center gap-2">
                <button className="px-3 py-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:text-gray-300 disabled:opacity-50 disabled:cursor-not-allowed">
                  Previous
                </button>
                <button className="px-3 py-2 bg-blue-600 text-white rounded">1</button>
                <button className="px-3 py-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:text-gray-300">2</button>
                <button className="px-3 py-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:text-gray-300">3</button>
                <button className="px-3 py-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:text-gray-300">Next</button>
              </div>
            </div>
          </div>
        </div>

        {/* Add/Edit Supplier Form */}
        {showAddForm && (
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg">
            <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {editingSupplier ? 'Edit Supplier Performance' : 'Add Performance Review'}
                </h2>
                <button
                  onClick={() => {
                    setShowAddForm(false)
                    setEditingSupplier(null)
                  }}
                  className="text-gray-400 hover:text-gray-600 dark:text-gray-400"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Supplier <span className="text-red-500">*</span>
                  </label>
                  <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option value="">Select Supplier</option>
                    <option value="SUP001">Tech Solutions Ltd</option>
                    <option value="SUP002">Office Supplies Co</option>
                    <option value="SUP003">Furniture World</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Overall Rating</label>
                  <select 
                    defaultValue={editingSupplier?.overallRating || ''}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select Rating</option>
                    <option value="5">5 - Excellent</option>
                    <option value="4.5">4.5 - Very Good</option>
                    <option value="4">4 - Good</option>
                    <option value="3.5">3.5 - Satisfactory</option>
                    <option value="3">3 - Average</option>
                    <option value="2.5">2.5 - Below Average</option>
                    <option value="2">2 - Poor</option>
                    <option value="1.5">1.5 - Very Poor</option>
                    <option value="1">1 - Unacceptable</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Performance Score</label>
                  <input
                    type="number"
                    defaultValue={editingSupplier?.performanceScore || ''}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter performance score"
                    min="0"
                    max="100"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">On-Time Delivery</label>
                  <input
                    type="number"
                    defaultValue={editingSupplier?.onTimeDelivery || ''}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter on-time delivery %"
                    min="0"
                    max="100"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Quality Score</label>
                  <input
                    type="number"
                    defaultValue={editingSupplier?.qualityScore || ''}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter quality score"
                    min="0"
                    max="100"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Cost Effectiveness</label>
                  <input
                    type="number"
                    defaultValue={editingSupplier?.costEffectiveness || ''}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter cost effectiveness %"
                    min="0"
                    max="100"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Communication Score</label>
                  <input
                    type="number"
                    defaultValue={editingSupplier?.communicationScore || ''}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter communication score"
                    min="0"
                    max="100"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Status</label>
                  <select 
                    defaultValue={editingSupplier?.status || 'active'}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                    <option value="suspended">Suspended</option>
                    <option value="blacklisted">Blacklisted</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Next Review Date</label>
                  <input
                    type="date"
                    defaultValue={editingSupplier?.nextReviewDate || ''}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Notes</label>
                  <textarea
                    rows={3}
                    defaultValue={editingSupplier?.notes || ''}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter notes"
                  />
                </div>
              </div>
              <div className="mt-6 flex justify-end gap-4">
                <button
                  onClick={() => {
                    setShowAddForm(false)
                    setEditingSupplier(null)
                  }}
                  className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
                <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                  {editingSupplier ? 'Update Performance' : 'Add Review'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Metrics Modal */}
        {showMetrics && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl shadow-lg max-w-4xl w-full mx-4 max-h-[80vh] overflow-y-auto">
              <div className="px-6 py-4 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Performance Metrics</h2>
                  <button
                    onClick={() => setShowMetrics(false)}
                    className="text-gray-400 hover:text-gray-600 dark:text-gray-400"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {metrics.filter(metric => metric.supplierId === selectedSupplierId).map((metric) => (
                    <div key={metric.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                          <BarChart3 className="w-4 h-4 text-blue-600" />
                        </div>
                        <div>
                          <div className="font-medium text-gray-900 dark:text-white">{metric.metricName}</div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">{metric.metricType.toUpperCase()}</div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">Period: {metric.period}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium text-gray-900 dark:text-white">
                          {metric.currentValue}{metric.unit} / {metric.targetValue}{metric.unit}
                        </div>
                        <div className="flex items-center gap-1">
                          {getTrendIcon(metric.trend)}
                          <span className="text-sm text-gray-500 dark:text-gray-400">Target: {metric.targetValue}{metric.unit}</span>
                        </div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">Updated: {formatDate(metric.lastUpdated)}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
