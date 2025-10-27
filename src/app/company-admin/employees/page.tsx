'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Users, 
  Search, 
  Plus, 
  Filter, 
  Download, 
  Edit, 
  Trash2, 
  Eye,
  UserCheck,
  UserX,
  Mail,
  Phone,
  Calendar,
  Building2,
  MapPin,
  Clock,
  Award
} from 'lucide-react';

export default function EmployeeManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDepartment, setFilterDepartment] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  const employees = [
    {
      id: 'E001',
      name: 'John Smith',
      email: 'john.smith@company.com',
      phone: '+91 98765 43210',
      department: 'Sales',
      position: 'Sales Manager',
      status: 'Active',
      joinDate: '2023-01-15',
      salary: '₹75,000',
      location: 'Mumbai',
      attendance: '98%',
      performance: 'A+'
    },
    {
      id: 'E002',
      name: 'Sarah Johnson',
      email: 'sarah.johnson@company.com',
      phone: '+91 98765 43211',
      department: 'HR',
      position: 'HR Manager',
      status: 'Active',
      joinDate: '2023-03-20',
      salary: '₹65,000',
      location: 'Delhi',
      attendance: '95%',
      performance: 'A'
    },
    {
      id: 'E003',
      name: 'Mike Chen',
      email: 'mike.chen@company.com',
      phone: '+91 98765 43212',
      department: 'IT',
      position: 'Software Developer',
      status: 'Active',
      joinDate: '2023-06-10',
      salary: '₹55,000',
      location: 'Bangalore',
      attendance: '100%',
      performance: 'A+'
    },
    {
      id: 'E004',
      name: 'Emily Davis',
      email: 'emily.davis@company.com',
      phone: '+91 98765 43213',
      department: 'Finance',
      position: 'Accountant',
      status: 'On Leave',
      joinDate: '2023-08-15',
      salary: '₹45,000',
      location: 'Chennai',
      attendance: '92%',
      performance: 'B+'
    },
    {
      id: 'E005',
      name: 'David Wilson',
      email: 'david.wilson@company.com',
      phone: '+91 98765 43214',
      department: 'Operations',
      position: 'Operations Manager',
      status: 'Active',
      joinDate: '2024-01-01',
      salary: '₹70,000',
      location: 'Pune',
      attendance: '97%',
      performance: 'A'
    }
  ];

  const filteredEmployees = employees.filter(employee => {
    const matchesSearch = employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         employee.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         employee.department.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = filterDepartment === 'all' || employee.department.toLowerCase() === filterDepartment.toLowerCase();
    const matchesStatus = filterStatus === 'all' || employee.status.toLowerCase() === filterStatus.toLowerCase();
    return matchesSearch && matchesDepartment && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active':
        return 'bg-green-100 text-green-800';
      case 'On Leave':
        return 'bg-yellow-100 text-yellow-800';
      case 'Inactive':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getPerformanceColor = (performance: string) => {
    switch (performance) {
      case 'A+':
        return 'bg-green-100 text-green-800';
      case 'A':
        return 'bg-blue-100 text-blue-800';
      case 'B+':
        return 'bg-yellow-100 text-yellow-800';
      case 'B':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">👥 Employee Management</h1>
          <p className="text-gray-600 mt-2">Manage all employees and their information</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-800">Total Employees</CardTitle>
              <Users className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">150</div>
              <p className="text-xs text-green-600">+5 this month</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-green-800">Active Employees</CardTitle>
              <UserCheck className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">145</div>
              <p className="text-xs text-green-600">96.7% active rate</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-purple-800">Average Attendance</CardTitle>
              <Clock className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">96.4%</div>
              <p className="text-xs text-green-600">Excellent attendance</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-orange-800">On Leave</CardTitle>
              <UserX className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">5</div>
              <p className="text-xs text-orange-600">3.3% on leave</p>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Search & Filter Employees</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search employees by name, email, or department..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <select
                  value={filterDepartment}
                  onChange={(e) => setFilterDepartment(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Departments</option>
                  <option value="sales">Sales</option>
                  <option value="hr">HR</option>
                  <option value="it">IT</option>
                  <option value="finance">Finance</option>
                  <option value="operations">Operations</option>
                </select>
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="on leave">On Leave</option>
                  <option value="inactive">Inactive</option>
                </select>
                <Button variant="outline" className="flex items-center gap-2">
                  <Filter className="h-4 w-4" />
                  More Filters
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Employees Table */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>Employees List</CardTitle>
                <CardDescription>Manage all employees in the company</CardDescription>
              </div>
              <div className="flex gap-2">
                <Button className="flex items-center gap-2">
                  <Plus className="h-4 w-4" />
                  Add Employee
                </Button>
                <Button variant="outline" className="flex items-center gap-2">
                  <Download className="h-4 w-4" />
                  Export
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b bg-gray-50">
                    <th className="text-left p-3 font-semibold">ID</th>
                    <th className="text-left p-3 font-semibold">Employee</th>
                    <th className="text-left p-3 font-semibold">Department</th>
                    <th className="text-left p-3 font-semibold">Position</th>
                    <th className="text-left p-3 font-semibold">Status</th>
                    <th className="text-left p-3 font-semibold">Attendance</th>
                    <th className="text-left p-3 font-semibold">Performance</th>
                    <th className="text-left p-3 font-semibold">Salary</th>
                    <th className="text-left p-3 font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredEmployees.map((employee) => (
                    <tr key={employee.id} className="border-b hover:bg-gray-50">
                      <td className="p-3 font-mono text-sm">{employee.id}</td>
                      <td className="p-3">
                        <div>
                          <div className="font-medium">{employee.name}</div>
                          <div className="text-sm text-gray-500 flex items-center gap-1">
                            <Mail className="h-3 w-3" />
                            {employee.email}
                          </div>
                          <div className="text-sm text-gray-500 flex items-center gap-1">
                            <Phone className="h-3 w-3" />
                            {employee.phone}
                          </div>
                          <div className="text-sm text-gray-500 flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {employee.location}
                          </div>
                        </div>
                      </td>
                      <td className="p-3">
                        <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                          {employee.department}
                        </Badge>
                      </td>
                      <td className="p-3 font-medium">{employee.position}</td>
                      <td className="p-3">
                        <Badge variant="secondary" className={getStatusColor(employee.status)}>
                          {employee.status}
                        </Badge>
                      </td>
                      <td className="p-3">
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4 text-gray-400" />
                          <span className={employee.attendance === '100%' ? 'text-green-600' : 'text-blue-600'}>
                            {employee.attendance}
                          </span>
                        </div>
                      </td>
                      <td className="p-3">
                        <Badge variant="secondary" className={getPerformanceColor(employee.performance)}>
                          {employee.performance}
                        </Badge>
                      </td>
                      <td className="p-3 text-green-600 font-semibold">{employee.salary}</td>
                      <td className="p-3">
                        <div className="flex gap-1">
                          <Button size="sm" variant="outline">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="outline" className="text-red-600 hover:text-red-700">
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

        {/* Quick Actions */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader className="text-center">
              <Users className="h-12 w-12 mx-auto text-blue-600 mb-2" />
              <CardTitle className="text-lg">Add New Employee</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <Button className="w-full">Create Employee</Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader className="text-center">
              <Award className="h-12 w-12 mx-auto text-green-600 mb-2" />
              <CardTitle className="text-lg">Performance Reviews</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <Button className="w-full" variant="outline">Manage Reviews</Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader className="text-center">
              <Building2 className="h-12 w-12 mx-auto text-purple-600 mb-2" />
              <CardTitle className="text-lg">Department Management</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <Button className="w-full" variant="outline">Manage Departments</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
