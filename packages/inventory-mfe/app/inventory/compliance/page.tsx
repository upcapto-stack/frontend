'use client'

import { useState, useEffect } from 'react'
import { Link, Plus, Search, Download, RefreshCw, Eye, Edit, Trash2, Shield, CheckCircle, AlertTriangle, Clock, X, Filter, ArrowRight, Settings, BarChart3, Package, User, Calendar, DollarSign, TrendingUp, TrendingDown, Activity, FileText, Lock, AlertCircle, CheckSquare } from 'lucide-react'

interface ComplianceRecord {
  id: string
  recordNumber: string
  type: 'safety' | 'quality' | 'environmental' | 'regulatory' | 'security' | 'data_protection'
  category: 'audit' | 'inspection' | 'certification' | 'training' | 'incident' | 'remediation'
  status: 'pending' | 'in_progress' | 'completed' | 'failed' | 'overdue' | 'cancelled'
  priority: 'low' | 'medium' | 'high' | 'critical'
  title: string
  description: string
  assignedTo: string
  dueDate: string
  completionDate: string
  nextReviewDate: string
  complianceStandard: string
  regulatoryBody: string
  riskLevel: 'low' | 'medium' | 'high' | 'critical'
  findings: string[]
  correctiveActions: string[]
  evidence: string[]
  notes: string
  createdBy: string
  createdDate: string
  lastModified: string
}

interface ComplianceAudit {
  id: string
  auditNumber: string
  auditType: 'internal' | 'external' | 'regulatory' | 'third_party'
  status: 'planned' | 'in_progress' | 'completed' | 'cancelled'
  auditor: string
  auditee: string
  auditDate: string
  scope: string
  findings: number
  nonConformities: number
  observations: number
  recommendations: number
  score: number
  report: string
  followUpRequired: boolean
  nextAuditDate: string
  createdDate: string
}

interface ComplianceTraining {
  id: string
  trainingId: string
  title: string
  type: 'safety' | 'quality' | 'environmental' | 'regulatory' | 'security'
  status: 'scheduled' | 'in_progress' | 'completed' | 'overdue'
  assignedTo: string[]
  startDate: string
  endDate: string
  completionDate: string
  duration: number
  passingScore: number
  actualScore: number
  certificate: string
  expiryDate: string
  createdDate: string
}

