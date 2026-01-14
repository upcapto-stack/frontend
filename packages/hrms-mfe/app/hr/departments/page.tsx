'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { apiClient } from '@etelios/shared'
import { 
  Building2,
  Users,
  Plus,
  Search,
  Filter,
  Edit,
  Trash2,
  Eye,
  ChevronLeft,
  ChevronRight,
  MoreHorizontal,
  User,
  Calendar,
  MapPin,
  Phone,
  Mail,
  Settings,
  BarChart3,
  TrendingUp,
  ArrowLeft,
  Loader2
} from 'lucide-react'

export default function DepartmentsPage() {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('All Status')
  const [currentPage, setCurrentPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [departments, setDepartments] = useState<any[]>([])
  const itemsPerPage = 6

  useEffect(() => {
    fetchDepartments()
  }, [])

  // Also fetch when page becomes visible (handles back navigation)
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        console.log('🔄 Page visible - refreshing departments')
        fetchDepartments()
      }
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange)
  }, [])

  const fetchDepartments = async () => {
    try {
      setLoading(true)
      console.log('🔄 [Departments Page] Fetching departments from API...')
      
      // Request all departments with high limit
      const response = await apiClient.get('/api/hr/departments', {
        params: { limit: 200, page: 1 }
      })
      const result = response.data
      
      console.log('📥 [Departments Page] API Response:', {
        hasData: !!result,
        dataType: Array.isArray(result) ? 'array' : typeof result,
        dataLength: Array.isArray(result) ? result.length : 'N/A',
        pagination: (result as any)?.pagination || null
      })
      
      if (result) {
        const deptData = Array.isArray(result) ? result : (result.data || [])
        const pagination = (result as any).pagination || null
        
        console.log('✅ [Departments Page] Successfully fetched departments:', deptData.length, 'departments')
        if (pagination) {
          const totalRecords = pagination.totalRecords || pagination.total || deptData.length
          console.log('📊 [Departments Page] Total departments (from pagination):', totalRecords)
          console.log('📊 [Departments Page] Pagination info:', JSON.stringify(pagination, null, 2))
        }
        console.log('📊 [Departments Page] Department details:', deptData.map((d: any) => ({
          id: d.id || d._id || 'No ID',
          name: d.name || 'No name',
          code: d.code || 'No code',
          manager: d.manager || d.managerName || 'No manager',
          employees: d.employees || d.employeeCount || 0,
          status: d.status || 'Unknown'
        })))
        
        // Verify no hardcoded data
        if (deptData.length > 0) {
          console.log('🔍 [Departments Page] First department sample:', JSON.stringify(deptData[0], null, 2))
          console.log('⚠️ [Departments Page] If you see departments you didn\'t create, they are coming from BACKEND API, not frontend mock data.')
        }
        
        setDepartments(deptData)
      } else {
        // No mock data - show empty state
        console.warn('⚠️ [Departments Page] API call failed or returned no data. Showing empty state.')
        console.error('❌ [Departments Page] Error details:', result.error, result.message)
        setDepartments([])
      }
    } catch (error) {
      console.error('❌ [Departments Page] Exception fetching departments:', error)
      // No mock data - show empty state
      setDepartments([])
    } finally {
      setLoading(false)
    }
  }

  const departmentStats = [
    {
      title: 'Total Departments',
      value: departments.length.toString(),
      change: '', // Can be calculated from previous period if needed
      changeType: 'positive' as const,
      icon: Building2,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      title: 'Total Employees',
      value: departments.reduce((sum, dept) => sum + (dept.employees || dept.employeeCount || 0), 0).toString(),
      change: '', // Can be calculated from previous period if needed
      changeType: 'positive' as const,
      icon: Users,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      title: 'Total Budget',
      value: departments.reduce((sum, dept) => sum + (parseFloat(dept.budget) || 0), 0).toLocaleString('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }),
      change: '', // Can be calculated from previous period if needed
      changeType: 'positive' as const,
      icon: BarChart3,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      title: 'Avg. Dept Size',
      value: departments.length > 0 
        ? (departments.reduce((sum, dept) => sum + (dept.employees || dept.employeeCount || 0), 0) / departments.length).toFixed(1)
        : '0',
      change: '', // Can be calculated from previous period if needed
      changeType: 'positive' as const,
      icon: TrendingUp,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">✅ Active</Badge>
      case 'Inactive':
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400">⏸️ Inactive</Badge>
      case 'Pending':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400">⏳ Pending</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const filteredDepartments = departments.filter((dept) => {
    const matchesSearch = (dept.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (dept.code || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (dept.manager || dept.managerName || '').toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = selectedStatus === 'All Status' || dept.status === selectedStatus
    return matchesSearch && matchesStatus
  })

  const totalPages = Math.ceil(filteredDepartments.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const paginatedDepartments = filteredDepartments.slice(startIndex, endIndex)

  const handleView = (deptId: string) => {
    router.push(`/hr/departments/${deptId}`)
  }

  const handleDelete = async (deptId: string, deptName: string) => {
    if (confirm(`Are you sure you want to delete the department "${deptName}"?`)) {
      try {
        const response = await apiClient.delete(`/api/hr/departments/${deptId}`)
        const result = response.data
        
        if (result) {
          alert(`Department "${deptName}" deleted successfully!`)
          fetchDepartments() // Refresh the list
        } else {
          alert('Failed to delete department')
        }
      } catch (error) {
        console.error('Error deleting department:', error)
        alert('An error occurred while deleting the department')
      }
    }
  }

  const handleReports = () => {
    router.push('/hr/departments/reports')
  }

  const handleMoreOptions = (deptId: string, event: React.MouseEvent) => {
    event.stopPropagation()
    // TODO: Show dropdown menu with more options
    alert(`More options for department ${deptId}`)
  }

  return (
    <AppLayout>
      <div className="space-y-4 sm:space-y-6 p-2 sm:p-4 md:p-6">
        {/* Header - Mobile Optimized */}
        <div className="flex flex-col gap-3 sm:gap-4">
          <div className="flex items-center space-x-2 sm:space-x-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => router.push('/')}
              className="flex items-center space-x-1 sm:space-x-2 min-w-[70px] sm:min-w-auto"
            >
              <ArrowLeft className="h-3 w-3 sm:h-4 sm:w-4" />
              <span className="text-xs sm:text-sm">Back</span>
            </Button>
            <div className="flex-1 min-w-0">
              <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 dark:text-white truncate">🏢 Departments</h1>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 hidden sm:block">Manage organizational departments and structure</p>
            </div>
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Button 
              variant="outline" 
              onClick={() => fetchDepartments()} 
              disabled={loading}
              className="min-h-[40px] sm:min-h-auto"
              title="Refresh departments list"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Settings className="h-4 w-4" />
              )}
              <span className="hidden sm:inline ml-2">Refresh</span>
            </Button>
            <Button variant="outline" onClick={handleReports} className="flex-1 sm:flex-none min-h-[40px] sm:min-h-auto">
              <BarChart3 className="h-4 w-4 sm:mr-2" />
              <span className="hidden sm:inline ml-1">Reports</span>
            </Button>
            <Link href="/hr/departments/create" className="flex-1 sm:flex-none">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white w-full min-h-[40px] sm:min-h-auto">
                <Plus className="h-4 w-4 sm:mr-2" />
                <span className="text-sm sm:text-base ml-1">Add</span>
              </Button>
            </Link>
          </div>
        </div>

        {/* Department Statistics - Mobile Optimized */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
          {departmentStats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <Card key={index} className="hover:shadow-lg transition-all duration-200 border-0 shadow-sm">
                <CardContent className="p-3 sm:p-4 md:p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2 sm:space-x-3 flex-1 min-w-0">
                      <div className={`p-2 sm:p-3 rounded-full ${stat.bgColor} flex-shrink-0`}>
                        <Icon className={`h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 ${stat.color}`} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400 truncate">{stat.title}</p>
                        <p className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 dark:text-white truncate">{stat.value}</p>
                      </div>
                    </div>
                    {stat.change && (
                      <div className="text-right flex-shrink-0 ml-2">
                        <div className={`text-xs font-medium ${
                          stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {stat.change}
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Search and Filters - Mobile Optimized */}
        <Card>
          <CardHeader className="p-3 sm:p-4 md:p-6">
            <CardTitle className="flex items-center text-base sm:text-lg">
              <Filter className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
              Search & Filters
            </CardTitle>
          </CardHeader>
          <CardContent className="p-3 sm:p-4 md:p-6 pt-0">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
              <div className="relative sm:col-span-2 md:col-span-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search departments..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 h-10 sm:h-auto"
                />
              </div>
              <div>
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm sm:text-base h-10 sm:h-auto"
                >
                  <option>All Status</option>
                  <option>Active</option>
                  <option>Inactive</option>
                  <option>Pending</option>
                </select>
              </div>
              <div className="sm:col-span-2 md:col-span-1">
                <Button 
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white h-10 sm:h-auto"
                  onClick={() => {
                    setSearchTerm('')
                    setSelectedStatus('All Status')
                  }}
                >
                  <span className="text-sm sm:text-base">Reset Filters</span>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Departments Grid - Mobile Optimized */}
        {loading ? (
          <div className="flex justify-center items-center py-8 sm:py-12">
            <Loader2 className="h-6 w-6 sm:h-8 sm:w-8 animate-spin text-blue-500" />
          </div>
        ) : filteredDepartments.length === 0 ? (
          <Card>
            <CardContent className="py-12 sm:py-16 text-center">
              <div className="flex flex-col items-center space-y-3 sm:space-y-4">
                <div className="p-4 sm:p-6 bg-gray-100 dark:bg-gray-800 rounded-full">
                  <Building2 className="h-10 w-10 sm:h-12 sm:w-12 text-gray-400" />
                </div>
                <div className="space-y-1 sm:space-y-2">
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">
                    {searchTerm || selectedStatus !== 'All Status' ? 'No departments found' : 'No departments yet'}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 max-w-md mx-auto px-4">
                    {searchTerm || selectedStatus !== 'All Status' 
                      ? 'Try adjusting your search or filter criteria'
                      : 'Get started by creating your first department'
                    }
                  </p>
                </div>
                {!searchTerm && selectedStatus === 'All Status' && (
                  <Link href="/hr/departments/create">
                    <Button className="bg-blue-600 hover:bg-blue-700 text-white mt-2 sm:mt-4">
                      <Plus className="h-4 w-4 mr-2" />
                      Create Department
                    </Button>
                  </Link>
                )}
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
            {paginatedDepartments.map((dept) => (
            <Card key={dept.id} className="hover:shadow-lg transition-all duration-200 border-0 shadow-sm">
              <CardHeader className="p-3 sm:p-4 md:p-6">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center space-x-2 sm:space-x-3 flex-1 min-w-0">
                    <div className="p-1.5 sm:p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg flex-shrink-0">
                      <Building2 className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-blue-600" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm sm:text-base font-semibold text-gray-900 dark:text-white truncate">{dept.name || 'Unnamed Department'}</h3>
                      <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 truncate">{dept.code || 'N/A'}</p>
                    </div>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={(e) => handleMoreOptions(dept.id, e)}
                    className="flex-shrink-0 h-8 w-8 p-0"
                  >
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-3 sm:p-4 md:p-6 pt-0">
                <div className="space-y-2 sm:space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Manager</span>
                    <span className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white truncate max-w-[60%] text-right">{dept.manager || dept.managerName || 'Not assigned'}</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Employees</span>
                    <span className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white">{dept.employees || 0}</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Budget</span>
                    <span className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white truncate max-w-[60%] text-right">{dept.budget || 'N/A'}</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Status</span>
                    <div className="scale-90 sm:scale-100">{getStatusBadge(dept.status || 'Active')}</div>
                  </div>
                  <div className="flex items-center space-x-1 text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                    <MapPin className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
                    <span className="truncate">{dept.location || 'N/A'}</span>
                  </div>
                  <div className="flex items-center space-x-1 text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                    <Phone className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
                    <span className="truncate">{dept.phone || 'N/A'}</span>
                  </div>
                  <div className="flex items-center space-x-1 text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                    <Mail className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
                    <span className="truncate">{dept.email || 'N/A'}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 line-clamp-2">{dept.description || 'No description'}</p>
                  <div className="flex items-center justify-between pt-3 sm:pt-4 border-t border-gray-200 dark:border-gray-700 gap-2">
                    <div className="flex items-center space-x-1 sm:space-x-2">
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => handleView(dept.id)}
                        title="View Department"
                        className="h-8 w-8 p-0"
                      >
                        <Eye className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                      </Button>
                      <Link href={`/hr/departments/${dept.id}/edit`}>
                        <Button variant="ghost" size="sm" title="Edit Department" className="h-8 w-8 p-0">
                          <Edit className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                        </Button>
                      </Link>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="text-red-600 hover:text-red-700 h-8 w-8 p-0"
                        onClick={() => handleDelete(dept.id, dept.name)}
                        title="Delete Department"
                      >
                        <Trash2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                      </Button>
                    </div>
                    {dept.established && (
                      <div className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400 truncate">
                        Est. {dept.established}
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
            ))}
          </div>
        )}

        {/* Department List View - Desktop Only */}
        {!loading && (
          <>
            <Card className="hidden lg:block">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Building2 className="h-5 w-5 mr-2" />
                  All Departments
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[800px]">
                    <thead>
                      <tr className="border-b border-gray-200 dark:border-gray-700">
                        <th className="text-left p-3 md:p-4 font-medium text-sm text-gray-700 dark:text-gray-300">Department</th>
                        <th className="text-left p-3 md:p-4 font-medium text-sm text-gray-700 dark:text-gray-300">Manager</th>
                        <th className="text-left p-3 md:p-4 font-medium text-sm text-gray-700 dark:text-gray-300">Employees</th>
                        <th className="text-left p-3 md:p-4 font-medium text-sm text-gray-700 dark:text-gray-300">Budget</th>
                        <th className="text-left p-3 md:p-4 font-medium text-sm text-gray-700 dark:text-gray-300">Status</th>
                        <th className="text-left p-3 md:p-4 font-medium text-sm text-gray-700 dark:text-gray-300">Location</th>
                        <th className="text-left p-3 md:p-4 font-medium text-sm text-gray-700 dark:text-gray-300">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {paginatedDepartments.map((dept) => (
                        <tr key={dept.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                          <td className="p-3 md:p-4">
                            <div className="flex items-center space-x-2 md:space-x-3">
                              <Building2 className="h-4 w-4 md:h-5 md:w-5 text-blue-600 flex-shrink-0" />
                              <div className="min-w-0">
                                <p className="font-medium text-sm md:text-base text-gray-900 dark:text-white truncate">{dept.name}</p>
                                <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400 truncate">{dept.code}</p>
                              </div>
                            </div>
                          </td>
                          <td className="p-3 md:p-4">
                            <div className="flex items-center space-x-2">
                              <User className="h-3 w-3 md:h-4 md:w-4 text-gray-500 flex-shrink-0" />
                              <span className="text-sm md:text-base text-gray-900 dark:text-white truncate">{dept.manager || dept.managerName || 'Not assigned'}</span>
                            </div>
                          </td>
                          <td className="p-3 md:p-4 text-sm md:text-base text-gray-600 dark:text-gray-400">{dept.employees || 0}</td>
                          <td className="p-3 md:p-4 text-sm md:text-base text-gray-600 dark:text-gray-400 truncate">{dept.budget || 'N/A'}</td>
                          <td className="p-3 md:p-4">{getStatusBadge(dept.status || 'Active')}</td>
                          <td className="p-3 md:p-4">
                            <div className="flex items-center space-x-1 text-gray-600 dark:text-gray-400">
                              <MapPin className="h-3 w-3 md:h-4 md:w-4 flex-shrink-0" />
                              <span className="text-xs md:text-sm truncate">{dept.location || 'N/A'}</span>
                            </div>
                          </td>
                          <td className="p-3 md:p-4">
                            <div className="flex items-center space-x-1 md:space-x-2">
                              <Button 
                                variant="ghost" 
                                size="sm"
                                onClick={() => handleView(dept.id)}
                                title="View Department"
                                className="h-8 w-8 p-0"
                              >
                                <Eye className="h-3.5 w-3.5 md:h-4 md:w-4" />
                              </Button>
                              <Link href={`/hr/departments/${dept.id}/edit`}>
                                <Button variant="ghost" size="sm" title="Edit Department" className="h-8 w-8 p-0">
                                  <Edit className="h-3.5 w-3.5 md:h-4 md:w-4" />
                                </Button>
                              </Link>
                              <Button 
                                variant="ghost" 
                                size="sm" 
                                className="text-red-600 hover:text-red-700 h-8 w-8 p-0"
                                onClick={() => handleDelete(dept.id, dept.name)}
                                title="Delete Department"
                              >
                                <Trash2 className="h-3.5 w-3.5 md:h-4 md:w-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            {/* Pagination - Mobile Optimized */}
            {filteredDepartments.length > 0 && (
              <Card>
                <CardContent className="p-3 sm:p-4 md:p-6">
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                    {/* Showing text */}
                    <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 text-center sm:text-left">
                      <span className="font-medium text-gray-900 dark:text-white">
                        {filteredDepartments.length === 0 ? 0 : startIndex + 1}-{Math.min(endIndex, filteredDepartments.length)}
                      </span>
                      {' '}of{' '}
                      <span className="font-medium text-gray-900 dark:text-white">
                        {filteredDepartments.length}
                      </span>
                      {' '}departments
                    </div>
                    
                    {/* Pagination controls */}
                    {totalPages > 0 && (
                      <div className="flex items-center gap-2 w-full sm:w-auto justify-center">
                        {/* Previous button */}
                        <Button 
                          variant="outline" 
                          size="sm" 
                          disabled={currentPage === 1 || totalPages === 0}
                          onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                          className="flex-1 sm:flex-none min-w-[80px] h-9 text-xs sm:text-sm"
                        >
                          <ChevronLeft className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                          <span>Prev</span>
                        </Button>
                        
                        {/* Page numbers - Desktop only */}
                        <div className="hidden sm:flex items-center gap-1">
                          {totalPages > 0 && Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                            let page;
                            if (totalPages <= 5) {
                              page = i + 1;
                            } else if (currentPage <= 3) {
                              page = i + 1;
                            } else if (currentPage >= totalPages - 2) {
                              page = totalPages - 4 + i;
                            } else {
                              page = currentPage - 2 + i;
                            }
                            
                            const isCurrentPage = currentPage === page;
                            
                            return (
                              <Button
                                key={page}
                                variant={isCurrentPage ? "default" : "outline"}
                                size="sm"
                                className={`h-9 w-9 p-0 ${
                                  isCurrentPage 
                                    ? 'bg-blue-600 text-white hover:bg-blue-700 border-blue-600' 
                                    : 'hover:bg-gray-100 dark:hover:bg-gray-800'
                                }`}
                                onClick={() => setCurrentPage(page)}
                              >
                                {page}
                              </Button>
                            );
                          })}
                        </div>
                        
                        {/* Page indicator - Mobile only */}
                        <div className="sm:hidden px-3 py-1.5 bg-gray-100 dark:bg-gray-800 rounded-md">
                          <span className="text-xs font-semibold text-gray-900 dark:text-white">
                            Page {currentPage} of {totalPages}
                          </span>
                        </div>
                        
                        {/* Next button */}
                        <Button 
                          variant="outline" 
                          size="sm" 
                          disabled={currentPage === totalPages || totalPages === 0}
                          onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                          className="flex-1 sm:flex-none min-w-[80px] h-9 text-xs sm:text-sm"
                        >
                          <span>Next</span>
                          <ChevronRight className="h-3 w-3 sm:h-4 sm:w-4 ml-1" />
                        </Button>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}
          </>
        )}
      </div>
    </AppLayout>
  )
}
