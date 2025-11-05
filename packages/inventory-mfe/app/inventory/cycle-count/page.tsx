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
        return 'bg-blue-100 text-blue-800'
      case 'in_progress':
        return 'bg-yellow-100 text-yellow-800'
      case 'completed':
        return 'bg-green-100 text-green-800'
      case 'cancelled':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'planned':
        return <Clock className="w-4 h-4 text-blue-500" />
      case 'in_progress':
        return <Calculator className="w-4 h-4 text-yellow-500" />
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case 'cancelled':
        return <X className="w-4 h-4 text-red-500" />
      default:
        return <Package className="w-4 h-4 text-gray-500" />
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'full':
        return 'bg-purple-100 text-purple-800'
      case 'partial':
        return 'bg-blue-100 text-blue-800'
      case 'spot':
        return 'bg-green-100 text-green-800'
      case 'abc':
        return 'bg-orange-100 text-orange-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getVarianceColor = (variance: number) => {
    if (variance > 0) return 'text-green-600'
    if (variance < 0) return 'text-red-600'
    return 'text-gray-600'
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
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg">
                  <span className="text-white text-xl">📊</span>
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">Cycle Counting</h1>
                  <p className="text-sm text-gray-600">Physical inventory counting and variance analysis</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={handleRefresh}
                disabled={isRefreshing}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
                {isRefreshing ? 'Refreshing...' : 'Refresh'}
              </button>
              <button
                onClick={() => setShowAddForm(true)}
                className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                <Plus className="w-4 h-4" />
                New Count
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Counts</p>
                <p className="text-2xl font-bold text-gray-900">{cycleCounts.length}</p>
              </div>
              <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
                <Calculator className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
          
          <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">In Progress</p>
                <p className="text-2xl font-bold text-yellow-600">{cycleCounts.filter(c => c.status === 'in_progress').length}</p>
              </div>
              <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center">
                <Clock className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
          
          <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Completed</p>
                <p className="text-2xl font-bold text-green-600">{cycleCounts.filter(c => c.status === 'completed').length}</p>
              </div>
              <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
          
          <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Avg Accuracy</p>
                <p className="text-2xl font-bold text-purple-600">
                  {Math.round(cycleCounts.reduce((sum, c) => sum + c.accuracy, 0) / cycleCounts.length)}%
                </p>
              </div>
              <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center">
                <Target className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Active Session */}
        {activeSession && (
          <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl shadow-lg mb-6">
            <div className="px-6 py-4 border-b border-gray-200/20">
              <h2 className="text-lg font-semibold text-gray-900">Active Count Session</h2>
            </div>
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-medium text-gray-900">{activeSession.sessionName}</h3>
                  <p className="text-sm text-gray-500">Started: {formatDate(activeSession.startTime)}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">Active</span>
                  <button
                    onClick={endCountSession}
                    className="px-3 py-1 bg-red-600 text-white rounded text-sm hover:bg-red-700 transition-colors"
                  >
                    End Session
                  </button>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{activeSession.totalItems}</div>
                  <div className="text-sm text-gray-600">Total Items</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">{activeSession.countedItems}</div>
                  <div className="text-sm text-gray-600">Counted</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-red-600">{activeSession.varianceItems}</div>
                  <div className="text-sm text-gray-600">Variances</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">{activeSession.accuracy}%</div>
                  <div className="text-sm text-gray-600">Accuracy</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Cycle Counts List */}
        <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl shadow-lg mb-6">
          <div className="px-6 py-4 border-b border-gray-200/20">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Cycle Counts</h2>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1">
                  <button
                    onClick={() => setViewMode('list')}
                    className={`px-3 py-1 rounded text-sm transition-colors ${
                      viewMode === 'list' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    List View
                  </button>
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`px-3 py-1 rounded text-sm transition-colors ${
                      viewMode === 'grid' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    Grid View
                  </button>
                </div>
                <button className="flex items-center gap-2 px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                  <Filter className="w-4 h-4" />
                  Filter
                </button>
                <button className="flex items-center gap-2 px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                  <Download className="w-4 h-4" />
                  Export
                </button>
              </div>
            </div>
          </div>
          
          <div className="p-6">
            {/* Search and Filters */}
            <div className="mb-6 space-y-4">
              <div className="flex gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={(e) => handleSearch(e.target.value)}
                      placeholder="Search cycle counts..."
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <div className="w-48">
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="all">All Status</option>
                    <option value="planned">Planned</option>
                    <option value="in_progress">In Progress</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
                <div className="w-48">
                  <select
                    value={typeFilter}
                    onChange={(e) => setTypeFilter(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
                <table className="w-full">
                  <thead className="bg-gray-50/50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        <input
                          type="checkbox"
                          checked={selectedCounts.length === cycleCounts.length}
                          onChange={handleSelectAll}
                          className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Count</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Progress</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Accuracy</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Assigned To</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Due Date</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200/20">
                    {filteredCounts.map((count) => (
                      <tr key={count.id} className="hover:bg-gray-50/50 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <input
                            type="checkbox"
                            checked={selectedCounts.includes(count.id)}
                            onChange={() => handleSelectCount(count.id)}
                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div>
                            <div className="text-sm font-medium text-gray-900">{count.name}</div>
                            <div className="text-sm text-gray-500">{count.warehouse}</div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getTypeColor(count.type)}`}>
                            {count.type.toUpperCase()}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            {getStatusIcon(count.status)}
                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(count.status)}`}>
                              {count.status.toUpperCase()}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            <div className="w-16 bg-gray-200 rounded-full h-2">
                              <div 
                                className="bg-blue-600 h-2 rounded-full" 
                                style={{ width: `${(count.countedItems / count.totalItems) * 100}%` }}
                              />
                            </div>
                            <span className="text-sm text-gray-600">{count.countedItems}/{count.totalItems}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`text-sm font-medium ${count.accuracy >= 95 ? 'text-green-600' : count.accuracy >= 90 ? 'text-yellow-600' : 'text-red-600'}`}>
                            {count.accuracy}%
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{count.assignedTo}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{formatDate(count.dueDate)}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex items-center gap-2">
                            <button className="text-blue-600 hover:text-blue-900 p-1 rounded hover:bg-blue-50" title="View">
                              <Eye className="w-4 h-4" />
                            </button>
                            <button 
                              onClick={() => handleEditCount(count)}
                              className="text-green-600 hover:text-green-900 p-1 rounded hover:bg-green-50" 
                              title="Edit"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            {count.status === 'planned' && (
                              <button 
                                onClick={() => startCountSession(count.id)}
                                className="text-purple-600 hover:text-purple-900 p-1 rounded hover:bg-purple-50" 
                                title="Start Count"
                              >
                                <Calculator className="w-4 h-4" />
                              </button>
                            )}
                            <button 
                              onClick={() => handleDeleteCount(count.id)}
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
                {filteredCounts.map((count) => (
                  <div key={count.id} className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-semibold text-gray-900">{count.name}</h3>
                        <p className="text-sm text-gray-500">{count.warehouse}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        {getStatusIcon(count.status)}
                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(count.status)}`}>
                          {count.status.toUpperCase()}
                        </span>
                      </div>
                    </div>
                    
                    <div className="space-y-3 mb-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Type</span>
                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getTypeColor(count.type)}`}>
                          {count.type.toUpperCase()}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Progress</span>
                        <span className="text-sm font-medium">{count.countedItems}/{count.totalItems}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Accuracy</span>
                        <span className={`text-sm font-medium ${count.accuracy >= 95 ? 'text-green-600' : count.accuracy >= 90 ? 'text-yellow-600' : 'text-red-600'}`}>
                          {count.accuracy}%
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Assigned To</span>
                        <span className="text-sm text-gray-900">{count.assignedTo}</span>
                      </div>
                    </div>
                    
                    <div className="mb-4">
                      <div className="flex items-center justify-between text-sm text-gray-600 mb-1">
                        <span>Progress</span>
                        <span>{Math.round((count.countedItems / count.totalItems) * 100)}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full" 
                          style={{ width: `${(count.countedItems / count.totalItems) * 100}%` }}
                        />
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">Due: {formatDate(count.dueDate)}</span>
                      <div className="flex items-center gap-2">
                        <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="View">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleEditCount(count)}
                          className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors" 
                          title="Edit"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        {count.status === 'planned' && (
                          <button 
                            onClick={() => startCountSession(count.id)}
                            className="p-2 text-gray-400 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors" 
                            title="Start Count"
                          >
                            <Calculator className="w-4 h-4" />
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
              <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                <div className="flex items-center gap-4">
                  <span className="text-sm font-medium text-blue-900">
                    {selectedCounts.length} counts selected
                  </span>
                  <div className="flex gap-2">
                    <button className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 transition-colors">
                      Export
                    </button>
                    <button className="px-3 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700 transition-colors">
                      Update
                    </button>
                    <button className="px-3 py-1 bg-red-600 text-white rounded text-sm hover:bg-red-700 transition-colors">
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Pagination */}
            <div className="mt-6 flex items-center justify-between">
              <div className="text-sm text-gray-700">
                Showing 1-{filteredCounts.length} of {cycleCounts.length} counts
              </div>
              <div className="flex items-center gap-2">
                <button className="px-3 py-2 text-gray-500 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed">
                  Previous
                </button>
                <button className="px-3 py-2 bg-blue-600 text-white rounded">1</button>
                <button className="px-3 py-2 text-gray-500 hover:text-gray-700">2</button>
                <button className="px-3 py-2 text-gray-500 hover:text-gray-700">3</button>
                <button className="px-3 py-2 text-gray-500 hover:text-gray-700">Next</button>
              </div>
            </div>
          </div>
        </div>

        {/* Add/Edit Count Form */}
        {showAddForm && (
          <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl shadow-lg">
            <div className="px-6 py-4 border-b border-gray-200/20">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">
                  {editingCount ? 'Edit Cycle Count' : 'Add New Cycle Count'}
                </h2>
                <button
                  onClick={() => {
                    setShowAddForm(false)
                    setEditingCount(null)
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Count Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    defaultValue={editingCount?.name || ''}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter count name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
                  <select 
                    defaultValue={editingCount?.type || ''}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select Type</option>
                    {types.map(type => (
                      <option key={type} value={type}>{type.charAt(0).toUpperCase() + type.slice(1)}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Warehouse</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option value="">Select Warehouse</option>
                    <option value="Main Warehouse">Main Warehouse</option>
                    <option value="Branch Warehouse - Delhi">Branch Warehouse - Delhi</option>
                    <option value="Storage Facility - Bangalore">Storage Facility - Bangalore</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Assigned To</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option value="">Select User</option>
                    <option value="Rajesh Kumar">Rajesh Kumar</option>
                    <option value="Priya Sharma">Priya Sharma</option>
                    <option value="Amit Patel">Amit Patel</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Start Date</label>
                  <input
                    type="date"
                    defaultValue={editingCount?.startDate || ''}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Due Date</label>
                  <input
                    type="date"
                    defaultValue={editingCount?.dueDate || ''}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                  <textarea
                    rows={3}
                    defaultValue={editingCount?.description || ''}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter description"
                  />
                </div>
              </div>
              <div className="mt-6 flex justify-end gap-4">
                <button
                  onClick={() => {
                    setShowAddForm(false)
                    setEditingCount(null)
                  }}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
                <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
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