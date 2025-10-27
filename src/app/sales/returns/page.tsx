'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  RotateCcw, 
  Plus, 
  Search, 
  Filter,
  Edit,
  Trash2,
  Eye,
  Download,
  Upload,
  CheckCircle,
  Clock,
  AlertTriangle,
  User,
  Phone,
  Mail,
  Send,
  Package,
  Truck
} from 'lucide-react';

export default function SalesReturns() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterReason, setFilterReason] = useState('all');

  const returns = [
    {
      id: 1,
      returnNumber: 'RET-001',
      customerName: 'John Smith',
      customerEmail: 'john.smith@email.com',
      customerPhone: '+1 (555) 123-4567',
      returnDate: '2024-01-15',
      originalOrder: 'ORD-001',
      status: 'approved',
      totalAmount: 15000,
      items: 1,
      reason: 'defective',
      description: 'Product arrived damaged',
      refundMethod: 'Bank Transfer',
      refundAmount: 15000,
      notes: 'Approved for full refund'
    },
    {
      id: 2,
      returnNumber: 'RET-002',
      customerName: 'Emily Davis',
      customerEmail: 'emily.davis@email.com',
      customerPhone: '+1 (555) 234-5678',
      returnDate: '2024-01-14',
      originalOrder: 'ORD-002',
      status: 'pending',
      totalAmount: 25000,
      items: 2,
      reason: 'not_satisfied',
      description: 'Product not as described',
      refundMethod: 'Credit Card',
      refundAmount: 25000,
      notes: 'Under review'
    },
    {
      id: 3,
      returnNumber: 'RET-003',
      customerName: 'Mike Chen',
      customerEmail: 'mike.chen@email.com',
      customerPhone: '+1 (555) 345-6789',
      returnDate: '2024-01-13',
      originalOrder: 'ORD-003',
      status: 'rejected',
      totalAmount: 10000,
      items: 1,
      reason: 'wrong_size',
      description: 'Customer ordered wrong size',
      refundMethod: 'Store Credit',
      refundAmount: 0,
      notes: 'Rejected - customer error'
    },
    {
      id: 4,
      returnNumber: 'RET-004',
      customerName: 'Sarah Johnson',
      customerEmail: 'sarah.johnson@email.com',
      customerPhone: '+1 (555) 456-7890',
      returnDate: '2024-01-12',
      originalOrder: 'ORD-004',
      status: 'processed',
      totalAmount: 5000,
      items: 1,
      reason: 'defective',
      description: 'Product malfunctioned after 1 week',
      refundMethod: 'Bank Transfer',
      refundAmount: 5000,
      notes: 'Refund processed successfully'
    },
    {
      id: 5,
      returnNumber: 'RET-005',
      customerName: 'David Wilson',
      customerEmail: 'david.wilson@email.com',
      customerPhone: '+1 (555) 567-8901',
      returnDate: '2024-01-11',
      originalOrder: 'ORD-005',
      status: 'approved',
      totalAmount: 30000,
      items: 2,
      reason: 'not_satisfied',
      description: 'Product quality not as expected',
      refundMethod: 'Store Credit',
      refundAmount: 30000,
      notes: 'Approved for store credit'
    }
  ];

  const filteredReturns = returns.filter(returnItem => {
    const matchesSearch = returnItem.returnNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         returnItem.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         returnItem.customerEmail.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || returnItem.status === filterStatus;
    const matchesReason = filterReason === 'all' || returnItem.reason === filterReason;
    return matchesSearch && matchesStatus && matchesReason;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Pending</Badge>;
      case 'approved':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Approved</Badge>;
      case 'rejected':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Rejected</Badge>;
      case 'processed':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">Processed</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getReasonBadge = (reason: string) => {
    switch (reason) {
      case 'defective':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Defective</Badge>;
      case 'not_satisfied':
        return <Badge className="bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200">Not Satisfied</Badge>;
      case 'wrong_size':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Wrong Size</Badge>;
      case 'changed_mind':
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">Changed Mind</Badge>;
      default:
        return <Badge variant="outline">{reason}</Badge>;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="h-5 w-5 text-yellow-500" />;
      case 'approved':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'rejected':
        return <AlertTriangle className="h-5 w-5 text-red-500" />;
      case 'processed':
        return <CheckCircle className="h-5 w-5 text-blue-500" />;
      default:
        return <Clock className="h-5 w-5 text-gray-500" />;
    }
  };

  const stats = [
    { title: 'Total Returns', value: '156', color: 'text-blue-600' },
    { title: 'Pending Returns', value: '23', color: 'text-yellow-600' },
    { title: 'Approved Returns', value: '89', color: 'text-green-600' },
    { title: 'Total Refund Amount', value: '₹12,50,000', color: 'text-purple-600' }
  ];

  const statuses = ['all', 'pending', 'approved', 'rejected', 'processed'];
  const reasons = ['all', 'defective', 'not_satisfied', 'wrong_size', 'changed_mind'];

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Sales Returns</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Manage customer returns and refunds
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline">
              <Upload className="mr-2 h-4 w-4" />
              Import
            </Button>
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Process Return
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
                <RotateCcw className="h-8 w-8 text-gray-400" />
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
                  placeholder="Search returns..."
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
                {statuses.map((status) => (
                  <option key={status} value={status}>
                    {status === 'all' ? 'All Status' : status.charAt(0).toUpperCase() + status.slice(1)}
                  </option>
                ))}
              </select>
              <select
                value={filterReason}
                onChange={(e) => setFilterReason(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {reasons.map((reason) => (
                  <option key={reason} value={reason}>
                    {reason === 'all' ? 'All Reasons' : reason.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </Card>

        {/* Returns */}
        <div className="space-y-4">
          {filteredReturns.map((returnItem) => (
            <Card key={returnItem.id} className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0">
                    {getStatusIcon(returnItem.status)}
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className="text-lg font-semibold">{returnItem.returnNumber}</h3>
                      {getStatusBadge(returnItem.status)}
                      {getReasonBadge(returnItem.reason)}
                    </div>
                    <p className="text-gray-600 dark:text-gray-400">
                      Customer: {returnItem.customerName} • {returnItem.customerEmail}
                    </p>
                    <p className="text-sm text-gray-500">
                      Return Date: {returnItem.returnDate} • Original Order: {returnItem.originalOrder}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-6">
                  <div className="text-center">
                    <p className="text-sm text-gray-500">Total Amount</p>
                    <p className="text-lg font-bold">₹{returnItem.totalAmount.toLocaleString()}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-500">Refund Amount</p>
                    <p className="text-lg font-bold">₹{returnItem.refundAmount.toLocaleString()}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-500">Items</p>
                    <p className="text-lg font-bold">{returnItem.items}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-500">Refund Method</p>
                    <p className="text-sm font-medium">{returnItem.refundMethod}</p>
                  </div>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Package className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <p className="text-sm font-medium text-gray-500">Description</p>
                    <p className="text-sm">{returnItem.description}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">Phone</p>
                    <p className="text-sm">{returnItem.customerPhone}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">
                      <Phone className="h-4 w-4 mr-1" />
                      Call
                    </Button>
                    <Button variant="outline" size="sm">
                      <Mail className="h-4 w-4 mr-1" />
                      Email
                    </Button>
                    <Button variant="outline" size="sm">
                      <Truck className="h-4 w-4 mr-1" />
                      Track
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Return Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Return Reasons</h3>
              <Button variant="outline" size="sm">View Details</Button>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <span className="text-sm">Defective</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">67 returns</p>
                  <p className="text-xs text-gray-500">43.0%</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                  <span className="text-sm">Not Satisfied</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">45 returns</p>
                  <p className="text-xs text-gray-500">28.8%</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <span className="text-sm">Wrong Size</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">23 returns</p>
                  <p className="text-xs text-gray-500">14.7%</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
                  <span className="text-sm">Changed Mind</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">21 returns</p>
                  <p className="text-xs text-gray-500">13.5%</p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Recent Returns</h3>
              <Button variant="outline" size="sm">View All</Button>
            </div>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">RET-001 - John Smith</p>
                  <p className="text-xs text-gray-500">₹15,000 • Defective • Approved</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Clock className="h-5 w-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">RET-002 - Emily Davis</p>
                  <p className="text-xs text-gray-500">₹25,000 • Not Satisfied • Pending</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <AlertTriangle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">RET-003 - Mike Chen</p>
                  <p className="text-xs text-gray-500">₹10,000 • Wrong Size • Rejected</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-blue-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">RET-004 - Sarah Johnson</p>
                  <p className="text-xs text-gray-500">₹5,000 • Defective • Processed</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">RET-005 - David Wilson</p>
                  <p className="text-xs text-gray-500">₹30,000 • Not Satisfied • Approved</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}