export default function InventoryCompliance() {
  const [complianceRecords, setComplianceRecords] = useState<ComplianceRecord[]>([])
  const [audits, setAudits] = useState<ComplianceAudit[]>([])
  const [trainings, setTrainings] = useState<ComplianceTraining[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [typeFilter, setTypeFilter] = useState('all')
  const [selectedRecords, setSelectedRecords] = useState<string[]>([])
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingRecord, setEditingRecord] = useState<ComplianceRecord | null>(null)
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list')
  const [showDetails, setShowDetails] = useState(false)
  const [selectedRecordId, setSelectedRecordId] = useState<string | null>(null)

  // Mock data
  useEffect(() => {
    const mockComplianceRecords: ComplianceRecord[] = [
      {
        id: '1',
        recordNumber: 'COMP-2024-001',
        type: 'safety',
        category: 'audit',
        status: 'completed',
        priority: 'high',
        title: 'Safety Equipment Audit',
        description: 'Annual safety equipment inspection and compliance check',
        assignedTo: 'Safety Manager',
        dueDate: '2024-01-15',
        completionDate: '2024-01-14',
        nextReviewDate: '2025-01-15',
        complianceStandard: 'ISO 45001',
        regulatoryBody: 'OSHA',
        riskLevel: 'medium',
        findings: ['All safety equipment in good condition', 'Fire extinguishers need recharging'],
        correctiveActions: ['Schedule fire extinguisher maintenance', 'Update safety protocols'],
        evidence: ['safety_audit_report.pdf', 'equipment_checklist.xlsx'],
        notes: 'Overall compliance is good with minor improvements needed',
        createdBy: 'Manager',
        createdDate: '2024-01-01T10:30:00Z',
        lastModified: '2024-01-14T16:20:00Z'
      },
      {
        id: '2',
        recordNumber: 'COMP-2024-002',
        type: 'quality',
        category: 'inspection',
        status: 'in_progress',
        priority: 'medium',
        title: 'Quality Control Inspection',
        description: 'Monthly quality control inspection of inventory processes',
        assignedTo: 'Quality Manager',
        dueDate: '2024-01-20',
        completionDate: '',
        nextReviewDate: '2024-02-20',
        complianceStandard: 'ISO 9001',
        regulatoryBody: 'Internal',
        riskLevel: 'low',
        findings: [],
        correctiveActions: [],
        evidence: [],
        notes: 'Inspection in progress',
        createdBy: 'Manager',
        createdDate: '2024-01-10T09:00:00Z',
        lastModified: '2024-01-18T14:30:00Z'
      },
      {
        id: '3',
        recordNumber: 'COMP-2024-003',
        type: 'environmental',
        category: 'certification',
        status: 'overdue',
        priority: 'critical',
        title: 'Environmental Certification Renewal',
        description: 'Annual environmental certification renewal process',
        assignedTo: 'Environmental Manager',
        dueDate: '2024-01-10',
        completionDate: '',
        nextReviewDate: '2024-02-10',
        complianceStandard: 'ISO 14001',
        regulatoryBody: 'EPA',
        riskLevel: 'critical',
        findings: ['Certification expired', 'Renewal process delayed'],
        correctiveActions: ['Submit renewal application immediately', 'Contact regulatory body'],
        evidence: ['expired_certificate.pdf'],
        notes: 'Critical compliance issue - immediate action required',
        createdBy: 'Manager',
        createdDate: '2023-12-01T11:15:00Z',
        lastModified: '2024-01-18T11:15:00Z'
      }
    ]
    setComplianceRecords(mockComplianceRecords)

    const mockAudits: ComplianceAudit[] = [
      {
        id: '1',
        auditNumber: 'AUD-2024-001',
        auditType: 'internal',
        status: 'completed',
        auditor: 'Internal Audit Team',
        auditee: 'Inventory Department',
        auditDate: '2024-01-15',
        scope: 'Inventory Management Processes',
        findings: 5,
        nonConformities: 2,
        observations: 3,
        recommendations: 4,
        score: 85,
        report: 'audit_report_2024_001.pdf',
        followUpRequired: true,
        nextAuditDate: '2024-07-15',
        createdDate: '2024-01-15T10:30:00Z'
      }
    ]
    setAudits(mockAudits)

    const mockTrainings: ComplianceTraining[] = [
      {
        id: '1',
        trainingId: 'TRN-2024-001',
        title: 'Safety Training for Warehouse Staff',
        type: 'safety',
        status: 'completed',
        assignedTo: ['Rajesh Kumar', 'Priya Sharma', 'Amit Patel'],
        startDate: '2024-01-10',
        endDate: '2024-01-12',
        completionDate: '2024-01-12',
        duration: 8,
        passingScore: 80,
        actualScore: 92,
        certificate: 'safety_certificate_001.pdf',
        expiryDate: '2025-01-12',
        createdDate: '2024-01-10T09:00:00Z'
      }
    ]
    setTrainings(mockTrainings)
  }, [])

  const handleRefresh = async () => {
    setIsRefreshing(true)
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsRefreshing(false)
  }

  const handleSearch = (term: string) => {
    setSearchTerm(term)
  }

  const handleSelectRecord = (id: string) => {
    setSelectedRecords(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    )
  }

  const handleSelectAll = () => {
    if (selectedRecords.length === complianceRecords.length) {
      setSelectedRecords([])
    } else {
      setSelectedRecords(complianceRecords.map(record => record.id))
    }
  }

  const handleDeleteRecord = (id: string) => {
    if (confirm('Are you sure you want to delete this compliance record?')) {
      setComplianceRecords(prev => prev.filter(record => record.id !== id))
    }
  }

  const handleEditRecord = (record: ComplianceRecord) => {
    setEditingRecord(record)
    setShowAddForm(true)
  }

  const handleViewDetails = (recordId: string) => {
    setSelectedRecordId(recordId)
    setShowDetails(true)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300'
      case 'in_progress':
        return 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300'
      case 'completed':
        return 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300'
      case 'failed':
        return 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300'
      case 'overdue':
        return 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300'
      case 'cancelled':
        return 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300'
      default:
        return 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-4 h-4 text-yellow-500 dark:text-yellow-400" />
      case 'in_progress':
        return <Activity className="w-4 h-4 text-blue-500 dark:text-blue-400" />
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-500 dark:text-green-400" />
      case 'failed':
        return <X className="w-4 h-4 text-red-500 dark:text-red-400" />
      case 'overdue':
        return <AlertCircle className="w-4 h-4 text-red-500 dark:text-red-400" />
      case 'cancelled':
        return <X className="w-4 h-4 text-gray-500 dark:text-gray-400" />
      default:
        return <Shield className="w-4 h-4 text-gray-500 dark:text-gray-400" />
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'safety':
        return 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300'
      case 'quality':
        return 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300'
      case 'environmental':
        return 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300'
      case 'regulatory':
        return 'bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300'
      case 'security':
        return 'bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-300'
      case 'data_protection':
        return 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-300'
      default:
        return 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'low':
        return 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300'
      case 'medium':
        return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300'
      case 'high':
        return 'bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-300'
      case 'critical':
        return 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300'
      default:
        return 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300'
    }
  }

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'low':
        return 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300'
      case 'medium':
        return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300'
      case 'high':
        return 'bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-300'
      case 'critical':
        return 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300'
      default:
        return 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300'
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const isOverdue = (dueDate: string, status: string) => {
    if (status === 'completed' || status === 'cancelled') return false
    return new Date(dueDate) < new Date()
  }

  const filteredRecords = complianceRecords.filter(record => {
    const matchesSearch = record.recordNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.assignedTo.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.complianceStandard.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = statusFilter === 'all' || record.status === statusFilter
    const matchesType = typeFilter === 'all' || record.type === typeFilter
    
    return matchesSearch && matchesStatus && matchesType
  })

  const types = ['safety', 'quality', 'environmental', 'regulatory', 'security', 'data_protection']

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-b border-gray-200/20 dark:border-gray-700/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 py-4 sm:py-0 sm:h-16">
            <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
              <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg flex-shrink-0">
                  <span className="text-white text-lg sm:text-xl">🛡️</span>
                </div>
                <div className="min-w-0">
                  <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white truncate">Compliance & Audit</h1>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 hidden sm:block">Compliance management and audit tracking</p>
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
                <span className="hidden sm:inline">New Record</span>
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
                <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">Total Records</p>
                <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">{complianceRecords.length}</p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                <Shield className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
            </div>
          </div>
          
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200/20 dark:border-gray-700/20 rounded-xl p-4 sm:p-6 shadow-lg relative z-0">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">Completed</p>
                <p className="text-xl sm:text-2xl font-bold text-green-600 dark:text-green-400">{complianceRecords.filter(r => r.status === 'completed').length}</p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-500 rounded-lg flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
            </div>
          </div>
          
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200/20 dark:border-gray-700/20 rounded-xl p-4 sm:p-6 shadow-lg relative z-0">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">Overdue</p>
                <p className="text-xl sm:text-2xl font-bold text-red-600 dark:text-red-400">{complianceRecords.filter(r => isOverdue(r.dueDate, r.status)).length}</p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-red-500 rounded-lg flex items-center justify-center flex-shrink-0">
                <AlertCircle className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
            </div>
          </div>
          
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200/20 dark:border-gray-700/20 rounded-xl p-4 sm:p-6 shadow-lg relative z-0">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">Critical</p>
                <p className="text-xl sm:text-2xl font-bold text-orange-600 dark:text-orange-400">{complianceRecords.filter(r => r.priority === 'critical').length}</p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-orange-500 rounded-lg flex items-center justify-center flex-shrink-0">
                <AlertTriangle className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Compliance Records List */}
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200/20 dark:border-gray-700/20 rounded-xl shadow-lg mb-4 sm:mb-6">
          <div className="px-4 sm:px-6 py-3 sm:py-4 border-b border-gray-200/20 dark:border-gray-700/20">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-2">
              <h2 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">Compliance Records</h2>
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
                      placeholder="Search compliance records..."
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
                    <option value="pending">Pending</option>
                    <option value="in_progress">In Progress</option>
                    <option value="completed">Completed</option>
                    <option value="failed">Failed</option>
                    <option value="overdue">Overdue</option>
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
                      <option key={type} value={type}>{type.replace('_', ' ').toUpperCase()}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Records Display */}
            {viewMode === 'list' ? (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[1000px]">
                  <thead className="bg-gray-50/50 dark:bg-gray-900/50">
                    <tr>
                      <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        <input
                          type="checkbox"
                          checked={selectedRecords.length === complianceRecords.length}
                          onChange={handleSelectAll}
                          className="rounded border-gray-300 dark:border-gray-600 text-blue-600 focus:ring-blue-500 dark:bg-gray-700"
                        />
                      </th>
                      <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Record</th>
                      <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider hidden md:table-cell">Type</th>
                      <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                      <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider hidden lg:table-cell">Priority</th>
                      <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider hidden lg:table-cell">Risk</th>
                      <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider hidden lg:table-cell">Assigned To</th>
                      <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider hidden lg:table-cell">Due Date</th>
                      <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200/20 dark:divide-gray-700/20">
                    {filteredRecords.map((record) => (
                      <tr key={record.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-700/50 transition-colors">
                        <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                          <input
                            type="checkbox"
                            checked={selectedRecords.includes(record.id)}
                            onChange={() => handleSelectRecord(record.id)}
                            className="rounded border-gray-300 dark:border-gray-600 text-blue-600 focus:ring-blue-500 dark:bg-gray-700"
                          />
                        </td>
                        <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                          <div>
                            <div className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white">{record.recordNumber}</div>
                            <div className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 truncate max-w-xs">{record.title}</div>
                            {isOverdue(record.dueDate, record.status) && (
                              <span className="inline-flex items-center px-2 py-0.5 sm:py-1 text-xs font-semibold rounded-full bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300 mt-1">
                                OVERDUE
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap hidden md:table-cell">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getTypeColor(record.type)}`}>
                            {record.type.replace('_', ' ').toUpperCase()}
                          </span>
                        </td>
                        <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                          <div className="flex items-center gap-1 sm:gap-2">
                            {getStatusIcon(record.status)}
                            <span className={`inline-flex px-2 py-0.5 sm:py-1 text-xs font-semibold rounded-full ${getStatusColor(record.status)}`}>
                              <span className="hidden sm:inline">{record.status.toUpperCase()}</span>
                              <span className="sm:hidden">{record.status === 'pending' ? 'P' : record.status === 'in_progress' ? 'IP' : record.status === 'completed' ? 'C' : record.status === 'failed' ? 'F' : record.status === 'overdue' ? 'O' : 'X'}</span>
                            </span>
                          </div>
                        </td>
                        <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap hidden lg:table-cell">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getPriorityColor(record.priority)}`}>
                            {record.priority.toUpperCase()}
                          </span>
                        </td>
                        <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap hidden lg:table-cell">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getRiskColor(record.riskLevel)}`}>
                            {record.riskLevel.toUpperCase()}
                          </span>
                        </td>
                        <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-xs sm:text-sm text-gray-900 dark:text-white hidden lg:table-cell truncate max-w-xs">{record.assignedTo}</td>
                        <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-xs sm:text-sm text-gray-500 dark:text-gray-400 hidden lg:table-cell">{formatDate(record.dueDate)}</td>
                        <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-xs sm:text-sm font-medium">
                          <div className="flex items-center gap-1 sm:gap-2">
                            <button 
                              onClick={() => handleViewDetails(record.id)}
                              className="text-blue-600 dark:text-blue-400 hover:text-blue-900 dark:hover:text-blue-300 p-1 rounded hover:bg-blue-50 dark:hover:bg-blue-900/30" 
                              title="View Details"
                            >
                              <Eye className="w-3 h-3 sm:w-4 sm:h-4" />
                            </button>
                            <button 
                              onClick={() => handleEditRecord(record)}
                              className="text-green-600 dark:text-green-400 hover:text-green-900 dark:hover:text-green-300 p-1 rounded hover:bg-green-50 dark:hover:bg-green-900/30" 
                              title="Edit"
                            >
                              <Edit className="w-3 h-3 sm:w-4 sm:h-4" />
                            </button>
                            <button className="text-purple-600 dark:text-purple-400 hover:text-purple-900 dark:hover:text-purple-300 p-1 rounded hover:bg-purple-50 dark:hover:bg-purple-900/30" title="Download">
                              <Download className="w-3 h-3 sm:w-4 sm:h-4" />
                            </button>
                            <button 
                              onClick={() => handleDeleteRecord(record.id)}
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
                {filteredRecords.map((record) => (
                  <div key={record.id} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 sm:p-6 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-4">
                      <div className="min-w-0 flex-1">
                        <h3 className="font-semibold text-gray-900 dark:text-white text-sm sm:text-base truncate">{record.recordNumber}</h3>
                        <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 truncate">{record.title}</p>
                        {isOverdue(record.dueDate, record.status) && (
                          <span className="inline-flex items-center px-2 py-0.5 sm:py-1 text-xs font-semibold rounded-full bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300 mt-1">
                            OVERDUE
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        {getStatusIcon(record.status)}
                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(record.status)}`}>
                          <span className="hidden sm:inline">{record.status.toUpperCase()}</span>
                          <span className="sm:hidden">{record.status === 'pending' ? 'P' : record.status === 'in_progress' ? 'IP' : record.status === 'completed' ? 'C' : record.status === 'failed' ? 'F' : record.status === 'overdue' ? 'O' : 'X'}</span>
                        </span>
                      </div>
                    </div>
                    
                    <div className="space-y-2 sm:space-y-3 mb-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Type</span>
                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getTypeColor(record.type)}`}>
                          {record.type.replace('_', ' ').toUpperCase()}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Priority</span>
                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getPriorityColor(record.priority)}`}>
                          {record.priority.toUpperCase()}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Risk Level</span>
                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getRiskColor(record.riskLevel)}`}>
                          {record.riskLevel.toUpperCase()}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Assigned To</span>
                        <span className="text-xs sm:text-sm text-gray-900 dark:text-white truncate max-w-[120px]">{record.assignedTo}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Due Date</span>
                        <span className="text-xs sm:text-sm text-gray-900 dark:text-white">{formatDate(record.dueDate)}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Standard</span>
                        <span className="text-xs sm:text-sm text-gray-900 dark:text-white truncate max-w-[120px]">{record.complianceStandard}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 truncate max-w-[120px]">{record.regulatoryBody}</span>
                      <div className="flex items-center gap-1 sm:gap-2">
                        <button 
                          onClick={() => handleViewDetails(record.id)}
                          className="p-1.5 sm:p-2 text-gray-400 dark:text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg transition-colors" 
                          title="View Details"
                        >
                          <Eye className="w-3 h-3 sm:w-4 sm:h-4" />
                        </button>
                        <button 
                          onClick={() => handleEditRecord(record)}
                          className="p-1.5 sm:p-2 text-gray-400 dark:text-gray-500 hover:text-green-600 dark:hover:text-green-400 hover:bg-green-50 dark:hover:bg-green-900/30 rounded-lg transition-colors" 
                          title="Edit"
                        >
                          <Edit className="w-3 h-3 sm:w-4 sm:h-4" />
                        </button>
                        <button className="p-1.5 sm:p-2 text-gray-400 dark:text-gray-500 hover:text-purple-600 dark:hover:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/30 rounded-lg transition-colors" title="Download">
                          <Download className="w-3 h-3 sm:w-4 sm:h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Bulk Actions */}
            {selectedRecords.length > 0 && (
              <div className="mt-4 p-3 sm:p-4 bg-blue-50 dark:bg-blue-900/30 rounded-lg">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
                  <span className="text-xs sm:text-sm font-medium text-blue-900 dark:text-blue-300">
                    {selectedRecords.length} records selected
                  </span>
                  <div className="flex gap-2 flex-wrap">
                    <button className="px-2 sm:px-3 py-1 bg-blue-600 text-white rounded text-xs sm:text-sm hover:bg-blue-700 transition-colors">
                      Export
                    </button>
                    <button className="px-2 sm:px-3 py-1 bg-green-600 text-white rounded text-xs sm:text-sm hover:bg-green-700 transition-colors">
                      Mark Complete
                    </button>
                    <button className="px-2 sm:px-3 py-1 bg-yellow-600 text-white rounded text-xs sm:text-sm hover:bg-yellow-700 transition-colors">
                      Send Reminder
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Pagination */}
            <div className="mt-4 sm:mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0">
              <div className="text-xs sm:text-sm text-gray-700 dark:text-gray-400">
                Showing 1-{filteredRecords.length} of {complianceRecords.length} records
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

        {/* Add/Edit Record Form */}
        {showAddForm && (
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200/20 dark:border-gray-700/20 rounded-xl shadow-lg mt-4 sm:mt-6">
            <div className="px-4 sm:px-6 py-3 sm:py-4 border-b border-gray-200/20 dark:border-gray-700/20">
              <div className="flex items-center justify-between">
                <h2 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">
                  {editingRecord ? 'Edit Compliance Record' : 'Add New Compliance Record'}
                </h2>
                <button
                  onClick={() => {
                    setShowAddForm(false)
                    setEditingRecord(null)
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
                    Record Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    defaultValue={editingRecord?.recordNumber || ''}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                    placeholder="Enter record number"
                  />
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Type</label>
                  <select 
                    defaultValue={editingRecord?.type || ''}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                  >
                    <option value="">Select Type</option>
                    {types.map(type => (
                      <option key={type} value={type}>{type.replace('_', ' ').toUpperCase()}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Category</label>
                  <select 
                    defaultValue={editingRecord?.category || ''}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                  >
                    <option value="">Select Category</option>
                    <option value="audit">Audit</option>
                    <option value="inspection">Inspection</option>
                    <option value="certification">Certification</option>
                    <option value="training">Training</option>
                    <option value="incident">Incident</option>
                    <option value="remediation">Remediation</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Status</label>
                  <select 
                    defaultValue={editingRecord?.status || 'pending'}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                  >
                    <option value="pending">Pending</option>
                    <option value="in_progress">In Progress</option>
                    <option value="completed">Completed</option>
                    <option value="failed">Failed</option>
                    <option value="overdue">Overdue</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Priority</label>
                  <select 
                    defaultValue={editingRecord?.priority || 'medium'}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="critical">Critical</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Risk Level</label>
                  <select 
                    defaultValue={editingRecord?.riskLevel || 'medium'}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="critical">Critical</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Title</label>
                  <input
                    type="text"
                    defaultValue={editingRecord?.title || ''}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                    placeholder="Enter title"
                  />
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Assigned To</label>
                  <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base">
                    <option value="">Select Person</option>
                    <option value="Safety Manager">Safety Manager</option>
                    <option value="Quality Manager">Quality Manager</option>
                    <option value="Environmental Manager">Environmental Manager</option>
                    <option value="Compliance Officer">Compliance Officer</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Due Date</label>
                  <input
                    type="date"
                    defaultValue={editingRecord?.dueDate || ''}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                  />
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Next Review Date</label>
                  <input
                    type="date"
                    defaultValue={editingRecord?.nextReviewDate || ''}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                  />
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Compliance Standard</label>
                  <input
                    type="text"
                    defaultValue={editingRecord?.complianceStandard || ''}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                    placeholder="Enter compliance standard"
                  />
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Regulatory Body</label>
                  <input
                    type="text"
                    defaultValue={editingRecord?.regulatoryBody || ''}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                    placeholder="Enter regulatory body"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Description</label>
                  <textarea
                    rows={3}
                    defaultValue={editingRecord?.description || ''}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                    placeholder="Enter description"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Notes</label>
                  <textarea
                    rows={3}
                    defaultValue={editingRecord?.notes || ''}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                    placeholder="Enter notes"
                  />
                </div>
              </div>
              <div className="mt-4 sm:mt-6 flex flex-col sm:flex-row justify-end gap-3 sm:gap-4">
                <button
                  onClick={() => {
                    setShowAddForm(false)
                    setEditingRecord(null)
                  }}
                  className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors text-sm sm:text-base"
                >
                  Cancel
                </button>
                <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm sm:text-base">
                  {editingRecord ? 'Update Record' : 'Add Record'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Details Modal */}
        {showDetails && (
          <div className="fixed inset-0 bg-black bg-opacity-50 dark:bg-opacity-70 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg max-w-4xl w-full max-h-[80vh] overflow-y-auto">
              <div className="px-4 sm:px-6 py-3 sm:py-4 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <h2 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">Compliance Record Details</h2>
                  <button
                    onClick={() => setShowDetails(false)}
                    className="text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300"
                  >
                    <X className="w-5 h-5 sm:w-6 sm:h-6" />
                  </button>
                </div>
              </div>
              <div className="p-4 sm:p-6">
                {(() => {
                  const record = complianceRecords.find(r => r.id === selectedRecordId)
                  if (!record) return null
                  
                  return (
                    <div className="space-y-4 sm:space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                        <div>
                          <h3 className="text-base sm:text-lg font-medium text-gray-900 dark:text-white mb-3 sm:mb-4">Basic Information</h3>
                          <div className="space-y-2 sm:space-y-3">
                            <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-0">
                              <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Record Number:</span>
                              <span className="text-xs sm:text-sm text-gray-900 dark:text-white">{record.recordNumber}</span>
                            </div>
                            <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-0">
                              <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Title:</span>
                              <span className="text-xs sm:text-sm text-gray-900 dark:text-white">{record.title}</span>
                            </div>
                            <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-0">
                              <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Type:</span>
                              <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getTypeColor(record.type)}`}>
                                {record.type.replace('_', ' ').toUpperCase()}
                              </span>
                            </div>
                            <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-0">
                              <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Status:</span>
                              <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(record.status)}`}>
                                {record.status.toUpperCase()}
                              </span>
                            </div>
                            <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-0">
                              <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Priority:</span>
                              <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getPriorityColor(record.priority)}`}>
                                {record.priority.toUpperCase()}
                              </span>
                            </div>
                            <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-0">
                              <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Risk Level:</span>
                              <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getRiskColor(record.riskLevel)}`}>
                                {record.riskLevel.toUpperCase()}
                              </span>
                            </div>
                          </div>
                        </div>
                        
                        <div>
                          <h3 className="text-base sm:text-lg font-medium text-gray-900 dark:text-white mb-3 sm:mb-4">Assignment & Dates</h3>
                          <div className="space-y-2 sm:space-y-3">
                            <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-0">
                              <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Assigned To:</span>
                              <span className="text-xs sm:text-sm text-gray-900 dark:text-white">{record.assignedTo}</span>
                            </div>
                            <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-0">
                              <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Due Date:</span>
                              <span className="text-xs sm:text-sm text-gray-900 dark:text-white">{formatDate(record.dueDate)}</span>
                            </div>
                            <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-0">
                              <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Completion Date:</span>
                              <span className="text-xs sm:text-sm text-gray-900 dark:text-white">{record.completionDate ? formatDate(record.completionDate) : 'Not completed'}</span>
                            </div>
                            <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-0">
                              <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Next Review:</span>
                              <span className="text-xs sm:text-sm text-gray-900 dark:text-white">{formatDate(record.nextReviewDate)}</span>
                            </div>
                            <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-0">
                              <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Standard:</span>
                              <span className="text-xs sm:text-sm text-gray-900 dark:text-white">{record.complianceStandard}</span>
                            </div>
                            <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-0">
                              <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Regulatory Body:</span>
                              <span className="text-xs sm:text-sm text-gray-900 dark:text-white">{record.regulatoryBody}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      {record.findings.length > 0 && (
                        <div>
                          <h3 className="text-base sm:text-lg font-medium text-gray-900 dark:text-white mb-3 sm:mb-4">Findings</h3>
                          <ul className="list-disc list-inside space-y-2">
                            {record.findings.map((finding, index) => (
                              <li key={index} className="text-xs sm:text-sm text-gray-700 dark:text-gray-300">{finding}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                      
                      {record.correctiveActions.length > 0 && (
                        <div>
                          <h3 className="text-base sm:text-lg font-medium text-gray-900 dark:text-white mb-3 sm:mb-4">Corrective Actions</h3>
                          <ul className="list-disc list-inside space-y-2">
                            {record.correctiveActions.map((action, index) => (
                              <li key={index} className="text-xs sm:text-sm text-gray-700 dark:text-gray-300">{action}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                      
                      {record.evidence.length > 0 && (
                        <div>
                          <h3 className="text-base sm:text-lg font-medium text-gray-900 dark:text-white mb-3 sm:mb-4">Evidence</h3>
                          <div className="flex flex-wrap gap-2">
                            {record.evidence.map((file, index) => (
                              <span key={index} className="px-2 sm:px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full text-xs sm:text-sm">
                                {file}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                      
                      {record.notes && (
                        <div>
                          <h3 className="text-base sm:text-lg font-medium text-gray-900 dark:text-white mb-3 sm:mb-4">Notes</h3>
                          <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300">{record.notes}</p>
                        </div>
                      )}
                    </div>
                  )
                })()}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
