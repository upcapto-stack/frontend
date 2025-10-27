'use client';

import React, { useState } from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Briefcase,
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
  DollarSign,
  MapPin,
  Phone,
  Mail,
  Settings,
  BarChart3,
  TrendingUp,
  TrendingDown,
  Star,
  Award
} from 'lucide-react';

export default function PositionsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('All Departments');
  const [selectedLevel, setSelectedLevel] = useState('All Levels');

  const positions = [
    {
      id: 'POS001',
      title: 'Software Engineer',
      department: 'Information Technology',
      level: 'Senior',
      type: 'Full-time',
      location: 'Remote',
      salary: '$80,000 - $120,000',
      status: 'Active',
      openings: 3,
      filled: 2,
      manager: 'Mike Wilson',
      requirements: 'Bachelor\'s degree in Computer Science, 3+ years experience',
      description: 'Develop and maintain software applications using modern technologies.'
    },
    {
      id: 'POS002',
      title: 'HR Manager',
      department: 'Human Resources',
      level: 'Manager',
      type: 'Full-time',
      location: 'New York, NY',
      salary: '$70,000 - $90,000',
      status: 'Active',
      openings: 1,
      filled: 1,
      manager: 'Sarah Johnson',
      requirements: 'Master\'s degree in HR, 5+ years experience',
      description: 'Lead HR operations and employee relations.'
    },
    {
      id: 'POS003',
      title: 'Financial Analyst',
      department: 'Finance',
      level: 'Mid-level',
      type: 'Full-time',
      location: 'Chicago, IL',
      salary: '$60,000 - $80,000',
      status: 'Active',
      openings: 2,
      filled: 1,
      manager: 'Lisa Brown',
      requirements: 'Bachelor\'s degree in Finance, 2+ years experience',
      description: 'Analyze financial data and prepare reports.'
    },
    {
      id: 'POS004',
      title: 'Marketing Specialist',
      department: 'Marketing',
      level: 'Mid-level',
      type: 'Full-time',
      location: 'Los Angeles, CA',
      salary: '$50,000 - $70,000',
      status: 'Active',
      openings: 1,
      filled: 0,
      manager: 'David Lee',
      requirements: 'Bachelor\'s degree in Marketing, 2+ years experience',
      description: 'Develop and execute marketing campaigns.'
    },
    {
      id: 'POS005',
      title: 'Sales Representative',
      department: 'Sales',
      level: 'Entry',
      type: 'Full-time',
      location: 'Miami, FL',
      salary: '$40,000 - $60,000',
      status: 'Active',
      openings: 4,
      filled: 2,
      manager: 'Jennifer Davis',
      requirements: 'Bachelor\'s degree, 1+ years experience',
      description: 'Generate leads and close sales deals.'
    }
  ];

  const positionStats = [
    {
      title: 'Total Positions',
      value: '15',
      change: '+3',
      changeType: 'positive',
      icon: Briefcase,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      title: 'Open Positions',
      value: '11',
      change: '+2',
      changeType: 'positive',
      icon: Users,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      title: 'Filled Positions',
      value: '6',
      change: '+1',
      changeType: 'positive',
      icon: Award,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      title: 'Avg. Salary',
      value: '$65K',
      change: '+8%',
      changeType: 'positive',
      icon: DollarSign,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">✅ Active</Badge>;
      case 'Inactive':
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400">⏸️ Inactive</Badge>;
      case 'Closed':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400">❌ Closed</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getLevelBadge = (level: string) => {
    switch (level) {
      case 'Senior':
        return <Badge className="bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400">👑 Senior</Badge>;
      case 'Manager':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400">👔 Manager</Badge>;
      case 'Mid-level':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">⭐ Mid-level</Badge>;
      case 'Entry':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400">🌱 Entry</Badge>;
      default:
        return <Badge variant="secondary">{level}</Badge>;
    }
  };

  const getTypeBadge = (type: string) => {
    switch (type) {
      case 'Full-time':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">💼 Full-time</Badge>;
      case 'Part-time':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400">⏰ Part-time</Badge>;
      case 'Contract':
        return <Badge className="bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400">📋 Contract</Badge>;
      case 'Internship':
        return <Badge className="bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400">🎓 Internship</Badge>;
      default:
        return <Badge variant="secondary">{type}</Badge>;
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">💼 Positions</h1>
            <p className="text-gray-600 dark:text-gray-400">Manage job positions and openings</p>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline">
              <BarChart3 className="h-4 w-4 mr-2" />
              Reports
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              <Plus className="h-4 w-4 mr-2" />
              Add Position
            </Button>
          </div>
        </div>

        {/* Position Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {positionStats.map((stat, index) => {
            const Icon = stat.icon;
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
            );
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
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search positions..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div>
                <select
                  value={selectedDepartment}
                  onChange={(e) => setSelectedDepartment(e.target.value)}
                  className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                >
                  <option>All Departments</option>
                  <option>Human Resources</option>
                  <option>Information Technology</option>
                  <option>Finance</option>
                  <option>Marketing</option>
                  <option>Sales</option>
                </select>
              </div>
              <div>
                <select
                  value={selectedLevel}
                  onChange={(e) => setSelectedLevel(e.target.value)}
                  className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                >
                  <option>All Levels</option>
                  <option>Senior</option>
                  <option>Manager</option>
                  <option>Mid-level</option>
                  <option>Entry</option>
                </select>
              </div>
              <div>
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                  Apply Filters
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Positions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {positions.map((position) => (
            <Card key={position.id} className="hover:shadow-lg transition-all duration-200 border-0 shadow-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <Briefcase className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">{position.title}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{position.department}</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Level</span>
                    {getLevelBadge(position.level)}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Type</span>
                    {getTypeBadge(position.type)}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Location</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{position.location}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Salary</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{position.salary}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Openings</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      {position.filled}/{position.openings} filled
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Status</span>
                    {getStatusBadge(position.status)}
                  </div>
                  <div className="flex items-center space-x-1 text-sm text-gray-600 dark:text-gray-400">
                    <User className="h-4 w-4" />
                    <span>Manager: {position.manager}</span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{position.description}</p>
                  <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                    <div className="flex items-center space-x-2">
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      ID: {position.id}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Positions List View */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Briefcase className="h-5 w-5 mr-2" />
              All Positions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Position</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Department</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Level</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Type</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Location</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Salary</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Openings</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Status</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {positions.map((position) => (
                    <tr key={position.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                      <td className="p-4">
                        <div className="flex items-center space-x-3">
                          <Briefcase className="h-5 w-5 text-blue-600" />
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">{position.title}</p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">ID: {position.id}</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 text-gray-600 dark:text-gray-400">{position.department}</td>
                      <td className="p-4">{getLevelBadge(position.level)}</td>
                      <td className="p-4">{getTypeBadge(position.type)}</td>
                      <td className="p-4 text-gray-600 dark:text-gray-400">{position.location}</td>
                      <td className="p-4 text-gray-600 dark:text-gray-400">{position.salary}</td>
                      <td className="p-4 text-gray-600 dark:text-gray-400">
                        {position.filled}/{position.openings}
                      </td>
                      <td className="p-4">{getStatusBadge(position.status)}</td>
                      <td className="p-4">
                        <div className="flex items-center space-x-2">
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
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
                Showing 1-5 of 5 positions
              </p>
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm">
                  <ChevronLeft className="h-4 w-4" />
                  Previous
                </Button>
                <div className="flex space-x-1">
                  <Button variant="outline" size="sm" className="bg-blue-600 text-white">1</Button>
                </div>
                <Button variant="outline" size="sm">
                  Next
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
