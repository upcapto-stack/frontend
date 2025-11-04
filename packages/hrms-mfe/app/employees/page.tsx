'use client'

import { useState } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { Search, Filter, Download, Mail, UserPlus, Users, Eye, Edit, Trash2, UserCheck, UserX, ArrowLeft, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'

export default function EmployeeListPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedDepartment, setSelectedDepartment] = useState('')
  const [selectedStore, setSelectedStore] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('')
  const [selectedRole, setSelectedRole] = useState('')
  const [selectedManager, setSelectedManager] = useState('')
  const [selectedDateRange, setSelectedDateRange] = useState('')
  const [selectedEmployees, setSelectedEmployees] = useState<string[]>([])
  const [selectAll, setSelectAll] = useState(false)

  const departments = ['All Departments', 'Sales', 'HR', 'Finance', 'IT', 'Marketing', 'Operations']
  const stores = ['All Stores', 'Store A - Mumbai', 'Store B - Delhi', 'Store C - Bangalore', 'Store D - Chennai', 'Store E - Kolkata']
  const statuses = ['All', 'Active', 'Inactive', 'On Leave', 'Terminated']
  const roles = ['All Roles', 'Manager', 'Employee', 'Admin', 'HR Manager', 'Sales Rep', 'Accountant']
  const managers = ['All Managers', 'Rajesh Kumar', 'Priya Sharma', 'Vikram Singh', 'Anjali Patel', 'Amit Kumar']
  const dateRanges = ['All Time', 'Last 7 Days', 'Last 30 Days', 'Last 3 Months', 'Last Year']

  const employees = [
    {
      id: '1',
      name: 'Rajesh Kumar',
      employeeId: 'EMP001',
      department: 'Sales',
      store: 'Store A',
      status: 'Active',
      avatar: '👤'
    },
    {
      id: '2',
      name: 'Priya Sharma',
      employeeId: 'EMP002',
      department: 'HR',
      store: 'Store B',
      status: 'Active',
      avatar: '👤'
    },
    {
      id: '3',
      name: 'Vikram Singh',
      employeeId: 'EMP003',
      department: 'Finance',
      store: 'Store A',
      status: 'Active',
      avatar: '👤'
    },
    {
      id: '4',
      name: 'Anjali Patel',
      employeeId: 'EMP004',
      department: 'Sales',
      store: 'Store C',
      status: 'On Leave',
      avatar: '👤'
    },
    {
      id: '5',
      name: 'Amit Kumar',
      employeeId: 'EMP005',
      department: 'IT',
      store: 'Store B',
      status: 'Active',
      avatar: '👤'
    },
    {
      id: '6',
      name: 'Sneha Reddy',
      employeeId: 'EMP006',
      department: 'Marketing',
      store: 'Store A',
      status: 'Active',
      avatar: '👤'
    },
    {
      id: '7',
      name: 'Deepak Singh',
      employeeId: 'EMP007',
      department: 'Sales',
      store: 'Store C',
      status: 'Inactive',
      avatar: '👤'
    },
    {
      id: '8',
      name: 'Kavita Joshi',
      employeeId: 'EMP008',
      department: 'HR',
      store: 'Store B',
      status: 'Active',
      avatar: '👤'
    }
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Active</Badge>
      case 'Inactive':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Inactive</Badge>
      case 'On Leave':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">On Leave</Badge>
      case 'Terminated':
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

  const filteredEmployees = employees.filter(employee => {
    const matchesSearch = employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         employee.employeeId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         employee.department.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesDepartment = !selectedDepartment || selectedDepartment === 'All Departments' || employee.department === selectedDepartment
    const matchesStore = !selectedStore || selectedStore === 'All Stores' || employee.store === selectedStore.split(' - ')[0]
    const matchesStatus = !selectedStatus || selectedStatus === 'All' || employee.status === selectedStatus

    return matchesSearch && matchesDepartment && matchesStore && matchesStatus
  })

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/">
              <Button variant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to HR Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Users className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👥 Employee Management Table</span>
                <span className="sm:hidden">👥 Employees</span>
              </h1>
            </div>
            <div className="flex space-x-2">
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
            Comprehensive employee management and oversight
          </p>
        </div>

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
                    placeholder="Enter name, ID, or email..."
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

        {/* Employees Table */}
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg mb-4 sm:mb-6 lg:mb-8">
          <CardHeader className="pb-3 sm:pb-4">
            <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
              👥 Employees Table
            </CardTitle>
            <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
              {filteredEmployees.length} employees found
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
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
                    <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">ID</th>
                    <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Avatar</th>
                    <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Name</th>
                    <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Employee ID</th>
                    <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Department</th>
                    <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Store</th>
                    <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Status</th>
                    <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredEmployees.map((employee) => (
                    <tr key={employee.id} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all duration-300">
                      <td className="py-2 sm:py-4 px-2 sm:px-4">
                        <Checkbox
                          checked={selectedEmployees.includes(employee.id)}
                          onCheckedChange={() => handleSelectEmployee(employee.id)}
                          className="w-4 h-4"
                        />
                      </td>
                      <td className="py-2 sm:py-4 px-2 sm:px-4">
                        <span className="font-medium text-gray-700 dark:text-gray-300 text-sm">{employee.id}</span>
                      </td>
                      <td className="py-2 sm:py-4 px-2 sm:px-4">
                        <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gray-100 dark:bg-gray-600 rounded-full flex items-center justify-center">
                          <span className="text-xs sm:text-sm">{employee.avatar}</span>
                        </div>
                      </td>
                      <td className="py-2 sm:py-4 px-2 sm:px-4">
                        <span className="font-medium text-gray-700 dark:text-gray-300 text-sm sm:text-base">{employee.name}</span>
                      </td>
                      <td className="py-2 sm:py-4 px-2 sm:px-4">
                        <span className="font-mono text-xs sm:text-sm text-gray-600 dark:text-gray-400">{employee.employeeId}</span>
                      </td>
                      <td className="py-2 sm:py-4 px-2 sm:px-4">
                        <span className="text-gray-600 dark:text-gray-400 text-sm">{employee.department}</span>
                      </td>
                      <td className="py-2 sm:py-4 px-2 sm:px-4">
                        <span className="text-gray-600 dark:text-gray-400 text-sm">{employee.store}</span>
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
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile/Tablet Card View */}
            <div className="lg:hidden space-y-4">
              {filteredEmployees.map((employee) => (
                <Card key={employee.id} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <Checkbox
                          checked={selectedEmployees.includes(employee.id)}
                          onCheckedChange={() => handleSelectEmployee(employee.id)}
                          className="w-4 h-4"
                        />
                        <div className="w-10 h-10 bg-gray-100 dark:bg-gray-600 rounded-full flex items-center justify-center">
                          <span className="text-sm">{employee.avatar}</span>
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-white text-base">{employee.name}</h3>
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
                        <span className="text-gray-500 dark:text-gray-400">Store:</span>
                        <p className="font-medium text-gray-900 dark:text-white">{employee.store}</p>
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
          </CardContent>
        </Card>

        {/* Page Navigation */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg rounded-lg p-4 sm:p-6 mb-4 sm:mb-6 lg:mb-8">
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Showing 1-10 of 1,250 employees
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

        {/* Bulk Actions */}
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
          <CardHeader className="pb-3 sm:pb-4">
            <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
              ⚡ Bulk Actions
            </CardTitle>
            <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
              Perform actions on selected employees
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="flex flex-col space-y-3 sm:space-y-0 sm:flex-row sm:flex-wrap items-center justify-center gap-3 sm:gap-4">
              <div className="flex items-center space-x-2 w-full sm:w-auto justify-center">
                <Checkbox
                  checked={selectAll}
                  onCheckedChange={handleSelectAll}
                  className="w-4 h-4"
                />
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Select All</Label>
              </div>
              
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2 sm:gap-3 w-full sm:w-auto">
                <Button 
                  variant="outline" 
                  className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-xs sm:text-sm px-2 sm:px-3 py-2"
                  onClick={() => {
                    if (selectedEmployees.length > 0) {
                      alert(`Deactivating ${selectedEmployees.length} employees`)
                    } else {
                      alert('Please select employees first')
                    }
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
                    if (selectedEmployees.length > 0) {
                      alert(`Activating ${selectedEmployees.length} employees`)
                    } else {
                      alert('Please select employees first')
                    }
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
                    if (selectedEmployees.length > 0) {
                      alert(`Sending email to ${selectedEmployees.length} employees`)
                    } else {
                      alert('Please select employees first')
                    }
                  }}
                >
                  <Mail className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                  <span className="hidden sm:inline">Send Email</span>
                  <span className="sm:hidden">Email</span>
                </Button>
                
                <Link href="/training" className="col-span-2 sm:col-span-1">
                  <Button variant="outline" className="w-full text-orange-600 hover:text-orange-700 hover:bg-orange-50 dark:hover:bg-orange-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-xs sm:text-sm px-2 sm:px-3 py-2">
                    <UserPlus className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                    <span className="hidden sm:inline">Assign Training</span>
                    <span className="sm:hidden">Training</span>
                  </Button>
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}