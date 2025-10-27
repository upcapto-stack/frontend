'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Building2, 
  Search, 
  Plus, 
  Filter, 
  Download, 
  Edit, 
  Trash2, 
  Eye,
  TrendingUp,
  Users,
  DollarSign,
  Calendar
} from 'lucide-react';

export default function CompaniesManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const companies = [
    {
      id: '001',
      name: 'TechCorp Solutions',
      industry: 'Technology',
      users: 150,
      revenue: '₹50M',
      status: 'Active',
      joinDate: '2023-01-15',
      lastActive: '2024-01-10',
      plan: 'Enterprise',
      location: 'Mumbai, India'
    },
    {
      id: '002',
      name: 'RetailCo Stores',
      industry: 'Retail',
      users: 75,
      revenue: '₹25M',
      status: 'Active',
      joinDate: '2023-03-20',
      lastActive: '2024-01-09',
      plan: 'Professional',
      location: 'Delhi, India'
    },
    {
      id: '003',
      name: 'ServiceLtd Group',
      industry: 'Services',
      users: 200,
      revenue: '₹75M',
      status: 'Active',
      joinDate: '2022-11-10',
      lastActive: '2024-01-11',
      plan: 'Enterprise',
      location: 'Bangalore, India'
    },
    {
      id: '004',
      name: 'ManufacturingCo',
      industry: 'Manufacturing',
      users: 120,
      revenue: '₹40M',
      status: 'Trial',
      joinDate: '2024-01-01',
      lastActive: '2024-01-11',
      plan: 'Trial',
      location: 'Chennai, India'
    },
    {
      id: '005',
      name: 'HealthcarePlus',
      industry: 'Healthcare',
      users: 80,
      revenue: '₹30M',
      status: 'Active',
      joinDate: '2023-06-15',
      lastActive: '2024-01-10',
      plan: 'Professional',
      location: 'Pune, India'
    }
  ];

  const filteredCompanies = companies.filter(company => {
    const matchesSearch = company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         company.industry.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || company.status.toLowerCase() === filterStatus.toLowerCase();
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">🏢 Company Management</h1>
          <p className="text-gray-600 mt-2">Manage all companies and their settings</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-800">Total Companies</CardTitle>
              <Building2 className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">25</div>
              <p className="text-xs text-green-600">+3 this month</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-green-800">Active Companies</CardTitle>
              <TrendingUp className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">22</div>
              <p className="text-xs text-green-600">88% active rate</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-purple-800">Total Users</CardTitle>
              <Users className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">1,250</div>
              <p className="text-xs text-green-600">+45 this week</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-orange-800">Total Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">₹2.1M</div>
              <p className="text-xs text-green-600">+12% growth</p>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Search & Filter Companies</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search companies..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="trial">Trial</option>
                  <option value="suspended">Suspended</option>
                </select>
                <Button variant="outline" className="flex items-center gap-2">
                  <Filter className="h-4 w-4" />
                  More Filters
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Companies Table */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>Companies List</CardTitle>
                <CardDescription>Manage all companies in the platform</CardDescription>
              </div>
              <div className="flex gap-2">
                <Button className="flex items-center gap-2">
                  <Plus className="h-4 w-4" />
                  Add Company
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
                    <th className="text-left p-3 font-semibold">Company</th>
                    <th className="text-left p-3 font-semibold">Industry</th>
                    <th className="text-left p-3 font-semibold">Users</th>
                    <th className="text-left p-3 font-semibold">Revenue</th>
                    <th className="text-left p-3 font-semibold">Plan</th>
                    <th className="text-left p-3 font-semibold">Status</th>
                    <th className="text-left p-3 font-semibold">Last Active</th>
                    <th className="text-left p-3 font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCompanies.map((company) => (
                    <tr key={company.id} className="border-b hover:bg-gray-50">
                      <td className="p-3 font-mono text-sm">{company.id}</td>
                      <td className="p-3">
                        <div>
                          <div className="font-medium">{company.name}</div>
                          <div className="text-sm text-gray-500">{company.location}</div>
                        </div>
                      </td>
                      <td className="p-3">
                        <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                          {company.industry}
                        </Badge>
                      </td>
                      <td className="p-3">
                        <div className="flex items-center gap-1">
                          <Users className="h-4 w-4 text-gray-400" />
                          {company.users}
                        </div>
                      </td>
                      <td className="p-3 text-green-600 font-semibold">{company.revenue}</td>
                      <td className="p-3">
                        <Badge variant="outline" className="bg-purple-100 text-purple-800">
                          {company.plan}
                        </Badge>
                      </td>
                      <td className="p-3">
                        <Badge 
                          variant="secondary" 
                          className={
                            company.status === 'Active' 
                              ? 'bg-green-100 text-green-800' 
                              : company.status === 'Trial'
                              ? 'bg-yellow-100 text-yellow-800'
                              : 'bg-red-100 text-red-800'
                          }
                        >
                          {company.status}
                        </Badge>
                      </td>
                      <td className="p-3 text-sm text-gray-600">{company.lastActive}</td>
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
              <Building2 className="h-12 w-12 mx-auto text-blue-600 mb-2" />
              <CardTitle className="text-lg">Add New Company</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <Button className="w-full">Create Company</Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader className="text-center">
              <TrendingUp className="h-12 w-12 mx-auto text-green-600 mb-2" />
              <CardTitle className="text-lg">Company Analytics</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <Button className="w-full" variant="outline">View Analytics</Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader className="text-center">
              <Calendar className="h-12 w-12 mx-auto text-purple-600 mb-2" />
              <CardTitle className="text-lg">Bulk Operations</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <Button className="w-full" variant="outline">Bulk Actions</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
