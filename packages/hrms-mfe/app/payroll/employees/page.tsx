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
import { ArrowLeft, Users, Search, Download, Plus, Edit, Eye, DollarSign, UserCheck, Building, MapPin, Calendar, ChevronLeft, ChevronRight, Filter, Settings } from 'lucide-react'

export default function EmployeeSalaryManagementPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedDepartment, setSelectedDepartment] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('')
  const [selectedLocation, setSelectedLocation] = useState('')
  const [selectedRecords, setSelectedRecords] = useState<string[]>([])
  const [selectAll, setSelectAll] = useState(false)
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(true)
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    totalRecords: 0,
    totalPages: 0,
    hasNext: false,
    hasPrev: false
  })

  // Fetch employee salary data from backend
  useEffect(() => {
    const fetchEmployeeSalaries = async () => {
      try {
        setLoading(true)
        
        const params = new URLSearchParams({
          page: pagination.page.toString(),
          limit: pagination.limit.toString()
        })
        
        if (searchTerm) params.append('search', searchTerm)
        if (selectedDepartment && selectedDepartment !== 'All') params.append('department', selectedDepartment)
        if (selectedCategory && selectedCategory !== 'All') params.append('category', selectedCategory)
        if (selectedStatus && selectedStatus !== 'All') params.append('status', selectedStatus)
        if (selectedLocation && selectedLocation !== 'All') params.append('location', selectedLocation)

        const result = await safeFetch(`/api/payroll/employees?${params}`)
        
        if (result.success) {
          setEmployees(result.data)
          setPagination(result.pagination || pagination)
        } else {
          console.log('Payroll employees API not available, using mock data:', result.error || result.message)
        }
      } catch (error) {
        console.error('Error fetching employee salaries:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchEmployeeSalaries()
  }, [pagination.page, searchTerm, selectedDepartment, selectedCategory, selectedStatus, selectedLocation])

  const departments = ['All', 'Sales', 'Optometry', 'Management', 'Lab', 'Support', 'HR', 'IT', 'Finance']
  const categories = ['All', 'Sales', 'Backend', 'Management', 'Support']
  const statuses = ['All', 'Active', 'Inactive', 'Pending', 'Suspended']
  const locations = ['All', 'Mumbai Central', 'Andheri', 'Powai', 'Thane', 'Pune', 'Delhi']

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
      setEmployees.map((employee: any) => employee.id)
      setSelectAll(true)
    }
  }

  const handleBulkEdit = () => {
    if (selectedRecords.length === 0) {
      alert('Please select employees first')
      return
    }
    alert(`Bulk editing ${selectedRecords.length} employees`)
  }

  const handleBulkExport = () => {
    alert('Exporting selected employee salary data...')
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Active</Badge>
      case 'Inactive':
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">Inactive</Badge>
      case 'Pending':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Pending</Badge>
      case 'Suspended':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Suspended</Badge>
      default:
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">{status}</Badge>
    }
  }

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/payroll">
              <Button variant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Payroll Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Users className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👥 Employee Salary Management</span>
                <span className="sm:hidden">👥 Employees</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Link href="/payroll/employees/add">
                <Button className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2">
                  <Plus className="w-4 h-4 mr-1 sm:mr-2" />
                  <span className="hidden sm:inline">Add Salary</span>
                  <span className="sm:hidden">Add</span>
                </Button>
              </Link>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Manage employee salaries and compensation details
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Search & Filters */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🔍 Search & Filters
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Filter employees by various criteria
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Search</Label>
                  <div className="relative mt-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      type="text"
                      placeholder="Search employees..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Department</Label>
                    <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                      <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                        <SelectValue placeholder="All Departments" />
                      </SelectTrigger>
                      <SelectContent>
                        {departments.map((department) => (
                          <SelectItem key={department} value={department}>
                            {department}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Category</Label>
                    <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                      <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                        <SelectValue placeholder="All Categories" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((category) => (
                          <SelectItem key={category} value={category}>
                            {category}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Status</Label>
                    <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                      <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                        <SelectValue placeholder="All Status" />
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
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Location</Label>
                    <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                      <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                        <SelectValue placeholder="All Locations" />
                      </SelectTrigger>
                      <SelectContent>
                        {locations.map((location) => (
                          <SelectItem key={location} value={location}>
                            {location}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="flex justify-center">
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95">
                    <Filter className="w-4 h-4 mr-2" />
                    Apply Filters
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Employee Salary List */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📋 Employee Salary List
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                {employees.length} employees found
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
                    onClick={handleBulkEdit}
                    className="bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm"
                  >
                    <Edit className="h-4 w-4 mr-1" />
                    Bulk Edit
                  </Button>
                  <Button 
                    onClick={handleBulkExport}
                    variant="outline"
                    className="shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm"
                  >
                    <Download className="h-4 w-4 mr-1" />
                    Export
                  </Button>
                  <Button 
                    variant="outline"
                    className="shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm"
                  >
                    <Settings className="h-4 w-4 mr-1" />
                    Settings
                  </Button>
                </div>
              </div>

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
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Employee Name</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Department</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Category</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Gross Salary</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Status</th>
                      <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { id: '1', name: 'Dr. Priya Sharma', department: 'Optometry', category: 'Sales', grossSalary: 45000, status: 'Active' },
                      { id: '2', name: 'Rajesh Kumar', department: 'Management', category: 'Backend', grossSalary: 35000, status: 'Active' },
                      { id: '3', name: 'Anjali Patel', department: 'Lab', category: 'Backend', grossSalary: 28000, status: 'Active' },
                      { id: '4', name: 'Vikram Singh', department: 'Sales', category: 'Sales', grossSalary: 32000, status: 'Active' },
                      { id: '5', name: 'Meera Reddy', department: 'HR', category: 'Backend', grossSalary: 38000, status: 'Active' },
                      { id: '6', name: 'Suresh Gupta', department: 'Support', category: 'Backend', grossSalary: 25000, status: 'Active' }
                    ].map((employee) => (
                      <tr key={employee.id} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all duration-300">
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <Checkbox
                            checked={selectedRecords.includes(employee.id)}
                            onCheckedChange={() => handleSelectRecord(employee.id)}
                            className="w-4 h-4"
                          />
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <div className="flex items-center space-x-2">
                            <div className="w-8 h-8 bg-gray-100 dark:bg-gray-600 rounded-full flex items-center justify-center">
                              <span className="text-sm">{employee.name.charAt(0)}</span>
                            </div>
                            <div>
                              <span className="font-medium text-gray-700 dark:text-gray-300 text-sm sm:text-base">{employee.name}</span>
                            </div>
                          </div>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <span className="text-gray-600 dark:text-gray-400 text-sm">{employee.department}</span>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <span className="text-gray-600 dark:text-gray-400 text-sm">{employee.category}</span>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <span className="font-medium text-gray-700 dark:text-gray-300 text-sm">{formatCurrency(employee.grossSalary)}</span>
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          {getStatusBadge(employee.status)}
                        </td>
                        <td className="py-2 sm:py-4 px-2 sm:px-4">
                          <div className="flex space-x-1 sm:space-x-2">
                            <Link href={`/payroll/employees/${employee.id}`}>
                              <Button variant="outline" size="sm" className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95">
                                <Eye className="h-3 w-3 sm:h-4 sm:w-4" />
                              </Button>
                            </Link>
                            <Link href={`/payroll/employees/${employee.id}/edit`}>
                              <Button variant="outline" size="sm" className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95">
                                <Edit className="h-3 w-3 sm:h-4 sm:w-4" />
                              </Button>
                            </Link>
                            <Link href={`/payroll/employees/${employee.id}/salary`}>
                              <Button variant="outline" size="sm" className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95">
                                <DollarSign className="h-3 w-3 sm:h-4 sm:w-4" />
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
                {[
                  { id: '1', name: 'Dr. Priya Sharma', department: 'Optometry', category: 'Sales', grossSalary: 45000, status: 'Active' },
                  { id: '2', name: 'Rajesh Kumar', department: 'Management', category: 'Backend', grossSalary: 35000, status: 'Active' },
                  { id: '3', name: 'Anjali Patel', department: 'Lab', category: 'Backend', grossSalary: 28000, status: 'Active' },
                  { id: '4', name: 'Vikram Singh', department: 'Sales', category: 'Sales', grossSalary: 32000, status: 'Active' },
                  { id: '5', name: 'Meera Reddy', department: 'HR', category: 'Backend', grossSalary: 38000, status: 'Active' }
                ].map((employee) => (
                  <Card key={employee.id} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <Checkbox
                            checked={selectedRecords.includes(employee.id)}
                            onCheckedChange={() => handleSelectRecord(employee.id)}
                            className="w-4 h-4"
                          />
                          <div className="w-10 h-10 bg-gray-100 dark:bg-gray-600 rounded-full flex items-center justify-center">
                            <span className="text-sm">{employee.name.charAt(0)}</span>
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900 dark:text-white text-sm">{employee.name}</h3>
                            <p className="text-xs text-gray-500 dark:text-gray-400">{employee.department}</p>
                          </div>
                        </div>
                        {getStatusBadge(employee.status)}
                      </div>
                      
                      <div className="grid grid-cols-2 gap-3 text-sm mb-3">
                        <div>
                          <span className="text-gray-500 dark:text-gray-400">Category:</span>
                          <p className="font-medium text-gray-900 dark:text-white">{employee.category}</p>
                        </div>
                        <div>
                          <span className="text-gray-500 dark:text-gray-400">Gross Salary:</span>
                          <p className="font-medium text-gray-900 dark:text-white">{formatCurrency(employee.grossSalary)}</p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex space-x-2">
                          <Link href={`/payroll/employees/${employee.id}`}>
                            <Button variant="outline" size="sm" className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95">
                              <Eye className="h-3 w-3" />
                            </Button>
                          </Link>
                          <Link href={`/payroll/employees/${employee.id}/edit`}>
                            <Button variant="outline" size="sm" className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95">
                              <Edit className="h-3 w-3" />
                            </Button>
                          </Link>
                          <Link href={`/payroll/employees/${employee.id}/salary`}>
                            <Button variant="outline" size="sm" className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95">
                              <DollarSign className="h-3 w-3" />
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Pagination */}
          <div className="flex flex-col sm:flex-row items-center justify-between space-y-2 sm:space-y-0 sm:space-x-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg rounded-lg p-3 sm:p-4 lg:p-6">
            <div className="text-sm text-gray-600 dark:text-gray-300">
              Showing 1-6 of 150 employees
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" className="shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95">
                <ChevronLeft className="w-4 h-4 mr-1" />
                Previous
              </Button>
              <div className="flex space-x-1">
                {[1, 2, 3, 4, 5].map((page) => (
                  <Button
                    key={page}
                    variant={page === 1 ? "default" : "outline"}
                    size="sm"
                    className="w-8 h-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                  >
                    {page}
                  </Button>
                ))}
              </div>
              <Button variant="outline" size="sm" className="shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95">
                Next
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
