'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Shield, 
  CheckCircle,
  AlertTriangle,
  Clock,
  TrendingUp,
  Users,
  FileText,
  BarChart3,
  Settings,
  Building,
  Package,
  DollarSign,
  Calendar,
  Activity,
  Eye,
  Edit,
  Trash2
} from 'lucide-react';

export default function CPPCompliance() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('all');

  const complianceItems = [
    {
      id: 1,
      title: 'Employee Enrollment',
      description: 'All employees enrolled in CPP',
      status: 'completed',
      date: '2024-01-15',
      user: 'Admin',
      details: '100% enrollment achieved'
    },
    {
      id: 2,
      title: 'Contribution Processing',
      description: 'Monthly contributions processed on time',
      status: 'completed',
      date: '2024-01-14',
      user: 'System',
      details: 'All contributions processed successfully'
    },
    {
      id: 3,
      title: 'Statement Generation',
      description: 'Quarterly statements generated',
      status: 'completed',
      date: '2024-01-13',
      user: 'Admin',
      details: 'Q4 2023 statements generated'
    },
    {
      id: 4,
      title: 'Transfer Processing',
      description: 'Transfers processed within timeline',
      status: 'completed',
      date: '2024-01-12',
      user: 'System',
      details: 'All transfers processed on time'
    },
    {
      id: 5,
      title: 'Record Keeping',
      description: 'All records maintained as per regulations',
      status: 'completed',
      date: '2024-01-11',
      user: 'Admin',
      details: 'Complete audit trail maintained'
    },
    {
      id: 6,
      title: 'Audit Trail',
      description: 'Complete audit trail maintained',
      status: 'completed',
      date: '2024-01-10',
      user: 'System',
      details: 'All activities logged'
    },
    {
      id: 7,
      title: 'Reporting',
      description: 'All required reports submitted on time',
      status: 'completed',
      date: '2024-01-09',
      user: 'Admin',
      details: 'Monthly reports submitted'
    },
    {
      id: 8,
      title: 'Compliance',
      description: 'All regulatory requirements met',
      status: 'completed',
      date: '2024-01-08',
      user: 'Admin',
      details: 'Full compliance achieved'
    }
  ];

  const auditTrail = [
    {
      id: 1,
      date: '2024-01-15',
      action: 'Contribution Processed',
      user: 'Admin',
      details: '₹25,000 processed',
      status: 'completed'
    },
    {
      id: 2,
      date: '2024-01-14',
      action: 'Statement Generated',
      user: 'Admin',
      details: 'Q4 2024 statement',
      status: 'completed'
    },
    {
      id: 3,
      date: '2024-01-13',
      action: 'Transfer Initiated',
      user: 'Admin',
      details: '₹50,000 transfer',
      status: 'completed'
    },
    {
      id: 4,
      date: '2024-01-12',
      action: 'Report Generated',
      user: 'Admin',
      details: 'Monthly report',
      status: 'completed'
    },
    {
      id: 5,
      date: '2024-01-11',
      action: 'Settings Updated',
      user: 'Admin',
      details: 'Contribution rates',
      status: 'completed'
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Completed</Badge>;
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Pending</Badge>;
      case 'failed':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Failed</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getComplianceIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'pending':
        return <Clock className="h-5 w-5 text-yellow-500" />;
      case 'failed':
        return <AlertTriangle className="h-5 w-5 text-red-500" />;
      default:
        return <Clock className="h-5 w-5 text-gray-500" />;
    }
  };

  const filteredComplianceItems = complianceItems.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">CPP Compliance</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Monitor CPP compliance status
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline">
              <FileText className="mr-2 h-4 w-4" />
              Generate Report
            </Button>
            <Button>
              <Shield className="mr-2 h-4 w-4" />
              Run Compliance Check
            </Button>
          </div>
        </div>

        {/* Compliance Status */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Compliance Rate</p>
                <p className="text-2xl font-bold text-green-600">95%</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-500" />
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Pending Issues</p>
                <p className="text-2xl font-bold text-yellow-600">5</p>
              </div>
              <Clock className="h-8 w-8 text-yellow-500" />
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Resolved Issues</p>
                <p className="text-2xl font-bold text-blue-600">45</p>
              </div>
              <CheckCircle className="h-8 w-8 text-blue-500" />
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Audit Score</p>
                <p className="text-2xl font-bold text-purple-600">92%</p>
              </div>
              <Shield className="h-8 w-8 text-purple-500" />
            </div>
          </Card>
        </div>

        {/* Compliance Checklist */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <CheckCircle className="h-5 w-5 text-blue-500" />
            <h3 className="text-lg font-semibold">Compliance Checklist</h3>
          </div>
          <div className="space-y-4">
            {complianceItems.map((item) => (
              <div key={item.id} className="flex items-start space-x-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                {getComplianceIcon(item.status)}
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <p className="text-sm font-medium">{item.title}</p>
                    {getStatusBadge(item.status)}
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">{item.description}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    {item.date} • {item.user} • {item.details}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Search & Filters */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <BarChart3 className="h-5 w-5 text-blue-500" />
            <h3 className="text-lg font-semibold">Search & Filters</h3>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex-1">
              <div className="relative">
                <Activity className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search compliance items..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Status</option>
                <option value="completed">Completed</option>
                <option value="pending">Pending</option>
                <option value="failed">Failed</option>
              </select>
            </div>
          </div>
        </Card>

        {/* Audit Trail */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Clock className="h-5 w-5 text-gray-500" />
            <h3 className="text-lg font-semibold">Audit Trail</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left py-3 px-4 font-medium">Date</th>
                  <th className="text-left py-3 px-4 font-medium">Action</th>
                  <th className="text-left py-3 px-4 font-medium">User</th>
                  <th className="text-left py-3 px-4 font-medium">Details</th>
                  <th className="text-left py-3 px-4 font-medium">Status</th>
                  <th className="text-left py-3 px-4 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {auditTrail.map((item) => (
                  <tr key={item.id} className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800">
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <Calendar className="h-4 w-4 text-gray-400" />
                        <span>{item.date}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="font-medium">{item.action}</span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <Users className="h-4 w-4 text-gray-400" />
                        <span>{item.user}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-sm text-gray-600 dark:text-gray-400">{item.details}</span>
                    </td>
                    <td className="py-3 px-4">
                      {getStatusBadge(item.status)}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
}
