'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  CheckCircle, 
  AlertTriangle,
  Search,
  Eye,
  Edit,
  Trash2,
  User,
  Calendar,
  DollarSign,
  Building,
  Clock,
  FileText,
  Mail,
  Printer
} from 'lucide-react';

export default function PurchaseApproval() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [approvalLevel, setApprovalLevel] = useState('');
  const [approver, setApprover] = useState('');
  const [approvalComments, setApprovalComments] = useState('');
  const [selectedOrders, setSelectedOrders] = useState([]);

  const pendingApprovals = [
    {
      id: 'PO-001',
      vendor: 'ABC Corporation',
      value: 25000,
      requestedBy: 'John Doe',
      date: '2024-01-15',
      priority: 'high',
      department: 'IT',
      items: 5,
      description: 'IT Equipment Purchase',
      status: 'pending'
    },
    {
      id: 'PO-002',
      vendor: 'XYZ Limited',
      value: 15000,
      requestedBy: 'Jane Smith',
      date: '2024-01-14',
      priority: 'medium',
      department: 'HR',
      items: 3,
      description: 'Office Supplies',
      status: 'pending'
    },
    {
      id: 'PO-003',
      vendor: 'DEF Industries',
      value: 30000,
      requestedBy: 'Bob Wilson',
      date: '2024-01-13',
      priority: 'high',
      department: 'Finance',
      items: 8,
      description: 'Software Licenses',
      status: 'pending'
    },
    {
      id: 'PO-004',
      vendor: 'GHI Company',
      value: 10000,
      requestedBy: 'Alice Brown',
      date: '2024-01-12',
      priority: 'low',
      department: 'Operations',
      items: 2,
      description: 'Maintenance Supplies',
      status: 'pending'
    },
    {
      id: 'PO-005',
      vendor: 'JKL Corporation',
      value: 20000,
      requestedBy: 'Mike Johnson',
      date: '2024-01-11',
      priority: 'medium',
      department: 'Marketing',
      items: 6,
      description: 'Marketing Materials',
      status: 'pending'
    }
  ];

  const approvalLevels = [
    'Level 1 - Department Head',
    'Level 2 - Finance Manager',
    'Level 3 - General Manager',
    'Level 4 - CEO'
  ];

  const approvers = [
    'John Manager',
    'Jane Finance',
    'Bob Director',
    'Alice CEO'
  ];

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'high':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">High</Badge>;
      case 'medium':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Medium</Badge>;
      case 'low':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Low</Badge>;
      default:
        return <Badge variant="outline">{priority}</Badge>;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Pending</Badge>;
      case 'approved':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Approved</Badge>;
      case 'rejected':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Rejected</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const handleSelectOrder = (orderId: string) => {
    if (selectedOrders.includes(orderId)) {
      setSelectedOrders(selectedOrders.filter(id => id !== orderId));
    } else {
      setSelectedOrders([...selectedOrders, orderId]);
    }
  };

  const handleSelectAll = () => {
    if (selectedOrders.length === pendingApprovals.length) {
      setSelectedOrders([]);
    } else {
      setSelectedOrders(pendingApprovals.map(order => order.id));
    }
  };

  const handleApprove = (orderId: string) => {
  };

  const handleReject = (orderId: string) => {
  };

  const handleBulkApprove = () => {
  };

  const handleBulkReject = () => {
  };

  const filteredOrders = pendingApprovals.filter(order => {
    const matchesSearch = order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.vendor.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.requestedBy.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Purchase Approval</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Approve and manage purchase order approvals
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline">
              <FileText className="mr-2 h-4 w-4" />
              Generate Report
            </Button>
            <Button variant="outline">
              <Mail className="mr-2 h-4 w-4" />
              Send Notifications
            </Button>
          </div>
        </div>

        {/* Approval Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Pending Approval</p>
                <p className="text-2xl font-bold text-yellow-600">150</p>
              </div>
              <Clock className="h-8 w-8 text-yellow-500" />
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Approved Today</p>
                <p className="text-2xl font-bold text-green-600">25</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-500" />
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Rejected Today</p>
                <p className="text-2xl font-bold text-red-600">5</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-red-500" />
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Approval Rate</p>
                <p className="text-2xl font-bold text-blue-600">83%</p>
              </div>
              <CheckCircle className="h-8 w-8 text-blue-500" />
            </div>
          </Card>
        </div>

        {/* Approval Workflow */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <CheckCircle className="h-5 w-5 text-blue-500" />
            <h3 className="text-lg font-semibold">Approval Workflow</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Approval Level
              </label>
              <select
                value={approvalLevel}
                onChange={(e) => setApprovalLevel(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select approval level</option>
                {approvalLevels.map((level) => (
                  <option key={level} value={level}>{level}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Approver
              </label>
              <select
                value={approver}
                onChange={(e) => setApprover(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select approver</option>
                {approvers.map((person) => (
                  <option key={person} value={person}>{person}</option>
                ))}
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Approval Comments
              </label>
              <Input
                placeholder="Enter approval comments"
                value={approvalComments}
                onChange={(e) => setApprovalComments(e.target.value)}
              />
            </div>
          </div>
          <div className="flex items-center justify-end mt-4 space-x-4">
            <Button variant="outline" className="border-red-500 text-red-500 hover:bg-red-50">
              <AlertTriangle className="mr-2 h-4 w-4" />
              Reject
            </Button>
            <Button className="bg-green-600 hover:bg-green-700">
              <CheckCircle className="mr-2 h-4 w-4" />
              Approve
            </Button>
            <Button variant="outline">
              <Printer className="mr-2 h-4 w-4" />
              Print
            </Button>
            <Button variant="outline">
              <Mail className="mr-2 h-4 w-4" />
              Email
            </Button>
            <Button variant="outline">
              <Edit className="mr-2 h-4 w-4" />
              Edit
            </Button>
          </div>
        </Card>

        {/* Search & Filters */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Search className="h-5 w-5 text-blue-500" />
            <h3 className="text-lg font-semibold">Search & Filters</h3>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search orders..."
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
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
          </div>
        </Card>

        {/* Pending Approvals Table */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Pending Approvals</h3>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-500">
                {filteredOrders.length} orders found
              </span>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left py-3 px-4">
                    <input
                      type="checkbox"
                      checked={selectedOrders.length === pendingApprovals.length}
                      onChange={handleSelectAll}
                      className="rounded border-gray-300"
                    />
                  </th>
                  <th className="text-left py-3 px-4 font-medium">PO Number</th>
                  <th className="text-left py-3 px-4 font-medium">Vendor</th>
                  <th className="text-left py-3 px-4 font-medium">Value</th>
                  <th className="text-left py-3 px-4 font-medium">Requested By</th>
                  <th className="text-left py-3 px-4 font-medium">Date</th>
                  <th className="text-left py-3 px-4 font-medium">Priority</th>
                  <th className="text-left py-3 px-4 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800">
                    <td className="py-3 px-4">
                      <input
                        type="checkbox"
                        checked={selectedOrders.includes(order.id)}
                        onChange={() => handleSelectOrder(order.id)}
                        className="rounded border-gray-300"
                      />
                    </td>
                    <td className="py-3 px-4">
                      <span className="font-medium text-blue-600 dark:text-blue-400">{order.id}</span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <Building className="h-4 w-4 text-gray-400" />
                        <span>{order.vendor}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <DollarSign className="h-4 w-4 text-gray-400" />
                        <span>₹{order.value.toLocaleString()}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <User className="h-4 w-4 text-gray-400" />
                        <span>{order.requestedBy}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <Calendar className="h-4 w-4 text-gray-400" />
                        <span>{order.date}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      {getPriorityBadge(order.priority)}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <Button
                          size="sm"
                          className="bg-green-600 hover:bg-green-700"
                          onClick={() => handleApprove(order.id)}
                        >
                          <CheckCircle className="h-4 w-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-red-500 text-red-500 hover:bg-red-50"
                          onClick={() => handleReject(order.id)}
                        >
                          <AlertTriangle className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Bulk Actions */}
        {selectedOrders.length > 0 && (
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {selectedOrders.length} orders selected
                </span>
                <Button
                  className="bg-green-600 hover:bg-green-700"
                  onClick={handleBulkApprove}
                >
                  <CheckCircle className="mr-2 h-4 w-4" />
                  Bulk Approve
                </Button>
                <Button
                  variant="outline"
                  className="border-red-500 text-red-500 hover:bg-red-50"
                  onClick={handleBulkReject}
                >
                  <AlertTriangle className="mr-2 h-4 w-4" />
                  Bulk Reject
                </Button>
              </div>
            </div>
          </Card>
        )}
      </div>
    </AdminLayout>
  );
}
