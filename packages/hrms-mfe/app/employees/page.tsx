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
import { Search, Filter, Download, Mail, UserPlus, Users, Eye, Edit, Trash2, UserCheck, UserX, ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, CheckCircle, XCircle, AlertCircle, Loader2, ArrowRightLeft, Calendar, Plus, FileText, BarChart3, Clock, Calculator } from 'lucide-react'

interface Employee {
  id: string
  employeeId: string
  code?: string
  fullName: string
  firstName?: string
  lastName?: string
  email: string
  phone?: string
  designation: string
  department: string
  roleFamily?: string
  status: string
  workLocation?: {
    storeId?: string
    storeName?: string
    city?: string
    state?: string
  }
  reportingManager?: string
  doj?: string
}

export default function EmployeeManagementPage() {
  const [employees, setEmployees] = useState<Employee[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedDepartment, setSelectedDepartment] = useState('')
  const [selectedStore, setSelectedStore] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('')
  const [selectedRole, setSelectedRole] = useState('')
  const [selectedManager, setSelectedManager] = useState('')
  const [selectedEmployees, setSelectedEmployees] = useState<string[]>([])
  const [selectAll, setSelectAll] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    totalRecords: 0,
    totalPages: 1,
    hasNext: false,
    hasPrev: false
  })

  // NO MOCK DATA - Fetch from APIs
  const [departments, setDepartments] = useState<string[]>(['All Departments'])
  const [stores, setStores] = useState<string[]>(['All Stores'])
  const [statuses] = useState<string[]>(['All', 'ACTIVE', 'INACTIVE', 'ON_LEAVE', 'TERMINATED']) // Status enum - fixed
  const [roles, setRoles] = useState<string[]>(['All Roles'])
  const [managers, setManagers] = useState<string[]>(['All Managers'])

  // Fetch filter options from APIs (NO MOCK DATA)
  useEffect(() => {
    const fetchFilterOptions = async () => {
      try {
        // Fetch departments
        const deptResult = await safeFetch('/api/hr/departments?limit=200&page=1')
        if (deptResult.success && Array.isArray(deptResult.data)) {
          setDepartments(['All Departments', ...deptResult.data.map((d: any) => d.name || d.code || '').filter(Boolean)])
        }
        
        // Fetch stores
        const storesResult = await safeFetch('/api/hr/stores?limit=200&page=1')
        if (storesResult.success && Array.isArray(storesResult.data)) {
          setStores(['All Stores', ...storesResult.data.map((s: any) => s.name || s.storeName || '').filter(Boolean)])
        }
        
        // Fetch managers (from employees - extract unique reporting managers)
        const managersResult = await safeFetch('/api/hr/employees?limit=200&page=1')
        if (managersResult.success && Array.isArray(managersResult.data)) {
          const uniqueManagers = new Set<string>()
          managersResult.data.forEach((emp: any) => {
            if (emp.reportingManager) {
              uniqueManagers.add(emp.reportingManager)
            }
            // Also add employees who are managers
            if (emp.roleFamily?.toLowerCase().includes('manager') || emp.designation?.toLowerCase().includes('manager')) {
              const name = emp.fullName || `${emp.firstName || ''} ${emp.lastName || ''}`.trim() || emp.name || ''
              if (name) uniqueManagers.add(name)
            }
          })
          setManagers(['All Managers', ...Array.from(uniqueManagers)])
        }
      } catch (error) {
        console.error('Error fetching filter options:', error)
      }
    }
    
    fetchFilterOptions()
  }, [])

  // Fetch employees from API
  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        setLoading(true)
        
        const queryParams = new URLSearchParams()
        queryParams.set('page', currentPage.toString())
        queryParams.set('limit', '10')
        if (searchTerm) queryParams.set('search', searchTerm)
        if (selectedDepartment && selectedDepartment !== 'All Departments') queryParams.set('department', selectedDepartment)
        if (selectedStatus && selectedStatus !== 'All') queryParams.set('status', selectedStatus)
        if (selectedStore && selectedStore !== 'All Stores') queryParams.set('store', selectedStore)
        if (selectedRole && selectedRole !== 'All Roles') queryParams.set('role', selectedRole)
        if (selectedManager && selectedManager !== 'All Managers') queryParams.set('manager', selectedManager)

        const result = await safeFetch(`/api/hr/employees?${queryParams.toString()}`)
        
        if (result.success && result.data) {
          setEmployees(Array.isArray(result.data) ? result.data : [])
          if (result.data.pagination || result.data) {
            setPagination(result.data.pagination || {
              page: currentPage,
              limit: 10,
              totalRecords: Array.isArray(result.data) ? result.data.length : 0,
              totalPages: 1,
              hasNext: false,
              hasPrev: false
            })
          }
        } else {
          setEmployees([])
        }
      } catch (error) {
        console.error('Error fetching employees:', error)
        setEmployees([])
      } finally {
        setLoading(false)
      }
    }

    fetchEmployees()
  }, [currentPage, searchTerm, selectedDepartment, selectedStore, selectedStatus, selectedRole, selectedManager])

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'ACTIVE':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Active</Badge>
      case 'INACTIVE':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Inactive</Badge>
      case 'ON_LEAVE':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">On Leave</Badge>
      case 'TERMINATED':
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">Terminated</Badge>
      default:
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">{status}</Badge>
    }
  }

  const handleSelectEmployee = (employeeId: string) => {
    if (selectedEmployees.includes(employeeId)) {
      setSelectedEmployees(selectedEmployees.filter(id => id !== employeeId))
    } else {
      setSelectedEmployees([...selectedEmployees, employeeId])
    }
  }

  const handleSelectAll = () => {
    if (selectAll) {
      setSelectedEmployees([])
      setSelectAll(false)
    } else {
      setSelectedEmployees(employees.map(emp => emp.id))
      setSelectAll(true)
    }
  }

  const handleSearch = () => {
    setCurrentPage(1)
  }

  const handleDeleteEmployee = async (employeeId: string) => {
    if (confirm('Are you sure you want to delete this employee?')) {
      try {
        // In a real implementation, call DELETE API
        // await safeFetch(`/api/employees/${employeeId}`, { method: 'DELETE' })
        // Then refetch employees
        } catch (error) {
        console.error('Error deleting employee:', error)
      }
    }
  }

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto p-3 sm:p-4 md:p-6">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/">
              <Button variant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Users className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                Employee Management
              </h1>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link href="/roster">
                <Button className="bg-indigo-600 hover:bg-indigo-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2">
                  <Calendar className="w-4 h-4 mr-1 sm:mr-2" />
                  <span className="hidden sm:inline">Roster Management</span>
                  <span className="sm:hidden">Roster</span>
                </Button>
              </Link>
              <Link href="/transfers">
                <Button className="bg-purple-600 hover:bg-purple-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2">
                  <ArrowRightLeft className="w-4 h-4 mr-1 sm:mr-2" />
                  <span className="hidden sm:inline">Transfer Management</span>
                  <span className="sm:hidden">Transfer</span>
                </Button>
              </Link>
              <Link href="/employees/onboarding">
                <Button className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2">
                  <UserPlus className="w-4 h-4 mr-1 sm:mr-2" />
                  <span className="hidden sm:inline">Add Employee</span>
                  <span className="sm:hidden">Add</span>
                </Button>
              </Link>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Manage your workforce efficiently
          </p>
        </div>

        {/* Quick Actions */}
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg mb-4 sm:mb-6 lg:mb-8">
          <CardHeader className="pb-3 sm:pb-4">
            <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
              ⚡ Quick Actions
            </CardTitle>
            <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
              Frequently used actions for employee management
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
              <Link href="/employees/onboarding">
                <Button 
                  variant="outline" 
                  className="w-full h-auto flex flex-col items-center justify-center p-4 sm:p-6 bg-blue-50 hover:bg-blue-100 dark:bg-blue-900/50 dark:hover:bg-blue-900 border-blue-200 dark:border-blue-700 text-blue-600 dark:text-blue-400 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Plus className="w-5 h-5 sm:w-6 sm:h-6 mb-2" />
                  <span className="text-xs sm:text-sm font-medium text-center">Add Employee</span>
                </Button>
              </Link>
              
              <Link href="/employees/onboarding/bulk">
                <Button 
                  variant="outline" 
                  className="w-full h-auto flex flex-col items-center justify-center p-4 sm:p-6 bg-green-50 hover:bg-green-100 dark:bg-green-900/50 dark:hover:bg-green-900 border-green-200 dark:border-green-700 text-green-600 dark:text-green-400 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <FileText className="w-5 h-5 sm:w-6 sm:h-6 mb-2" />
                  <span className="text-xs sm:text-sm font-medium text-center">Bulk Import</span>
                </Button>
              </Link>
              
              <Link href="/reports">
                <Button 
                  variant="outline" 
                  className="w-full h-auto flex flex-col items-center justify-center p-4 sm:p-6 bg-purple-50 hover:bg-purple-100 dark:bg-purple-900/50 dark:hover:bg-purple-900 border-purple-200 dark:border-purple-700 text-purple-600 dark:text-purple-400 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <BarChart3 className="w-5 h-5 sm:w-6 sm:h-6 mb-2" />
                  <span className="text-xs sm:text-sm font-medium text-center">Generate Report</span>
                </Button>
              </Link>
              
              <Button 
                variant="outline" 
                onClick={() => alert('Send email to employees')}
                className="w-full h-auto flex flex-col items-center justify-center p-4 sm:p-6 bg-orange-50 hover:bg-orange-100 dark:bg-orange-900/50 dark:hover:bg-orange-900 border-orange-200 dark:border-orange-700 text-orange-600 dark:text-orange-400 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
              >
                <Mail className="w-5 h-5 sm:w-6 sm:h-6 mb-2" />
                <span className="text-xs sm:text-sm font-medium text-center">Send Email</span>
              </Button>
              
              <Link href="/attendance">
                <Button 
                  variant="outline" 
                  className="w-full h-auto flex flex-col items-center justify-center p-4 sm:p-6 bg-teal-50 hover:bg-teal-100 dark:bg-teal-900/50 dark:hover:bg-teal-900 border-teal-200 dark:border-teal-700 text-teal-600 dark:text-teal-400 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Clock className="w-5 h-5 sm:w-6 sm:h-6 mb-2" />
                  <span className="text-xs sm:text-sm font-medium text-center">Attendance</span>
                </Button>
              </Link>
              
              <Link href="/payroll">
                <Button 
                  variant="outline" 
                  className="w-full h-auto flex flex-col items-center justify-center p-4 sm:p-6 bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-900/50 dark:hover:bg-emerald-900 border-emerald-200 dark:border-emerald-700 text-emerald-600 dark:text-emerald-400 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Calculator className="w-5 h-5 sm:w-6 sm:h-6 mb-2" />
                  <span className="text-xs sm:text-sm font-medium text-center">Payroll</span>
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Search & Filters */}
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg mb-4 sm:mb-6 lg:mb-8">
          <CardHeader className="pb-3 sm:pb-4">
            <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
              🔍 Search & Filters
            </CardTitle>
            <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
              Find and filter employees by various criteria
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
                    onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                    placeholder="Enter name, ID, email, or department..."
                    className="pl-10 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                  />
                </div>
              </div>

              {/* Filter Row 1 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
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
              </div>

              {/* Filter Row 2 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Role</Label>
                  <Select value={selectedRole} onValueChange={setSelectedRole}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="All Roles" />
                    </SelectTrigger>
                    <SelectContent>
                      {roles.map((role) => (
                        <SelectItem key={role} value={role}>
                          {role}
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

              <div className="text-center">
                <Button 
                  onClick={handleSearch}
                  className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95 px-6 sm:px-8 py-2 sm:py-3 text-sm sm:text-base"
                >
                  <Filter className="h-4 w-4 mr-2" />
                  Apply Filters
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Employees Table */}
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg mb-4 sm:mb-6 lg:mb-8">
          <CardHeader className="pb-3 sm:pb-4">
            <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
              👥 Employees Table
            </CardTitle>
            <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
              {loading ? 'Loading...' : `${pagination.totalRecords} employees found`}
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
                <span className="ml-3 text-gray-600 dark:text-gray-300">Loading employees...</span>
              </div>
            ) : employees.length === 0 ? (
              <div className="text-center py-12">
                <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 dark:text-gray-300">No employees found</p>
              </div>
            ) : (
              <>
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
                        <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Employee ID</th>
                        <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Name</th>
                        <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Email</th>
                        <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Department</th>
                        <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Designation</th>
                        <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Store</th>
                        <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Status</th>
                        <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {employees.map((employee) => (
                        <tr key={employee.id} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all duration-300">
                          <td className="py-2 sm:py-4 px-2 sm:px-4">
                            <Checkbox
                              checked={selectedEmployees.includes(employee.id)}
                              onCheckedChange={() => handleSelectEmployee(employee.id)}
                              className="w-4 h-4"
                            />
                          </td>
                          <td className="py-2 sm:py-4 px-2 sm:px-4">
                            <span className="font-mono text-xs sm:text-sm text-gray-600 dark:text-gray-400">{employee.employeeId}</span>
                          </td>
                          <td className="py-2 sm:py-4 px-2 sm:px-4">
                            <span className="font-medium text-gray-700 dark:text-gray-300 text-sm sm:text-base">{employee.fullName}</span>
                          </td>
                          <td className="py-2 sm:py-4 px-2 sm:px-4">
                            <span className="text-gray-600 dark:text-gray-400 text-sm">{employee.email}</span>
                          </td>
                          <td className="py-2 sm:py-4 px-2 sm:px-4">
                            <span className="text-gray-600 dark:text-gray-400 text-sm">{employee.department}</span>
                          </td>
                          <td className="py-2 sm:py-4 px-2 sm:px-4">
                            <span className="text-gray-600 dark:text-gray-400 text-sm">{employee.designation}</span>
                          </td>
                          <td className="py-2 sm:py-4 px-2 sm:px-4">
                            <span className="text-gray-600 dark:text-gray-400 text-sm">{employee.workLocation?.storeName || 'N/A'}</span>
                          </td>
                          <td className="py-2 sm:py-4 px-2 sm:px-4">
                            {getStatusBadge(employee.status)}
                          </td>
                          <td className="py-2 sm:py-4 px-2 sm:px-4">
                            <div className="flex space-x-1 sm:space-x-2">
                              <Link href={`/employees/${employee.id}`}>
                                <Button variant="outline" size="sm" className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95">
                                  <Eye className="h-3 w-3 sm:h-4 sm:w-4" />
                                </Button>
                              </Link>
                              <Link href={`/employees/${employee.id}/edit`}>
                                <Button variant="outline" size="sm" className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95">
                                  <Edit className="h-3 w-3 sm:h-4 sm:w-4" />
                                </Button>
                              </Link>
                              <Button 
                                variant="outline" 
                                size="sm" 
                                className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95 text-red-600 hover:text-red-700"
                                onClick={() => handleDeleteEmployee(employee.id)}
                              >
                                <Trash2 className="h-3 w-3 sm:h-4 sm:w-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile/Tablet Card View */}
                <div className="lg:hidden space-y-4">
                  {employees.map((employee) => (
                    <Card key={employee.id} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center space-x-3">
                            <Checkbox
                              checked={selectedEmployees.includes(employee.id)}
                              onCheckedChange={() => handleSelectEmployee(employee.id)}
                              className="w-4 h-4"
                            />
                            <div>
                              <h3 className="font-semibold text-gray-900 dark:text-white text-base">{employee.fullName}</h3>
                              <p className="text-sm text-gray-600 dark:text-gray-400">{employee.employeeId}</p>
                            </div>
                          </div>
                          <div className="flex space-x-2">
                            <Link href={`/employees/${employee.id}`}>
                              <Button variant="outline" size="sm" className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95">
                                <Eye className="h-4 w-4" />
                              </Button>
                            </Link>
                            <Link href={`/employees/${employee.id}/edit`}>
                              <Button variant="outline" size="sm" className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95">
                                <Edit className="h-4 w-4" />
                              </Button>
                            </Link>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-3 text-sm">
                          <div>
                            <span className="text-gray-500 dark:text-gray-400">Department:</span>
                            <p className="font-medium text-gray-900 dark:text-white">{employee.department}</p>
                          </div>
                          <div>
                            <span className="text-gray-500 dark:text-gray-400">Designation:</span>
                            <p className="font-medium text-gray-900 dark:text-white">{employee.designation}</p>
                          </div>
                          <div>
                            <span className="text-gray-500 dark:text-gray-400">Store:</span>
                            <p className="font-medium text-gray-900 dark:text-white">{employee.workLocation?.storeName || 'N/A'}</p>
                          </div>
                          <div className="col-span-2">
                            <span className="text-gray-500 dark:text-gray-400">Status:</span>
                            <div className="mt-1">
                              {getStatusBadge(employee.status)}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </>
            )}
          </CardContent>
        </Card>

        {/* Pagination */}
        {!loading && employees.length > 0 && (
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg rounded-lg p-4 sm:p-6 mb-4 sm:mb-6 lg:mb-8">
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Showing {((pagination.page - 1) * pagination.limit) + 1} to {Math.min(pagination.page * pagination.limit, pagination.totalRecords)} of {pagination.totalRecords} employees
            </div>
            <div className="flex items-center space-x-1 sm:space-x-2">
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={!pagination.hasPrev}
                className="shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-xs sm:text-sm px-2 sm:px-3 py-1 sm:py-2"
              >
                <ChevronLeft className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                <span className="hidden sm:inline">Previous</span>
                <span className="sm:hidden">Prev</span>
              </Button>
              
              {Array.from({ length: Math.min(5, pagination.totalPages) }, (_, i) => {
                let pageNum
                if (pagination.totalPages <= 5) {
                  pageNum = i + 1
                } else if (pagination.page <= 3) {
                  pageNum = i + 1
                } else if (pagination.page >= pagination.totalPages - 2) {
                  pageNum = pagination.totalPages - 4 + i
                } else {
                  pageNum = pagination.page - 2 + i
                }
                return (
                  <Button
                    key={pageNum}
                    variant={pagination.page === pageNum ? "default" : "outline"}
                    size="sm"
                    onClick={() => setCurrentPage(pageNum)}
                    className={pagination.page === pageNum ? "bg-blue-600 text-white" : ""}
                  >
                    {pageNum}
                  </Button>
                )
              })}
              
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setCurrentPage(prev => Math.min(pagination.totalPages, prev + 1))}
                disabled={!pagination.hasNext}
                className="shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-xs sm:text-sm px-2 sm:px-3 py-1 sm:py-2"
              >
                <span className="hidden sm:inline">Next</span>
                <span className="sm:hidden">Next</span>
                <ChevronRight className="h-3 w-3 sm:h-4 sm:w-4 ml-1" />
              </Button>
            </div>
          </div>
        )}

        {/* Bulk Actions */}
        {selectedEmployees.length > 0 && (
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                ⚡ Bulk Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Perform actions on {selectedEmployees.length} selected employee(s)
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col space-y-3 sm:space-y-0 sm:flex-row sm:flex-wrap items-center justify-center gap-3 sm:gap-4">
                <Button 
                  variant="outline" 
                  className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-xs sm:text-sm px-2 sm:px-3 py-2"
                  onClick={() => {
                    alert(`Deactivating ${selectedEmployees.length} employees`)
                  }}
                >
                  <UserX className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                  <span className="hidden sm:inline">Deactivate</span>
                  <span className="sm:hidden">Deact</span>
                </Button>
                
                <Button 
                  variant="outline" 
                  className="text-green-600 hover:text-green-700 hover:bg-green-50 dark:hover:bg-green-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-xs sm:text-sm px-2 sm:px-3 py-2"
                  onClick={() => {
                    alert(`Activating ${selectedEmployees.length} employees`)
                  }}
                >
                  <UserCheck className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                  <span className="hidden sm:inline">Activate</span>
                  <span className="sm:hidden">Act</span>
                </Button>
                
                <Button 
                  variant="outline" 
                  className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-xs sm:text-sm px-2 sm:px-3 py-2"
                  onClick={() => {
                    alert('Exporting employee data...')
                  }}
                >
                  <Download className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                  <span className="hidden sm:inline">Export</span>
                  <span className="sm:hidden">Exp</span>
                </Button>
                
                <Button 
                  variant="outline" 
                  className="text-purple-600 hover:text-purple-700 hover:bg-purple-50 dark:hover:bg-purple-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-xs sm:text-sm px-2 sm:px-3 py-2"
                  onClick={() => {
                    alert(`Sending email to ${selectedEmployees.length} employees`)
                  }}
                >
                  <Mail className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                  <span className="hidden sm:inline">Send Email</span>
                  <span className="sm:hidden">Email</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </AppLayout>
  )
}
