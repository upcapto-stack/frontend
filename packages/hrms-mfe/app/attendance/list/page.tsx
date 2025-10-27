'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { safeFetch, getErrorMessage } from '@/lib/api-utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Search, Filter, Download, Mail, CheckSquare, XSquare, Edit, Eye, Trash2, UserCheck, UserX, Clock, AlertTriangle, ChevronLeft, ChevronRight } from 'lucide-react'

export default function AttendanceListPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedDepartment, setSelectedDepartment] = useState('')
  const [selectedStore, setSelectedStore] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('')
  const [selectedEmployee, setSelectedEmployee] = useState('')
  const [selectedManager, setSelectedManager] = useState('')
  const [selectedDateRange, setSelectedDateRange] = useState('')
  const [selectedAttendanceType, setSelectedAttendanceType] = useState('')
  const [selectedApprovalStatus, setSelectedApprovalStatus] = useState('')
  const [selectedOvertime, setSelectedOvertime] = useState('')
  const [selectedRecords, setSelectedRecords] = useState<string[]>([])
  const [selectAll, setSelectAll] = useState(false)
  const [attendanceRecords, setAttendanceRecords] = useState([])
  const [loading, setLoading] = useState(true)
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    totalRecords: 0,
    totalPages: 0,
    hasNext: false,
    hasPrev: false
  })

  // Fetch attendance records from backend
  useEffect(() => {
    const fetchAttendanceRecords = async () => {
      try {
        setLoading(true)
        
        const params = new URLSearchParams({
          page: pagination.page.toString(),
          limit: pagination.limit.toString()
        })
        
        if (searchTerm) params.append('search', searchTerm)
        if (selectedDepartment && selectedDepartment !== 'All Departments') params.append('department', selectedDepartment)
        if (selectedStore && selectedStore !== 'All Stores') params.append('store', selectedStore)
        if (selectedStatus && selectedStatus !== 'All') params.append('status', selectedStatus)
        if (selectedEmployee && selectedEmployee !== 'All Employees') params.append('employeeId', selectedEmployee)
        if (selectedDateRange && selectedDateRange !== 'All Time') {
          const today = new Date()
          const dateFrom = new Date(today.getTime() - (7 * 24 * 60 * 60 * 1000)) // 7 days ago
          params.append('dateFrom', dateFrom.toISOString().split('T')[0])
          params.append('dateTo', today.toISOString().split('T')[0])
        }

        const result = await safeFetch(`/api/attendance?${params}`)
        
        if (result.success && result.data) {
          setAttendanceRecords(result.data)
          setPagination(result.pagination || pagination)
        }
      } catch (error) {
        console.error('Error fetching attendance records:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchAttendanceRecords()
  }, [pagination.page, searchTerm, selectedDepartment, selectedStore, selectedStatus, selectedEmployee, selectedDateRange])

  const departments = ['All Departments', 'Sales', 'HR', 'Finance', 'IT', 'Marketing', 'Operations']
  const stores = ['All Stores', 'Store A - Mumbai', 'Store B - Delhi', 'Store C - Bangalore', 'Store D - Chennai', 'Store E - Kolkata']
  const statuses = ['All', 'Present', 'Absent', 'Late', 'On Leave', 'Half Day']
  const employees = ['All Employees', 'John Doe', 'Jane Smith', 'Bob Wilson', 'Alice M.', 'Mike R.']
  const managers = ['All Managers', 'John Doe', 'Jane Smith', 'Bob Wilson', 'Alice M.', 'Mike R.']
  const dateRanges = ['All Time', 'Today', 'Yesterday', 'This Week', 'Last Week', 'This Month', 'Last Month']
  const attendanceTypes = ['All', 'Regular', 'Overtime', 'Break', 'Leave']
  const approvalStatuses = ['All', 'Pending', 'Approved', 'Rejected']
  const overtimeOptions = ['All', 'Yes', 'No']

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Present':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Present</Badge>
      case 'Absent':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Absent</Badge>
      case 'Late':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Late</Badge>
      case 'On Leave':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">On Leave</Badge>
      case 'Half Day':
        return <Badge className="bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200">Half Day</Badge>
      default:
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">{status}</Badge>
    }
  }

  const handleSelectRecord = (recordId: string) => {
    if (selectedRecords.includes(recordId)) {
      setSelectedRecords(selectedRecords.filter(id => id !== recordId))
    } else {
      setSelectedRecords([...selectedRecords, recordId])
    }
  }

  const handleSelectAll = () => {
    if (selectAll) {
      setSelectedRecords([])
      setSelectAll(false)
    } else {
      setSelectedRecords(attendanceRecords.map(record => record.id))
      setSelectAll(true)
    }
  }

  // Bulk operations
  const handleBulkApprove = async () => {
    if (selectedRecords.length === 0) {
      alert('Please select records first')
      return
    }
    
    try {
      const result = await safeFetch('/api/attendance/bulk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'approve',
          employeeIds: selectedRecords
        })
      })
      
      if (result.success) {
        alert(`Bulk approved ${result.data?.successful || selectedRecords.length} records`)
        setSelectedRecords([])
        setSelectAll(false)
        // Refresh data
        window.location.reload()
      } else {
        alert(result.error || result.message || 'Error bulk approving records')
      }
    } catch (error) {
      console.error('Error bulk approving:', error)
      alert(getErrorMessage(error))
    }
  }

  const handleBulkReject = async () => {
    if (selectedRecords.length === 0) {
      alert('Please select records first')
      return
    }
    
    try {
      const result = await safeFetch('/api/attendance/bulk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'reject',
          employeeIds: selectedRecords
        })
      })
      
      if (result.success) {
        alert(`Bulk rejected ${result.data?.successful || selectedRecords.length} records`)
        setSelectedRecords([])
        setSelectAll(false)
        // Refresh data
        window.location.reload()
      } else {
        alert(result.error || result.message || 'Error bulk rejecting records')
      }
    } catch (error) {
      console.error('Error bulk rejecting:', error)
      alert(getErrorMessage(error))
    }
  }

  const handleBulkEdit = async () => {
    if (selectedRecords.length === 0) {
      alert('Please select records first')
      return
    }
    
    // In real implementation, this would open a bulk edit modal
    alert(`Bulk editing ${selectedRecords.length} records`)
  }

  const handleBulkExport = async () => {
    try {
      const response = await fetch('/api/attendance/reports?format=csv')
      if (response.ok) {
        const blob = await response.blob()
        const url = window.URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `attendance-export-${new Date().toISOString().split('T')[0]}.csv`
        document.body.appendChild(a)
        a.click()
        window.URL.revokeObjectURL(url)
        document.body.removeChild(a)
      }
    } catch (error) {
      console.error('Error exporting:', error)
      alert('Error exporting records')
    }
  }

  // Filter records with proper null checks
  const filteredRecords = attendanceRecords?.filter(record => {
    if (!record || !record.employee || !record.employeeId || !record.store) {
      return false
    }
    
    const matchesSearch = record.employee.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.employeeId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.store.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesDepartment = !selectedDepartment || selectedDepartment === 'All Departments' || true // Mock filter
    const matchesStore = !selectedStore || selectedStore === 'All Stores' || record.store === selectedStore.split(' - ')[0]
    const matchesStatus = !selectedStatus || selectedStatus === 'All' || record.status === selectedStatus

    return matchesSearch && matchesDepartment && matchesStore && matchesStatus
  }) || []

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/attendance">
              <Button variant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Attendance Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Search className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">📋 HR Attendance Management</span>
                <span className="sm:hidden">📋 Attendance</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Link href="/attendance/mark">
                <Button className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2">
                  <UserCheck className="w-4 h-4 mr-1 sm:mr-2" />
                  <span className="hidden sm:inline">Mark Attendance</span>
                  <span className="sm:hidden">Mark</span>
                </Button>
              </Link>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Complete HR control over attendance records and management
          </p>
        </div>

        {/* Advanced Search & Filters */}
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg mb-4 sm:mb-6 lg:mb-8">
          <CardHeader className="pb-3 sm:pb-4">
            <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
              🔍 Advanced Search & Filters
            </CardTitle>
            <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
              Filter and search attendance records with advanced options
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-4 sm:space-y-6">
              {/* Search */}
              <div>
                <Label htmlFor="search" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Search
                </Label>
                <div className="relative mt-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    id="search"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Enter employee name, ID, or email..."
                    className="pl-10 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                  />
                </div>
              </div>

              {/* Filter Row 1 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Date Range</Label>
                  <Select value={selectedDateRange} onValueChange={setSelectedDateRange}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="All Time" />
                    </SelectTrigger>
                    <SelectContent>
                      {dateRanges.map((range) => (
                        <SelectItem key={range} value={range}>
                          {range}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Department</Label>
                  <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="All Departments" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map((dept) => (
                        <SelectItem key={dept} value={dept}>
                          {dept}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Store</Label>
                  <Select value={selectedStore} onValueChange={setSelectedStore}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="All Stores" />
                    </SelectTrigger>
                    <SelectContent>
                      {stores.map((store) => (
                        <SelectItem key={store} value={store}>
                          {store}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Filter Row 2 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Status</Label>
                  <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="All" />
                    </SelectTrigger>
                    <SelectContent>
                      {statuses.map((status) => (
                        <SelectItem key={status} value={status}>
                          {status}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Employee</Label>
                  <Select value={selectedEmployee} onValueChange={setSelectedEmployee}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="All Employees" />
                    </SelectTrigger>
                    <SelectContent>
                      {employees.map((employee) => (
                        <SelectItem key={employee} value={employee}>
                          {employee}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Manager</Label>
                  <Select value={selectedManager} onValueChange={setSelectedManager}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="All Managers" />
                    </SelectTrigger>
                    <SelectContent>
                      {managers.map((manager) => (
                        <SelectItem key={manager} value={manager}>
                          {manager}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Filter Row 3 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Attendance Type</Label>
                  <Select value={selectedAttendanceType} onValueChange={setSelectedAttendanceType}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="All" />
                    </SelectTrigger>
                    <SelectContent>
                      {attendanceTypes.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Approval Status</Label>
                  <Select value={selectedApprovalStatus} onValueChange={setSelectedApprovalStatus}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="All" />
                    </SelectTrigger>
                    <SelectContent>
                      {approvalStatuses.map((status) => (
                        <SelectItem key={status} value={status}>
                          {status}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Overtime</Label>
                  <Select value={selectedOvertime} onValueChange={setSelectedOvertime}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="All" />
                    </SelectTrigger>
                    <SelectContent>
                      {overtimeOptions.map((option) => (
                        <SelectItem key={option} value={option}>
                          {option}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="text-center">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95 px-6 sm:px-8 py-2 sm:py-3 text-sm sm:text-base">
                  <Filter className="h-4 w-4 mr-2" />
                  Apply Filters
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Attendance Records with HR Controls */}
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg mb-4 sm:mb-6 lg:mb-8">
          <CardHeader className="pb-3 sm:pb-4">
            <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
              📋 Attendance Records with HR Controls
            </CardTitle>
            <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
              {filteredRecords.length} attendance records found
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            {/* Bulk Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-between mb-4 gap-4 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
              <div className="flex items-center space-x-2">
                <Checkbox
                  checked={selectAll}
                  onCheckedChange={handleSelectAll}
                  className="w-4 h-4"
                />
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Select All</Label>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="text-green-600 hover:text-green-700 hover:bg-green-50 dark:hover:bg-green-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  onClick={handleBulkApprove}
                >
                  <CheckSquare className="h-4 w-4 mr-1" />
                  Bulk Approve
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  onClick={handleBulkReject}
                >
                  <XSquare className="h-4 w-4 mr-1" />
                  Bulk Reject
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  onClick={handleBulkEdit}
                >
                  <Edit className="h-4 w-4 mr-1" />
                  Bulk Edit
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="text-purple-600 hover:text-purple-700 hover:bg-purple-50 dark:hover:bg-purple-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                  onClick={handleBulkExport}
                >
                  <Download className="h-4 w-4 mr-1" />
                  Export All
                </Button>
              </div>
            </div>

            {/* Attendance Table */}
            {/* Desktop Table View */}
            <div className="hidden lg:block overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">
                      <Checkbox
                        checked={selectAll}
                        onCheckedChange={handleSelectAll}
                        className="w-4 h-4"
                      />
                    </th>
                    <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Date</th>
                    <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Employee</th>
                    <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Store</th>
                    <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Check In</th>
                    <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Check Out</th>
                    <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Hours</th>
                    <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Status</th>
                    <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">HR Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRecords.map((record) => (
                    <tr key={record.id} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all duration-300">
                      <td className="py-2 sm:py-4 px-2 sm:px-4">
                        <Checkbox
                          checked={selectedRecords.includes(record.id)}
                          onCheckedChange={() => handleSelectRecord(record.id)}
                          className="w-4 h-4"
                        />
                      </td>
                      <td className="py-2 sm:py-4 px-2 sm:px-4">
                        <span className="font-medium text-gray-700 dark:text-gray-300 text-sm">{record.date}</span>
                      </td>
                      <td className="py-2 sm:py-4 px-2 sm:px-4">
                        <div className="flex items-center space-x-2">
                          <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gray-100 dark:bg-gray-600 rounded-full flex items-center justify-center">
                            <span className="text-xs sm:text-sm">{record.avatar}</span>
                          </div>
                          <div>
                            <span className="font-medium text-gray-700 dark:text-gray-300 text-sm sm:text-base">{record.employee}</span>
                            <p className="text-xs text-gray-500 dark:text-gray-400">{record.employeeId}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-2 sm:py-4 px-2 sm:px-4">
                        <span className="text-gray-600 dark:text-gray-400 text-sm">{record.store}</span>
                      </td>
                      <td className="py-2 sm:py-4 px-2 sm:px-4">
                        <span className="text-gray-600 dark:text-gray-400 text-sm">{record.checkIn}</span>
                      </td>
                      <td className="py-2 sm:py-4 px-2 sm:px-4">
                        <span className="text-gray-600 dark:text-gray-400 text-sm">{record.checkOut}</span>
                      </td>
                      <td className="py-2 sm:py-4 px-2 sm:px-4">
                        <span className="text-gray-600 dark:text-gray-400 text-sm">{record.hours}</span>
                      </td>
                      <td className="py-2 sm:py-4 px-2 sm:px-4">
                        {getStatusBadge(record.status)}
                      </td>
                      <td className="py-2 sm:py-4 px-2 sm:px-4">
                        <div className="flex space-x-1 sm:space-x-2">
                          <Link href={`/attendance/${record.id}/edit`}>
                            <Button variant="outline" size="sm" className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95">
                              <Edit className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                          </Link>
                          <Link href={`/attendance/${record.id}`}>
                            <Button variant="outline" size="sm" className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95">
                              <Eye className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                          </Link>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile/Tablet Card View */}
            <div className="lg:hidden space-y-3">
              {filteredRecords.map((record) => (
                <Card key={record.id} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <Checkbox
                          checked={selectedRecords.includes(record.id)}
                          onCheckedChange={() => handleSelectRecord(record.id)}
                          className="w-4 h-4"
                        />
                        <div className="w-10 h-10 bg-gray-100 dark:bg-gray-600 rounded-full flex items-center justify-center">
                          <span className="text-sm">{record.avatar}</span>
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-white text-sm">{record.employee}</h3>
                          <p className="text-xs text-gray-500 dark:text-gray-400">{record.employeeId}</p>
                        </div>
                      </div>
                      {getStatusBadge(record.status)}
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3 text-sm mb-3">
                      <div>
                        <span className="text-gray-500 dark:text-gray-400">Date:</span>
                        <p className="font-medium text-gray-900 dark:text-white">{record.date}</p>
                      </div>
                      <div>
                        <span className="text-gray-500 dark:text-gray-400">Store:</span>
                        <p className="font-medium text-gray-900 dark:text-white">{record.store}</p>
                      </div>
                      <div>
                        <span className="text-gray-500 dark:text-gray-400">Check In:</span>
                        <p className="font-medium text-gray-900 dark:text-white">{record.checkIn}</p>
                      </div>
                      <div>
                        <span className="text-gray-500 dark:text-gray-400">Check Out:</span>
                        <p className="font-medium text-gray-900 dark:text-white">{record.checkOut}</p>
                      </div>
                      <div>
                        <span className="text-gray-500 dark:text-gray-400">Hours:</span>
                        <p className="font-medium text-gray-900 dark:text-white">{record.hours}</p>
                      </div>
                      <div>
                        <span className="text-gray-500 dark:text-gray-400">Location:</span>
                        <p className="font-medium text-gray-900 dark:text-white">{record.location}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex space-x-2">
                        <Link href={`/attendance/${record.id}/edit`}>
                          <Button variant="outline" size="sm" className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95">
                            <EditIcon className="h-3 w-3" />
                          </Button>
                        </Link>
                        <Link href={`/attendance/${record.id}`}>
                          <Button variant="outline" size="sm" className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95">
                            <Eye className="h-3 w-3" />
                          </Button>
                        </Link>
                        <Button variant="outline" size="sm" className="h-8 w-8 p-0 text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95">
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* HR Bulk Actions */}
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg mb-4 sm:mb-6 lg:mb-8">
          <CardHeader className="pb-3 sm:pb-4">
            <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
              ⚡ HR Bulk Actions
            </CardTitle>
            <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
              Perform bulk operations on selected attendance records
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
              <Button 
                className="w-full bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                onClick={() => {
                  if (selectedRecords.length > 0) {
                    alert(`Bulk approving ${selectedRecords.length} attendance records`)
                  } else {
                    alert('Please select records first')
                  }
                }}
              >
                <CheckSquare className="h-4 w-4 mr-2" />
                Bulk Approve Attendance
              </Button>
              
              <Button 
                variant="outline"
                className="w-full text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                onClick={() => {
                  if (selectedRecords.length > 0) {
                    alert(`Bulk marking ${selectedRecords.length} records as absent`)
                  } else {
                    alert('Please select records first')
                  }
                }}
              >
                <XSquare className="h-4 w-4 mr-2" />
                Bulk Mark Absent
              </Button>
              
              <Button 
                variant="outline"
                className="w-full text-blue-600 hover:text-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                onClick={() => {
                  if (selectedRecords.length > 0) {
                    alert(`Bulk editing ${selectedRecords.length} attendance times`)
                  } else {
                    alert('Please select records first')
                  }
                }}
              >
                <Edit className="h-4 w-4 mr-2" />
                Bulk Edit Times
              </Button>
              
              <Button 
                variant="outline"
                className="w-full text-purple-600 hover:text-purple-700 hover:bg-purple-50 dark:hover:bg-purple-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                onClick={() => {
                  if (selectedRecords.length > 0) {
                    alert(`Sending notifications to ${selectedRecords.length} employees`)
                  } else {
                    alert('Please select records first')
                  }
                }}
              >
                <Mail className="h-4 w-4 mr-2" />
                Bulk Send Notifications
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Pagination */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg rounded-lg p-4 sm:p-6">
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Showing 1-10 of 1,250 records
          </div>
          <div className="flex items-center space-x-1 sm:space-x-2">
            <Button variant="outline" size="sm" className="shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-xs sm:text-sm px-2 sm:px-3 py-1 sm:py-2">
              <ChevronLeft className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
              <span className="hidden sm:inline">Previous</span>
              <span className="sm:hidden">Prev</span>
            </Button>
            <Button variant="outline" size="sm" className="bg-blue-600 text-white hover:bg-blue-700 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-xs sm:text-sm px-2 sm:px-3 py-1 sm:py-2">
              1
            </Button>
            <Button variant="outline" size="sm" className="shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-xs sm:text-sm px-2 sm:px-3 py-1 sm:py-2">2</Button>
            <Button variant="outline" size="sm" className="shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-xs sm:text-sm px-2 sm:px-3 py-1 sm:py-2">3</Button>
            <Button variant="outline" size="sm" className="shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-xs sm:text-sm px-2 sm:px-3 py-1 sm:py-2">4</Button>
            <Button variant="outline" size="sm" className="shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-xs sm:text-sm px-2 sm:px-3 py-1 sm:py-2">5</Button>
            <Button variant="outline" size="sm" className="shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-xs sm:text-sm px-2 sm:px-3 py-1 sm:py-2">
              <span className="hidden sm:inline">Next</span>
              <span className="sm:hidden">Next</span>
              <ChevronRight className="h-3 w-3 sm:h-4 sm:w-4 ml-1" />
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
