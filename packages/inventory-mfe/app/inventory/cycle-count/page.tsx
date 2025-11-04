'use client'

import { useState, useEffect } from 'react'
import { Link, Plus, Search, Download, RefreshCw, Eye, Edit, Trash2, Calculator, CheckCircle, AlertTriangle, Clock, X, Filter, ArrowRight, Settings, BarChart3, Package, Clipboard, Target, TrendingUp, Users, Calendar, MapPin } from 'lucide-react'

interface CycleCount {
  id: string
  name: string
  description: string
  type: 'full' | 'partial' | 'spot' | 'abc'
  status: 'planned' | 'in_progress' | 'completed' | 'cancelled'
  warehouse: string
  location: string
  assignedTo: string
  startDate: string
  endDate: string
  dueDate: string
  totalItems: number
  countedItems: number
  varianceItems: number
  accuracy: number
  createdBy: string
  createdDate: string
  lastModified: string
  notes: string
}

interface CountItem {
  id: string
  cycleCountId: string
  itemId: string
  itemName: string
  itemCode: string
  expectedQuantity: number
  countedQuantity: number
  variance: number
  variancePercentage: number
  status: 'pending' | 'counted' | 'variance' | 'recount'
  countedBy: string
  countedDate: string
  notes: string
  location: string
  unitCost: number
  totalValue: number
  varianceValue: number
}

interface CountSession {
  id: string
  cycleCountId: string
  sessionName: string
  startTime: string
  endTime: string
  totalItems: number
  countedItems: number
  varianceItems: number
  accuracy: number
  status: 'active' | 'completed' | 'paused'
  countedBy: string
  notes: string
}

interface VarianceReport {
  id: string
  cycleCountId: string
  itemId: string
  itemName: string
  expectedQuantity: number
  countedQuantity: number
  variance: number
  variancePercentage: number
  varianceValue: number
  reason: string
  action: string
  status: 'open' | 'investigated' | 'resolved'
  assignedTo: string
  dueDate: string
  createdDate: string
}

