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
        return 'bg-yellow-100 text-yellow-800'
      case 'in_progress':
        return 'bg-blue-100 text-blue-800'
      case 'completed':
        return 'bg-green-100 text-green-800'
      case 'failed':
        return 'bg-red-100 text-red-800'
      case 'overdue':
        return 'bg-red-100 text-red-800'
      case 'cancelled':
        return 'bg-gray-100 text-gray-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-4 h-4 text-yellow-500" />
      case 'in_progress':
        return <Activity className="w-4 h-4 text-blue-500" />
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case 'failed':
        return <X className="w-4 h-4 text-red-500" />
      case 'overdue':
        return <AlertCircle className="w-4 h-4 text-red-500" />
      case 'cancelled':
        return <X className="w-4 h-4 text-gray-500" />
      default:
        return <Shield className="w-4 h-4 text-gray-500" />
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'safety':
        return 'bg-red-100 text-red-800'
      case 'quality':
        return 'bg-blue-100 text-blue-800'
      case 'environmental':
        return 'bg-green-100 text-green-800'
      case 'regulatory':
        return 'bg-purple-100 text-purple-800'
      case 'security':
        return 'bg-orange-100 text-orange-800'
      case 'data_protection':
        return 'bg-indigo-100 text-indigo-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'low':
        return 'bg-green-100 text-green-800'
      case 'medium':
        return 'bg-yellow-100 text-yellow-800'
      case 'high':
        return 'bg-orange-100 text-orange-800'
      case 'critical':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'low':
        return 'bg-green-100 text-green-800'
      case 'medium':
        return 'bg-yellow-100 text-yellow-800'
      case 'high':
        return 'bg-orange-100 text-orange-800'
      case 'critical':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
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
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg">
                  <span className="text-white text-xl">🛡️</span>
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">Compliance & Audit</h1>
                  <p className="text-sm text-gray-600">Compliance management and audit tracking</p>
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
                New Record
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
                <p className="text-sm font-medium text-gray-600">Total Records</p>
                <p className="text-2xl font-bold text-gray-900">{complianceRecords.length}</p>
              </div>
              <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
          
          <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Completed</p>
                <p className="text-2xl font-bold text-green-600">{complianceRecords.filter(r => r.status === 'completed').length}</p>
              </div>
              <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
          
          <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Overdue</p>
                <p className="text-2xl font-bold text-red-600">{complianceRecords.filter(r => isOverdue(r.dueDate, r.status)).length}</p>
              </div>
              <div className="w-12 h-12 bg-red-500 rounded-lg flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
          
          <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Critical</p>
                <p className="text-2xl font-bold text-orange-600">{complianceRecords.filter(r => r.priority === 'critical').length}</p>
              </div>
              <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Compliance Records List */}
        <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl shadow-lg mb-6">
          <div className="px-6 py-4 border-b border-gray-200/20">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Compliance Records</h2>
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
                      placeholder="Search compliance records..."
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
                    <option value="pending">Pending</option>
                    <option value="in_progress">In Progress</option>
                    <option value="completed">Completed</option>
                    <option value="failed">Failed</option>
                    <option value="overdue">Overdue</option>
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
                      <option key={type} value={type}>{type.replace('_', ' ').toUpperCase()}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Records Display */}
            {viewMode === 'list' ? (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50/50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        <input
                          type="checkbox"
                          checked={selectedRecords.length === complianceRecords.length}
                          onChange={handleSelectAll}
                          className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Record</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Priority</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Risk</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Assigned To</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Due Date</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200/20">
                    {filteredRecords.map((record) => (
                      <tr key={record.id} className="hover:bg-gray-50/50 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <input
                            type="checkbox"
                            checked={selectedRecords.includes(record.id)}
                            onChange={() => handleSelectRecord(record.id)}
                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div>
                            <div className="text-sm font-medium text-gray-900">{record.recordNumber}</div>
                            <div className="text-sm text-gray-500">{record.title}</div>
                            {isOverdue(record.dueDate, record.status) && (
                              <span className="inline-flex items-center px-2 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-800">
                                OVERDUE
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getTypeColor(record.type)}`}>
                            {record.type.replace('_', ' ').toUpperCase()}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            {getStatusIcon(record.status)}
                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(record.status)}`}>
                              {record.status.toUpperCase()}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getPriorityColor(record.priority)}`}>
                            {record.priority.toUpperCase()}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getRiskColor(record.riskLevel)}`}>
                            {record.riskLevel.toUpperCase()}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{record.assignedTo}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{formatDate(record.dueDate)}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex items-center gap-2">
                            <button 
                              onClick={() => handleViewDetails(record.id)}
                              className="text-blue-600 hover:text-blue-900 p-1 rounded hover:bg-blue-50" 
                              title="View Details"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                            <button 
                              onClick={() => handleEditRecord(record)}
                              className="text-green-600 hover:text-green-900 p-1 rounded hover:bg-green-50" 
                              title="Edit"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button className="text-purple-600 hover:text-purple-900 p-1 rounded hover:bg-purple-50" title="Download">
                              <Download className="w-4 h-4" />
                            </button>
                            <button 
                              onClick={() => handleDeleteRecord(record.id)}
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
                {filteredRecords.map((record) => (
                  <div key={record.id} className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-semibold text-gray-900">{record.recordNumber}</h3>
                        <p className="text-sm text-gray-500">{record.title}</p>
                        {isOverdue(record.dueDate, record.status) && (
                          <span className="inline-flex items-center px-2 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-800 mt-1">
                            OVERDUE
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        {getStatusIcon(record.status)}
                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(record.status)}`}>
                          {record.status.toUpperCase()}
                        </span>
                      </div>
                    </div>
                    
                    <div className="space-y-3 mb-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Type</span>
                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getTypeColor(record.type)}`}>
                          {record.type.replace('_', ' ').toUpperCase()}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Priority</span>
                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getPriorityColor(record.priority)}`}>
                          {record.priority.toUpperCase()}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Risk Level</span>
                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getRiskColor(record.riskLevel)}`}>
                          {record.riskLevel.toUpperCase()}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Assigned To</span>
                        <span className="text-sm text-gray-900">{record.assignedTo}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Due Date</span>
                        <span className="text-sm text-gray-900">{formatDate(record.dueDate)}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Standard</span>
                        <span className="text-sm text-gray-900">{record.complianceStandard}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">{record.regulatoryBody}</span>
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => handleViewDetails(record.id)}
                          className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" 
                          title="View Details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleEditRecord(record)}
                          className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors" 
                          title="Edit"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors" title="Download">
                          <Download className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Bulk Actions */}
            {selectedRecords.length > 0 && (
              <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                <div className="flex items-center gap-4">
                  <span className="text-sm font-medium text-blue-900">
                    {selectedRecords.length} records selected
                  </span>
                  <div className="flex gap-2">
                    <button className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 transition-colors">
                      Export
                    </button>
                    <button className="px-3 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700 transition-colors">
                      Mark Complete
                    </button>
                    <button className="px-3 py-1 bg-yellow-600 text-white rounded text-sm hover:bg-yellow-700 transition-colors">
                      Send Reminder
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Pagination */}
            <div className="mt-6 flex items-center justify-between">
              <div className="text-sm text-gray-700">
                Showing 1-{filteredRecords.length} of {complianceRecords.length} records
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

        {/* Add/Edit Record Form */}
        {showAddForm && (
          <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl shadow-lg">
            <div className="px-6 py-4 border-b border-gray-200/20">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">
                  {editingRecord ? 'Edit Compliance Record' : 'Add New Compliance Record'}
                </h2>
                <button
                  onClick={() => {
                    setShowAddForm(false)
                    setEditingRecord(null)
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
                    Record Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    defaultValue={editingRecord?.recordNumber || ''}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter record number"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
                  <select 
                    defaultValue={editingRecord?.type || ''}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select Type</option>
                    {types.map(type => (
                      <option key={type} value={type}>{type.replace('_', ' ').toUpperCase()}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                  <select 
                    defaultValue={editingRecord?.category || ''}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
                  <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                  <select 
                    defaultValue={editingRecord?.status || 'pending'}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
                  <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
                  <select 
                    defaultValue={editingRecord?.priority || 'medium'}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="critical">Critical</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Risk Level</label>
                  <select 
                    defaultValue={editingRecord?.riskLevel || 'medium'}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="critical">Critical</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                  <input
                    type="text"
                    defaultValue={editingRecord?.title || ''}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter title"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Assigned To</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option value="">Select Person</option>
                    <option value="Safety Manager">Safety Manager</option>
                    <option value="Quality Manager">Quality Manager</option>
                    <option value="Environmental Manager">Environmental Manager</option>
                    <option value="Compliance Officer">Compliance Officer</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Due Date</label>
                  <input
                    type="date"
                    defaultValue={editingRecord?.dueDate || ''}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Next Review Date</label>
                  <input
                    type="date"
                    defaultValue={editingRecord?.nextReviewDate || ''}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Compliance Standard</label>
                  <input
                    type="text"
                    defaultValue={editingRecord?.complianceStandard || ''}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter compliance standard"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Regulatory Body</label>
                  <input
                    type="text"
                    defaultValue={editingRecord?.regulatoryBody || ''}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter regulatory body"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                  <textarea
                    rows={3}
                    defaultValue={editingRecord?.description || ''}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter description"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                  <textarea
                    rows={3}
                    defaultValue={editingRecord?.notes || ''}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter notes"
                  />
                </div>
              </div>
              <div className="mt-6 flex justify-end gap-4">
                <button
                  onClick={() => {
                    setShowAddForm(false)
                    setEditingRecord(null)
                  }}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
                <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                  {editingRecord ? 'Update Record' : 'Add Record'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Details Modal */}
        {showDetails && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl shadow-lg max-w-4xl w-full mx-4 max-h-[80vh] overflow-y-auto">
              <div className="px-6 py-4 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-gray-900">Compliance Record Details</h2>
                  <button
                    onClick={() => setShowDetails(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
              </div>
              <div className="p-6">
                {(() => {
                  const record = complianceRecords.find(r => r.id === selectedRecordId)
                  if (!record) return null
                  
                  return (
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <h3 className="text-lg font-medium text-gray-900 mb-4">Basic Information</h3>
                          <div className="space-y-3">
                            <div className="flex justify-between">
                              <span className="text-sm text-gray-600">Record Number:</span>
                              <span className="text-sm text-gray-900">{record.recordNumber}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-sm text-gray-600">Title:</span>
                              <span className="text-sm text-gray-900">{record.title}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-sm text-gray-600">Type:</span>
                              <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getTypeColor(record.type)}`}>
                                {record.type.replace('_', ' ').toUpperCase()}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-sm text-gray-600">Status:</span>
                              <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(record.status)}`}>
                                {record.status.toUpperCase()}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-sm text-gray-600">Priority:</span>
                              <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getPriorityColor(record.priority)}`}>
                                {record.priority.toUpperCase()}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-sm text-gray-600">Risk Level:</span>
                              <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getRiskColor(record.riskLevel)}`}>
                                {record.riskLevel.toUpperCase()}
                              </span>
                            </div>
                          </div>
                        </div>
                        
                        <div>
                          <h3 className="text-lg font-medium text-gray-900 mb-4">Assignment & Dates</h3>
                          <div className="space-y-3">
                            <div className="flex justify-between">
                              <span className="text-sm text-gray-600">Assigned To:</span>
                              <span className="text-sm text-gray-900">{record.assignedTo}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-sm text-gray-600">Due Date:</span>
                              <span className="text-sm text-gray-900">{formatDate(record.dueDate)}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-sm text-gray-600">Completion Date:</span>
                              <span className="text-sm text-gray-900">{record.completionDate ? formatDate(record.completionDate) : 'Not completed'}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-sm text-gray-600">Next Review:</span>
                              <span className="text-sm text-gray-900">{formatDate(record.nextReviewDate)}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-sm text-gray-600">Standard:</span>
                              <span className="text-sm text-gray-900">{record.complianceStandard}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-sm text-gray-600">Regulatory Body:</span>
                              <span className="text-sm text-gray-900">{record.regulatoryBody}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      {record.findings.length > 0 && (
                        <div>
                          <h3 className="text-lg font-medium text-gray-900 mb-4">Findings</h3>
                          <ul className="list-disc list-inside space-y-2">
                            {record.findings.map((finding, index) => (
                              <li key={index} className="text-sm text-gray-700">{finding}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                      
                      {record.correctiveActions.length > 0 && (
                        <div>
                          <h3 className="text-lg font-medium text-gray-900 mb-4">Corrective Actions</h3>
                          <ul className="list-disc list-inside space-y-2">
                            {record.correctiveActions.map((action, index) => (
                              <li key={index} className="text-sm text-gray-700">{action}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                      
                      {record.evidence.length > 0 && (
                        <div>
                          <h3 className="text-lg font-medium text-gray-900 mb-4">Evidence</h3>
                          <div className="flex flex-wrap gap-2">
                            {record.evidence.map((file, index) => (
                              <span key={index} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                                {file}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                      
                      {record.notes && (
                        <div>
                          <h3 className="text-lg font-medium text-gray-900 mb-4">Notes</h3>
                          <p className="text-sm text-gray-700">{record.notes}</p>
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
