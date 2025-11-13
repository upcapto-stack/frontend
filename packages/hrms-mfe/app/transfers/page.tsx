'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { safeFetch, getErrorMessage } from '@/lib/api-utils'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft, 
  ArrowRightLeft, 
  CheckCircle, 
  Clock, 
  XCircle, 
  Eye, 
  Edit, 
  Trash2, 
  Users, 
  Building, 
  Calendar, 
  FileText,
  Search,
  Filter,
  Loader2,
  AlertCircle,
  Plus,
} from 'lucide-react'

interface Transfer {
  id: string
  employeeId?: string
  employeeName?: string
  employeeCode?: string
  fromStoreId?: string
  fromStore?: string
  toStoreId?: string
  toStore?: string
  requestedStoreId?: string
  effectiveDate?: string
  requestDate?: string
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'COMPLETED' | 'CANCELLED'
  reason?: string
  rejectionReason?: string
  approvedBy?: string
  approvedAt?: string
}

interface Employee {
  id: string
  employeeId: string
  fullName: string
  workLocation?: {
    storeId?: string
    storeName?: string
  }
}

interface Store {
  id: string
  storeId?: string
  name: string
  storeName?: string
  city?: string
  state?: string
}

export default function TransferManagementPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [loadingTransfers, setLoadingTransfers] = useState(true)
  const [formData, setFormData] = useState({
    employeeId: '',
    requestedStoreId: '',
    effectiveDate: '',
    reason: ''
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [transfers, setTransfers] = useState<Transfer[]>([])
  const [employees, setEmployees] = useState<Employee[]>([])
  const [stores, setStores] = useState<Store[]>([])
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState<string>('all')
  const [currentPage, setCurrentPage] = useState(1)
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    totalRecords: 0,
    totalPages: 1
  })
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)

  // Fetch employees
  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const result = await safeFetch('/api/employees?limit=1000&status=ACTIVE')
        if (result.success && result.data) {
          const empList = Array.isArray(result.data) ? result.data : (result.data.employees || [])
          setEmployees(empList)
        }
      } catch (error) {
        console.error('Error fetching employees:', error)
      }
    }
    fetchEmployees()
  }, [])

  // Fetch stores
  useEffect(() => {
    const fetchStores = async () => {
      try {
        const result = await safeFetch('/api/stores?limit=1000')
        if (result.success && result.data) {
          const storeList = Array.isArray(result.data) ? result.data : []
          setStores(storeList)
        }
      } catch (error) {
        console.error('Error fetching stores:', error)
        // Fallback stores
        setStores([
          { id: '1', name: 'Mumbai Central Store', storeName: 'Mumbai Central Store' },
          { id: '2', name: 'Delhi NCR Store', storeName: 'Delhi NCR Store' },
          { id: '3', name: 'Bangalore Central Store', storeName: 'Bangalore Central Store' },
          { id: '4', name: 'Chennai Express Store', storeName: 'Chennai Express Store' },
          { id: '5', name: 'Kolkata Store', storeName: 'Kolkata Store' }
        ])
      }
    }
    fetchStores()
  }, [])

  // Fetch transfers
  useEffect(() => {
    fetchTransfers()
  }, [currentPage, filterStatus])

  const fetchTransfers = async () => {
    try {
      setLoadingTransfers(true)
      const queryParams = new URLSearchParams()
      queryParams.set('page', currentPage.toString())
      queryParams.set('limit', '10')
      if (filterStatus !== 'all') {
        queryParams.set('status', filterStatus.toLowerCase())
      }

      const result = await safeFetch(`/api/transfers?${queryParams.toString()}`)
      
      if (result.success && result.data) {
        const transferList = Array.isArray(result.data) ? result.data : (result.data.transfers || [])
        setTransfers(transferList)
        if (result.data.pagination) {
          setPagination(result.data.pagination)
        }
      } else {
        // Use mock data if API not available
        setTransfers([
          {
            id: '1',
            employeeName: 'Ramesh Gupta',
            employeeId: 'EMP001',
            fromStore: 'Mumbai Central Store',
            toStore: 'Delhi NCR Store',
            requestDate: '2024-01-10',
            effectiveDate: '2024-02-01',
            status: 'PENDING',
            reason: 'Better career opportunities and family relocation'
          },
          {
            id: '2',
            employeeName: 'Kavita Singh',
            employeeId: 'EMP002',
            fromStore: 'Delhi NCR Store',
            toStore: 'Bangalore Central Store',
            requestDate: '2024-01-08',
            effectiveDate: '2024-01-25',
            status: 'APPROVED',
            approvedBy: 'Rajesh Kumar',
            reason: 'Personal reasons and better work environment'
          }
        ])
      }
    } catch (error) {
      console.error('Error fetching transfers:', error)
    } finally {
      setLoadingTransfers(false)
    }
  }

  const handleEmployeeSelect = (employeeId: string) => {
    const employee = employees.find(emp => emp.id === employeeId || emp.employeeId === employeeId)
    setSelectedEmployee(employee || null)
    setFormData(prev => ({ ...prev, employeeId }))
    if (errors.employeeId) {
      setErrors(prev => ({ ...prev, employeeId: '' }))
    }
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.employeeId) newErrors.employeeId = 'Employee is required'
    if (!formData.requestedStoreId) newErrors.requestedStoreId = 'To store is required'
    if (!formData.effectiveDate) newErrors.effectiveDate = 'Transfer date is required'
    if (!formData.reason) newErrors.reason = 'Reason is required'

    if (selectedEmployee?.workLocation?.storeId === formData.requestedStoreId) {
      newErrors.requestedStoreId = 'To store must be different from current store'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    setIsLoading(true)
    setMessage(null)
    
    try {
      const result = await safeFetch('/api/transfers', {
        method: 'POST',
        body: JSON.stringify({
          requestedStoreId: formData.requestedStoreId,
          effectiveDate: formData.effectiveDate,
          reason: formData.reason
        })
      })

      if (result.success) {
        setMessage({ type: 'success', text: 'Transfer request submitted successfully!' })
        setFormData({
          employeeId: '',
          requestedStoreId: '',
          effectiveDate: '',
          reason: ''
        })
        setSelectedEmployee(null)
        fetchTransfers()
        setTimeout(() => setMessage(null), 5000)
      } else {
        setMessage({ type: 'error', text: result.error || result.message || 'Failed to submit transfer request' })
        setTimeout(() => setMessage(null), 5000)
      }
    } catch (error) {
      setMessage({ type: 'error', text: getErrorMessage(error) })
      setTimeout(() => setMessage(null), 5000)
    } finally {
      setIsLoading(false)
    }
  }

  const handleApprove = async (transferId: string) => {
    try {
      const result = await safeFetch(`/api/transfers/${transferId}/approve`, {
        method: 'POST'
      })

      if (result.success) {
        setMessage({ type: 'success', text: 'Transfer approved successfully!' })
        fetchTransfers()
        setTimeout(() => setMessage(null), 5000)
      } else {
        setMessage({ type: 'error', text: result.error || 'Failed to approve transfer' })
        setTimeout(() => setMessage(null), 5000)
      }
    } catch (error) {
      setMessage({ type: 'error', text: getErrorMessage(error) })
      setTimeout(() => setMessage(null), 5000)
    }
  }

  const handleReject = async (transferId: string, rejectionReason: string) => {
    if (!rejectionReason) {
      setMessage({ type: 'error', text: 'Rejection reason is required' })
      setTimeout(() => setMessage(null), 5000)
      return
    }

    try {
      const result = await safeFetch(`/api/transfers/${transferId}/reject`, {
        method: 'POST',
        body: JSON.stringify({ rejectionReason })
      })

      if (result.success) {
        setMessage({ type: 'success', text: 'Transfer rejected successfully!' })
        fetchTransfers()
        setTimeout(() => setMessage(null), 5000)
      } else {
        setMessage({ type: 'error', text: result.error || 'Failed to reject transfer' })
        setTimeout(() => setMessage(null), 5000)
      }
    } catch (error) {
      setMessage({ type: 'error', text: getErrorMessage(error) })
      setTimeout(() => setMessage(null), 5000)
    }
  }

  const handleCancel = async (transferId: string) => {
    if (!confirm('Are you sure you want to cancel this transfer request?')) {
      return
    }

    try {
      const result = await safeFetch(`/api/transfers/${transferId}/cancel`, {
        method: 'POST'
      })

      if (result.success) {
        setMessage({ type: 'success', text: 'Transfer cancelled successfully!' })
        fetchTransfers()
        setTimeout(() => setMessage(null), 5000)
      } else {
        setMessage({ type: 'error', text: result.error || 'Failed to cancel transfer' })
        setTimeout(() => setMessage(null), 5000)
      }
    } catch (error) {
      setMessage({ type: 'error', text: getErrorMessage(error) })
      setTimeout(() => setMessage(null), 5000)
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'PENDING':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400 flex items-center gap-1"><Clock className="w-3 h-3" />Pending</Badge>
      case 'APPROVED':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 flex items-center gap-1"><CheckCircle className="w-3 h-3" />Approved</Badge>
      case 'REJECTED':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400 flex items-center gap-1"><XCircle className="w-3 h-3" />Rejected</Badge>
      case 'COMPLETED':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400 flex items-center gap-1"><CheckCircle className="w-3 h-3" />Completed</Badge>
      case 'CANCELLED':
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400 flex items-center gap-1"><XCircle className="w-3 h-3" />Cancelled</Badge>
      default:
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400">{status}</Badge>
    }
  }

  const filteredTransfers = transfers.filter(transfer => {
    const matchesSearch = 
      (transfer.employeeName?.toLowerCase().includes(searchTerm.toLowerCase()) || false) ||
      (transfer.employeeId?.toLowerCase().includes(searchTerm.toLowerCase()) || false) ||
      (transfer.employeeCode?.toLowerCase().includes(searchTerm.toLowerCase()) || false) ||
      (transfer.fromStore?.toLowerCase().includes(searchTerm.toLowerCase()) || false) ||
      (transfer.toStore?.toLowerCase().includes(searchTerm.toLowerCase()) || false)
    const matchesStatus = filterStatus === 'all' || transfer.status === filterStatus
    return matchesSearch && matchesStatus
  })

  const transferStats = [
    { 
      title: 'Pending', 
      value: transfers.filter(t => t.status === 'PENDING').length.toString(), 
      color: 'text-yellow-600 dark:text-yellow-400', 
      bgColor: 'bg-yellow-100 dark:bg-yellow-900/20',
      icon: Clock
    },
    { 
      title: 'Approved', 
      value: transfers.filter(t => t.status === 'APPROVED').length.toString(), 
      color: 'text-green-600 dark:text-green-400', 
      bgColor: 'bg-green-100 dark:bg-green-900/20',
      icon: CheckCircle
    },
    { 
      title: 'Rejected', 
      value: transfers.filter(t => t.status === 'REJECTED').length.toString(), 
      color: 'text-red-600 dark:text-red-400', 
      bgColor: 'bg-red-100 dark:bg-red-900/20',
      icon: XCircle
    },
    { 
      title: 'Completed', 
      value: transfers.filter(t => t.status === 'COMPLETED').length.toString(), 
      color: 'text-blue-600 dark:text-blue-400', 
      bgColor: 'bg-blue-100 dark:bg-blue-900/20',
      icon: CheckCircle
    }
  ]

  return (
    <AppLayout>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-teal-900 p-3 sm:p-4 md:p-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-4 sm:mb-6 lg:mb-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
              <Link href="/employees">
                <Button variant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
                  <ArrowLeft className="w-4 h-4" />
                  <span className="hidden sm:inline">Back to Employees</span>
                  <span className="sm:hidden">Back</span>
                </Button>
              </Link>
              <div className="flex items-center space-x-2 sm:space-x-3">
                <ArrowRightLeft className="h-6 w-6 sm:h-8 sm:w-8 text-purple-600 dark:text-purple-400" />
                <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                  Transfer Management
                </h1>
              </div>
              <div></div>
            </div>
            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
              Manage employee transfers between stores
            </p>
          </div>

          {/* Message Alert */}
          {message && (
            <div className={`mb-4 sm:mb-6 p-3 sm:p-4 rounded-lg flex items-center gap-3 ${
              message.type === 'success' 
                ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400 border border-green-300 dark:border-green-700' 
                : 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400 border border-red-300 dark:border-red-700'
            }`}>
              {message.type === 'success' ? (
                <CheckCircle className="w-5 h-5 flex-shrink-0" />
              ) : (
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
              )}
              <span className="text-sm sm:text-base">{message.text}</span>
            </div>
          )}

          {/* Stats Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-4 sm:mb-6 lg:mb-8">
            {transferStats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <Card key={index} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg hover:shadow-xl transition-all duration-300">
                  <CardContent className="p-4 sm:p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mb-1">{stat.title}</p>
                        <p className={`text-xl sm:text-2xl lg:text-3xl font-bold ${stat.color}`}>{stat.value}</p>
                      </div>
                      <div className={`p-2 sm:p-3 rounded-lg ${stat.bgColor}`}>
                        <Icon className={`w-4 h-4 sm:w-5 sm:h-5 ${stat.color}`} />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Transfer Request Form */}
          <Card className="mb-4 sm:mb-6 lg:mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader>
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                <Plus className="w-5 h-5" />
                Request Transfer
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Create a new employee transfer request
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="employee" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Employee *
                    </Label>
                    <Select value={formData.employeeId} onValueChange={handleEmployeeSelect}>
                      <SelectTrigger className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20">
                        <SelectValue placeholder="Select employee" />
                      </SelectTrigger>
                      <SelectContent>
                        {employees.map((emp) => (
                          <SelectItem key={emp.id} value={emp.id}>
                            {emp.fullName} ({emp.employeeId}) - {emp.workLocation?.storeName || 'No Store'}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.employeeId && <p className="text-xs sm:text-sm text-red-600 dark:text-red-400">{errors.employeeId}</p>}
                    {selectedEmployee && (
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        Current Store: {selectedEmployee.workLocation?.storeName || 'Not assigned'}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="toStore" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      To Store *
                    </Label>
                    <Select 
                      value={formData.requestedStoreId} 
                      onValueChange={(value) => handleInputChange('requestedStoreId', value)}
                    >
                      <SelectTrigger className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20">
                        <SelectValue placeholder="Select destination store" />
                      </SelectTrigger>
                      <SelectContent>
                        {stores
                          .filter(store => store.id !== selectedEmployee?.workLocation?.storeId)
                          .map((store) => (
                            <SelectItem key={store.id} value={store.id}>
                              {store.name || store.storeName} {store.city ? `- ${store.city}` : ''}
                            </SelectItem>
                          ))}
                      </SelectContent>
                    </Select>
                    {errors.requestedStoreId && <p className="text-xs sm:text-sm text-red-600 dark:text-red-400">{errors.requestedStoreId}</p>}
                  </div>

                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="transferDate" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Effective Date *
                    </Label>
                    <Input
                      id="transferDate"
                      type="date"
                      value={formData.effectiveDate}
                      onChange={(e) => handleInputChange('effectiveDate', e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                      className={`h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 ${
                        errors.effectiveDate 
                          ? 'border-red-500 dark:border-red-600' 
                          : 'border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'
                      }`}
                    />
                    {errors.effectiveDate && <p className="text-xs sm:text-sm text-red-600 dark:text-red-400">{errors.effectiveDate}</p>}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="reason" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Reason *
                  </Label>
                  <Textarea
                    id="reason"
                    value={formData.reason}
                    onChange={(e) => handleInputChange('reason', e.target.value)}
                    placeholder="Enter transfer reason..."
                    rows={4}
                    className={`text-sm sm:text-base bg-white dark:bg-gray-800 border-2 ${
                      errors.reason 
                        ? 'border-red-500 dark:border-red-600' 
                        : 'border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'
                    }`}
                  />
                  {errors.reason && <p className="text-xs sm:text-sm text-red-600 dark:text-red-400">{errors.reason}</p>}
                </div>

                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 h-10 sm:h-12 text-sm sm:text-base"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4 mr-2" />
                      Submit Transfer Request
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Transfer Requests List */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader>
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                    <FileText className="w-5 h-5" />
                    Transfer Requests
                  </CardTitle>
                  <CardDescription className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                    List of all transfer requests
                  </CardDescription>
                </div>
                <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                  <div className="relative flex-1 sm:flex-initial">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search transfers..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 h-10 text-sm bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600"
                    />
                  </div>
                  <Select value={filterStatus} onValueChange={setFilterStatus}>
                    <SelectTrigger className="h-10 w-full sm:w-[150px] text-sm bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600">
                      <Filter className="w-4 h-4 mr-2" />
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="PENDING">Pending</SelectItem>
                      <SelectItem value="APPROVED">Approved</SelectItem>
                      <SelectItem value="REJECTED">Rejected</SelectItem>
                      <SelectItem value="COMPLETED">Completed</SelectItem>
                      <SelectItem value="CANCELLED">Cancelled</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {loadingTransfers ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
                </div>
              ) : filteredTransfers.length === 0 ? (
                <div className="text-center py-12">
                  <FileText className="w-12 h-12 mx-auto text-gray-400 mb-4" />
                  <p className="text-gray-600 dark:text-gray-400">No transfer requests found</p>
                </div>
              ) : (
                <div className="space-y-3 sm:space-y-4">
                  {filteredTransfers.map((transfer) => (
                    <div 
                      key={transfer.id} 
                      className="p-3 sm:p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:shadow-md transition-all duration-300 bg-white dark:bg-gray-800/50"
                    >
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
                        <div className="flex-1 w-full">
                          <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-2">
                            <h3 className="font-semibold text-sm sm:text-base text-gray-900 dark:text-white">
                              {transfer.employeeName || transfer.employeeId || 'Unknown Employee'}
                            </h3>
                            {getStatusBadge(transfer.status)}
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4 text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                            <div className="flex items-center gap-1">
                              <Building className="w-3 h-3 sm:w-4 sm:h-4" />
                              <span className="font-medium">From:</span> {transfer.fromStore || 'N/A'}
                            </div>
                            <div className="flex items-center gap-1">
                              <ArrowRightLeft className="w-3 h-3 sm:w-4 sm:h-4" />
                              <span className="font-medium">To:</span> {transfer.toStore || transfer.requestedStoreId || 'N/A'}
                            </div>
                            <div className="flex items-center gap-1">
                              <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
                              <span className="font-medium">Date:</span> {transfer.effectiveDate || transfer.requestDate || 'N/A'}
                            </div>
                            {transfer.approvedBy && (
                              <div className="flex items-center gap-1">
                                <Users className="w-3 h-3 sm:w-4 sm:h-4" />
                                <span className="font-medium">Approved By:</span> {transfer.approvedBy}
                              </div>
                            )}
                          </div>
                          {transfer.reason && (
                            <p className="mt-2 text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                              <span className="font-medium">Reason:</span> {transfer.reason}
                            </p>
                          )}
                          {transfer.rejectionReason && (
                            <p className="mt-2 text-xs sm:text-sm text-red-600 dark:text-red-400">
                              <span className="font-medium">Rejection Reason:</span> {transfer.rejectionReason}
                            </p>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          {transfer.status === 'PENDING' && (
                            <>
                              <Button
                                size="sm"
                                onClick={() => handleApprove(transfer.id)}
                                className="bg-green-600 hover:bg-green-700 text-white text-xs sm:text-sm"
                              >
                                <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
                                <span className="hidden sm:inline">Approve</span>
                              </Button>
                              <Button
                                size="sm"
                                variant="destructive"
                                onClick={() => {
                                  const reason = prompt('Enter rejection reason:')
                                  if (reason) handleReject(transfer.id, reason)
                                }}
                                className="text-xs sm:text-sm"
                              >
                                <XCircle className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
                                <span className="hidden sm:inline">Reject</span>
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleCancel(transfer.id)}
                                className="text-xs sm:text-sm"
                              >
                                <Trash2 className="w-3 h-3 sm:w-4 sm:h-4" />
                              </Button>
                            </>
                          )}
                          {transfer.status === 'APPROVED' && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleCancel(transfer.id)}
                              className="text-xs sm:text-sm"
                            >
                              <Trash2 className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
                              <span className="hidden sm:inline">Cancel</span>
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}
