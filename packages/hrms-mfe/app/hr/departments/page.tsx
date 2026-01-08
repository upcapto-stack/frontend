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

  // NO MOCK DATA - Calculate stats from real data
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
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => router.push('/')}
              className="flex items-center space-x-2"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back</span>
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">🏢 Departments</h1>
              <p className="text-gray-600 dark:text-gray-400">Manage organizational departments and structure</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" onClick={handleReports}>
              <BarChart3 className="h-4 w-4 mr-2" />
              Reports
            </Button>
            <Link href="/hr/departments/create">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                <Plus className="h-4 w-4 mr-2" />
                Add Department
              </Button>
            </Link>
          </div>
        </div>

        {/* Department Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {departmentStats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <Card key={index} className="hover:shadow-lg transition-all duration-200 border-0 shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`p-3 rounded-full ${stat.bgColor}`}>
                        <Icon className={`h-6 w-6 ${stat.color}`} />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{stat.title}</p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`text-xs font-medium ${
                        stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {stat.change}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Search and Filters */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Filter className="h-5 w-5 mr-2" />
              Search & Filters
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search departments..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div>
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                >
                  <option>All Status</option>
                  <option>Active</option>
                  <option>Inactive</option>
                  <option>Pending</option>
                </select>
              </div>
              <div>
                <Button 
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                  onClick={() => {
                    // Filters are already applied automatically, this button can reset filters
                    setSearchTerm('')
                    setSelectedStatus('All Status')
                  }}
                >
                  Reset Filters
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Departments Grid */}
        {loading ? (
          <div className="flex justify-center items-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {paginatedDepartments.map((dept) => (
            <Card key={dept.id} className="hover:shadow-lg transition-all duration-200 border-0 shadow-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <Building2 className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">{dept.name || 'Unnamed Department'}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{dept.code || 'N/A'}</p>
                    </div>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={(e) => handleMoreOptions(dept.id, e)}
                  >
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Manager</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{dept.manager || dept.managerName || 'Not assigned'}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Employees</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{dept.employees || 0}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Budget</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{dept.budget || 'N/A'}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Status</span>
                    {getStatusBadge(dept.status || 'Active')}
                  </div>
                  <div className="flex items-center space-x-1 text-sm text-gray-600 dark:text-gray-400">
                    <MapPin className="h-4 w-4" />
                    <span>{dept.location || 'N/A'}</span>
                  </div>
                  <div className="flex items-center space-x-1 text-sm text-gray-600 dark:text-gray-400">
                    <Phone className="h-4 w-4" />
                    <span>{dept.phone || 'N/A'}</span>
                  </div>
                  <div className="flex items-center space-x-1 text-sm text-gray-600 dark:text-gray-400">
                    <Mail className="h-4 w-4" />
                    <span>{dept.email || 'N/A'}</span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{dept.description || 'No description'}</p>
                  <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                    <div className="flex items-center space-x-2">
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => handleView(dept.id)}
                        title="View Department"
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Link href={`/hr/departments/${dept.id}/edit`}>
                        <Button variant="ghost" size="sm" title="Edit Department">
                          <Edit className="h-4 w-4" />
                        </Button>
                      </Link>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="text-red-600 hover:text-red-700"
                        onClick={() => handleDelete(dept.id, dept.name)}
                        title="Delete Department"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      {dept.established ? `Est. ${dept.established}` : ''}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            ))}
          </div>
        )}

        {/* Department List View */}
        {!loading && (
          <>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Building2 className="h-5 w-5 mr-2" />
                  All Departments
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200 dark:border-gray-700">
                        <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Department</th>
                        <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Manager</th>
                        <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Employees</th>
                        <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Budget</th>
                        <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Status</th>
                        <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Location</th>
                        <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {paginatedDepartments.map((dept) => (
                        <tr key={dept.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                          <td className="p-4">
                            <div className="flex items-center space-x-3">
                              <Building2 className="h-5 w-5 text-blue-600" />
                              <div>
                                <p className="font-medium text-gray-900 dark:text-white">{dept.name}</p>
                                <p className="text-sm text-gray-600 dark:text-gray-400">{dept.code}</p>
                              </div>
                            </div>
                          </td>
                          <td className="p-4">
                            <div className="flex items-center space-x-2">
                              <User className="h-4 w-4 text-gray-500" />
                              <span className="text-gray-900 dark:text-white">{dept.manager || dept.managerName || 'Not assigned'}</span>
                            </div>
                          </td>
                          <td className="p-4 text-gray-600 dark:text-gray-400">{dept.employees || 0}</td>
                          <td className="p-4 text-gray-600 dark:text-gray-400">{dept.budget || 'N/A'}</td>
                          <td className="p-4">{getStatusBadge(dept.status || 'Active')}</td>
                          <td className="p-4">
                            <div className="flex items-center space-x-1 text-gray-600 dark:text-gray-400">
                              <MapPin className="h-4 w-4" />
                              <span className="text-sm">{dept.location || 'N/A'}</span>
                            </div>
                          </td>
                          <td className="p-4">
                            <div className="flex items-center space-x-2">
                              <Button 
                                variant="ghost" 
                                size="sm"
                                onClick={() => handleView(dept.id)}
                                title="View Department"
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Link href={`/hr/departments/${dept.id}/edit`}>
                                <Button variant="ghost" size="sm" title="Edit Department">
                                  <Edit className="h-4 w-4" />
                                </Button>
                              </Link>
                              <Button 
                                variant="ghost" 
                                size="sm" 
                                className="text-red-600 hover:text-red-700"
                                onClick={() => handleDelete(dept.id, dept.name)}
                                title="Delete Department"
                              >
                                <Trash2 className="h-4 w-4" />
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

            {/* Pagination */}
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Showing {startIndex + 1}-{Math.min(endIndex, filteredDepartments.length)} of {filteredDepartments.length} departments
                  </p>
                  <div className="flex items-center space-x-2">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      disabled={currentPage === 1}
                      onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                    >
                      <ChevronLeft className="h-4 w-4" />
                      Previous
                    </Button>
                    <div className="flex space-x-1">
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                        <Button
                          key={page}
                          variant="outline"
                          size="sm"
                          className={currentPage === page ? 'bg-blue-600 text-white' : ''}
                          onClick={() => setCurrentPage(page)}
                        >
                          {page}
                        </Button>
                      ))}
                    </div>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      disabled={currentPage === totalPages}
                      onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                    >
                      Next
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </AppLayout>
  )
}
