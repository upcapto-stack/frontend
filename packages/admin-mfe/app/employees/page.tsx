'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Users, 
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  Eye, 
  Mail, 
  Phone, 
  Building2,
  Calendar,
  DollarSign,
  Filter
} from 'lucide-react'

export default function EmployeesList() {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState('')
  const [filterDepartment, setFilterDepartment] = useState('all')

  // Mock employee data
  const employees = [
    {
      id: 1,
      firstName: 'Rajesh',
      lastName: 'Kumar',
      email: 'rajesh.kumar@company.com',
      phone: '+91 98765 43210',
      department: 'Engineering',
      position: 'Senior Developer',
      startDate: '2022-01-15',
      salary: '₹85,000',
      status: 'active'
    },
    {
      id: 2,
      firstName: 'Priya',
      lastName: 'Sharma',
      email: 'priya.sharma@company.com',
      phone: '+91 98765 43211',
      department: 'Marketing',
      position: 'Marketing Manager',
      startDate: '2021-06-01',
      salary: '₹75,000',
      status: 'active'
    },
    {
      id: 3,
      firstName: 'Vikram',
      lastName: 'Singh',
      email: 'vikram.singh@company.com',
      phone: '+91 98765 43212',
      department: 'Sales',
      position: 'Sales Representative',
      startDate: '2023-03-10',
      salary: '₹60,000',
      status: 'active'
    },
    {
      id: 4,
      firstName: 'Anjali',
      lastName: 'Patel',
      email: 'anjali.patel@company.com',
      phone: '+91 98765 43213',
      department: 'HR',
      position: 'HR Specialist',
      startDate: '2022-09-15',
      salary: '₹65,000',
      status: 'active'
    },
    {
      id: 5,
      firstName: 'Amit',
      lastName: 'Verma',
      email: 'amit.verma@company.com',
      phone: '+91 98765 43214',
      department: 'Finance',
      position: 'Financial Analyst',
      startDate: '2023-01-20',
      salary: '₹70,000',
      status: 'active'
    }
  ]

  const departments = ['all', 'Engineering', 'Marketing', 'Sales', 'HR', 'Finance']

  const filteredEmployees = employees.filter(employee => {
    const matchesSearch = 
      employee.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.position.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesDepartment = filterDepartment === 'all' || employee.department === filterDepartment
    
    return matchesSearch && matchesDepartment
  })

  const handleEdit = (employeeId: number) => {
    router.push(`/employees/${employeeId}/edit`)
  }

  const handleView = (employeeId: number) => {
    router.push(`/employees/${employeeId}`)
  }

  const handleDelete = (employeeId: number) => {
    if (confirm('Are you sure you want to delete this employee?')) {
      // Handle delete logic here
      alert('Employee deleted successfully!')
    }
  }

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 p-6">
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center">
                <Users className="h-8 w-8 mr-3 text-blue-600" />
                Employees
              </h1>
              <p className="text-gray-600 dark:text-gray-300">Manage your organization&apos;s employees</p>
            </div>
            <Button 
              onClick={() => router.push('/employees/new')}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add New Employee
            </Button>
          </div>

        {/* Search and Filters */}
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-gray-200 dark:border-gray-700 shadow-lg">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search employees..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                  />
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Filter className="h-4 w-4 text-gray-600 dark:text-gray-400" />
                <select
                  value={filterDepartment}
                  onChange={(e) => setFilterDepartment(e.target.value)}
                  className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                >
                  {departments.map(dept => (
                    <option key={dept} value={dept}>
                      {dept === 'all' ? 'All Departments' : dept}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Employees Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEmployees.map((employee) => (
            <Card key={employee.id} className="hover:shadow-xl transition-all duration-200 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-gray-200 dark:border-gray-700 shadow-lg">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-semibold text-sm">
                        {employee.firstName[0]}{employee.lastName[0]}
                      </span>
                    </div>
                    <div>
                      <CardTitle className="text-lg text-gray-900 dark:text-white">
                        {employee.firstName} {employee.lastName}
                      </CardTitle>
                      <CardDescription className="text-gray-600 dark:text-gray-300">{employee.position}</CardDescription>
                    </div>
                  </div>
                  <Badge variant="secondary" className="bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-400 border-green-300 dark:border-green-700">
                    {employee.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-300">
                    <Mail className="h-4 w-4" />
                    <span>{employee.email}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-300">
                    <Phone className="h-4 w-4" />
                    <span>{employee.phone}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-300">
                    <Building2 className="h-4 w-4" />
                    <span>{employee.department}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-300">
                    <Calendar className="h-4 w-4" />
                    <span>Started: {new Date(employee.startDate).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-300">
                    <DollarSign className="h-4 w-4" />
                    <span>{employee.salary}</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between pt-3 border-t">
                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleView(employee.id)}
                      className="flex items-center space-x-1"
                    >
                      <Eye className="h-3 w-3" />
                      <span>View</span>
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEdit(employee.id)}
                      className="flex items-center space-x-1"
                    >
                      <Edit className="h-3 w-3" />
                      <span>Edit</span>
                    </Button>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDelete(employee.id)}
                    className="text-red-400 hover:text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {filteredEmployees.length === 0 && (
          <Card>
            <CardContent className="p-12 text-center">
              <Users className="h-12 w-12 text-gray-200 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">No employees found</h3>
              <p className="text-gray-200 mb-4">
                {searchTerm || filterDepartment !== 'all' 
                  ? 'Try adjusting your search or filter criteria'
                  : 'Get started by adding your first employee'
                }
              </p>
              {!searchTerm && filterDepartment === 'all' && (
                <Button 
                  onClick={() => router.push('/admin/employees/new')}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add First Employee
                </Button>
              )}
            </CardContent>
          </Card>
        )}
        </div>
      </div>
    </AdminLayout>
  )
}