'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
// No safeFetch usage - import removed
import { apiClient } from '@etelios/shared'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { 
  ArrowLeft, 
  Search, 
  Plus, 
  Download, 
  FileText, 
  Eye, 
  Edit, 
  DollarSign,
  ChevronLeft,
  ChevronRight,
  Filter,
  X
} from 'lucide-react'
import { toDeptValue } from '@/lib/dept-utils'

interface Employee {
  id: string
  name: string
  code: string
  department: string
  gross: number
  net: number
  status: string
}

export default function EmployeeSalaryManagementPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedDepartment, setSelectedDepartment] = useState('All')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedStatus, setSelectedStatus] = useState('All')
  const [selectedStore, setSelectedStore] = useState('All')
  const [selectedRecords, setSelectedRecords] = useState<string[]>([])
  const [selectAll, setSelectAll] = useState(false)
  const [employees, setEmployees] = useState<Employee[]>([])
  const [filteredEmployees, setFilteredEmployees] = useState<Employee[]>([])
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(20)
  const [activeFilters, setActiveFilters] = useState<string[]>([])
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        setLoading(true)
        setError(null)
        const response = await apiClient.get('/api/hr/employees', {
          params: { limit: 500, page: 1 },
        })
        const payload = response.data as any
        const rows = Array.isArray(payload?.data) ? payload.data : Array.isArray(payload) ? payload : []
        const mapped: Employee[] = rows
          .map((r: any) => ({
            id: String(r.id ?? r._id ?? r.employeeId ?? r.employee_id ?? ''),
            name: String(r.fullName ?? r.full_name ?? r.name ?? '').trim(),
            code: String(r.employeeId ?? r.employee_id ?? r.code ?? '').trim(),
            department: String(r.department ?? '').trim(),
            gross: Number(r.grossSalary ?? r.gross_salary ?? r.salary ?? 0),
            net: Number(r.netSalary ?? r.net_salary ?? r.netPay ?? 0),
            status: String(r.status ?? r.employee_status ?? 'Active'),
          }))
          .filter((e: Employee) => !!e.id && !!e.name)
        setEmployees(mapped)
      } catch (e) {
        console.error('Failed to load payroll employees:', e)
        setEmployees([])
        setError('Unable to load employee salary data from backend')
      } finally {
        setLoading(false)
      }
    }
    void fetchEmployees()
  }, [])

  useEffect(() => {
    filterEmployees()
  }, [searchTerm, selectedDepartment, selectedCategory, selectedStatus, selectedStore, employees])

  useEffect(() => {
    const filters: string[] = []
    if (selectedDepartment !== 'All') filters.push(selectedDepartment)
    if (selectedStatus !== 'All') filters.push(selectedStatus)
    setActiveFilters(filters)
  }, [selectedDepartment, selectedStatus])

  const filterEmployees = () => {
    let filtered = [...employees]

    if (searchTerm) {
      filtered = filtered.filter(emp => 
        emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
        toDeptValue(emp.department).toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (selectedDepartment !== 'All') {
      filtered = filtered.filter(emp => toDeptValue(emp.department) === selectedDepartment)
    }

    if (selectedStatus !== 'All') {
      filtered = filtered.filter(emp => emp.status === selectedStatus)
    }

    setFilteredEmployees(filtered)
  }

  const handleSelectRecord = (recordId: string) => {
    if (selectedRecords.includes(recordId)) {
      setSelectedRecords(selectedRecords.filter(id => id !== recordId))
    } else {
      setSelectedRecords([...selectedRecords, recordId])
    }
    setSelectAll(false)
  }

  const handleSelectAll = () => {
    if (selectAll) {
      setSelectedRecords([])
      setSelectAll(false)
    } else {
      setSelectedRecords(filteredEmployees.map(emp => emp.id))
      setSelectAll(true)
    }
  }

  const handleBulkActions = () => {
    if (selectedRecords.length === 0) {
      alert('Please select employees first')
      return
    }
    alert(`Bulk actions for ${selectedRecords.length} employees`)
  }

  const handleRemoveFilter = (filter: string) => {
    if (filter === selectedDepartment) setSelectedDepartment('All')
    if (filter === selectedStatus) setSelectedStatus('All')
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
      default:
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">{status}</Badge>
    }
  }

  const totalPages = Math.ceil(filteredEmployees.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const paginatedEmployees = filteredEmployees.slice(startIndex, endIndex)

  return (
    <AppLayout>
      <div className="w-full max-w-7xl mx-auto px-3 sm:px-4 md:px-6">
        {/* Header */}
        <div className="mb-6 pt-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
            <div className="flex items-center gap-3">
              <Link href="/payroll">
                <Button variant="outline" size="sm" className="border-gray-300 dark:border-gray-700">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                  Employee Salary Management
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Manage employee salaries and compensation
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <Link href="/payroll/salaries/add">
                <Button className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Salary
                </Button>
              </Link>
              <Link href="/payroll/salaries/bulk">
                <Button variant="outline" className="w-full sm:w-auto border-gray-300 dark:border-gray-700">
                  <FileText className="h-4 w-4 mr-2" />
                  <span className="hidden sm:inline">Bulk Actions</span>
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Search & Filters Bar */}
        <Card className="mb-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
          <CardContent className="pt-6">
            <div className="space-y-4">
              {/* Search Bar */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Search by Name, Employee ID, Department..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 h-11 border-2 border-gray-200 dark:border-gray-700 focus:border-blue-500 rounded-lg"
                />
              </div>

              {/* Filter Pills */}
              <div className="flex flex-wrap items-center gap-3">
                <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                  <SelectTrigger className="w-[140px] h-9 border border-gray-200 dark:border-gray-700 rounded-full bg-gray-50 dark:bg-gray-900">
                    <SelectValue placeholder="All" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="All">All</SelectItem>
                    <SelectItem value="Sales">Sales</SelectItem>
                    <SelectItem value="Optom.">Optometry</SelectItem>
                    <SelectItem value="Lab">Lab</SelectItem>
                    <SelectItem value="HR">HR</SelectItem>
                    <SelectItem value="Management">Management</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-[140px] h-9 border border-gray-200 dark:border-gray-700 rounded-full bg-gray-50 dark:bg-gray-900">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="All">All</SelectItem>
                    <SelectItem value="SALES">Sales</SelectItem>
                    <SelectItem value="Backend">Backend</SelectItem>
                    <SelectItem value="Management">Management</SelectItem>
                    <SelectItem value="Support">Support</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                  <SelectTrigger className="w-[140px] h-9 border border-gray-200 dark:border-gray-700 rounded-full bg-gray-50 dark:bg-gray-900">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="All">All</SelectItem>
                    <SelectItem value="Active">Active</SelectItem>
                    <SelectItem value="Inactive">Inactive</SelectItem>
                    <SelectItem value="Pending">Pending</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={selectedStore} onValueChange={setSelectedStore}>
                  <SelectTrigger className="w-[140px] h-9 border border-gray-200 dark:border-gray-700 rounded-full bg-gray-50 dark:bg-gray-900">
                    <SelectValue placeholder="Store" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="All">All</SelectItem>
                    <SelectItem value="Mumbai Central">Mumbai Central</SelectItem>
                    <SelectItem value="Andheri">Andheri</SelectItem>
                    <SelectItem value="Powai">Powai</SelectItem>
                    <SelectItem value="Thane">Thane</SelectItem>
                  </SelectContent>
                </Select>

                <Button variant="outline" className="h-9 border border-gray-200 dark:border-gray-700 rounded-full bg-gray-50 dark:bg-gray-900">
                  <Filter className="h-4 w-4 mr-2" />
                  Filters
                </Button>
              </div>

              {/* Active Filters */}
              {activeFilters.length > 0 && (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Active Filters:</span>
                  {activeFilters.map((filter) => (
                    <Badge key={filter} className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 flex items-center gap-1">
                      {filter}
                      <button
                        onClick={() => handleRemoveFilter(filter)}
                        className="ml-1 hover:text-blue-600"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Employee Salary Table */}
        <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
          <CardContent className="p-0">
            {error && (
              <div className="border-b border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-950/30 dark:text-red-300">
                {error}
              </div>
            )}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 dark:bg-gray-900/50 border-b-2 border-gray-200 dark:border-gray-700">
                  <tr>
                    <th className="px-4 py-3 text-left">
                      <Checkbox
                        checked={selectAll}
                        onCheckedChange={handleSelectAll}
                        className="border-gray-300 dark:border-gray-600"
                      />
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                      Name
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                      Code
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                      Department
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                      Gross
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                      Net
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  {loading && (
                    <tr>
                      <td colSpan={8} className="px-4 py-8 text-center text-sm text-gray-500 dark:text-gray-400">
                        Loading employee salaries...
                      </td>
                    </tr>
                  )}
                  {!loading && paginatedEmployees.length === 0 && (
                    <tr>
                      <td colSpan={8} className="px-4 py-8 text-center text-sm text-gray-500 dark:text-gray-400">
                        No employees found for selected filters.
                      </td>
                    </tr>
                  )}
                  {paginatedEmployees.map((employee) => (
                    <tr
                      key={employee.id}
                      className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                    >
                      <td className="px-4 py-4">
                        <Checkbox
                          checked={selectedRecords.includes(employee.id)}
                          onCheckedChange={() => handleSelectRecord(employee.id)}
                          className="border-gray-300 dark:border-gray-600"
                        />
                      </td>
                      <td className="px-4 py-4 text-sm font-medium text-gray-900 dark:text-white">
                        {employee.name}
                      </td>
                      <td className="px-4 py-4 text-sm text-gray-600 dark:text-gray-400">
                        {employee.code}
                      </td>
                      <td className="px-4 py-4 text-sm text-gray-600 dark:text-gray-400">
                        {toDeptValue(employee.department)}
                      </td>
                      <td className="px-4 py-4 text-sm font-semibold text-gray-900 dark:text-white">
                        {formatCurrency(employee.gross)}
                      </td>
                      <td className="px-4 py-4 text-sm font-semibold text-green-600 dark:text-green-400">
                        {formatCurrency(employee.net)}
                      </td>
                      <td className="px-4 py-4">
                        {getStatusBadge(employee.status)}
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-2">
                          <Link href={`/payroll/employees/${employee.id}/salary`}>
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-gray-100 dark:hover:bg-gray-700">
                              <Eye className="h-4 w-4 text-blue-600" />
                            </Button>
                          </Link>
                          <Link href={`/payroll/salaries/preview/edit?employeeCode=${employee.code}&month=${new Date().getMonth() + 1}&year=${new Date().getFullYear()}`}>
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-gray-100 dark:hover:bg-gray-700">
                              <Edit className="h-4 w-4 text-green-600" />
                            </Button>
                          </Link>
                          <Link href={`/payroll/process?employee=${employee.id}`}>
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-gray-100 dark:hover:bg-gray-700">
                              <DollarSign className="h-4 w-4 text-purple-600" />
                            </Button>
                          </Link>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Selected Records Actions */}
            {selectedRecords.length > 0 && (
              <div className="px-4 py-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    Selected: {selectedRecords.length} employees
                  </span>
                  <div className="flex flex-wrap gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleBulkActions}
                      className="border-gray-300 dark:border-gray-700"
                    >
                      Bulk Actions
                    </Button>
                    <Link href="/payroll/salaries/export">
                      <Button variant="outline" size="sm" className="border-gray-300 dark:border-gray-700">
                        <Download className="h-4 w-4 mr-2" />
                        Export Selected
                      </Button>
                    </Link>
                    <Link href="/payroll/salaries/print">
                      <Button variant="outline" size="sm" className="border-gray-300 dark:border-gray-700">
                        <FileText className="h-4 w-4 mr-2" />
                        Print Selected
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            )}

            {/* Pagination */}
            <div className="px-4 py-4 border-t border-gray-200 dark:border-gray-700">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Showing {startIndex + 1}-{Math.min(endIndex, filteredEmployees.length)} of {filteredEmployees.length} employees
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                    disabled={currentPage === 1}
                    className="border-gray-300 dark:border-gray-700"
                  >
                    <ChevronLeft className="h-4 w-4 mr-1" />
                    Previous
                  </Button>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                      let pageNum
                      if (totalPages <= 5) {
                        pageNum = i + 1
                      } else if (currentPage <= 3) {
                        pageNum = i + 1
                      } else if (currentPage >= totalPages - 2) {
                        pageNum = totalPages - 4 + i
                      } else {
                        pageNum = currentPage - 2 + i
                      }
                      return (
                        <Button
                          key={pageNum}
                          variant={currentPage === pageNum ? "default" : "outline"}
                          size="sm"
                          onClick={() => setCurrentPage(pageNum)}
                          className={currentPage === pageNum ? "bg-blue-600 text-white" : "border-gray-300 dark:border-gray-700"}
                        >
                          {pageNum}
                        </Button>
                      )
                    })}
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                    disabled={currentPage === totalPages}
                    className="border-gray-300 dark:border-gray-700"
                  >
                    Next
                    <ChevronRight className="h-4 w-4 ml-1" />
                  </Button>
                </div>
                <Select value={itemsPerPage.toString()} onValueChange={(val) => setItemsPerPage(Number(val))}>
                  <SelectTrigger className="w-[100px] h-9 border-gray-300 dark:border-gray-700">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="10">10</SelectItem>
                    <SelectItem value="20">20</SelectItem>
                    <SelectItem value="50">50</SelectItem>
                    <SelectItem value="100">100</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}





