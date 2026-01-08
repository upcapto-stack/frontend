'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { getErrorMessage } from '@/lib/api-utils'
import { apiClient } from '@etelios/shared'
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

        const response = await apiClient.get('/api/payroll/employees', {
          params: Object.fromEntries(params)
        })
        const result = response.data
        
        if (result) {
          const employeesData = Array.isArray(result) ? result : (result.employees || result.data || [])
          setEmployees(employeesData)
          setPagination(result.pagination || pagination)
        }
      } catch (error: any) {
        console.error('Error fetching employee salaries:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchEmployeeSalaries()
  }, [pagination.page, searchTerm, selectedDepartment, selectedCategory, selectedStatus, selectedLocation])

  // NO MOCK DATA - departments will be fetched from API
  const [departments, setDepartments] = useState<string[]>(['All'])
  // NO MOCK DATA - categories will be fetched from API
  const [categories, setCategories] = useState<string[]>(['All'])
  const statuses = ['All', 'Active', 'Inactive', 'Pending', 'Suspended']
  // NO MOCK DATA - locations will be fetched from API
  const [locations, setLocations] = useState<string[]>(['All'])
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
              <Button variant="outline" size="sm" className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Payroll
              </Button>
            </Link>
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Employee Salary Management</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">Manage employee salaries and compensation</p>
          </div>
        </div>

        {/* Content */}
        <Card>
          <CardHeader>
            <CardTitle>Employee Salaries</CardTitle>
            <CardDescription>View and manage employee salary information</CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <p className="text-center py-8">Loading...</p>
            ) : (
              <div className="space-y-4">
                <p className="text-gray-600 dark:text-gray-400">
                  {employees.length > 0 
                    ? `Showing ${employees.length} employees`
                    : 'No employees found'}
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}