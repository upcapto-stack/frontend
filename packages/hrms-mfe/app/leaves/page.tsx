'use client'

import { useState, useEffect, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import Layout from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { 
  Plus, 
  Calendar, 
  CheckCircle, 
  XCircle, 
  Clock, 
  Filter, 
  Eye, 
  Search,
  Download,
  RefreshCw,
  Building2,
  User,
  TrendingUp,
  FileText,
  ArrowLeft
} from 'lucide-react'
import { handleBackToShell } from '@/lib/navigation-helpers'

import { getCurrentEmployeeId } from '@/lib/auth-helpers'
import { useAuthStore, usePermissions } from '@etelios/shared'
import { getNavTierForUser } from '@etelios/shared/lib/hrms-nav-access'
import { toDeptValue } from '@/lib/dept-utils'
import { TokenHandler } from '@/components/TokenHandler'

const LEAVES_SELF_VIEW_CODES = ['leaves:self', 'my_leaves', 'leave:self', 'self_service_leaves']
const LEAVES_TEAM_VIEW_CODES = ['leaves:approve', 'leaves:team', 'hr:leaves', 'leave:approve']

interface LeaveRequest {
  id: string
  employeeId: string
  employeeName: string
  department?: string
  store?: string
  manager?: string
  leaveType: string
  fromDate: string
  toDate: string
  totalDays: number
  reason: string
  status: string
  submittedAt?: string
  hrComments?: string
  approvedBy?: string
  approvedAt?: string
}

function LeavesPageContent() {
  const router = useRouter()
  const searchParams = useSearchParams() ?? new URLSearchParams()
  const viewParam = searchParams?.get('view')
  const { hasAny } = usePermissions()
  const authUserForTier = useAuthStore((s) => s.user)
  const navTier = getNavTierForUser(authUserForTier ?? null)
  const leavesIsManagerLike =
    hasAny(LEAVES_TEAM_VIEW_CODES) ||
    navTier === 'manager' ||
    navTier === 'hr' ||
    navTier === 'admin'
  const [employeeId, setEmployeeId] = useState<string | null>(null)
  const [leaves, setLeaves] = useState<LeaveRequest[]>([])
  const [filteredLeaves, setFilteredLeaves] = useState<LeaveRequest[]>([])
  const [loading, setLoading] = useState(true)
  const [actionLoading, setActionLoading] = useState<string | null>(null)
  const [leaveFetchError, setLeaveFetchError] = useState<string | null>(null)
  
  const isEmployee =
    viewParam === 'employee' ||
    hasAny(LEAVES_SELF_VIEW_CODES) ||
    (navTier === 'employee' && !leavesIsManagerLike)
  
  // Filters
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedType, setSelectedType] = useState('all')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [selectedDepartment, setSelectedDepartment] = useState('all')
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const pageSize = 10

  useEffect(() => {
    const empId = getCurrentEmployeeId()
    setEmployeeId(empId)
  }, [])

  // Stats - calculate from leaves array (which is already filtered by API for employee view)
  const stats = {
    total: leaves.length,
    approved: leaves.filter(l => l.status === 'Approved' || l.status === 'approved').length,
    pending: leaves.filter(l => l.status === 'Pending' || l.status === 'pending').length,
    rejected: leaves.filter(l => l.status === 'Rejected' || l.status === 'rejected').length
  }

  // Fetch leaves from API
  const fetchLeaves = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      
      // Employee view: send current user's employeeId so backend returns only their leave requests.
      // Admin view: optionally send employeeId to filter by that employee.
      if (isEmployee && employeeId) {
        params.append('employeeId', employeeId)
        params.append('employee_code', employeeId) // some backends filter by employee_code
      } else if (!isEmployee && employeeId) {
        params.append('employeeId', employeeId)
      }
      
      if (selectedStatus !== 'all') params.append('status', selectedStatus)
      if (selectedType !== 'all') params.append('leaveType', selectedType)
      if (dateFrom) params.append('dateFrom', dateFrom)
      if (dateTo) params.append('dateTo', dateTo)
      params.append('page', currentPage.toString())
      params.append('limit', pageSize.toString())

      const { apiClient } = await import('@etelios/shared')
      const response = await apiClient.get('/api/attendance/leave', {
        params: Object.fromEntries(params)
      })
      const body = response.data as { success?: boolean; data?: unknown[]; pagination?: { totalPages?: number } }
      const list = Array.isArray(body?.data) ? body.data : []
      setLeaves(list as LeaveRequest[])
      setTotalPages(body?.pagination?.totalPages ?? 1)
      setLeaveFetchError(null)
    } catch (error: unknown) {
      console.error('Error fetching leaves:', error)
      setLeaves([])
      setTotalPages(1)
      const err = error as { response?: { data?: { message?: string; error?: string } }; message?: string }
      const msg = err.response?.data?.message ?? err.response?.data?.error ?? err.message
      const friendly = msg && (String(msg).includes('HR_SERVICE_ERROR') || String(msg).includes('Failed to get leave'))
        ? 'Leave service is temporarily unavailable. Please try again later.'
        : msg || 'Unable to load leave requests.'
      setLeaveFetchError(friendly)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    // Wait for employeeId to be set if employee view
    if (isEmployee) {
      if (employeeId) {
        fetchLeaves()
      }
    } else {
      // Admin view - fetch immediately
      fetchLeaves()
    }
  }, [currentPage, selectedStatus, selectedType, dateFrom, dateTo, isEmployee, employeeId])

  // Apply search and local filters
  useEffect(() => {
    let filtered = [...leaves]
    
    // For employee view, ensure we only show their leaves (double-check client-side)
    if (isEmployee && employeeId) {
      filtered = filtered.filter(l => l.employeeId === employeeId)
    }
    
    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(l => 
        l.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        l.employeeId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        l.leaveType.toLowerCase().includes(searchTerm.toLowerCase()) ||
        l.reason.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }
    
    // Department filter (only for admin view)
    if (!isEmployee && selectedDepartment !== 'all') {
      filtered = filtered.filter(l => toDeptValue(l.department) === selectedDepartment)
    }
    
    setFilteredLeaves(filtered)
  }, [leaves, searchTerm, selectedDepartment, isEmployee, employeeId])

  const getStatusBadge = (status: string) => {
    const statusLower = status.toLowerCase()
    switch(statusLower) {
      case 'approved': 
        return { 
          bg: 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400 border-green-200 dark:border-green-800', 
          icon: CheckCircle 
        }
      case 'pending': 
        return { 
          bg: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800', 
          icon: Clock 
        }
      case 'rejected': 
        return { 
          bg: 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400 border-red-200 dark:border-red-800', 
          icon: XCircle 
        }
      default: 
        return { 
          bg: 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 border-gray-200 dark:border-gray-600', 
          icon: Calendar 
        }
    }
  }

  const handleApprove = async (leaveId: string) => {
    setActionLoading(leaveId)
    try {
      const { apiClient } = await import('@etelios/shared')
      const response = await apiClient.post('/api/attendance/leave/approve', {
        requestId: leaveId,
        action: 'approve'
      })
      const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse
      
      if (result.success) {
        await fetchLeaves()
      }
    } catch (error) {
      console.error('Error approving leave:', error)
    } finally {
      setActionLoading(null)
    }
  }

  const handleReject = async (leaveId: string) => {
    setActionLoading(leaveId)
    try {
      const { apiClient } = await import('@etelios/shared')
      const response = await apiClient.post('/api/attendance/leave/approve', {
        requestId: leaveId,
        action: 'reject'
      })
      const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse
      
      if (result.success) {
        await fetchLeaves()
      }
    } catch (error) {
      console.error('Error rejecting leave:', error)
    } finally {
      setActionLoading(null)
    }
  }

  const handleViewDetails = (leaveId: string) => {
    router.push(`/leaves/${leaveId}`)
  }

  const handleResetFilters = () => {
    setSearchTerm('')
    setSelectedType('all')
    setSelectedStatus('all')
    setSelectedDepartment('all')
    setDateFrom('')
    setDateTo('')
    setCurrentPage(1)
  }

  const getUniqueDepartments = () => {
    const departments = leaves.map(l => toDeptValue(l.department)).filter(Boolean) as string[]
    return ['all', ...Array.from(new Set(departments))]
  }

  // Employee View
  if (isEmployee) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="w-full max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6 md:py-8">
        <div className="space-y-6">
          {/* Header Actions */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => handleBackToShell('hrms_referrer')}
              className="flex items-center space-x-2"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Dashboard</span>
            </Button>
            <div className="flex items-center gap-2">
              <Button onClick={fetchLeaves} variant="outline" size="sm">
                <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
                Refresh
              </Button>
              <Button onClick={() => router.push('/leaves/apply')} className="w-full sm:w-auto">
                <Plus className="h-4 w-4 mr-2" />
                Apply for Leave
              </Button>
            </div>
          </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-blue-200 dark:border-blue-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-blue-600 dark:text-blue-400">Total Requests</p>
                  <p className="text-3xl font-bold text-blue-900 dark:text-blue-100 mt-1">{stats.total}</p>
                  <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">All time</p>
                </div>
                <div className="p-3 bg-blue-200 dark:bg-blue-800/50 rounded-lg">
                  <FileText className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border-green-200 dark:border-green-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-green-600 dark:text-green-400">Approved</p>
                  <p className="text-3xl font-bold text-green-900 dark:text-green-100 mt-1">{stats.approved}</p>
                  <p className="text-xs text-green-600 dark:text-green-400 mt-1">
                    {stats.total > 0 ? Math.round((stats.approved / stats.total) * 100) : 0}% approval rate
                  </p>
                </div>
                <div className="p-3 bg-green-200 dark:bg-green-800/50 rounded-lg">
                  <CheckCircle className="h-6 w-6 text-green-600 dark:text-green-400" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 border-yellow-200 dark:border-yellow-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-yellow-600 dark:text-yellow-400">Pending</p>
                  <p className="text-3xl font-bold text-yellow-900 dark:text-yellow-100 mt-1">{stats.pending}</p>
                  <p className="text-xs text-yellow-600 dark:text-yellow-400 mt-1">Awaiting approval</p>
                </div>
                <div className="p-3 bg-yellow-200 dark:bg-yellow-800/50 rounded-lg">
                  <Clock className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 border-red-200 dark:border-red-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-red-600 dark:text-red-400">Rejected</p>
                  <p className="text-3xl font-bold text-red-900 dark:text-red-100 mt-1">{stats.rejected}</p>
                  <p className="text-xs text-red-600 dark:text-red-400 mt-1">
                    {stats.total > 0 ? Math.round((stats.rejected / stats.total) * 100) : 0}% rejection rate
                  </p>
                </div>
                <div className="p-3 bg-red-200 dark:bg-red-800/50 rounded-lg">
                  <XCircle className="h-6 w-6 text-red-600 dark:text-red-400" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters Section */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <Filter className="h-5 w-5" />
                Filters & Search
              </CardTitle>
              <Button variant="ghost" size="sm" onClick={handleResetFilters}>
                Reset All
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 ${isEmployee ? 'xl:grid-cols-5' : 'xl:grid-cols-6'} gap-4`}>
              {/* Search */}
              <div className={isEmployee ? "xl:col-span-2" : "xl:col-span-2"}>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder={isEmployee ? "Search by leave type or reason..." : "Search employees, ID, type..."}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                  />
                </div>
              </div>
              
              {/* Leave Type */}
              <Select value={selectedType} onValueChange={setSelectedType}>
                <SelectTrigger className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600">
                  <SelectValue placeholder="Leave Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="Sick Leave">Sick Leave</SelectItem>
                  <SelectItem value="Annual Leave">Annual Leave</SelectItem>
                  <SelectItem value="Casual Leave">Casual Leave</SelectItem>
                  <SelectItem value="Personal Leave">Personal Leave</SelectItem>
                  <SelectItem value="Maternity Leave">Maternity Leave</SelectItem>
                  <SelectItem value="Emergency Leave">Emergency Leave</SelectItem>
                </SelectContent>
              </Select>
              
              {/* Status */}
              <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                <SelectTrigger className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="Approved">Approved</SelectItem>
                  <SelectItem value="Pending">Pending</SelectItem>
                  <SelectItem value="Rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
              
              {/* Department - Hide for employee view */}
              {!isEmployee && (
                <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                  <SelectTrigger className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600">
                    <SelectValue placeholder="Department" />
                  </SelectTrigger>
                  <SelectContent>
                    {getUniqueDepartments().map(dept => (
                      <SelectItem key={dept} value={dept}>
                        {dept === 'all' ? 'All Departments' : dept}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
              
              {/* Date From */}
              <Input
                type="date"
                placeholder="From Date"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
                className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
              />
            </div>
            
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* Date To */}
              <Input
                type="date"
                placeholder="To Date"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
                min={dateFrom}
                className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
              />
            </div>
          </CardContent>
        </Card>

        {leaveFetchError && (
          <div className="rounded-lg bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 p-4 text-amber-800 dark:text-amber-200 text-sm flex items-center justify-between">
            <span>{leaveFetchError}</span>
            <Button variant="outline" size="sm" onClick={() => fetchLeaves()} className="border-amber-300 dark:border-amber-700">
              <RefreshCw className="h-4 w-4 mr-1" />
              Retry
            </Button>
          </div>
        )}

        {/* Leave Requests Table */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
              Leave Requests ({filteredLeaves.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <RefreshCw className="h-8 w-8 animate-spin text-blue-500" />
                <span className="ml-3 text-gray-600 dark:text-gray-400">Loading leaves...</span>
              </div>
            ) : filteredLeaves.length === 0 ? (
              <div className="text-center py-12">
                <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 dark:text-gray-400">No leave requests found</p>
                <Button onClick={() => router.push('/leaves/apply')} className="mt-4">
                  <Plus className="h-4 w-4 mr-2" />
                  Apply for Leave
                </Button>
              </div>
            ) : (
              <>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                    <thead className="bg-gray-50 dark:bg-gray-900/50">
                      <tr>
                        {!isEmployee && (
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                            Employee
                          </th>
                        )}
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                          Type
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                          Dates
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                          Days
                        </th>
                        {!isEmployee && (
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                            Department
                          </th>
                        )}
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                          Status
                        </th>
                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                      {filteredLeaves.map((leave) => {
                        const StatusIcon = getStatusBadge(leave.status).icon
                        const statusLower = leave.status.toLowerCase()
                        return (
                          <tr 
                            key={leave.id} 
                            className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                          >
                            {!isEmployee && (
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="flex items-center">
                                  <div className="flex-shrink-0 h-10 w-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                                    <User className="h-5 w-5 text-white" />
                                  </div>
                                  <div className="ml-4">
                                    <div className="text-sm font-medium text-gray-900 dark:text-white">
                                      {leave.employeeName}
                                    </div>
                                    <div className="text-sm text-gray-500 dark:text-gray-400">
                                      {leave.employeeId}
                                    </div>
                                  </div>
                                </div>
                              </td>
                            )}
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm text-gray-900 dark:text-gray-100">{leave.leaveType}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm text-gray-900 dark:text-gray-100">{leave.fromDate}</div>
                              <div className="text-xs text-gray-500 dark:text-gray-400">to {leave.toDate}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                                {leave.totalDays} {leave.totalDays === 1 ? 'day' : 'days'}
                              </div>
                            </td>
                            {!isEmployee && (
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="flex items-center text-sm text-gray-900 dark:text-gray-100">
                                  <Building2 className="h-4 w-4 mr-1 text-gray-400" />
                                  {toDeptValue(leave.department) || 'N/A'}
                                </div>
                                {leave.store && (
                                  <div className="text-xs text-gray-500 dark:text-gray-400">{leave.store}</div>
                                )}
                              </td>
                            )}
                            <td className="px-6 py-4 whitespace-nowrap">
                              <Badge className={`${getStatusBadge(leave.status).bg} border px-3 py-1`}>
                                <StatusIcon className="h-3 w-3 mr-1" />
                                <span className="capitalize">{statusLower}</span>
                              </Badge>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                              <div className="flex items-center justify-end space-x-2">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleViewDetails(leave.id)}
                                  className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"
                                >
                                  <Eye className="h-4 w-4" />
                                </Button>
                                {!isEmployee && (statusLower === 'pending') && (
                                  <>
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={() => handleApprove(leave.id)}
                                      disabled={actionLoading === leave.id}
                                      className="text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300 hover:bg-green-50 dark:hover:bg-green-900/20"
                                    >
                                      <CheckCircle className="h-4 w-4" />
                                    </Button>
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={() => handleReject(leave.id)}
                                      disabled={actionLoading === leave.id}
                                      className="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 hover:bg-red-50 dark:hover:bg-red-900/20"
                                    >
                                      <XCircle className="h-4 w-4" />
                                    </Button>
                                  </>
                                )}
                              </div>
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
                
                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between">
                    <div className="text-sm text-gray-700 dark:text-gray-300">
                      Page {currentPage} of {totalPages}
                    </div>
                    <div className="flex space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                        disabled={currentPage === 1}
                      >
                        Previous
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                        disabled={currentPage === totalPages}
                      >
                        Next
                      </Button>
                    </div>
                  </div>
                )}
              </>
            )}
          </CardContent>
        </Card>
        </div>
      </div>
      </div>
    )
  }

  // Admin/Manager View
  return (
    <Layout title="Leave Management System" subtitle="Manage and track all employee leave requests">
      <div className="space-y-6">
        {/* Header Actions */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center gap-2">
            <Button onClick={fetchLeaves} variant="outline" size="sm">
              <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
          <Button onClick={() => router.push('/leaves/apply')} className="w-full sm:w-auto">
            <Plus className="h-4 w-4 mr-2" />
            Apply for Leave
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-blue-200 dark:border-blue-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-blue-600 dark:text-blue-400">Total Requests</p>
                  <p className="text-3xl font-bold text-blue-900 dark:text-blue-100 mt-1">{stats.total}</p>
                  <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">All time</p>
                </div>
                <div className="p-3 bg-blue-200 dark:bg-blue-800/50 rounded-lg">
                  <FileText className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border-green-200 dark:border-green-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-green-600 dark:text-green-400">Approved</p>
                  <p className="text-3xl font-bold text-green-900 dark:text-green-100 mt-1">{stats.approved}</p>
                  <p className="text-xs text-green-600 dark:text-green-400 mt-1">
                    {stats.total > 0 ? Math.round((stats.approved / stats.total) * 100) : 0}% approval rate
                  </p>
                </div>
                <div className="p-3 bg-green-200 dark:bg-green-800/50 rounded-lg">
                  <CheckCircle className="h-6 w-6 text-green-600 dark:text-green-400" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 border-yellow-200 dark:border-yellow-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-yellow-600 dark:text-yellow-400">Pending</p>
                  <p className="text-3xl font-bold text-yellow-900 dark:text-yellow-100 mt-1">{stats.pending}</p>
                  <p className="text-xs text-yellow-600 dark:text-yellow-400 mt-1">Awaiting approval</p>
                </div>
                <div className="p-3 bg-yellow-200 dark:bg-yellow-800/50 rounded-lg">
                  <Clock className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 border-red-200 dark:border-red-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-red-600 dark:text-red-400">Rejected</p>
                  <p className="text-3xl font-bold text-red-900 dark:text-red-100 mt-1">{stats.rejected}</p>
                  <p className="text-xs text-red-600 dark:text-red-400 mt-1">
                    {stats.total > 0 ? Math.round((stats.rejected / stats.total) * 100) : 0}% rejection rate
                  </p>
                </div>
                <div className="p-3 bg-red-200 dark:bg-red-800/50 rounded-lg">
                  <XCircle className="h-6 w-6 text-red-600 dark:text-red-400" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters Section - Same as employee view but with department filter */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <Filter className="h-5 w-5" />
                Filters & Search
              </CardTitle>
              <Button variant="ghost" size="sm" onClick={handleResetFilters}>
                Reset All
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
              {/* Search */}
              <div className="xl:col-span-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search employees, ID, type..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                  />
                </div>
              </div>
              
              {/* Leave Type */}
              <Select value={selectedType} onValueChange={setSelectedType}>
                <SelectTrigger className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600">
                  <SelectValue placeholder="Leave Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="Sick Leave">Sick Leave</SelectItem>
                  <SelectItem value="Annual Leave">Annual Leave</SelectItem>
                  <SelectItem value="Casual Leave">Casual Leave</SelectItem>
                  <SelectItem value="Personal Leave">Personal Leave</SelectItem>
                  <SelectItem value="Maternity Leave">Maternity Leave</SelectItem>
                  <SelectItem value="Emergency Leave">Emergency Leave</SelectItem>
                </SelectContent>
              </Select>
              
              {/* Status */}
              <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                <SelectTrigger className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="Approved">Approved</SelectItem>
                  <SelectItem value="Pending">Pending</SelectItem>
                  <SelectItem value="Rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
              
              {/* Department */}
              <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                <SelectTrigger className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600">
                  <SelectValue placeholder="Department" />
                </SelectTrigger>
                <SelectContent>
                  {getUniqueDepartments().map(dept => (
                    <SelectItem key={dept} value={dept}>
                      {dept === 'all' ? 'All Departments' : dept}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* Date From */}
              <Input
                type="date"
                placeholder="From Date"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
                className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
              />
              
              {/* Date To */}
              <Input
                type="date"
                placeholder="To Date"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
                min={dateFrom}
                className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
              />
            </div>
          </CardContent>
        </Card>

        {/* Leave Requests Table - Same as employee view but with all columns */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
              Leave Requests ({filteredLeaves.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <RefreshCw className="h-8 w-8 animate-spin text-blue-500" />
                <span className="ml-3 text-gray-600 dark:text-gray-400">Loading leaves...</span>
              </div>
            ) : filteredLeaves.length === 0 ? (
              <div className="text-center py-12">
                <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 dark:text-gray-400">No leave requests found</p>
                <Button onClick={() => router.push('/leaves/apply')} className="mt-4">
                  <Plus className="h-4 w-4 mr-2" />
                  Apply for Leave
                </Button>
              </div>
            ) : (
              <>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                    <thead className="bg-gray-50 dark:bg-gray-900/50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                          Employee
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                          Type
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                          Dates
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                          Days
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                          Department
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                          Status
                        </th>
                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                      {filteredLeaves.map((leave) => {
                        const StatusIcon = getStatusBadge(leave.status).icon
                        const statusLower = leave.status.toLowerCase()
                        return (
                          <tr 
                            key={leave.id} 
                            className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                          >
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="flex items-center">
                                <div className="flex-shrink-0 h-10 w-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                                  <User className="h-5 w-5 text-white" />
                                </div>
                                <div className="ml-4">
                                  <div className="text-sm font-medium text-gray-900 dark:text-white">
                                    {leave.employeeName}
                                  </div>
                                  <div className="text-sm text-gray-500 dark:text-gray-400">
                                    {leave.employeeId}
                                  </div>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm text-gray-900 dark:text-gray-100">{leave.leaveType}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm text-gray-900 dark:text-gray-100">{leave.fromDate}</div>
                              <div className="text-xs text-gray-500 dark:text-gray-400">to {leave.toDate}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                                {leave.totalDays} {leave.totalDays === 1 ? 'day' : 'days'}
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="flex items-center text-sm text-gray-900 dark:text-gray-100">
                                <Building2 className="h-4 w-4 mr-1 text-gray-400" />
                                {toDeptValue(leave.department) || 'N/A'}
                              </div>
                              {leave.store && (
                                <div className="text-xs text-gray-500 dark:text-gray-400">{leave.store}</div>
                              )}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <Badge className={`${getStatusBadge(leave.status).bg} border px-3 py-1`}>
                                <StatusIcon className="h-3 w-3 mr-1" />
                                <span className="capitalize">{statusLower}</span>
                              </Badge>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                              <div className="flex items-center justify-end space-x-2">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleViewDetails(leave.id)}
                                  className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"
                                >
                                  <Eye className="h-4 w-4" />
                                </Button>
                                {(statusLower === 'pending') && (
                                  <>
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={() => handleApprove(leave.id)}
                                      disabled={actionLoading === leave.id}
                                      className="text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300 hover:bg-green-50 dark:hover:bg-green-900/20"
                                    >
                                      <CheckCircle className="h-4 w-4" />
                                    </Button>
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={() => handleReject(leave.id)}
                                      disabled={actionLoading === leave.id}
                                      className="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 hover:bg-red-50 dark:hover:bg-red-900/20"
                                    >
                                      <XCircle className="h-4 w-4" />
                                    </Button>
                                  </>
                                )}
                              </div>
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
                
                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between">
                    <div className="text-sm text-gray-700 dark:text-gray-300">
                      Page {currentPage} of {totalPages}
                    </div>
                    <div className="flex space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                        disabled={currentPage === 1}
                      >
                        Previous
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                        disabled={currentPage === totalPages}
                      >
                        Next
                      </Button>
                    </div>
                  </div>
                )}
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}

export default function LeavesPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
      </div>
    }>
      <TokenHandler />
      <LeavesPageContent />
    </Suspense>
  )
}