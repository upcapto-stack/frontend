'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { safeFetch } from '@/lib/api-utils'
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

  // Mock data fallback
  const mockDepartments = [
    {
      id: 'DEPT001',
      name: 'Human Resources',
      code: 'HR',
      manager: 'Priya Sharma',
      employees: 25,
      budget: '₹15,00,000',
      status: 'Active',
      location: 'Floor 2, Building A',
      phone: '+91 98765 43210',
      email: 'hr@company.com',
      established: '2020-01-15',
      description: 'Manages all human resource functions including recruitment, training, and employee relations.'
    },
    {
      id: 'DEPT002',
      name: 'Information Technology',
      code: 'IT',
      manager: 'Amit Kumar',
      employees: 18,
      budget: '₹20,00,000',
      status: 'Active',
      location: 'Floor 3, Building A',
      phone: '+91 98765 43211',
      email: 'it@company.com',
      established: '2020-02-01',
      description: 'Handles all technology infrastructure, software development, and technical support.'
    },
    {
      id: 'DEPT003',
      name: 'Finance',
      code: 'FIN',
      manager: 'Vikram Singh',
      employees: 12,
      budget: '₹12,00,000',
      status: 'Active',
      location: 'Floor 1, Building A',
      phone: '+91 98765 43212',
      email: 'finance@company.com',
      established: '2020-01-20',
      description: 'Manages financial planning, accounting, and budget oversight.'
    },
    {
      id: 'DEPT004',
      name: 'Marketing',
      code: 'MKT',
      manager: 'Sneha Reddy',
      employees: 15,
      budget: '₹18,00,000',
      status: 'Active',
      location: 'Floor 4, Building A',
      phone: '+91 98765 43213',
      email: 'marketing@company.com',
      established: '2020-03-01',
      description: 'Handles brand management, advertising, and market research.'
    },
    {
      id: 'DEPT005',
      name: 'Sales',
      code: 'SALES',
      manager: 'Jennifer Davis',
      employees: 22,
      budget: '₹25,00,000',
      status: 'Active',
      location: 'Floor 2, Building B',
      phone: '+91 98765 43214',
      email: 'sales@company.com',
      established: '2020-01-10',
      description: 'Manages customer acquisition, sales processes, and client relationships.'
    }
  ]

  useEffect(() => {
    fetchDepartments()
  }, [])

  const fetchDepartments = async () => {
    try {
      setLoading(true)
      const result = await safeFetch('/api/hr/departments')
      
      if (result.success && result.data) {
        const deptData = Array.isArray(result.data) ? result.data : []
        setDepartments(deptData)
      } else {
        // Fallback to mock data
        setDepartments(mockDepartments)
      }
    } catch (error) {
      console.error('Error fetching departments:', error)
      // Fallback to mock data on error
      setDepartments(mockDepartments)
    } finally {
      setLoading(false)
    }
  }

  const departmentStats = [
    {
      title: 'Total Departments',
      value: '5',
      change: '+1',
      changeType: 'positive',
      icon: Building2,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      title: 'Total Employees',
      value: departments.reduce((sum, dept) => sum + (dept.employees || 0), 0).toString(),
      change: '+8',
      changeType: 'positive',
      icon: Users,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      title: 'Total Budget',
      value: '₹90L',
      change: '+12%',
      changeType: 'positive',
      icon: BarChart3,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      title: 'Avg. Dept Size',
      value: '18.4',
      change: '+2.1',
      changeType: 'positive',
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
    const matchesSearch = dept.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         dept.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         dept.manager.toLowerCase().includes(searchTerm.toLowerCase())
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
        const result = await safeFetch(`/api/hr/departments/${deptId}`, {
          method: 'DELETE'
        })
        
        if (result.success) {
          alert(`Department "${deptName}" deleted successfully!`)
          fetchDepartments() // Refresh the list
        } else {
          alert(result.error || 'Failed to delete department')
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
                      <h3 className="font-semibold text-gray-900 dark:text-white">{dept.name}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{dept.code}</p>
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
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{dept.manager}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Employees</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{dept.employees}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Budget</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{dept.budget}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Status</span>
                    {getStatusBadge(dept.status)}
                  </div>
                  <div className="flex items-center space-x-1 text-sm text-gray-600 dark:text-gray-400">
                    <MapPin className="h-4 w-4" />
                    <span>{dept.location}</span>
                  </div>
                  <div className="flex items-center space-x-1 text-sm text-gray-600 dark:text-gray-400">
                    <Phone className="h-4 w-4" />
                    <span>{dept.phone}</span>
                  </div>
                  <div className="flex items-center space-x-1 text-sm text-gray-600 dark:text-gray-400">
                    <Mail className="h-4 w-4" />
                    <span>{dept.email}</span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{dept.description}</p>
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
                      Est. {dept.established}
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
                              <span className="text-gray-900 dark:text-white">{dept.manager}</span>
                            </div>
                          </td>
                          <td className="p-4 text-gray-600 dark:text-gray-400">{dept.employees}</td>
                          <td className="p-4 text-gray-600 dark:text-gray-400">{dept.budget}</td>
                          <td className="p-4">{getStatusBadge(dept.status)}</td>
                          <td className="p-4">
                            <div className="flex items-center space-x-1 text-gray-600 dark:text-gray-400">
                              <MapPin className="h-4 w-4" />
                              <span className="text-sm">{dept.location}</span>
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
