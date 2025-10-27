'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Clock, 
  CheckCircle, 
  XCircle, 
  AlertTriangle, 
  Search, 
  Filter,
  Calendar,
  User,
  Eye,
  MoreHorizontal
} from 'lucide-react';

export default function AttendanceApproval() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const attendanceRequests = [
    {
      id: 1,
      employeeName: 'John Smith',
      employeeId: 'EMP001',
      department: 'Engineering',
      date: '2024-01-15',
      clockIn: '09:15 AM',
      clockOut: '06:30 PM',
      totalHours: '9h 15m',
      status: 'pending',
      reason: 'Late due to traffic jam',
      submittedAt: '2024-01-15 09:20 AM',
      manager: 'Sarah Johnson'
    },
    {
      id: 2,
      employeeName: 'Emily Davis',
      employeeId: 'EMP002',
      department: 'Marketing',
      date: '2024-01-15',
      clockIn: '08:45 AM',
      clockOut: '05:15 PM',
      totalHours: '8h 30m',
      status: 'approved',
      reason: 'Early departure for medical appointment',
      submittedAt: '2024-01-15 05:10 PM',
      manager: 'Mike Chen'
    },
    {
      id: 3,
      employeeName: 'David Wilson',
      employeeId: 'EMP003',
      department: 'Sales',
      date: '2024-01-14',
      clockIn: '10:30 AM',
      clockOut: '07:00 PM',
      totalHours: '8h 30m',
      status: 'rejected',
      reason: 'Late arrival without prior notice',
      submittedAt: '2024-01-14 10:35 AM',
      manager: 'Lisa Brown'
    },
    {
      id: 4,
      employeeName: 'Sarah Johnson',
      employeeId: 'EMP004',
      department: 'HR',
      date: '2024-01-15',
      clockIn: '08:00 AM',
      clockOut: '06:00 PM',
      totalHours: '10h 0m',
      status: 'pending',
      reason: 'Overtime work on project deadline',
      submittedAt: '2024-01-15 06:05 PM',
      manager: 'Tom Anderson'
    }
  ];

  const filteredRequests = attendanceRequests.filter(request => {
    const matchesSearch = request.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.employeeId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.department.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || request.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'approved':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Approved</Badge>;
      case 'rejected':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Rejected</Badge>;
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Pending</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const handleApprove = (id: number) => {
    // Implement approval logic
  };

  const handleReject = (id: number) => {
    // Implement rejection logic
  };

  const stats = [
    { title: 'Pending Requests', value: '12', color: 'text-yellow-600' },
    { title: 'Approved Today', value: '8', color: 'text-green-600' },
    { title: 'Rejected Today', value: '2', color: 'text-red-600' },
    { title: 'Total Processed', value: '156', color: 'text-blue-600' }
  ];

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Attendance Approval</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Review and approve employee attendance requests
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline">
              <Filter className="mr-2 h-4 w-4" />
              Export
            </Button>
            <Button>
              <Calendar className="mr-2 h-4 w-4" />
              Bulk Approve
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {stat.title}
                  </p>
                  <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                </div>
                <Clock className="h-8 w-8 text-gray-400" />
              </div>
            </Card>
          ))}
        </div>

        {/* Filters */}
        <Card className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search by employee name, ID, or department..."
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
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
          </div>
        </Card>

        {/* Attendance Requests */}
        <div className="space-y-4">
          {filteredRequests.map((request) => (
            <Card key={request.id} className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center">
                    <User className="h-6 w-6 text-gray-500" />
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className="text-lg font-semibold">{request.employeeName}</h3>
                      {getStatusBadge(request.status)}
                    </div>
                    <p className="text-gray-600 dark:text-gray-400">
                      {request.employeeId} • {request.department}
                    </p>
                    <p className="text-sm text-gray-500">
                      Manager: {request.manager}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-6">
                  <div className="text-center">
                    <p className="text-sm text-gray-500">Date</p>
                    <p className="font-medium">{request.date}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-500">Clock In</p>
                    <p className="font-medium">{request.clockIn}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-500">Clock Out</p>
                    <p className="font-medium">{request.clockOut}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-500">Total Hours</p>
                    <p className="font-medium">{request.totalHours}</p>
                  </div>
                  <div className="flex space-x-2">
                    {request.status === 'pending' && (
                      <>
                        <Button
                          size="sm"
                          onClick={() => handleApprove(request.id)}
                          className="bg-green-600 hover:bg-green-700"
                        >
                          <CheckCircle className="h-4 w-4 mr-1" />
                          Approve
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleReject(request.id)}
                          className="border-red-300 text-red-600 hover:bg-red-50"
                        >
                          <XCircle className="h-4 w-4 mr-1" />
                          Reject
                        </Button>
                      </>
                    )}
                    <Button variant="outline" size="sm">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-medium text-gray-500">Reason</p>
                    <p className="text-sm">{request.reason}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">Submitted At</p>
                    <p className="text-sm">{request.submittedAt}</p>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Bulk Actions */}
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold">Bulk Actions</h3>
              <p className="text-sm text-gray-500">Select multiple requests to perform bulk operations</p>
            </div>
            <div className="flex space-x-2">
              <Button variant="outline">
                <CheckCircle className="mr-2 h-4 w-4" />
                Approve Selected
              </Button>
              <Button variant="outline">
                <XCircle className="mr-2 h-4 w-4" />
                Reject Selected
              </Button>
              <Button variant="outline">
                <Filter className="mr-2 h-4 w-4" />
                Export Selected
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
}
