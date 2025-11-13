'use client';

import React, { useState } from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  UserPlus,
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
  TrendingDown,
  Star,
  Target,
  DollarSign,
  Clock,
  CheckCircle,
  AlertTriangle,
  XCircle
} from 'lucide-react';

export default function LeadsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All Status');
  const [selectedSource, setSelectedSource] = useState('All Sources');

  const leads = [
    {
      id: 'LEAD001',
      name: 'John Smith',
      company: 'ABC Corporation',
      email: 'john@abc.com',
      phone: '+1 (555) 123-4567',
      status: 'New',
      source: 'Website',
      score: 85,
      value: 50000,
      assignedTo: 'Sarah Johnson',
      createdDate: '2024-01-15',
      lastContact: '2024-01-15',
      nextFollowUp: '2024-01-20',
      notes: 'Interested in enterprise solution'
    },
    {
      id: 'LEAD002',
      name: 'Emily Davis',
      company: 'XYZ Ltd',
      email: 'emily@xyz.com',
      phone: '+1 (555) 234-5678',
      status: 'Qualified',
      source: 'Referral',
      score: 92,
      value: 75000,
      assignedTo: 'Mike Wilson',
      createdDate: '2024-01-14',
      lastContact: '2024-01-16',
      nextFollowUp: '2024-01-18',
      notes: 'High priority lead, decision maker'
    },
    {
      id: 'LEAD003',
      name: 'Robert Brown',
      company: 'Tech Solutions Inc',
      email: 'robert@tech.com',
      phone: '+1 (555) 345-6789',
      status: 'Contacted',
      source: 'Cold Call',
      score: 78,
      value: 30000,
      assignedTo: 'David Lee',
      createdDate: '2024-01-13',
      lastContact: '2024-01-17',
      nextFollowUp: '2024-01-22',
      notes: 'Initial contact made, scheduling demo'
    },
    {
      id: 'LEAD004',
      name: 'Lisa Wilson',
      company: 'Global Enterprises',
      email: 'lisa@global.com',
      phone: '+1 (555) 456-7890',
      status: 'Nurturing',
      source: 'Email Campaign',
      score: 65,
      value: 40000,
      assignedTo: 'Jennifer Davis',
      createdDate: '2024-01-12',
      lastContact: '2024-01-15',
      nextFollowUp: '2024-01-25',
      notes: 'Long-term prospect, needs nurturing'
    },
    {
      id: 'LEAD005',
      name: 'Michael Johnson',
      company: 'Startup Co',
      email: 'michael@startup.com',
      phone: '+1 (555) 567-8901',
      status: 'Converted',
      source: 'Social Media',
      score: 95,
      value: 60000,
      assignedTo: 'Sarah Johnson',
      createdDate: '2024-01-10',
      lastContact: '2024-01-18',
      nextFollowUp: null,
      notes: 'Successfully converted to customer'
    }
  ];

  const leadStats = [
    {
      title: 'Total Leads',
      value: '245',
      change: '+12.5%',
      changeType: 'positive',
      icon: UserPlus,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      title: 'New Leads',
      value: '45',
      change: '+8.2%',
      changeType: 'positive',
      icon: Clock,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    },
    {
      title: 'Qualified Leads',
      value: '89',
      change: '+15.3%',
      changeType: 'positive',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      title: 'Conversion Rate',
      value: '12.5%',
      change: '+2.1%',
      changeType: 'positive',
      icon: Target,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'New':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400">🆕 New</Badge>;
      case 'Qualified':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">✅ Qualified</Badge>;
      case 'Contacted':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400">📞 Contacted</Badge>;
      case 'Nurturing':
        return <Badge className="bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400">🌱 Nurturing</Badge>;
      case 'Converted':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">🎉 Converted</Badge>;
      case 'Lost':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400">❌ Lost</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getSourceBadge = (source: string) => {
    switch (source) {
      case 'Website':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400">🌐 Website</Badge>;
      case 'Referral':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">👥 Referral</Badge>;
      case 'Cold Call':
        return <Badge className="bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400">📞 Cold Call</Badge>;
      case 'Email Campaign':
        return <Badge className="bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400">📧 Email</Badge>;
      case 'Social Media':
        return <Badge className="bg-pink-100 text-pink-800 dark:bg-pink-900/20 dark:text-pink-400">📱 Social</Badge>;
      default:
        return <Badge variant="secondary">{source}</Badge>;
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 70) return 'text-yellow-600';
    if (score >= 50) return 'text-orange-600';
    return 'text-red-600';
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">🎯 Leads</h1>
            <p className="text-gray-600 dark:text-gray-400">Manage and track potential customers</p>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline">
              <BarChart3 className="h-4 w-4 mr-2" />
              Reports
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              <Plus className="h-4 w-4 mr-2" />
              Add Lead
            </Button>
          </div>
        </div>

        {/* Lead Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {leadStats.map((stat, index) => {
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
                  placeholder="Search leads..."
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
                  <option>New</option>
                  <option>Qualified</option>
                  <option>Contacted</option>
                  <option>Nurturing</option>
                  <option>Converted</option>
                  <option>Lost</option>
                </select>
              </div>
              <div>
                <select
                  value={selectedSource}
                  onChange={(e) => setSelectedSource(e.target.value)}
                  className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                >
                  <option>All Sources</option>
                  <option>Website</option>
                  <option>Referral</option>
                  <option>Cold Call</option>
                  <option>Email Campaign</option>
                  <option>Social Media</option>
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

        {/* Leads Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {leads.map((lead) => (
            <Card key={lead.id} className="hover:shadow-lg transition-all duration-200 border-0 shadow-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <UserPlus className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">{lead.name}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{lead.company}</p>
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
                    <span className="text-sm text-gray-600 dark:text-gray-400">Status</span>
                    {getStatusBadge(lead.status)}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Source</span>
                    {getSourceBadge(lead.source)}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Score</span>
                    <span className={`text-sm font-medium ${getScoreColor(lead.score)}`}>
                      {lead.score}/100
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Value</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      ${lead.value.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Assigned To</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{lead.assignedTo}</span>
                  </div>
                  <div className="flex items-center space-x-1 text-sm text-gray-600 dark:text-gray-400">
                    <Mail className="h-4 w-4" />
                    <span>{lead.email}</span>
                  </div>
                  <div className="flex items-center space-x-1 text-sm text-gray-600 dark:text-gray-400">
                    <Phone className="h-4 w-4" />
                    <span>{lead.phone}</span>
                  </div>
                  <div className="flex items-center space-x-1 text-sm text-gray-600 dark:text-gray-400">
                    <Calendar className="h-4 w-4" />
                    <span>Created: {lead.createdDate}</span>
                  </div>
                  {lead.nextFollowUp && (
                    <div className="flex items-center space-x-1 text-sm text-gray-600 dark:text-gray-400">
                      <Clock className="h-4 w-4" />
                      <span>Next: {lead.nextFollowUp}</span>
                    </div>
                  )}
                  <p className="text-sm text-gray-600 dark:text-gray-400">{lead.notes}</p>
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
                      ID: {lead.id}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Leads List View */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <UserPlus className="h-5 w-5 mr-2" />
              All Leads
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Lead</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Company</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Status</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Source</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Score</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Value</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Assigned To</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Created</th>
                    <th className="text-left p-4 font-medium text-gray-700 dark:text-gray-300">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {leads.map((lead) => (
                    <tr key={lead.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                      <td className="p-4">
                        <div className="flex items-center space-x-3">
                          <UserPlus className="h-5 w-5 text-blue-600" />
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">{lead.name}</p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">ID: {lead.id}</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 text-gray-600 dark:text-gray-400">{lead.company}</td>
                      <td className="p-4">{getStatusBadge(lead.status)}</td>
                      <td className="p-4">{getSourceBadge(lead.source)}</td>
                      <td className="p-4">
                        <span className={`font-medium ${getScoreColor(lead.score)}`}>
                          {lead.score}/100
                        </span>
                      </td>
                      <td className="p-4 text-gray-600 dark:text-gray-400">
                        ${lead.value.toLocaleString()}
                      </td>
                      <td className="p-4">
                        <div className="flex items-center space-x-2">
                          <User className="h-4 w-4 text-gray-500" />
                          <span className="text-gray-900 dark:text-white">{lead.assignedTo}</span>
                        </div>
                      </td>
                      <td className="p-4 text-gray-600 dark:text-gray-400">{lead.createdDate}</td>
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
                Showing 1-5 of 5 leads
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
