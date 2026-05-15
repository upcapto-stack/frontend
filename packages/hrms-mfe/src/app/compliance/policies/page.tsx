'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { apiClient } from '@etelios/shared'
import { 
  Shield, 
  Search,
  Filter,
  Plus,
  Edit,
  Eye,
  MoreHorizontal,
  Calendar,
  Users,
  CheckCircle,
  AlertCircle,
  XCircle,
  TrendingUp,
  ChevronRight,
  Download,
  RefreshCw,
  FileText,
  Award,
  Clock,
  Settings,
  BarChart3,
  UserCheck,
  UserX,
  Clock3,
  AlertTriangle,
  FileCheck,
  Users2,
  Building2,
  Target,
  Activity,
  Bell,
  ArrowRight,
  Sliders,
  BookOpen,
  ClipboardList,
  ShieldCheck,
  AlertCircle as Alert,
  CheckCircle2,
  XCircle as XCircleIcon,
  Clock as ClockIcon,
  Trash2,
  Copy,
  Send,
  Archive,
  ArchiveRestore as Unarchive,
  ToggleLeft,
  ToggleRight,
  X,
  Check,
  Save,
  Upload,
  FileUp
} from 'lucide-react'
import { toDeptValue } from '@/lib/dept-utils'
import { fetchCompliancePolicies } from '@/core/api'


