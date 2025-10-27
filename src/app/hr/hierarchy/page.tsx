'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Users, 
  UserPlus, 
  Search, 
  Filter, 
  MoreHorizontal,
  Crown,
  Building,
  User,
  Mail,
  Phone,
  MapPin
} from 'lucide-react';

export default function HRHierarchy() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('all');

  const departments = [
    { id: 'all', name: 'All Departments' },
    { id: 'engineering', name: 'Engineering' },
    { id: 'sales', name: 'Sales' },
    { id: 'marketing', name: 'Marketing' },
    { id: 'finance', name: 'Finance' },
    { id: 'hr', name: 'Human Resources' }
  ];

  const hierarchyData = [
    {
      id: 1,
      name: 'Sarah Johnson',
      position: 'CEO',
      department: 'Executive',
      level: 1,
      email: 'sarah.johnson@company.com',
      phone: '+1 (555) 123-4567',
      location: 'New York',
      avatar: '/avatars/sarah.jpg',
      directReports: 5,
      totalTeam: 2847
    },
    {
      id: 2,
      name: 'Michael Chen',
      position: 'CTO',
      department: 'Engineering',
      level: 2,
      email: 'michael.chen@company.com',
      phone: '+1 (555) 234-5678',
      location: 'San Francisco',
      avatar: '/avatars/michael.jpg',
      directReports: 8,
      totalTeam: 450,
      manager: 'Sarah Johnson'
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      position: 'VP of Sales',
      department: 'Sales',
      level: 2,
      email: 'emily.rodriguez@company.com',
      phone: '+1 (555) 345-6789',
      location: 'Chicago',
      avatar: '/avatars/emily.jpg',
      directReports: 12,
      totalTeam: 320,
      manager: 'Sarah Johnson'
    },
    {
      id: 4,
      name: 'David Kim',
      position: 'Engineering Manager',
      department: 'Engineering',
      level: 3,
      email: 'david.kim@company.com',
      phone: '+1 (555) 456-7890',
      location: 'San Francisco',
      avatar: '/avatars/david.jpg',
      directReports: 15,
      totalTeam: 150,
      manager: 'Michael Chen'
    },
    {
      id: 5,
      name: 'Lisa Wang',
      position: 'Senior Developer',
      department: 'Engineering',
      level: 4,
      email: 'lisa.wang@company.com',
      phone: '+1 (555) 567-8901',
      location: 'San Francisco',
      avatar: '/avatars/lisa.jpg',
      directReports: 3,
      totalTeam: 8,
      manager: 'David Kim'
    }
  ];

  const filteredHierarchy = hierarchyData.filter(person => {
    const matchesSearch = person.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         person.position.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         person.department.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = selectedDepartment === 'all' || person.department.toLowerCase() === selectedDepartment;
    return matchesSearch && matchesDepartment;
  });

  const getLevelColor = (level: number) => {
    switch (level) {
      case 1: return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      case 2: return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200';
      case 3: return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 4: return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Organization Hierarchy</h1>
            <p className="text-gray-600 dark:text-gray-400">
              View and manage the organizational structure
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Button>
              <UserPlus className="mr-2 h-4 w-4" />
              Add Employee
            </Button>
            <Button variant="outline">
              <Filter className="mr-2 h-4 w-4" />
              Export
            </Button>
          </div>
        </div>

        {/* Filters */}
        <Card className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search by name, position, or department..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <select
                value={selectedDepartment}
                onChange={(e) => setSelectedDepartment(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {departments.map((dept) => (
                  <option key={dept.id} value={dept.id}>
                    {dept.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </Card>

        {/* Hierarchy Tree */}
        <div className="space-y-4">
          {filteredHierarchy.map((person) => (
            <Card key={person.id} className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <div className="w-16 h-16 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center">
                      <User className="h-8 w-8 text-gray-500" />
                    </div>
                    {person.level === 1 && (
                      <Crown className="absolute -top-1 -right-1 h-6 w-6 text-yellow-500" />
                    )}
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className="text-lg font-semibold">{person.name}</h3>
                      <Badge className={getLevelColor(person.level)}>
                        Level {person.level}
                      </Badge>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400">{person.position}</p>
                    <p className="text-sm text-gray-500">{person.department}</p>
                    {person.manager && (
                      <p className="text-xs text-gray-400">Reports to: {person.manager}</p>
                    )}
                  </div>
                </div>
                <div className="flex items-center space-x-6">
                  <div className="text-center">
                    <p className="text-2xl font-bold">{person.directReports}</p>
                    <p className="text-xs text-gray-500">Direct Reports</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold">{person.totalTeam}</p>
                    <p className="text-xs text-gray-500">Total Team</p>
                  </div>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm">
                      <Mail className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Phone className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <Mail className="h-4 w-4 text-gray-400" />
                    <span>{person.email}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Phone className="h-4 w-4 text-gray-400" />
                    <span>{person.phone}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MapPin className="h-4 w-4 text-gray-400" />
                    <span>{person.location}</span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Organization Chart Visualization */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Organization Chart</h3>
            <Button variant="outline" size="sm">View Full Chart</Button>
          </div>
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-8 text-center">
            <Building className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">Interactive organization chart visualization</p>
            <p className="text-sm text-gray-400 mt-2">Click to expand and explore the hierarchy</p>
          </div>
        </Card>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="p-6 text-center">
            <Users className="h-8 w-8 text-blue-500 mx-auto mb-2" />
            <p className="text-2xl font-bold">2,847</p>
            <p className="text-sm text-gray-500">Total Employees</p>
          </Card>
          <Card className="p-6 text-center">
            <Building className="h-8 w-8 text-green-500 mx-auto mb-2" />
            <p className="text-2xl font-bold">6</p>
            <p className="text-sm text-gray-500">Departments</p>
          </Card>
          <Card className="p-6 text-center">
            <Crown className="h-8 w-8 text-yellow-500 mx-auto mb-2" />
            <p className="text-2xl font-bold">1</p>
            <p className="text-sm text-gray-500">CEO</p>
          </Card>
          <Card className="p-6 text-center">
            <User className="h-8 w-8 text-purple-500 mx-auto mb-2" />
            <p className="text-2xl font-bold">4.2</p>
            <p className="text-sm text-gray-500">Avg. Levels</p>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}