export default function CycleCounting() {
  const [cycleCounts, setCycleCounts] = useState<CycleCount[]>([])
  const [countItems, setCountItems] = useState<CountItem[]>([])
  const [countSessions, setCountSessions] = useState<CountSession[]>([])
  const [varianceReports, setVarianceReports] = useState<VarianceReport[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [typeFilter, setTypeFilter] = useState('all')
  const [selectedCounts, setSelectedCounts] = useState<string[]>([])
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingCount, setEditingCount] = useState<CycleCount | null>(null)
  const [activeSession, setActiveSession] = useState<CountSession | null>(null)
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list')

  // Mock data
  useEffect(() => {
    const mockCycleCounts: CycleCount[] = [
      {
        id: '1',
        name: 'Monthly Full Count - Main Warehouse',
        description: 'Complete inventory count for main warehouse',
        type: 'full',
        status: 'in_progress',
        warehouse: 'Main Warehouse',
        location: 'All Zones',
        assignedTo: 'Rajesh Kumar',
        startDate: '2024-01-15',
        endDate: '2024-01-20',
        dueDate: '2024-01-20',
        totalItems: 500,
        countedItems: 350,
        varianceItems: 15,
        accuracy: 95.7,
        createdBy: 'Admin',
        createdDate: '2024-01-10',
        lastModified: '2024-01-15',
        notes: 'Monthly cycle count for inventory accuracy'
      },
      {
        id: '2',
        name: 'Spot Check - Electronics',
        description: 'Random spot check for electronics category',
        type: 'spot',
        status: 'completed',
        warehouse: 'Main Warehouse',
        location: 'Zone A',
        assignedTo: 'Priya Sharma',
        startDate: '2024-01-12',
        endDate: '2024-01-12',
        dueDate: '2024-01-12',
        totalItems: 50,
        countedItems: 50,
        varianceItems: 2,
        accuracy: 96.0,
        createdBy: 'Manager',
        createdDate: '2024-01-11',
        lastModified: '2024-01-12',
        notes: 'Spot check for high-value electronics'
      },
      {
        id: '3',
        name: 'ABC Analysis Count',
        description: 'ABC analysis based cycle count',
        type: 'abc',
        status: 'planned',
        warehouse: 'Branch Warehouse - Delhi',
        location: 'All Zones',
        assignedTo: 'Amit Patel',
        startDate: '2024-01-18',
        endDate: '2024-01-22',
        dueDate: '2024-01-22',
        totalItems: 200,
        countedItems: 0,
        varianceItems: 0,
        accuracy: 0,
        createdBy: 'Admin',
        createdDate: '2024-01-15',
        lastModified: '2024-01-15',
        notes: 'ABC analysis based on value and frequency'
      }
    ]
    setCycleCounts(mockCycleCounts)

    const mockCountItems: CountItem[] = [
      {
        id: '1',
        cycleCountId: '1',
        itemId: 'ITEM001',
        itemName: 'Laptop Dell XPS 13',
        itemCode: 'LP-DELL-XPS13',
        expectedQuantity: 10,
        countedQuantity: 9,
        variance: -1,
        variancePercentage: -10,
        status: 'variance',
        countedBy: 'Rajesh Kumar',
        countedDate: '2024-01-15T10:30:00Z',
        notes: 'Found 1 unit missing',
        location: 'Zone A - Aisle 1',
        unitCost: 50000,
        totalValue: 450000,
        varianceValue: -50000
      },
      {
        id: '2',
        cycleCountId: '1',
        itemId: 'ITEM002',
        itemName: 'Office Chair',
        itemCode: 'OC-CHAIR-001',
        expectedQuantity: 25,
        countedQuantity: 25,
        variance: 0,
        variancePercentage: 0,
        status: 'counted',
        countedBy: 'Rajesh Kumar',
        countedDate: '2024-01-15T11:00:00Z',
        notes: 'Count matches system',
        location: 'Zone B - Aisle 2',
        unitCost: 5000,
        totalValue: 125000,
        varianceValue: 0
      }
    ]
    setCountItems(mockCountItems)

    const mockCountSessions: CountSession[] = [
      {
        id: '1',
        cycleCountId: '1',
        sessionName: 'Morning Count Session',
        startTime: '2024-01-15T09:00:00Z',
        endTime: '2024-01-15T12:00:00Z',
        totalItems: 150,
        countedItems: 150,
        varianceItems: 5,
        accuracy: 96.7,
        status: 'completed',
        countedBy: 'Rajesh Kumar',
        notes: 'Completed Zone A count'
      }
    ]
    setCountSessions(mockCountSessions)

    const mockVarianceReports: VarianceReport[] = [
      {
        id: '1',
        cycleCountId: '1',
        itemId: 'ITEM001',
        itemName: 'Laptop Dell XPS 13',
        expectedQuantity: 10,
        countedQuantity: 9,
        variance: -1,
        variancePercentage: -10,
        varianceValue: -50000,
        reason: 'Physical count shows 9 units, system shows 10',
        action: 'Investigate missing unit',
        status: 'open',
        assignedTo: 'Warehouse Manager',
        dueDate: '2024-01-17',
        createdDate: '2024-01-15'
      }
    ]
    setVarianceReports(mockVarianceReports)
  }, [])

  const handleRefresh = async () => {
    setIsRefreshing(true)
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsRefreshing(false)
  }

  const handleSearch = (term: string) => {
    setSearchTerm(term)
  }

  const handleSelectCount = (id: string) => {
    setSelectedCounts(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    )
  }

  const handleSelectAll = () => {
    if (selectedCounts.length === cycleCounts.length) {
      setSelectedCounts([])
    } else {
      setSelectedCounts(cycleCounts.map(count => count.id))
    }
  }

  const handleDeleteCount = (id: string) => {
    if (confirm('Are you sure you want to delete this cycle count?')) {
      setCycleCounts(prev => prev.filter(count => count.id !== id))
    }
  }

  const handleEditCount = (count: CycleCount) => {
    setEditingCount(count)
    setShowAddForm(true)
  }

  const startCountSession = (cycleCountId: string) => {
    const newSession: CountSession = {
      id: Date.now().toString(),
      cycleCountId: cycleCountId,
      sessionName: `Count Session ${new Date().toLocaleDateString()}`,
      startTime: new Date().toISOString(),
      endTime: '',
      totalItems: 0,
      countedItems: 0,
      varianceItems: 0,
      accuracy: 0,
      status: 'active',
      countedBy: 'Current User',
      notes: ''
    }
    setActiveSession(newSession)
    setCountSessions(prev => [newSession, ...prev])
  }

  const endCountSession = () => {
    if (activeSession) {
      const updatedSession = {
        ...activeSession,
        endTime: new Date().toISOString(),
        status: 'completed' as const
      }
      setCountSessions(prev => prev.map(s => s.id === activeSession.id ? updatedSession : s))
      setActiveSession(null)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'planned':
        return 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300'
      case 'in_progress':
        return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300'
      case 'completed':
        return 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300'
      case 'cancelled':
        return 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300'
      default:
        return 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'planned':
        return <Clock className="w-4 h-4 text-blue-500 dark:text-blue-400" />
      case 'in_progress':
        return <Calculator className="w-4 h-4 text-yellow-500 dark:text-yellow-400" />
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-500 dark:text-green-400" />
      case 'cancelled':
        return <X className="w-4 h-4 text-red-500 dark:text-red-400" />
      default:
        return <Package className="w-4 h-4 text-gray-500 dark:text-gray-400" />
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'full':
        return 'bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300'
      case 'partial':
        return 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300'
      case 'spot':
        return 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300'
      case 'abc':
        return 'bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-300'
      default:
        return 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300'
    }
  }

  const getVarianceColor = (variance: number) => {
    if (variance > 0) return 'text-green-600 dark:text-green-400'
    if (variance < 0) return 'text-red-600 dark:text-red-400'
    return 'text-gray-600 dark:text-gray-400'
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

  const filteredCounts = cycleCounts.filter(count => {
    const matchesSearch = count.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         count.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         count.warehouse.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         count.assignedTo.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = statusFilter === 'all' || count.status === statusFilter
    const matchesType = typeFilter === 'all' || count.type === typeFilter
    
    return matchesSearch && matchesStatus && matchesType
  })

  const types = ['full', 'partial', 'spot', 'abc']

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-b border-gray-200/20 dark:border-gray-700/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 py-4 sm:py-0 sm:h-16">
            <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
              <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg flex-shrink-0">
                  <span className="text-white text-lg sm:text-xl">📊</span>
                </div>
                <div className="min-w-0">
                  <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white truncate">Cycle Counting</h1>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 hidden sm:block">Physical inventory counting and variance analysis</p>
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
              <button
                onClick={() => setShowAddForm(true)}
                className="flex items-center gap-1 sm:gap-2 px-3 sm:px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm sm:text-base whitespace-nowrap"
              >
                <Plus className="w-4 h-4" />
                <span className="hidden sm:inline">New Count</span>
                <span className="sm:hidden">New</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        {/* Stats Overview */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 mb-4 sm:mb-6 lg:mb-8 relative z-0">
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200/20 dark:border-gray-700/20 rounded-xl p-4 sm:p-6 shadow-lg relative z-0">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">Total Counts</p>
                <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">{cycleCounts.length}</p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                <Calculator className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
            </div>
          </div>
          
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200/20 dark:border-gray-700/20 rounded-xl p-4 sm:p-6 shadow-lg relative z-0">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">In Progress</p>
                <p className="text-xl sm:text-2xl font-bold text-yellow-600 dark:text-yellow-400">{cycleCounts.filter(c => c.status === 'in_progress').length}</p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-yellow-500 rounded-lg flex items-center justify-center flex-shrink-0">
                <Clock className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
            </div>
          </div>
          
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200/20 dark:border-gray-700/20 rounded-xl p-4 sm:p-6 shadow-lg relative z-0">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">Completed</p>
                <p className="text-xl sm:text-2xl font-bold text-green-600 dark:text-green-400">{cycleCounts.filter(c => c.status === 'completed').length}</p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-500 rounded-lg flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
            </div>
          </div>
          
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200/20 dark:border-gray-700/20 rounded-xl p-4 sm:p-6 shadow-lg relative z-0">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">Avg Accuracy</p>
                <p className="text-xl sm:text-2xl font-bold text-purple-600 dark:text-purple-400">
                  {cycleCounts.length > 0 ? Math.round(cycleCounts.reduce((sum, c) => sum + c.accuracy, 0) / cycleCounts.length) : 0}%
                </p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-500 rounded-lg flex items-center justify-center flex-shrink-0">
                <Target className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Active Session */}
        {activeSession && (
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200/20 dark:border-gray-700/20 rounded-xl shadow-lg mb-4 sm:mb-6">
            <div className="px-4 sm:px-6 py-3 sm:py-4 border-b border-gray-200/20 dark:border-gray-700/20">
              <h2 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">Active Count Session</h2>
            </div>
            <div className="p-4 sm:p-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-2 mb-4">
                <div className="min-w-0 flex-1">
                  <h3 className="font-medium text-gray-900 dark:text-white text-sm sm:text-base truncate">{activeSession.sessionName}</h3>
                  <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">Started: {formatDate(activeSession.startTime)}</p>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className="px-2 py-1 text-xs bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 rounded-full">Active</span>
                  <button
                    onClick={endCountSession}
                    className="px-3 py-1 bg-red-600 text-white rounded text-xs sm:text-sm hover:bg-red-700 transition-colors whitespace-nowrap"
                  >
                    End Session
                  </button>
                </div>
              </div>
              
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                <div className="text-center">
                  <div className="text-xl sm:text-2xl font-bold text-blue-600 dark:text-blue-400">{activeSession.totalItems}</div>
                  <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Total Items</div>
                </div>
                <div className="text-center">
                  <div className="text-xl sm:text-2xl font-bold text-green-600 dark:text-green-400">{activeSession.countedItems}</div>
                  <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Counted</div>
                </div>
                <div className="text-center">
                  <div className="text-xl sm:text-2xl font-bold text-red-600 dark:text-red-400">{activeSession.varianceItems}</div>
                  <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Variances</div>
                </div>
                <div className="text-center">
                  <div className="text-xl sm:text-2xl font-bold text-purple-600 dark:text-purple-400">{activeSession.accuracy}%</div>
                  <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Accuracy</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Cycle Counts List */}
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200/20 dark:border-gray-700/20 rounded-xl shadow-lg mb-4 sm:mb-6">
          <div className="px-4 sm:px-6 py-3 sm:py-4 border-b border-gray-200/20 dark:border-gray-700/20">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-2">
              <h2 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">Cycle Counts</h2>
              <div className="flex items-center gap-2 flex-wrap">
                <div className="flex items-center gap-1 sm:gap-2 bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
                  <button
                    onClick={() => setViewMode('list')}
                    className={`px-2 sm:px-3 py-1 rounded text-xs sm:text-sm transition-colors ${
                      viewMode === 'list' ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow-sm' : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
                    }`}
                  >
                    List
                  </button>
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`px-2 sm:px-3 py-1 rounded text-xs sm:text-sm transition-colors ${
                      viewMode === 'grid' ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow-sm' : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
                    }`}
                  >
                    Grid
                  </button>
                </div>
                <button className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors text-xs sm:text-sm">
                  <Filter className="w-3 h-3 sm:w-4 sm:h-4" />
                  <span className="hidden sm:inline">Filter</span>
                </button>
                <button className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors text-xs sm:text-sm">
                  <Download className="w-3 h-3 sm:w-4 sm:h-4" />
                  <span className="hidden sm:inline">Export</span>
                </button>
              </div>
            </div>
          </div>
          
          <div className="p-4 sm:p-6">
            {/* Search and Filters */}
            <div className="mb-4 sm:mb-6 space-y-3 sm:space-y-4">
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500 w-4 h-4 sm:w-5 sm:h-5" />
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={(e) => handleSearch(e.target.value)}
                      placeholder="Search cycle counts..."
                      className="w-full pl-9 sm:pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                    />
                  </div>
                </div>
                <div className="w-full sm:w-40 lg:w-48">
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                  >
                    <option value="all">All Status</option>
                    <option value="planned">Planned</option>
                    <option value="in_progress">In Progress</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
                <div className="w-full sm:w-40 lg:w-48">
                  <select
                    value={typeFilter}
                    onChange={(e) => setTypeFilter(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                  >
                    <option value="all">All Types</option>
                    {types.map(type => (
                      <option key={type} value={type}>{type.charAt(0).toUpperCase() + type.slice(1)}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Counts Display */}
            {viewMode === 'list' ? (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[900px]">
                  <thead className="bg-gray-50/50 dark:bg-gray-900/50">
                    <tr>
                      <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        <input
                          type="checkbox"
                          checked={selectedCounts.length === cycleCounts.length}
                          onChange={handleSelectAll}
                          className="rounded border-gray-300 dark:border-gray-600 text-blue-600 focus:ring-blue-500 dark:bg-gray-700"
                        />
                      </th>
                      <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Count</th>
                      <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider hidden md:table-cell">Type</th>
                      <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                      <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Progress</th>
                      <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider hidden lg:table-cell">Accuracy</th>
                      <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider hidden lg:table-cell">Assigned To</th>
                      <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider hidden lg:table-cell">Due Date</th>
                      <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200/20 dark:divide-gray-700/20">
                    {filteredCounts.map((count) => (
                      <tr key={count.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-700/50 transition-colors">
                        <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                          <input
                            type="checkbox"
                            checked={selectedCounts.includes(count.id)}
                            onChange={() => handleSelectCount(count.id)}
                            className="rounded border-gray-300 dark:border-gray-600 text-blue-600 focus:ring-blue-500 dark:bg-gray-700"
                          />
                        </td>
                        <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                          <div>
                            <div className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white truncate max-w-xs">{count.name}</div>
                            <div className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 truncate max-w-xs">{count.warehouse}</div>
                          </div>
                        </td>
                        <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap hidden md:table-cell">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getTypeColor(count.type)}`}>
                            {count.type.toUpperCase()}
                          </span>
                        </td>
                        <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                          <div className="flex items-center gap-1 sm:gap-2">
                            {getStatusIcon(count.status)}
                            <span className={`inline-flex px-2 py-0.5 sm:py-1 text-xs font-semibold rounded-full ${getStatusColor(count.status)}`}>
                              <span className="hidden sm:inline">{count.status.toUpperCase()}</span>
                              <span className="sm:hidden">{count.status === 'planned' ? 'P' : count.status === 'in_progress' ? 'IP' : count.status === 'completed' ? 'C' : 'X'}</span>
                            </span>
                          </div>
                        </td>
                        <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                          <div className="flex items-center gap-1 sm:gap-2">
                            <div className="w-12 sm:w-16 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                              <div 
                                className="bg-blue-600 dark:bg-blue-500 h-2 rounded-full" 
                                style={{ width: `${(count.countedItems / count.totalItems) * 100}%` }}
                              />
                            </div>
                            <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">{count.countedItems}/{count.totalItems}</span>
                          </div>
                        </td>
                        <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap hidden lg:table-cell">
                          <span className={`text-xs sm:text-sm font-medium ${count.accuracy >= 95 ? 'text-green-600 dark:text-green-400' : count.accuracy >= 90 ? 'text-yellow-600 dark:text-yellow-400' : 'text-red-600 dark:text-red-400'}`}>
                            {count.accuracy}%
                          </span>
                        </td>
                        <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-xs sm:text-sm text-gray-900 dark:text-white hidden lg:table-cell truncate max-w-xs">{count.assignedTo}</td>
                        <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-xs sm:text-sm text-gray-500 dark:text-gray-400 hidden lg:table-cell">{formatDate(count.dueDate)}</td>
                        <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-xs sm:text-sm font-medium">
                          <div className="flex items-center gap-1 sm:gap-2">
                            <button className="text-blue-600 dark:text-blue-400 hover:text-blue-900 dark:hover:text-blue-300 p-1 rounded hover:bg-blue-50 dark:hover:bg-blue-900/30" title="View">
                              <Eye className="w-3 h-3 sm:w-4 sm:h-4" />
                            </button>
                            <button 
                              onClick={() => handleEditCount(count)}
                              className="text-green-600 dark:text-green-400 hover:text-green-900 dark:hover:text-green-300 p-1 rounded hover:bg-green-50 dark:hover:bg-green-900/30" 
                              title="Edit"
                            >
                              <Edit className="w-3 h-3 sm:w-4 sm:h-4" />
                            </button>
                            {count.status === 'planned' && (
                              <button 
                                onClick={() => startCountSession(count.id)}
                                className="text-purple-600 dark:text-purple-400 hover:text-purple-900 dark:hover:text-purple-300 p-1 rounded hover:bg-purple-50 dark:hover:bg-purple-900/30" 
                                title="Start Count"
                              >
                                <Calculator className="w-3 h-3 sm:w-4 sm:h-4" />
                              </button>
                            )}
                            <button 
                              onClick={() => handleDeleteCount(count.id)}
                              className="text-red-600 dark:text-red-400 hover:text-red-900 dark:hover:text-red-300 p-1 rounded hover:bg-red-50 dark:hover:bg-red-900/30" 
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
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {filteredCounts.map((count) => (
                  <div key={count.id} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 sm:p-6 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-4">
                      <div className="min-w-0 flex-1">
                        <h3 className="font-semibold text-gray-900 dark:text-white text-sm sm:text-base truncate">{count.name}</h3>
                        <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 truncate">{count.warehouse}</p>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        {getStatusIcon(count.status)}
                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(count.status)}`}>
                          <span className="hidden sm:inline">{count.status.toUpperCase()}</span>
                          <span className="sm:hidden">{count.status === 'planned' ? 'P' : count.status === 'in_progress' ? 'IP' : count.status === 'completed' ? 'C' : 'X'}</span>
                        </span>
                      </div>
                    </div>
                    
                    <div className="space-y-2 sm:space-y-3 mb-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Type</span>
                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getTypeColor(count.type)}`}>
                          {count.type.toUpperCase()}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Progress</span>
                        <span className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white">{count.countedItems}/{count.totalItems}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Accuracy</span>
                        <span className={`text-xs sm:text-sm font-medium ${count.accuracy >= 95 ? 'text-green-600 dark:text-green-400' : count.accuracy >= 90 ? 'text-yellow-600 dark:text-yellow-400' : 'text-red-600 dark:text-red-400'}`}>
                          {count.accuracy}%
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Assigned To</span>
                        <span className="text-xs sm:text-sm text-gray-900 dark:text-white truncate max-w-[120px]">{count.assignedTo}</span>
                      </div>
                    </div>
                    
                    <div className="mb-4">
                      <div className="flex items-center justify-between text-xs sm:text-sm text-gray-600 dark:text-gray-400 mb-1">
                        <span>Progress</span>
                        <span>{Math.round((count.countedItems / count.totalItems) * 100)}%</span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div 
                          className="bg-blue-600 dark:bg-blue-500 h-2 rounded-full" 
                          style={{ width: `${(count.countedItems / count.totalItems) * 100}%` }}
                        />
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 truncate max-w-[120px]">Due: {formatDate(count.dueDate)}</span>
                      <div className="flex items-center gap-1 sm:gap-2">
                        <button className="p-1.5 sm:p-2 text-gray-400 dark:text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg transition-colors" title="View">
                          <Eye className="w-3 h-3 sm:w-4 sm:h-4" />
                        </button>
                        <button 
                          onClick={() => handleEditCount(count)}
                          className="p-1.5 sm:p-2 text-gray-400 dark:text-gray-500 hover:text-green-600 dark:hover:text-green-400 hover:bg-green-50 dark:hover:bg-green-900/30 rounded-lg transition-colors" 
                          title="Edit"
                        >
                          <Edit className="w-3 h-3 sm:w-4 sm:h-4" />
                        </button>
                        {count.status === 'planned' && (
                          <button 
                            onClick={() => startCountSession(count.id)}
                            className="p-1.5 sm:p-2 text-gray-400 dark:text-gray-500 hover:text-purple-600 dark:hover:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/30 rounded-lg transition-colors" 
                            title="Start Count"
                          >
                            <Calculator className="w-3 h-3 sm:w-4 sm:h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Bulk Actions */}
            {selectedCounts.length > 0 && (
              <div className="mt-4 p-3 sm:p-4 bg-blue-50 dark:bg-blue-900/30 rounded-lg">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
                  <span className="text-xs sm:text-sm font-medium text-blue-900 dark:text-blue-300">
                    {selectedCounts.length} counts selected
                  </span>
                  <div className="flex gap-2 flex-wrap">
                    <button className="px-2 sm:px-3 py-1 bg-blue-600 text-white rounded text-xs sm:text-sm hover:bg-blue-700 transition-colors">
                      Export
                    </button>
                    <button className="px-2 sm:px-3 py-1 bg-green-600 text-white rounded text-xs sm:text-sm hover:bg-green-700 transition-colors">
                      Update
                    </button>
                    <button className="px-2 sm:px-3 py-1 bg-red-600 text-white rounded text-xs sm:text-sm hover:bg-red-700 transition-colors">
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Pagination */}
            <div className="mt-4 sm:mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0">
              <div className="text-xs sm:text-sm text-gray-700 dark:text-gray-400">
                Showing 1-{filteredCounts.length} of {cycleCounts.length} counts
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

        {/* Add/Edit Count Form */}
        {showAddForm && (
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200/20 dark:border-gray-700/20 rounded-xl shadow-lg mt-4 sm:mt-6">
            <div className="px-4 sm:px-6 py-3 sm:py-4 border-b border-gray-200/20 dark:border-gray-700/20">
              <div className="flex items-center justify-between">
                <h2 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">
                  {editingCount ? 'Edit Cycle Count' : 'Add New Cycle Count'}
                </h2>
                <button
                  onClick={() => {
                    setShowAddForm(false)
                    setEditingCount(null)
                  }}
                  className="text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300"
                >
                  <X className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>
              </div>
            </div>
            <div className="p-4 sm:p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Count Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    defaultValue={editingCount?.name || ''}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                    placeholder="Enter count name"
                  />
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Type</label>
                  <select 
                    defaultValue={editingCount?.type || ''}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                  >
                    <option value="">Select Type</option>
                    {types.map(type => (
                      <option key={type} value={type}>{type.charAt(0).toUpperCase() + type.slice(1)}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Warehouse</label>
                  <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base">
                    <option value="">Select Warehouse</option>
                    <option value="Main Warehouse">Main Warehouse</option>
                    <option value="Branch Warehouse - Delhi">Branch Warehouse - Delhi</option>
                    <option value="Storage Facility - Bangalore">Storage Facility - Bangalore</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Assigned To</label>
                  <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base">
                    <option value="">Select User</option>
                    <option value="Rajesh Kumar">Rajesh Kumar</option>
                    <option value="Priya Sharma">Priya Sharma</option>
                    <option value="Amit Patel">Amit Patel</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Start Date</label>
                  <input
                    type="date"
                    defaultValue={editingCount?.startDate || ''}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                  />
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Due Date</label>
                  <input
                    type="date"
                    defaultValue={editingCount?.dueDate || ''}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Description</label>
                  <textarea
                    rows={3}
                    defaultValue={editingCount?.description || ''}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                    placeholder="Enter description"
                  />
                </div>
              </div>
              <div className="mt-4 sm:mt-6 flex flex-col sm:flex-row justify-end gap-3 sm:gap-4">
                <button
                  onClick={() => {
                    setShowAddForm(false)
                    setEditingCount(null)
                  }}
                  className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors text-sm sm:text-base"
                >
                  Cancel
                </button>
                <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm sm:text-base">
                  {editingCount ? 'Update Count' : 'Add Count'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}