export default function CompliancePoliciesPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filters, setFilters] = useState({
    policyType: 'all',
    status: 'all',
    department: 'all',
    complianceLevel: 'all',
    effectiveDate: 'all',
    priority: 'all'
  })
  
  const [selectedPolicies, setSelectedPolicies] = useState<string[]>([])
  const [policies, setPolicies] = useState<any[]>([])
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  const [policyTypes] = useState([
    'All Types', 'POSH', 'NDA', 'Data Protection', 'Safety', 'Confidentiality', 'General'
  ])

  const [statuses] = useState([
    'All Status', 'Active', 'Inactive', 'Draft', 'Archived'
  ])

  const [departments] = useState([
    'All', 'HR', 'IT', 'Finance', 'Sales', 'Marketing', 'Operations'
  ])

  const [complianceLevels] = useState([
    'All Levels', 'Critical', 'High', 'Medium', 'Low'
  ])

  const [priorities] = useState([
    'All', 'Critical', 'High', 'Medium', 'Low'
  ])

  const [dateRanges] = useState([
    'All Dates', 'Today', 'This Week', 'This Month', 'This Quarter', 'This Year'
  ])

  useEffect(() => {
    const fetchPolicies = async () => {
      try {
        setIsLoading(true)
        const queryParams = new URLSearchParams()
        if (filters.status && filters.status !== 'all') queryParams.append('status', filters.status.toUpperCase())
        if (filters.policyType && filters.policyType !== 'all') queryParams.append('type', filters.policyType.toUpperCase())
        if (filters.department && filters.department !== 'all') queryParams.append('department', filters.department)

        const response = ({ data: await fetchCompliancePolicies(Object.fromEntries(queryParams) as any) } as any)
        const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse
        if (result.success && result.data) {
          const policiesData = Array.isArray(result.data) ? result.data : []
          setPolicies(policiesData)
          setTotalPages(Math.ceil(policiesData.length / 10))
        } else {
          setPolicies([])
          setTotalPages(1)
        }
      } catch (error) {
        console.error('Error fetching policies:', error)
        setPolicies([])
      } finally {
        setIsLoading(false)
      }
    }

    fetchPolicies()
  }, [filters.status, filters.policyType, filters.department])

  const handleView = (policyId: string) => {
    router.push(`/compliance/policies/${policyId}`)
  }

  const handleEdit = (policyId: string) => {
    router.push(`/compliance/policies/${policyId}/edit`)
  }

  const handleDelete = async (policyId: string) => {
    if (!confirm('Are you sure you want to delete this policy?')) return

    try {
      const response = await apiClient.delete(`/api/compliance/policies/${policyId}`)
      const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse

      if (result.success) {
        // Refresh policies list
        const policiesResponse = ({ data: await fetchCompliancePolicies({} as any) } as any)
        const policiesResult = { success: true, data: policiesResponse.data } as import('@/lib/api-utils').ApiResponse
        if (policiesResult.success && policiesResult.data) {
          setPolicies(Array.isArray(policiesResult.data) ? policiesResult.data : [])
        }
      } else {
        alert(result.error || 'Failed to delete policy')
      }
    } catch (error) {
      console.error('Error deleting policy:', error)
      alert('An error occurred while deleting the policy')
    }
  }

  const handleBulkAction = async (action: string) => {
    if (selectedPolicies.length === 0) {
      alert('Please select at least one policy')
      return
    }

    try {
      // Handle bulk actions
      if (action === 'activate') {
        // Update all selected policies to ACTIVE
        for (const policyId of selectedPolicies) {
          await apiClient.put(`/api/compliance/policies/${policyId}`, { status: 'ACTIVE' })
        }
      } else if (action === 'deactivate') {
        // Update all selected policies to INACTIVE
        for (const policyId of selectedPolicies) {
          await apiClient.put(`/api/compliance/policies/${policyId}`, { status: 'INACTIVE' })
        }
      } else if (action === 'notify') {
        router.push(`/compliance/assign?policyIds=${selectedPolicies.join(',')}`)
        return
      }

      // Refresh policies list
      const response = ({ data: await fetchCompliancePolicies({} as any) } as any)
      const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse
      if (result.success && result.data) {
        setPolicies(Array.isArray(result.data) ? result.data : [])
        setSelectedPolicies([])
      }
    } catch (error) {
      console.error('Error performing bulk action:', error)
      alert('An error occurred while performing the action')
    }
  }

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'Active': return 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
      case 'Inactive': return 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'
      case 'Draft': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400'
      case 'Archived': return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
    }
  }

  const getComplianceLevelColor = (level: string) => {
    switch(level) {
      case 'Critical': return 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'
      case 'High': return 'bg-orange-100 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400'
      case 'Medium': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400'
      case 'Low': return 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch(priority) {
      case 'Critical': return 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'
      case 'High': return 'bg-orange-100 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400'
      case 'Medium': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400'
      case 'Low': return 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
    }
  }

  const handleSelectAll = () => {
    if (selectedPolicies.length === policies.length) {
      setSelectedPolicies([])
    } else {
      setSelectedPolicies(policies.map(policy => policy.id))
    }
  }

  const handleSelectPolicy = (policyId: string) => {
    if (selectedPolicies.includes(policyId)) {
      setSelectedPolicies(selectedPolicies.filter(id => id !== policyId))
    } else {
      setSelectedPolicies([...selectedPolicies, policyId])
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-slate-600 dark:text-slate-400">Loading Compliance Policies...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Header */}
      <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl border-b border-slate-200/60 dark:border-slate-700/60 sticky top-0 z-50">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/compliance" className="flex items-center space-x-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                <ChevronRight className="w-4 h-4 rotate-180" />
                <span className="text-sm font-medium">Back to Compliance</span>
              </Link>
              <div className="h-6 w-px bg-slate-300 dark:bg-slate-600"></div>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                  <FileText className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-slate-900 dark:text-white">📋 Compliance Policies Management</h1>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Manage and track compliance policies</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
        <button 
          onClick={() => {
            // Export policies as CSV
            const csv = [
              ['Policy ID', 'Name', 'Type', 'Department', 'Status', 'Effective Date', 'Compliance Rate'],
              ...policies.map(policy => [
                policy.id || 'N/A',
                policy.name || 'N/A',
                policy.type || 'N/A',
                toDeptValue(policy.department) || 'N/A',
                policy.status || 'N/A',
                policy.effectiveDate || 'N/A',
                policy.complianceRate || 0
              ])
            ].map(row => row.join(',')).join('\n')
            
            const blob = new Blob([csv], { type: 'text/csv' })
            const url = URL.createObjectURL(blob)
            const a = document.createElement('a')
            a.href = url
            a.download = `compliance-policies-${new Date().toISOString().split('T')[0]}.csv`
            a.click()
            URL.revokeObjectURL(url)
          }}
          className="flex items-center space-x-2 px-4 py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors"
        >
          <Download className="w-4 h-4" />
          Export
        </button>
              <Link href="/compliance/policies/create" className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                <Plus className="w-4 h-4" />
                Create Policy
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Search and Filters */}
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Search & Filters</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Enter policy name, description, or type..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Policy Type</label>
              <select
                value={filters.policyType}
                onChange={(e) => setFilters(prev => ({ ...prev, policyType: e.target.value }))}
                className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
              >
                {policyTypes.map((type) => (
                  <option key={type} value={type.toLowerCase().replace(' ', '-')}>{type}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Status</label>
              <select
                value={filters.status}
                onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
                className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
              >
                {statuses.map((status) => (
                  <option key={status} value={status.toLowerCase().replace(' ', '-')}>{status}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Department</label>
              <select
                value={filters.department}
                onChange={(e) => setFilters(prev => ({ ...prev, department: e.target.value }))}
                className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
              >
                {departments.map((dept) => (
                  <option key={dept} value={dept.toLowerCase()}>{dept}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Compliance Level</label>
              <select
                value={filters.complianceLevel}
                onChange={(e) => setFilters(prev => ({ ...prev, complianceLevel: e.target.value }))}
                className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
              >
                {complianceLevels.map((level) => (
                  <option key={level} value={level.toLowerCase().replace(' ', '-')}>{level}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Priority</label>
              <select
                value={filters.priority}
                onChange={(e) => setFilters(prev => ({ ...prev, priority: e.target.value }))}
                className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
              >
                {priorities.map((priority) => (
                  <option key={priority} value={priority.toLowerCase()}>{priority}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex items-center justify-between">
              <button 
                onClick={() => {
                  const fetchPolicies = async () => {
                    try {
                      setIsLoading(true)
                      const queryParams = new URLSearchParams()
                      if (filters.status && filters.status !== 'all') queryParams.append('status', filters.status.toUpperCase())
                      if (filters.policyType && filters.policyType !== 'all') queryParams.append('type', filters.policyType.toUpperCase())
                      if (filters.department && filters.department !== 'all') queryParams.append('department', filters.department)

                      const response = ({ data: await fetchCompliancePolicies(Object.fromEntries(queryParams) as any) } as any)
                      const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse
                      if (result.success && result.data) {
                        setPolicies(Array.isArray(result.data) ? result.data : [])
                      }
                    } catch (error) {
                      console.error('Error fetching policies:', error)
                    } finally {
                      setIsLoading(false)
                    }
                  }
                  fetchPolicies()
                }}
                className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
              >
                <Filter className="w-4 h-4" />
                Apply Filters
              </button>
            
            <div className="flex items-center space-x-2">
              <button 
                onClick={async () => {
                  setIsLoading(true)
                  const response = ({ data: await fetchCompliancePolicies({} as any) } as any)
                  const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse
                  if (result.success && result.data) {
                    setPolicies(Array.isArray(result.data) ? result.data : [])
                  }
                  setIsLoading(false)
                }}
                className="flex items-center space-x-2 px-4 py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors"
              >
                <RefreshCw className="w-4 h-4" />
                Refresh
              </button>
              <button 
                onClick={() => {
                  setFilters({
                    policyType: 'all',
                    status: 'all',
                    department: 'all',
                    complianceLevel: 'all',
                    effectiveDate: 'all',
                    priority: 'all'
                  })
                }}
                className="flex items-center space-x-2 px-4 py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors"
              >
                <X className="w-4 h-4" />
                Clear Filters
              </button>
            </div>
          </div>
        </div>

        {/* Compliance Policies Table */}
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Compliance Policies</h3>
            <div className="text-sm text-slate-600 dark:text-slate-400">
              {policies.length} policies found
            </div>
          </div>

          {/* Bulk Actions */}
          <div className="flex items-center justify-between mb-4 p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
            <div className="flex items-center space-x-4">
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={selectedPolicies.length === policies.length}
                  onChange={handleSelectAll}
                  className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
                />
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Select All</span>
              </label>
              
              {selectedPolicies.length > 0 && (
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-slate-600 dark:text-slate-400">
                    {selectedPolicies.length} selected
                  </span>
                  <button
                    onClick={() => handleBulkAction('activate')}
                    className="flex items-center space-x-1 px-3 py-1 bg-green-100 text-green-700 rounded text-sm font-medium hover:bg-green-200 transition-colors"
                  >
                    <Check className="w-3 h-3" />
                    <span>Activate</span>
                  </button>
                  <button
                    onClick={() => handleBulkAction('deactivate')}
                    className="flex items-center space-x-1 px-3 py-1 bg-red-100 text-red-700 rounded text-sm font-medium hover:bg-red-200 transition-colors"
                  >
                    <X className="w-3 h-3" />
                    <span>Deactivate</span>
                  </button>
                  <button
                    onClick={() => handleBulkAction('update')}
                    className="flex items-center space-x-1 px-3 py-1 bg-blue-100 text-blue-700 rounded text-sm font-medium hover:bg-blue-200 transition-colors"
                  >
                    <Edit className="w-3 h-3" />
                    <span>Update</span>
                  </button>
                  <button
                    onClick={() => handleBulkAction('notify')}
                    className="flex items-center space-x-1 px-3 py-1 bg-purple-100 text-purple-700 rounded text-sm font-medium hover:bg-purple-200 transition-colors"
                  >
                    <Send className="w-3 h-3" />
                    <span>Send Notifications</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Policies Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-700">
                  <th className="text-left py-3 px-4 text-sm font-medium text-slate-600 dark:text-slate-400">
                    <input
                      type="checkbox"
                      checked={selectedPolicies.length === policies.length}
                      onChange={handleSelectAll}
                      className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
                    />
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-slate-600 dark:text-slate-400">Policy ID</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-slate-600 dark:text-slate-400">Name</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-slate-600 dark:text-slate-400">Type</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-slate-600 dark:text-slate-400">Department</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-slate-600 dark:text-slate-400">Status</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-slate-600 dark:text-slate-400">Effective Date</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-slate-600 dark:text-slate-400">Compliance Rate</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-slate-600 dark:text-slate-400">Actions</th>
                </tr>
              </thead>
              <tbody>
                {policies.map((policy) => (
                  <tr key={policy.id} className="border-b border-slate-100 dark:border-slate-700/50 hover:bg-slate-50 dark:hover:bg-slate-700/50">
                    <td className="py-3 px-4">
                      <input
                        type="checkbox"
                        checked={selectedPolicies.includes(policy.id)}
                        onChange={() => handleSelectPolicy(policy.id)}
                        className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
                      />
                    </td>
                    <td className="py-3 px-4">
                      <span className="font-medium text-slate-900 dark:text-white">{policy.id}</span>
                    </td>
                    <td className="py-3 px-4">
                      <div>
                        <div className="font-medium text-slate-900 dark:text-white">{policy.name}</div>
                        <div className="text-sm text-slate-600 dark:text-slate-400">{policy.description}</div>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-slate-600 dark:text-slate-400">{policy.type}</span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-slate-600 dark:text-slate-400">{toDeptValue(policy.department)}</span>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(policy.status)}`}>
                        {policy.status}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-slate-600 dark:text-slate-400">{policy.effectiveDate}</span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <div className="w-16 bg-slate-200 dark:bg-slate-600 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${
                              policy.complianceRate >= 90 ? 'bg-green-500' :
                              policy.complianceRate >= 80 ? 'bg-yellow-500' :
                              'bg-red-500'
                            }`}
                            style={{width: `${policy.complianceRate}%`}}
                          ></div>
                        </div>
                        <span className="text-sm font-medium text-slate-900 dark:text-white">{policy.complianceRate}%</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <button 
                          onClick={() => handleView(policy.id)}
                          className="p-1 text-slate-400 hover:text-slate-600 transition-colors" 
                          title="View"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleEdit(policy.id)}
                          className="p-1 text-slate-400 hover:text-slate-600 transition-colors" 
                          title="Edit"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleDelete(policy.id)}
                          className="p-1 text-red-400 hover:text-red-600 transition-colors" 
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
        </div>

        {/* Bulk Actions Panel */}
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Bulk Actions</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="flex items-center space-x-2 p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
              <input type="checkbox" className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500" />
              <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Select All Active Policies</span>
            </div>
            
            <div className="flex items-center space-x-2 p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
              <input type="checkbox" className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500" />
              <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Select All Inactive Policies</span>
            </div>
            
            <div className="flex items-center space-x-2 p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
              <input type="checkbox" className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500" />
              <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Select All Department Policies</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
            <button 
              onClick={() => router.push(`/compliance/assign?policyIds=${selectedPolicies.join(',')}`)}
              className="flex items-center justify-center space-x-2 p-3 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors"
            >
              <UserCheck className="w-4 h-4" />
              <span className="font-medium">Bulk Assign to Employees</span>
            </button>
            
            <button 
              onClick={() => handleBulkAction('activate')}
              className="flex items-center justify-center space-x-2 p-3 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors"
            >
              <Check className="w-4 h-4" />
              <span className="font-medium">Bulk Activate Policies</span>
            </button>
            
            <button 
              onClick={() => handleBulkAction('deactivate')}
              className="flex items-center justify-center space-x-2 p-3 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors"
            >
              <X className="w-4 h-4" />
              <span className="font-medium">Bulk Deactivate Policies</span>
            </button>
            
            <button 
              onClick={() => handleBulkAction('notify')}
              className="flex items-center justify-center space-x-2 p-3 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition-colors"
            >
              <Send className="w-4 h-4" />
              <span className="font-medium">Bulk Send Notifications</span>
            </button>
          </div>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between">
          <div className="text-sm text-slate-600 dark:text-slate-400">
            Showing {((currentPage - 1) * 10) + 1}-{Math.min(currentPage * 10, policies.length)} of {policies.length} policies
          </div>
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              className="px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              const page = i + 1
              return (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                    currentPage === page
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {page}
                </button>
              )
            })}
            <button 
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
              className="px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
